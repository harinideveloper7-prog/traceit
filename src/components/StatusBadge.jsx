export default function StatusBadge({ status }) {
  const lowerStatus = status.toLowerCase();
  const label = lowerStatus[0].toUpperCase() + lowerStatus.slice(1);

  return <span className={`badge badge-${lowerStatus}`}>{label}</span>;
}
