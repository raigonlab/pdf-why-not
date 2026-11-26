/**
 * The ONLY place that talks to pdf.js. Everything else goes through this module,
 * so security options are applied consistently.
 *
 * What we deliberately do NOT use:
 * - pdf.sandbox / scripting: embedded PDF JavaScript is never executed.
 * - XFA forms: complex, rarely needed, large attack surface.
 * - The annotation layer's link/action handling: links are not followed automatically.
 * - Attachments: never opened automatically.
 */
import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { LIMITS } from '@/config/app';
import { toFileError } from '@/security/errors';
import { assertPageCount, assertPdfFile } from '@/security/fileValidation';

// Parsing happens in a Web Worker: a malformed file can't freeze the UI thread.
GlobalWorkerOptions.workerSrc = workerUrl;

/** Validates, then parses an untrusted PDF. Throws only `FileError`. */
export async function openPdf(file: File): Promise<PDFDocumentProxy> {
  try {
    await assertPdfFile(file);
    const data = new Uint8Array(await file.arrayBuffer());

    const task = getDocument({
      data,
      enableXfa: false,
      maxImageSize: LIMITS.maxImagePixels,
      // Never reach out to the network for anything the document references.
      useSystemFonts: false,
      disableAutoFetch: true,
      disableStream: true,
      disableRange: true,
    });
    const doc = await task.promise;

    try {
      assertPageCount(doc.numPages);
    } catch (error) {
      await task.destroy(); // frees the worker's memory
      throw error;
    }
    return doc;
  } catch (error) {
    throw toFileError(error);
  }
}
