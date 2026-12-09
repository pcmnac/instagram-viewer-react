import { useRef, useState } from 'react';
import { getInstagramData } from '../../service/api';
import InputBar from '../input-bar';
import Media from '../media';
import Profile from '../profile';
import './styles.sass';

export default function Home() {
  const [result, setResult] = useState({});
  const [status, setStatus] = useState({ loading: false, error: '' });
  const controller = useRef(null);

  async function handleTokenChange(token) {
    controller.current?.abort();
    controller.current = new AbortController();
    setStatus({ loading: true, error: '' });
    setResult({});

    try {
      setResult(
        await getInstagramData(token, { signal: controller.current.signal }),
      );
      setStatus({ loading: false, error: '' });
    } catch (error) {
      if (error.name === 'AbortError') return;
      setStatus({ loading: false, error: error.message });
    }
  }

  const { profile, media } = result;

  return (
    <div className="home">
      <h1 className="sr-only">Instagram Viewer</h1>
      <InputBar onTokenChange={handleTokenChange} disabled={status.loading} />
      <div aria-live="polite">
        {status.loading && <h2>Fetching...</h2>}
        {status.error && <h2 role="alert">{status.error}</h2>}
      </div>
      {profile && <Profile {...profile} />}
      {media && <Media media={media} />}
    </div>
  );
}
