const mongoose = require("./db");

const Course = mongoose.model(
  "Course",
  {
    name: String,
    tasks: Array,
  }
);

module.exports = Course;