import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        <span className="brand-icon">🍽️</span>
        <span>Food<span className="brand-highlight">Zone</span></span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#menu">Our Menu</a>
        <a href="#about">About Us</a>
        <Link to="/admin" className="admin-nav-btn">
  Admin
</Link>
      </div>

      <a href="#menu" className="nav-button">
        Explore Food
      </a>
    </nav>
  );
}

export default Navbar;
