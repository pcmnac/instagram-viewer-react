import { afterEach, describe, expect, it, vi } from 'vitest';
import { getInstagramData } from './api';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status });

afterEach(() => vi.unstubAllGlobals());

describe('getInstagramData', () => {
  it('sends the token as a Bearer header and not in the URL', async () => {
    const fetchMock = vi.fn(async () => json({ profile: {}, media: [] }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(getInstagramData('secret-token')).resolves.toEqual({
      profile: {},
      media: [],
    });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/api\/user$/);
    expect(url).not.toContain('secret-token');
    expect(init.headers.Authorization).toBe('Bearer secret-token');
  });

  it('surfaces the error message of the API', async () => {
    vi.stubGlobal('fetch', async () =>
      json({ error: 'Instagram rejected the token' }, 401),
    );
    await expect(getInstagramData('x')).rejects.toThrow(
      'Instagram rejected the token',
    );
  });

  it('falls back to the HTTP status when the body is not JSON', async () => {
    vi.stubGlobal('fetch', async () => new Response('<html>', { status: 502 }));
    await expect(getInstagramData('x')).rejects.toThrow('HTTP 502');
  });

  it('turns a network failure into a friendly message', async () => {
    vi.stubGlobal('fetch', async () => {
      throw new TypeError('Failed to fetch');
    });
    await expect(getInstagramData('x')).rejects.toThrow(
      'Could not reach the API',
    );
  });
});
