import { LIMITS } from '@/config/app';

const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i;
// Path separators, characters invalid on Windows/macOS, and control characters.
// eslint-disable-next-line no-control-regex
const UNSAFE_CHARS = /[<>:"/\\|?*\u0000-\u001f\u007f]/g;
// Bidi overrides can disguise extensions ("evil‮fdp.exe").
const BIDI_CONTROLS = /[‎‏‪-‮⁦-⁩]/g;

/**
 * Produces a safe download filename from untrusted input (user-typed names,
 * names of opened files, PDF metadata titles).
 *
 * - Drops any directory part, so a name can never point outside the download folder.
 * - Removes characters that are invalid or dangerous on Windows, macOS and Linux.
 * - Avoids hidden files and Windows reserved device names.
 * - Always ends in the requested extension.
 */
export function sanitizeFilename(input: string, extension = 'pdf', fallback = 'document'): string {
  const ext = extension.replace(/^\.+/, '').toLowerCase();

  // Keep only the last path segment (handles both / and \ separators).
  let base = input.split(/[/\\]/).pop() ?? '';
  base = base.normalize('NFC').replace(BIDI_CONTROLS, '').replace(UNSAFE_CHARS, '_');

  // Strip the extension if the user already typed it, so we don't get "a.pdf.pdf".
  if (base.toLowerCase().endsWith(`.${ext}`)) base = base.slice(0, -(ext.length + 1));

  base = base
    .replace(/\s+/g, ' ')
    .replace(/^[\s.]+|[\s.]+$/g, '') // no leading dots (hidden files) or trailing dots/spaces (Windows)
    .replace(/_{2,}/g, '_');

  if (base === '' || /^_+$/.test(base)) base = fallback;
  if (WINDOWS_RESERVED.test(base)) base = `${base}_`;

  const maxBase = LIMITS.maxFilenameLength - ext.length - 1;
  if (base.length > maxBase) {
    // Cut by UTF-16 length, then drop a dangling high surrogate so emoji are never split.
    base = base
      .slice(0, maxBase)
      .replace(/[\ud800-\udbff]$/, '')
      .trimEnd();
  }

  return `${base}.${ext}`;
}
