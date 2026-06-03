import { useEffect, useState } from "react";
import axios from "axios";

function Applications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {

        axios.get("http://localhost:5000/applications")

        .then((result) => {

            setApplications(result.data);

        })

        .catch((err) => {

            console.log(err);

        });

    }, []);

    return (

        <div className="container mt-5">

            <h1 className="text-center mb-5">
                Applications Dashboard
            </h1>

            <div className="row">

                {applications.map((application) => (

                    <div className="col-md-4 mb-4">

                        <div className="card p-4 shadow">

                            <h3>{application.name}</h3>

                            <p>
                                <b>Email:</b> {application.email}
                            </p>

                            <p>
                                <b>Phone:</b> {application.phone}
                            </p>

                            <p>
                                <b>Skills:</b> {application.skills}
                            </p>

                            <a
                                href={application.resume}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary"
                            >
                                View Resume
                            </a>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Applications;