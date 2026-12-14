const LABELS = { pending: "Pending", confirmed: "Accepted", rejected: "Rejected" };

export default function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>
    {LABELS[status] || status}
    </span>;
}