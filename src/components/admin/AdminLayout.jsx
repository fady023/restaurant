import { NavLink, Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./admin.css";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <h2>Bistro Admin</h2>
        <p className="admin-user">{user.name}</p>

        <nav>
  
          <NavLink to="/admin" end>Bookings</NavLink>
          <NavLink to="/admin/users">Users</NavLink>
          <NavLink to="/admin/menu">Menu</NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/">← Back to website</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}