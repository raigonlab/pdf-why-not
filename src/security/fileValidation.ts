import { LIMITS } from '@/config/app';
import { FileError } from './errors';

/** "%PDF-" in ASCII. */
const PDF_MAGIC = [0x25, 0x50, 0x44, 0x46, 0x2d] as const;

/**
 * The PDF spec allows junk before the header; Acrobat accepts the header anywhere
 * in the first 1024 bytes, so we do the same.
 */
const HEADER_SEARCH_WINDOW = 1024;

/** Returns true if the bytes contain a PDF header within the allowed window. */
export function hasPdfSignature(bytes: Uint8Array): boolean {
  const end = Math.min(bytes.length, HEADER_SEARCH_WINDOW) - PDF_MAGIC.length;
  for (let i = 0; i <= end; i++) {
    let match = true;
    for (let j = 0; j < PDF_MAGIC.length; j++) {
      if (bytes[i + j] !== PDF_MAGIC[j]) {
        match = false;
        break;
      }
    }
    if (match) return true;
  }
  return false;
}

/** Minimal surface of `File`/`Blob` we rely on, so this is easy to test. */
export interface FileLike {
  readonly size: number;
  slice(start?: number, end?: number): Blob;
}

/**
 * Validates an untrusted file *before* it is parsed. Checks size first (cheap),
 * then the magic bytes. Extensions and MIME types are ignored: both are user-controlled.
 */
export async function assertPdfFile(file: FileLike): Promise<void> {
  if (file.size === 0) throw new FileError('empty-file');
  if (file.size > LIMITS.maxFileBytes) throw new FileError('file-too-large');

  const head = new Uint8Array(await file.slice(0, HEADER_SEARCH_WINDOW).arrayBuffer());
  if (!hasPdfSignature(head)) throw new FileError('not-a-pdf');
}

/** Validates a batch (e.g. files to merge) against count and total-size limits. */
export function assertBatchLimits(files: readonly FileLike[]): void {
  if (files.length > LIMITS.maxFilesPerBatch) throw new FileError('too-many-files');
  const total = files.reduce((sum, f) => sum + f.size, 0);
  if (total > LIMITS.maxBatchBytes) throw new FileError('batch-too-large');
}

/** Validates the page count reported by the parser. */
export function assertPageCount(pageCount: number): void {
  if (!Number.isInteger(pageCount) || pageCount < 1) throw new FileError('corrupted');
  if (pageCount > LIMITS.maxPages) throw new FileError('too-many-pages');
}
