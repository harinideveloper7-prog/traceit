import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function ItemCard({ item }) {
  const badgeStatus = item.status === 'claimed' ? 'claimed' : item.type;

  return (
    <article className="item-card">
      <div className="item-card-media">
        <img src={item.image} alt={item.title} loading="lazy" />
        <div className="item-card-badge">
          <StatusBadge status={badgeStatus} />
        </div>
      </div>

      <div className="item-card-body">
        <span className="category-pill">{item.category}</span>
        <h3 className="item-card-title">{item.title}</h3>
        <p className="muted">
          {item.location} · {item.date}
        </p>

        <div className="item-card-footer">
          <span className="muted">By {item.ownerName}</span>
          <Link to={`/items/${item.id}`} className="link-primary">
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
