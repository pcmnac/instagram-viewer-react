const apiBaseUrl = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:5000'
).replace(/\/$/, '');

/**
 * Loads the profile and recent media from instagram-api-nodejs. The token goes in the Authorization
 * header (never in the URL). Rejects with an Error whose message is safe to show to the user.
 */
export async function getInstagramData(token, { signal } = {}) {
  let response;
  try {
    response = await fetch(`${apiBaseUrl}/api/user`, {
      headers: { Authorization: `Bearer ${token}` },
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Could not reach the API. Is it running?');
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? `The API answered HTTP ${response.status}`);
  }
  return response.json();
}
