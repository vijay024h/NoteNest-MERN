import express from "express";
import mongoose from "mongoose";
import Note from "../models/Note.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect); // Every route below requires a valid login token.

router.get("/", async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.userId }).sort({ pinned: -1, updatedAt: -1 });
    res.json({ notes });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    const content = typeof req.body.content === "string" ? req.body.content : "";

    if (!title) {
      return res.status(400).json({ message: "A note title is required." });
    }

    const note = await Note.create({ title, content, user: req.userId });
    res.status(201).json({ note, message: "Note created." });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Note not found." });
    }

    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    const content = typeof req.body.content === "string" ? req.body.content : "";
    if (!title) {
      return res.status(400).json({ message: "A note title is required." });
    }

    // The user filter prevents one account from editing another account's note.
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { $set: { title, content } },
      { new: true, runValidators: true }
    );

    if (!note) return res.status(404).json({ message: "Note not found." });
    res.json({ note, message: "Note updated." });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/pin", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Note not found." });
    }

    const note = await Note.findOne({ _id: req.params.id, user: req.userId });
    if (!note) return res.status(404).json({ message: "Note not found." });

    note.pinned = !note.pinned;
    await note.save();
    res.json({ note, message: note.pinned ? "Note pinned." : "Note unpinned." });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Note not found." });
    }

    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!note) return res.status(404).json({ message: "Note not found." });

    res.json({ message: "Note deleted." });
  } catch (error) {
    next(error);
  }
});

export default router;
