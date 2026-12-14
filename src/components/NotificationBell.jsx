import { useCallback, useEffect, useRef, useState } from "react";
import api from "../api/axios";
import "./notification.css";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ unread_count: 0, notifications: [] });
  const ref = useRef(null);

  const load = useCallback(() => {
    api.get("/notifications").then((res) => setData(res.data)).catch(() => {});
  }, []);

  // تحميل أول مرة + تحديث كل 30 ثانية (polling بسيط بدل WebSockets)
  useEffect(() => {
    load();
    const id = setInterval(load, 30000);
    return () => clearInterval(id);
  }, [load]);

  // قفل القايمة لما اليوزر يدوس برّاها
  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const markRead = async (n) => {
    if (n.is_read) return;
    try {
      await api.put(`/notifications/${n.id}/read`);
      setData((prev) => ({
        unread_count: Math.max(0, prev.unread_count - 1),
        notifications: prev.notifications.map((x) =>
          x.id === n.id ? { ...x, is_read: true } : x
        ),
      }));
    } catch {}
  };

  return (
    <div className="bell" ref={ref}>
      <button className="bell-btn" onClick={() => { setOpen(!open); if (!open) load(); }}>
        🔔
        {data.unread_count > 0 && <span className="bell-count">{data.unread_count}</span>}
      </button>

      {open && (
        <div className="bell-menu">
          {data.notifications.length === 0 ? (
            <p className="bell-empty">No notifications yet</p>
          ) : (
            data.notifications.map((n) => (
              <div
                key={n.id}
                className={`bell-item ${n.is_read ? "" : "unread"}`}
                onClick={() => markRead(n)}
              >
                <p>{n.message}</p>
                <small>{new Date(n.created_at).toLocaleString()}</small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}