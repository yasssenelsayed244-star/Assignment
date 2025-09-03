const express = require("express");
const Note = require("../models/Note");
const auth = require("../middleware/auth");

const router = express.Router();

// Create a note - POST /notes
router.post("/", auth, async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = new Note({
      title,
      content,
      userId: req.userIds,
    });

    await note.save();
    res.status(201).json({
      message: "Note created successfully",
      note,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update a note by ID - PATCH /notes/:noteId
router.patch("/:noteId", auth, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.noteId,
      userId: req.userId,
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found or unauthorized" });
    }

    Object.assign(note, req.body);
    await note.save();

    res.json({
      message: "Note updated successfully",
      note,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Replace entire note - PUT /notes/replace/:noteId
router.put("/replace/:noteId", auth, async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await Note.findOneAndReplace(
      { _id: req.params.noteId, userId: req.userId },
      { title, content, userId: req.userId },
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({ error: "Note not found or unauthorized" });
    }

    res.json({
      message: "Note replaced successfully",
      note,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update all notes title for user - PATCH /notes/all
router.patch("/all", auth, async (req, res) => {
  try {
    const { title } = req.body;

    const result = await Note.updateMany({ userId: req.userId }, { title });

    res.json({
      message: "All notes titles updated successfully",
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a note by ID - DELETE /notes/:noteId
router.delete("/:noteId", auth, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.noteId,
      userId: req.userId,
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found or unauthorized" });
    }

    res.json({
      message: "Note deleted successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get paginated and sorted notes - GET /notes/paginate-sort
router.get("/paginate-sort", auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const notes = await Note.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Note.countDocuments({ userId: req.userId });

    res.json({
      notes,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalNotes: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get note by content - GET /notes/note-by-content (لازم يبقى قبل /:id)
router.get("/note-by-content", auth, async (req, res) => {
  try {
    const { content } = req.query;

    const notes = await Note.find({
      userId: req.userId,
      content: { $regex: content, $options: "i" },
    });

    res.json({ notes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get notes with user info - GET /notes/note-with-user
router.get("/note-with-user", auth, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.userId })
      .select("title userId createdAt")
      .populate("userId", "email");

    res.json({ notes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Aggregate notes with user info and search - GET /notes/aggregate
router.get("/aggregate", auth, async (req, res) => {
  try {
    const { title } = req.query;

    const matchStage = { userId: req.userId };
    if (title) {
      matchStage.title = { $regex: title, $options: "i" };
    }

    const notes = await Note.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          updatedAt: 1,
          "user.name": 1,
          "user.email": 1,
        },
      },
    ]);

    res.json({ notes });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a note by ID - DELETE /notes/:noteId
router.delete("/:noteId", auth, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.noteId,
      userId: req.userId,
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found or unauthorized" });
    }

    res.json({
      message: "Note deleted successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get paginated and sorted notes - GET /notes/paginate-sort
router.get("/paginate-sort", auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const notes = await Note.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Note.countDocuments({ userId: req.userId });

    res.json({
      notes,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalNotes: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get note by content - GET /notes/note-by-content (لازم يبقى قبل /:id)
router.get("/note-by-content", auth, async (req, res) => {
  try {
    const { content } = req.query;

    const notes = await Note.find({
      userId: req.userId,
      content: { $regex: content, $options: "i" },
    });

    res.json({ notes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get notes with user info - GET /notes/note-with-user
router.get("/note-with-user", auth, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.userId })
      .select("title userId createdAt")
      .populate("userId", "email");

    res.json({ notes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Aggregate notes with user info and search - GET /notes/aggregate
router.get("/aggregate", auth, async (req, res) => {
  try {
    const { title } = req.query;

    const matchStage = { userId: req.userId };
    if (title) {
      matchStage.title = { $regex: title, $options: "i" };
    }

    const notes = await Note.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          updatedAt: 1,
          "user.name": 1,
          "user.email": 1,
        },
      },
    ]);

    res.json({ notes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get note by ID - GET /notes/:id (لازم يبقى في الآخر)
router.get("/:id", auth, async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, userId: req.userId });

    if (!note) {
      return res.status(404).json({ error: "Note not found or unauthorized" });
    }

    res.json({ note });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete all notes for user - DELETE /notes
router.delete("/", auth, async (req, res) => {
  try {
    const result = await Note.deleteMany({ userId: req.userId });

    res.json({
      message: "All notes deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
