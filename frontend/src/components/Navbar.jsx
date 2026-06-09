import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      <div className="logo">
        Debate<span>AI</span>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="nav-actions">
        <button onClick={() => navigate("/login")} className="login-btn">
          Login
        </button>

        <button onClick={() => navigate("/register")} className="register-btn">
          Register
        </button>
      </div>

    </nav>
  );
}

export default Navbar;