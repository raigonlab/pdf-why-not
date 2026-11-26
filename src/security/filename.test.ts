import { LIMITS } from '@/config/app';
import { sanitizeFilename } from './filename';

describe('sanitizeFilename', () => {
  it('keeps normal names and adds the extension', () => {
    expect(sanitizeFilename('Contrato assinado')).toBe('Contrato assinado.pdf');
    expect(sanitizeFilename('relatório.pdf')).toBe('relatório.pdf');
    expect(sanitizeFilename('REPORT.PDF')).toBe('REPORT.pdf');
  });

  it('removes directory traversal and paths', () => {
    expect(sanitizeFilename('../../etc/passwd')).toBe('passwd.pdf');
    expect(sanitizeFilename('..\\..\\Windows\\System32\\evil')).toBe('evil.pdf');
    expect(sanitizeFilename('/Users/someone/Documents/secret.pdf')).toBe('secret.pdf');
  });

  it('replaces characters invalid on Windows/macOS and control characters', () => {
    expect(sanitizeFilename('a<b>c:d"e|f?g*h')).toBe('a_b_c_d_e_f_g_h.pdf');
    expect(sanitizeFilename('line\nbreak\u0000null')).toBe('line_break_null.pdf');
  });

  it('strips bidi overrides used to disguise extensions', () => {
    expect(sanitizeFilename('invoice‮exe.pdf')).toBe('invoiceexe.pdf');
  });

  it('avoids hidden files, trailing dots and reserved names', () => {
    expect(sanitizeFilename('.bashrc')).toBe('bashrc.pdf');
    expect(sanitizeFilename('name. . ')).toBe('name.pdf');
    expect(sanitizeFilename('CON')).toBe('CON_.pdf');
    expect(sanitizeFilename('lpt1.pdf')).toBe('lpt1_.pdf');
  });

  it('falls back when nothing usable is left', () => {
    expect(sanitizeFilename('')).toBe('document.pdf');
    expect(sanitizeFilename('...')).toBe('document.pdf');
    expect(sanitizeFilename('///')).toBe('document.pdf');
    expect(sanitizeFilename('***')).toBe('document.pdf');
  });

  it('limits length without splitting emoji', () => {
    const out = sanitizeFilename('😀'.repeat(200));
    expect(out.length).toBeLessThanOrEqual(LIMITS.maxFilenameLength);
    expect(out).toMatch(/^(😀)+\.pdf$/u);
  });

  it('supports other extensions', () => {
    expect(sanitizeFilename('scan 1', 'png')).toBe('scan 1.png');
  });
});
