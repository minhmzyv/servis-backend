const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB qoşulma
mongoose.connect("mongodb://127.0.0.1:27017/servisDB")
  .then(() => console.log("DB qoşuldu"))
  .catch(err => console.log(err));

// Schema
const MessageSchema = new mongoose.Schema({
  name: String,
  message: String,
});

const Message = mongoose.model("Message", MessageSchema);

// POST
app.post("/contact", async (req, res) => {
  const { name, message } = req.body;

  const newMsg = new Message({ name, message });
  await newMsg.save();

  res.json({ success: true });
});

// GET (admin üçün)
app.get("/messages", async (req, res) => {
  const data = await Message.find();
  res.json(data);
});

app.listen(5000, () => console.log("Server işləyir 5000"));