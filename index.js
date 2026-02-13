require("dotenv").config();
const Feedback = require("./Feedback");

const express = require("express");
const mongoose = require("mongoose");   // 🔹 MISSING LINE
const app = express();

// middleware
app.use(express.json());

// basic route
app.get("/", (req, res) => {
  res.send("Server is running successfully");
});

app.get("/test", (req, res) => {
  res.json({
    message: "API working",
    status: "success"
  });
});
app.post("/feedback", async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();

    res.status(201).json({
      message: "Feedback saved successfully",
      data: feedback
    });
  } catch (error) {
    res.status(400).json({
      message: "Error saving feedback",
      error: error.message
    });
  }
});

// database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.log(err));

// start server
app.listen(5000, () => {
  console.log("Server started on port 5000");
});
