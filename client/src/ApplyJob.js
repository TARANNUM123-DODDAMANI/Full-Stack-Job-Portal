import { useState } from "react";
import axios from "axios";

function ApplyJob() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [resume, setResume] = useState("");
    const [skills, setSkills] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        axios.post("http://localhost:5000/apply-job", {

            name,
            email,
            phone,
            resume,
            skills

        })

        .then((result) => {

            alert("Application Submitted Successfully");

            console.log(result);

        })

        .catch((err) => console.log(err));

    };

    return (

        <div className="container mt-5">

            <div className="card p-5 shadow">

                <h1 className="text-center mb-4">
                    Apply Job
                </h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Enter Full Name"
                        className="form-control mb-4"
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="form-control mb-4"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Enter Phone Number"
                        className="form-control mb-4"
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Enter Resume Link"
                        className="form-control mb-4"
                        onChange={(e) => setResume(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Enter Skills"
                        className="form-control mb-4"
                        onChange={(e) => setSkills(e.target.value)}
                    />

                    <button className="btn btn-primary w-100">
                        Submit Application
                    </button>

                </form>

            </div>

        </div>

    );

}

export default ApplyJob;