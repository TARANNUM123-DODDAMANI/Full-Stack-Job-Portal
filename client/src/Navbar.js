import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      <div className="container-fluid">

        <Link className="navbar-brand fw-bold fs-2" to="/">
          Job Portal
        </Link>

        <div>

          <Link
            className="btn btn-outline-light mx-2"
            to="/"
          >
            Home
          </Link>

          <Link
            className="btn btn-outline-light mx-2"
            to="/login"
          >
            Login
          </Link>

          <Link
            className="btn btn-warning"
            to="/register"
          >
            Register
          </Link>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;