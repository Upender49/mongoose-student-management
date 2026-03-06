const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); // Imported mongoose instead of mongodb

const app = express();
app.use(express.json());
app.use(cors());

// 1. Connect to MongoDB using Mongoose
mongoose.connect("mongodb://127.0.0.1:27017/clgdb")
  .then(() => console.log("Connected to MongoDB via Mongoose"))
  .catch((err) => console.error("MongoDB connection error:", err));

// 2. Define a Schema and Model for your Students
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  section: String,
  admissionDate: String
});

const Student = mongoose.model("Student", studentSchema);

// 3. Routes

// READ (GET)
app.get("/api/users", async (req, res) => {
  try {
    const data = await Student.find(); // Mongoose method to get all documents
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

// CREATE (POST)
app.post("/api/users", async (req, res) => {
  try {
    console.log(req.body);
    const newStudent = await Student.create(req.body); // Mongoose method to insert
    res.status(200).json(newStudent);
  } catch (error) {
    res.status(500).json({ message: "Error saving student" });
  }
});

// DELETE
app.delete("/api/users/:id", async (req, res) => {
  try {
    const userid = req.params.id;
    // Mongoose automatically converts the string ID to an ObjectId!
    const result = await Student.findByIdAndDelete(userid); 

    if (result) {
      res.status(200).json({ message: "success" });
    } else {
      res.status(404).json({ message: "failed - student not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting student" });
  }
});

// UPDATE (PUT)
app.put("/api/users/:id", async (req, res) => {
  try {
    const userid = req.params.id;
    console.log("Updating:", userid, req.body);

    // findByIdAndUpdate automatically handles the ObjectId and the $set operator
    // { new: true } tells Mongoose to return the updated document
    const result = await Student.findByIdAndUpdate(userid, req.body, { new: true });

    if (!result) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ message: "Student updated successfully", data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating student" });
  }
});

// Start Server
app.listen(2000, () => console.log("Started on port 2000"));