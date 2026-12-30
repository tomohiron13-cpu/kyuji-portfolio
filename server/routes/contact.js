import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Name, email, and message are required."
      });
    }

    const savedMessage = await Contact.create({
      name,
      email,
      message
    });

    res.status(201).json({
      success: true,
      message: "Your message has been sent.",
      id: savedMessage._id
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Unable to send your message."
    });
  }
});

export default router;