// server/routes/students.js
const express = require("express");
const Student = require("../models/Student");
const router = express.Router();
// READ: GET /api/students
router.get("/", async (req, res) => {
  res.json(await Student.find().sort({ createdAt: -1 }));
});
// CREATE: POST /api/students
router.post("/", async (req, res) => {
  const { name, email, course } = req.body ?? {};
  const student = await Student.create({ name, email, course });
  res.status(201).json(student);
});
// UPDATE: PUT /api/students/:id
router.put("/:id", async (req, res) => {
  const { name, email, course } = req.body ?? {};
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  student.set({ name, email, course });
  await student.save(); // save() checks the rules of the model
  res.json(student);
});
// DELETE: DELETE /api/students/:id
router.delete("/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.sendStatus(204);
});
module.exports = router;