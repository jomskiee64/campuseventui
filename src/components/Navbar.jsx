import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav">
      <h2>CampusEventUI</h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;