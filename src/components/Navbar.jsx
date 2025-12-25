import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT SIDE */}
      <div className="nav-left">
        <Link to="/" className="nav-link">BlogApp</Link>

        <Link to="/" className="nav-link">Home</Link>

        {/* Role based link (NOT inside hamburger) */}
        {user?.role === "admin" && (
          <Link to="/admin" className="nav-link">Admin</Link>
        )}

        {user?.role === "author" && (
          <Link to="/manage-posts" className="nav-link">My Posts</Link>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <div className={`links ${menuOpen ? "active" : ""}`}>
          {user ? (
            <>
              <Link to="/profile" className="profile-link">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="navbar-profile-image"
                  />
                ) : (
                  <div className="navbar-placeholder">
                    {user.username?.charAt(0)}
                  </div>
                )}
              </Link>

              <button onClick={handleLogout} className="button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="link">Login</Link>
              <Link to="/register" className="link">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
