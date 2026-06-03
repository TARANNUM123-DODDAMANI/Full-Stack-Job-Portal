import { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        axios.get("http://localhost:5000/jobs")

        .then((res) => {

            console.log(res.data);

            setJobs(res.data);

        })

        .catch((err) => {

            console.log(err);

        });

    }, []);

    return (

        <div className="container mt-5">

            <h1 className="text-center mb-5">
                Available Jobs
            </h1>


            <div className="mb-4">

             <input
        type="text"
        placeholder="Search Jobs..."
        className="form-control"
        onChange={(e) => setSearch(e.target.value)}
         />

        </div>

            <div className="row">

                {

                    jobs
.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
)
.map((job, index) => (

                        <div className="col-md-4 mb-4" key={index}>

                            <div className="card shadow p-3">

                                <h3>{job.title}</h3>

                                <h5>{job.company}</h5>

                                <p>Salary: {job.salary}</p>

                                <p>Location: {job.location}</p>

                               <a href="/apply-job" className="btn btn-primary w-100">
                                Apply Now
                                </a>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default Jobs;