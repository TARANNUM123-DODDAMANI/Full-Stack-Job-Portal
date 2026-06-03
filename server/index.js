const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const UserModel = require("./models/User");
const JobModel = require("./models/Job");
const ApplicationModel = require("./models/Application");

const app = express();
mongoose.connect(
"mongodb://tarannumdoddamani_db_user:Tarannum123@ac-lnbmt0r-shard-00-00.uqccea1.mongodb.net:27017,ac-lnbmt0r-shard-00-01.uqccea1.mongodb.net:27017,ac-lnbmt0r-shard-00-02.uqccea1.mongodb.net:27017/?ssl=true&replicaSet=atlas-bxv5ml-shard-0&authSource=admin&appName=TaskManagerDB"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});

app.post("/register", async (req, res) => {

    try {

        const user = await UserModel.create(req.body);

        res.json({
            message: "User Registered Successfully",
            user
        });

    }

    catch (err) {

        console.log(err);

    }

});

app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    try {

        const user = await UserModel.findOne({ email: email });

        if (user) {

            if (user.password === password) {

                res.json({
                    message: "Login Successful"
                });

            }

            else {

                res.json({
                    message: "Password Incorrect"
                });

            }

        }

        else {

            res.json({
                message: "User Not Found"
            });

        }

    }

    catch (err) {

        console.log(err);

    }

});

app.post("/add-job", async (req, res) => {

    try {

        const job = await JobModel.create(req.body);

        res.json({
            message: "Job Added Successfully",
            job
        });

    }

    catch (err) {

        console.log(err);

    }

});

app.get("/jobs", async (req, res) => {

    try {

        const jobs = await JobModel.find();

        res.json(jobs);

    }

    catch (err) {

        console.log(err);

    }

});


app.post("/apply-job", async (req, res) => {

    try {

        const application = await ApplicationModel.create(req.body);

        res.json({
            message: "Application Submitted Successfully",
            application
        });

    }

    catch (err) {

        console.log(err);

    }

});



app.get("/applications", async (req, res) => {

    try {

        const applications = await ApplicationModel.find();

        res.json(applications);

    }

    catch (err) {

        console.log(err);

    }

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});