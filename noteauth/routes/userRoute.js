const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const {register,login}=require("../controller/user.controller");

router.post('/register',register);
router.post('/login',login);
router.get("/", async (req, res, next) => {
  try {
    const notes = await Note.find();
    res.status(200).json({ notes, message: "Here are all your notes" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/:id", async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) res.status(404).json({ message: "NOT FOUND" });
    else {
      res.status(200).json({
        message: `here is your note with id -> ${req.params.id}`,
        note,
      });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/search", async (req, res, next) => {
  try {
    const notes = await Note.find({ title: req.query.title });
    if (notes.length===0) {
      res.status(404).json({ message: "NOT FOUND" });
    } else res.status(200).json({ message: "Your Note", notes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res, next) => {
  try {
    const note = await Note.create(req.body);
    res.status(201).json({
      note,
      message: "Note Created",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!note) {
      res.status(404).json({ message: "NOT FOUND" });
    } else {
      res.status(200).json({ message: "NOTE UPDATED!", note });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/:id", async(req, res, next) => {
   try {
    const note = await Note.findByIdAndDelete(req.params.id);
    const notes=await Note.find();
    if (!note) {
      res.status(404).json({ message: "NOT FOUND" });
    } else {
      res.status(200).json({ note, message: `NOTE Deleted!`,notes });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;

