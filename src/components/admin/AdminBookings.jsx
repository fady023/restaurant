import { useEffect, useState } from "react";
import api from "../../api/axios";
import StatusBadge from "../StatusBadge";
import { getErrorMessage } from "../../utils/helpers";
import "../pages/tables.css";

const FILTERS = ["all", "pending", "confirmed", "rejected"];

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    setBusyId(id);
    setError("");
    try {
      const res = await api.put(`/admin/bookings/${id}/status`, { status });
      // الباك بيرجّع الحجز بعد التحديث (ومعاه user)، نستبدله في القايمة
      setBookings((list) => list.map((b) => (b.id === id ? res.data : b)));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const visible = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);
  const pendingCount = bookings.filter((b) => b.status === "pending").length;

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h1>Table Bookings</h1>
      <div className="admin-toolbar">
        <div className="filters">
          {FILTERS.map((f) => (
            <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>
              {f === "confirmed" ? "accepted" : f}
              {f === "pending" && pendingCount > 0 ? ` (${pendingCount})` : ""}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th><th>Customer</th><th>Phone</th><th>Date</th><th>Time</th>
              <th>Guests</th><th>Notes</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr><td colSpan="9" className="empty-text">No bookings found</td></tr>
            )}
            {visible.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.user?.name}<br /><small>{b.user?.email}</small></td>
                <td>{b.user?.phone || "—"}</td>
                <td>{b.date.slice(0, 10)}</td>
                <td>{b.time.slice(0, 5)}</td>
                <td>{b.guests}</td>
                <td>{b.notes || "—"}</td>
                <td><StatusBadge status={b.status} /></td>
                <td>
                  {b.status === "pending" ? (
                    <div className="actions">
                      <button className="btn btn-success" disabled={busyId === b.id}
                              onClick={() => updateStatus(b.id, "confirmed")}>Accept</button>
                      <button className="btn btn-danger" disabled={busyId === b.id}
                              onClick={() => updateStatus(b.id, "rejected")}>Reject</button>
                    </div>
                  ) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}