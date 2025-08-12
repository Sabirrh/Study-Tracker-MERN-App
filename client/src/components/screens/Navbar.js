import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import classes from "../styles/Navbar.module.css"; // Adjust the path as necessary

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); 

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleMenu = () => { 
setMenuOpen((prev) => !prev);
  }

  return (
    <nav className={classes.navbar}>
      <h2 className={classes.title}>Study Tracker</h2>
      {/* //Hamburger */}
       <div className={classes.menuIcon} onClick={toggleMenu}>
       &#9776;
       </div>
      <div className={`${classes.links} ${menuOpen ? classes.active : ""}`}>
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign up</Link>
          </>
        )}
        {user && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/timer">Timer</Link>
            <Link to="/goals">Goals</Link>
            <Link to="/progress">Progress</Link>
            <Link to="/settings">Settings</Link>
            <Link to="/profile" >Profile</Link>

            <button onClick={handleLogout} className={classes.logoutBtn}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
