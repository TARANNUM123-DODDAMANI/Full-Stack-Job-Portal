const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({

    title: String,

    company: String,

    salary: String,

    location: String

});

const JobModel = mongoose.model(
    "jobs",
    JobSchema
);

module.exports = JobModel;