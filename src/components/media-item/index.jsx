import { timeAgo } from '../../service/time';
import './styles.sass';

export default function MediaItem({
  caption = '',
  media_type: mediaType,
  media_url: mediaUrl,
  thumbnail_url: thumbUrl,
  permalink,
  timestamp,
}) {
  return (
    <figure className={`media-item type-${mediaType}`}>
      <div className="container">
        <img src={thumbUrl || mediaUrl} alt={caption} />
        <figcaption className="caption">
          {caption.slice(0, 50)}
          {caption.length > 50 && '...'}
        </figcaption>
      </div>
      <time className="date" dateTime={timestamp}>
        {timeAgo(timestamp)}
      </time>
      <a href={permalink} target="_blank" rel="noopener noreferrer">
        view on Instagram
      </a>
    </figure>
  );
}
