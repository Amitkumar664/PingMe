import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <h4 className="text-white">PingMe 💬</h4>

      <div>
        <Link className="btn btn-light mx-2" to="/">Home</Link>
        <Link className="btn btn-light mx-2" to="/login">Login</Link>
        <Link className="btn btn-light mx-2" to="/register">Register</Link>
        <Link className="btn btn-success mx-2" to="/chat">Chat</Link>
      </div>
    </nav>
  );
}

export default Navbar;