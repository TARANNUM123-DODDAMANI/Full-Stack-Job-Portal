const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({

    name: String,

    email: String,

    phone: String,

    resume: String,

    skills: String

});

const ApplicationModel = mongoose.model(
    "applications",
    ApplicationSchema
);

module.exports = ApplicationModel;