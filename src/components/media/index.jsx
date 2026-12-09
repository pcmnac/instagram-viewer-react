import MediaItem from '../media-item';
import './styles.sass';

export default function Media({ media }) {
  if (media.length === 0) return <p>No media found.</p>;
  return (
    <ul className="media" aria-label="Recent media">
      {media.map((item) => (
        <li key={item.id}>
          <MediaItem {...item} />
        </li>
      ))}
    </ul>
  );
}
