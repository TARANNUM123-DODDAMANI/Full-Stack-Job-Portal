import { useState } from "react";
import axios from "axios";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    const userData = {
      name,
      email,
      password
    };

    try {

      const res = await axios.post(
        "http://localhost:5000/register",
        userData
      );

      alert(res.data.message);

    }

    catch (error) {

      alert("Registration Failed");

    }

  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow p-4">

            <h1 className="text-center mb-4">
              Register
            </h1>

            <input
              type="text"
              placeholder="Enter Name"
              className="form-control mb-3"
              onChange={(e) => setName(e.target.value)}
            />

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
              onClick={handleRegister}
            >
              Register
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Register;