import './styles.sass';

export default function Profile({ username, media_count: mediaCount }) {
  return (
    <div className="profile">
      <h2>
        <a
          href={`https://instagram.com/${encodeURIComponent(username)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          @{username}
        </a>{' '}
        ({mediaCount} posts)
      </h2>
    </div>
  );
}
