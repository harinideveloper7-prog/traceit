export default function StatusBadge({ status }) {
    const normalized = status.toLowerCase();
    const label = normalized.charAt(0).toUpperCase() + normalized.slice(1);
  
    return <span className={`badge badge-${normalized}`}>{label}</span>;
  }
  