import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status });
const data = {
  profile: { username: 'jane', media_count: 2 },
  media: [
    {
      id: '1',
      caption: 'Sunset',
      media_type: 'IMAGE',
      media_url: 'https://cdn.example.test/1.jpg',
      permalink: 'https://instagram.com/p/1',
      timestamp: '2026-12-08T12:00:00Z',
    },
  ],
};

afterEach(() => vi.unstubAllGlobals());

describe('App', () => {
  it('keeps the button disabled until a token is typed, then shows profile and media', async () => {
    const fetchMock = vi.fn(async () => json(data));
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', { name: 'Fetch' });
    expect(button).toBeDisabled();

    await user.type(screen.getByLabelText('Instagram access token'), 'tok-123');
    await user.click(button);

    expect(await screen.findByRole('link', { name: '@jane' })).toHaveAttribute(
      'href',
      'https://instagram.com/jane',
    );
    expect(screen.getByRole('img', { name: 'Sunset' })).toHaveAttribute(
      'src',
      'https://cdn.example.test/1.jpg',
    );
    expect(
      screen.getByRole('list', { name: 'Recent media' }),
    ).toBeInTheDocument();
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe(
      'Bearer tok-123',
    );
  });

  it('announces API errors', async () => {
    vi.stubGlobal('fetch', async () =>
      json({ error: 'Instagram rejected the token' }, 401),
    );
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Instagram access token'), 'bad');
    await user.click(screen.getByRole('button', { name: 'Fetch' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Instagram rejected the token',
    );
  });
});
