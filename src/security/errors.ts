/**
 * Errors shown to users. `code` is stable (used for translations and tests);
 * messages never include file contents, paths or stack traces.
 */
export type FileErrorCode =
  | 'empty-file'
  | 'file-too-large'
  | 'batch-too-large'
  | 'too-many-files'
  | 'not-a-pdf'
  | 'too-many-pages'
  | 'encrypted'
  | 'corrupted'
  | 'unknown';

export class FileError extends Error {
  readonly code: FileErrorCode;

  constructor(code: FileErrorCode) {
    super(code);
    this.name = 'FileError';
    this.code = code;
  }
}

/** Maps any thrown value to a safe, user-presentable error without leaking details. */
export function toFileError(error: unknown): FileError {
  if (error instanceof FileError) return error;
  const name = error instanceof Error ? error.name : '';
  if (name === 'PasswordException') return new FileError('encrypted');
  if (name === 'InvalidPDFException' || name === 'FormatError') return new FileError('corrupted');
  return new FileError('unknown');
}
