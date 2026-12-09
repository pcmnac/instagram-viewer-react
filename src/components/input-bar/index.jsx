import { useState } from 'react';
import './styles.sass';

export default function InputBar({ onTokenChange, disabled = false }) {
  const [token, setToken] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const value = token.trim();
    if (value) onTokenChange(value);
  }

  return (
    <form className="input-bar" onSubmit={handleSubmit}>
      <label htmlFor="token" className="sr-only">
        Instagram access token
      </label>
      <input
        id="token"
        type="password"
        autoComplete="off"
        spellCheck={false}
        placeholder="Paste an Instagram token here..."
        value={token}
        onChange={({ target: { value } }) => setToken(value)}
      />
      <button type="submit" disabled={disabled || !token.trim()}>
        Fetch
      </button>
    </form>
  );
}
