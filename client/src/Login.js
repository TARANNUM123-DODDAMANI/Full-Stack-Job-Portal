import { useState } from "react";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    const userData = {
      email,
      password
    };

    try {

      const res = await axios.post(
        "http://localhost:5000/login",
        userData
      );

      alert(res.data.message);

    }

    catch (error) {

      alert("Login Failed");

    }

  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow p-4">

            <h1 className="text-center mb-4">
              Login
            </h1>

            <input
              type="email"
              placeholder="Enter Email"
              className="form-control mb-3"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter Password"
              className="form-control mb-3"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-primary w-100"
              onClick={handleLogin}
            >
              Login
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Login;