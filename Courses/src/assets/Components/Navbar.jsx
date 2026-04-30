import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="text-white text-decoration-none">
        📚 LMS System
      </Link>
    </nav>
  );
}

export default Navbar;