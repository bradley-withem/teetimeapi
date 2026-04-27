const router = require("express").Router();
const prisma = require("../utils/prisma");
const { authenticate } = require("../middleware/auth");

router.post("/", authenticate, async (req, res) => {
  const { teeTimeId, players } = req.body;

  const teeTime = await prisma.teeTime.findUnique({
    where: { id: teeTimeId }
  });

  if (teeTime.availableSlots < players) {
    return res.status(400).json({ message: "Not enough slots" });
  }

  const booking = await prisma.booking.create({
    data: {
      userId: req.user.id,
      teeTimeId,
      players,
      totalPrice: players * teeTime.price
    }
  });

  await prisma.teeTime.update({
    where: { id: teeTimeId },
    data: { availableSlots: teeTime.availableSlots - players }
  });

  res.status(201).json(booking);
});

module.exports = router;