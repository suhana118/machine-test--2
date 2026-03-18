const router = require("express").Router();

const Student = require("./studentModel");
const Course = require("./courseModel");


// add student
router.post("/addStudent", async (req, res) => {

  const s = await Student.create(req.body);

  res.json(s);
});


// get students
router.get("/students", async (req, res) => {

  res.json(await Student.find());
});


// add course
router.post("/addCourse", async (req, res) => {

  const c = await Course.create(req.body);
    
  res.json(c);
});


// complete task
router.patch("/complete", async (req, res) => {

  const { id } = req.body;

  const s = await Student.findById(id);

  s.points += 10;

  if (s.points >= 50) {
    s.level += 1;
  }

  await s.save();

  res.json(s);
});

module.exports = router;