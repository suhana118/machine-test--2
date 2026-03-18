const mongoose = require("./db");

const Student = mongoose.model(
  "Student",
  {
    name: String,
    email: String,
    level: { type: Number, default: 1 },
    points: { type: Number, default: 0 },
  }
);

module.exports = Student;