import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import StatusBadge from "../StatusBadge";
import { getErrorMessage } from "../../utils/helpers";
import "./tables.css";

function BookingsTable({ rows }) {
  if (rows.length === 0) return <p className="empty-text">Nothing here yet.</p>;
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr><th>Date</th><th>Time</th><th>Guests</th><th>Notes</th><th>Status</th></tr>
        </thead>
        <tbody>
          {rows.map((b) => (
            <tr key={b.id}>
              <td>{b.date.slice(0, 10)}</td>
              <td>{b.time.slice(0, 5)}</td>
              <td>{b.guests}</td>
              <td>{b.notes || "—"}</td>
              <td><StatusBadge status={b.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/bookings/my")
      .then((res) => setBookings(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const today = new Date().toLocaleDateString("en-CA");
  const current = bookings.filter((b) => b.date.slice(0, 10) >= today);
  const previous = bookings.filter((b) => b.date.slice(0, 10) < today);

  if (loading) return <div className="page-box">Loading...</div>;

  return (
    <section className="page-box">
      <h1>My Bookings</h1>
      {error && <p className="form-error">{error}</p>}

      <h2>Current & Upcoming</h2>
      <BookingsTable rows={current} />

      <h2>Previous</h2>
      <BookingsTable rows={previous} />

      <p style={{ marginTop: 24 }}><Link to="/book">+ Book another table</Link></p>
    </section>
  );
}