import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

/**
 * @route   
 * @desc    
 */
router.post("/", async (req, res) => {
  try {
    console.log("📦 REQ BODY:", req.body);

    const order = new Order(req.body);
    await order.save();

    console.log("✅ ORDER SAVED");
    res.status(201).json(order);
  } catch (err) {
    console.error("❌ CREATE ERROR:", err.message);
    res.status(400).json({ error: err.message });
  }
});

/**
 * @route   
 * @desc    
 */
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route   
 * @desc    
 */

router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


export default router;
