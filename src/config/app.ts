/**
 * Single source of truth for product identity and hard limits.
 * Renaming the product only requires changing this file.
 */
export const APP = {
  name: 'PDF Why Not?',
  slug: 'pdf-why-not',
  tagline: 'Free. Private. Why not?',
  repositoryUrl: 'https://github.com/raigonlab/pdf-why-not',
} as const;

/**
 * Hard limits that protect the browser tab from memory exhaustion.
 * Every PDF is untrusted input; these are enforced before parsing.
 */
export const LIMITS = {
  /** Largest single file we will open. */
  maxFileBytes: 200 * 1024 * 1024,
  /** Largest page count we will process. */
  maxPages: 2000,
  /** Most files accepted in one batch (merge, scanner import). */
  maxFilesPerBatch: 50,
  /** Combined size of a batch. */
  maxBatchBytes: 500 * 1024 * 1024,
  /** Images above this many pixels are not rendered by pdf.js (decompression-bomb guard). */
  maxImagePixels: 100_000_000,
  /** Longest filename we produce on download. */
  maxFilenameLength: 120,
} as const;
