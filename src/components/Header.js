import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="logo" aria-label="Little Lemon home">
        <span className="logo-mark">🍋</span>
        <span>Little Lemon</span>
      </Link>
      <nav aria-label="Main navigation">
        <ul className="nav-list">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/booking">Book a table</NavLink></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
