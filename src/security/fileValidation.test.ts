import { LIMITS } from '@/config/app';
import { FileError } from './errors';
import {
  assertBatchLimits,
  assertPageCount,
  assertPdfFile,
  hasPdfSignature,
  type FileLike,
} from './fileValidation';

const ascii = (s: string) => new TextEncoder().encode(s);

const expectCode = async (p: Promise<unknown> | (() => unknown), code: string) => {
  const run = typeof p === 'function' ? Promise.resolve().then(p) : p;
  await expect(run).rejects.toSatisfy((e: unknown) => e instanceof FileError && e.code === code);
};

/** Fake file whose reported size can exceed its real bytes (to test limits cheaply). */
const fakeFile = (bytes: Uint8Array, size = bytes.length): FileLike => ({
  size,
  slice: (start, end) => new Blob([bytes.slice(start, end)]),
});

describe('hasPdfSignature', () => {
  it('accepts a header at offset 0', () => {
    expect(hasPdfSignature(ascii('%PDF-1.7\n'))).toBe(true);
  });

  it('accepts a header after junk within 1024 bytes', () => {
    expect(hasPdfSignature(ascii(`${'x'.repeat(500)}%PDF-1.4`))).toBe(true);
  });

  it('rejects a header beyond 1024 bytes', () => {
    expect(hasPdfSignature(ascii(`${'x'.repeat(1100)}%PDF-1.4`))).toBe(false);
  });

  it('rejects other formats, empty input and partial headers', () => {
    expect(hasPdfSignature(ascii('PK\u0003\u0004'))).toBe(false); // zip / docx
    expect(hasPdfSignature(ascii('<html><body>%PDF</body>'))).toBe(false);
    expect(hasPdfSignature(new Uint8Array())).toBe(false);
    expect(hasPdfSignature(ascii('%PDF'))).toBe(false);
  });
});

describe('assertPdfFile', () => {
  it('accepts a real PDF header regardless of name or MIME type', async () => {
    await expect(assertPdfFile(fakeFile(ascii('%PDF-1.7\n%%EOF')))).resolves.toBeUndefined();
  });

  it('rejects an empty file', async () => {
    await expectCode(assertPdfFile(fakeFile(new Uint8Array())), 'empty-file');
  });

  it('rejects a file over the size limit before reading it', async () => {
    await expectCode(
      assertPdfFile(fakeFile(ascii('%PDF-1.7'), LIMITS.maxFileBytes + 1)),
      'file-too-large',
    );
  });

  it('rejects a renamed non-PDF', async () => {
    await expectCode(assertPdfFile(fakeFile(ascii('\u0089PNG\r\n'))), 'not-a-pdf');
  });
});

describe('assertBatchLimits', () => {
  it('rejects too many files', async () => {
    const files = Array.from({ length: LIMITS.maxFilesPerBatch + 1 }, () =>
      fakeFile(ascii('%PDF-')),
    );
    await expectCode(() => {
      assertBatchLimits(files);
    }, 'too-many-files');
  });

  it('rejects a batch over the total size limit', async () => {
    const big = fakeFile(ascii('%PDF-'), LIMITS.maxBatchBytes / 2 + 1);
    await expectCode(() => {
      assertBatchLimits([big, big]);
    }, 'batch-too-large');
  });
});

describe('assertPageCount', () => {
  it('accepts counts within limits', () => {
    expect(() => {
      assertPageCount(1);
    }).not.toThrow();
    expect(() => {
      assertPageCount(LIMITS.maxPages);
    }).not.toThrow();
  });

  it('rejects absurd counts', async () => {
    await expectCode(() => {
      assertPageCount(LIMITS.maxPages + 1);
    }, 'too-many-pages');
    await expectCode(() => {
      assertPageCount(0);
    }, 'corrupted');
    await expectCode(() => {
      assertPageCount(Number.NaN);
    }, 'corrupted');
  });
});
