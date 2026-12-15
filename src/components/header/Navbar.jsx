import React, { useState } from "react";
import "./header.css";
import { NavLink, Link, useNavigate } from "react-router-dom";
import webicon from "../../imgs/web-icon.png";
import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../NotificationBell";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="container nav-content">
        <div className="logo">
          <span className="logo-icon"><img src={webicon} alt="" /></span>
          <span className="logo-text">Bistro Bliss</span>
        </div>

        <ul className="nav-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/menu">Menu</NavLink></li>
          <li><NavLink to="/book">Book A Table</NavLink></li>
          <li><NavLink to="/contact">Contact Us</NavLink></li>
          <li><NavLink to="/blog">Blog</NavLink></li>
        </ul>

        <div className="nav-auth">
          {!user ? (
            <>
              <Link to="/login" className="btn-outline">Login</Link>
              <Link to="/register" className="btn-outline">Register</Link>
            </>
          ) : (
            <>
              <NotificationBell />
              <div className="user-menu">
                <button className="user-btn" onClick={() => setOpen(!open)}>
                  {user.name} ▾
                </button>
                {open && (
                  <div className="user-dropdown" onClick={() => setOpen(false)}>
                    <Link to="/profile">Profile</Link>
                    <Link to="/my-bookings">My Bookings</Link>
                    {isAdmin && <Link to="/admin">Admin Panel</Link>}
                    <button onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;