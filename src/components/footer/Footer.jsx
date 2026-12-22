
import { Link } from "react-router-dom";
import "./footer.css";

export default function Footer() {

  const pages = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Contact", path: "/contact" },
    { name: "Delivery", path: "/delivery" },
  ];

  const utilityPages = [
    { name: "Start Here", path: "/" },
    { name: "Styleguide", path: "/" },
    { name: "Licenses", path: "/" },
    { name: "Changelog", path: "/" },
  ];

  const instagramImages = [
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624",
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    "https://images.unsplash.com/photo-1528207776546-365bb710ee93",
  ];

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo and Description */}
        <div className="footer-about">

          <Link to="/" className="footer-logo">
            <span className="logo-icon">🍜</span>
            <span>Bistro Bliss</span>
          </Link>

          <p>
            In the new era of technology we look a
            bit in the future with certainty and pride
            to our company and.
          </p>

          <div className="footer-social">

            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              𝕏
            </a>

            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              f
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              ◎
            </a>

            <a href="https://github.com" target="_blank" rel="noreferrer">
              ◉
            </a>

          </div>

        </div>

        {/* Pages */}
        <div className="footer-links">

          <h4>Pages</h4>

          <ul>
            {pages.map((page, index) => (
              <li key={index}>
                <Link to={page.path}>
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>

        </div>

        {/* Utility Pages */}
        <div className="footer-links">

          <h4>Utility Pages</h4>

          <ul>
            {utilityPages.map((page, index) => (
              <li key={index}>
                <Link to={page.path}>
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>

        </div>

        {/* Instagram Gallery */}
        <div className="footer-instagram">

          <h4>Follow Us On Instagram</h4>

          <div className="instagram-grid">

            {instagramImages.map((image, index) => (
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                key={index}
              >
                <img
                  src={`${image}?auto=format&fit=crop&w=400&q=80`}
                  alt={`Restaurant food ${index + 1}`}
                />
              </a>
            ))}

          </div>

        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          Copyright © {new Date().getFullYear()} Bistro Bliss.
          All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}
