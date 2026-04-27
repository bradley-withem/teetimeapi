const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate, authorize } = require("../middleware/auth");

router.post("/", authenticate, authorize("ADMIN"), async (req, res) => {
  const teeTime = await prisma.teeTime.create({ data: req.body });
  res.status(201).json(teeTime);
});

router.get("/:courseId", async (req, res) => {
  const times = await prisma.teeTime.findMany({
    where: { courseId: Number(req.params.courseId) }
  });
  res.json(times);
});

module.exports = router;