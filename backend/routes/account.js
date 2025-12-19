const express = require("express");
const mongoose = require("mongoose");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");
const { transferSchema } = require("../validations/transfer");


const router = express.Router();

router.get('/balance' , authMiddleware , async (req , res) => {
    const userId = req.userId;
    const user = await User.findById(userId);
    res.json({
        Balance : user.balance
    });
})

router.post("/transfer", authMiddleware, async (req, res) => {
  const validation = transferSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      message: validation.error.errors[0].message
    });
  }

  const { to, amount } = validation.data;


  if (amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const sender = await User.findById(req.userId).session(session);
    const receiver = await User.findOne({ username: to }).session(session);

    if (!sender || !receiver || sender.balance < amount) {
      throw new Error("Invalid transfer");
    }

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save({ session });
    await receiver.save({ session });

    await session.commitTransaction();
    res.json({ message: "Transfer successful" });
  } catch (error) {
    await session.abortTransaction();
    res.status(400).json({ message: "Transfer failed" });
  } finally {
    session.endSession();
  }
});



module.exports = router;