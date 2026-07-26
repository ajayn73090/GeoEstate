import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="green">GE</span>
        <span className="globe">🌍</span>
        <span className="green">EST</span>
        <span className="roof">△    </span>
        <span className="green">TE</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Login</li>
        <li>Register</li>
      </ul>
    </nav>
  );
}

export default Navbar;