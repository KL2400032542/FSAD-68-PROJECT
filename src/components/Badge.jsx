const cls = {
  Admin: 'badge-red', Faculty: 'badge-blue', Student: 'badge-green',
  Pending: 'badge-yellow', Approved: 'badge-green', Rejected: 'badge-red', Interview: 'badge-blue'
}

export default function Badge({ text, type }) {
  return <span className={`badge ${cls[text] || cls[type] || 'badge-grey'}`}>{text}</span>
}