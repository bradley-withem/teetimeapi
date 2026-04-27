const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate, authorize } = require("../middleware/auth");

router.get("/", async (req, res) => {
  const courses = await prisma.course.findMany();
  res.json(courses);
});

router.post("/", authenticate, authorize("ADMIN"), async (req, res) => {
  const course = await prisma.course.create({ data: req.body });
  res.status(201).json(course);
});

module.exports = router;