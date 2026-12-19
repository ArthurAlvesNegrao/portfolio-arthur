import { describe, expect, it } from 'vitest';
import { ContactFormSchema, buildMailto } from '@/types/forms';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: '',
  message: 'Hello, I would like to talk.',
  company: '',
};

describe('ContactFormSchema', () => {
  it('accepts a valid message', () => {
    expect(ContactFormSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an invalid email and a too-short message', () => {
    const result = ContactFormSchema.safeParse({ ...valid, email: 'nope', message: 'hi' });
    expect(result.success).toBe(false);
    const fields = result.success ? [] : result.error.issues.map((issue) => issue.path[0]);
    expect(fields).toEqual(expect.arrayContaining(['email', 'message']));
  });

  it('rejects a filled honeypot', () => {
    expect(ContactFormSchema.safeParse({ ...valid, company: 'Bot Inc.' }).success).toBe(false);
  });
});

describe('buildMailto', () => {
  it('encodes subject and body', () => {
    const url = buildMailto('me@example.com', valid);
    expect(url.startsWith('mailto:me@example.com?subject=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('Portfolio contact from Ada Lovelace');
    expect(decodeURIComponent(url)).toContain('ada@example.com');
  });
});
