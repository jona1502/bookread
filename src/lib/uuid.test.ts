import { afterEach, describe, expect, it, vi } from 'vitest';
import { uuid } from './uuid';

const v4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe('uuid', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('uses crypto.randomUUID when available', () => {
    vi.stubGlobal('crypto', { randomUUID: () => 'fixed' });
    expect(uuid()).toBe('fixed');
  });
  it('falls back to getRandomValues (insecure context) with v4 format', () => {
    vi.stubGlobal('crypto', { getRandomValues: (a: Uint8Array) => { a.fill(255); return a; } });
    const id = uuid();
    expect(id).toMatch(v4);
    expect(uuid()).toBe(id);
  });
  it('fallback produces distinct ids with real randomness', () => {
    vi.stubGlobal('crypto', { getRandomValues: (a: Uint8Array) => { for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256); return a; } });
    const a = uuid(); const b = uuid();
    expect(a).toMatch(v4); expect(a).not.toBe(b);
  });
});
