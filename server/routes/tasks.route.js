// server/routes/tasks.route.js
const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth.middleware'); // your auth middleware
const Task = require('../models/task.model');          // your Task model

// GET /api/tasks
// Return all tasks for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    return res.json(tasks);
  } catch (err) {
    console.error('GET /api/tasks error:', err.message);
    return res.status(500).json({ msg: 'Server error' });
  }
});

// POST /api/tasks
// Create a new task for logged-in user
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ msg: 'Title is required' });
    }

    const task = await Task.create({
      user: req.user.id,
      title: title.trim(),
      description: (description || '').trim(),
      dueDate: dueDate || null
    });

    return res.status(201).json(task);
  } catch (err) {
    console.error('POST /api/tasks error:', err.message);
    return res.status(500).json({ msg: 'Server error' });
  }
});

// PUT (atomic)
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = {};
    const { title, description, dueDate, completed } = req.body;

    if (title !== undefined) updates.title = title.trim();
    if (description !== undefined) updates.description = description.trim();
    if (dueDate !== undefined) updates.dueDate = dueDate || null;
    if (completed !== undefined) updates.completed = !!completed;

    // query includes user to ensure ownership
    const updated = await Task.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { $set: updates },
      { new: true } // return updated document
    );

    if (!updated) {
      // either task not found or not owner
      // we can check if task exists for clearer message (optional)
      const exists = await Task.findById(id);
      if (!exists) return res.status(404).json({ msg: 'Task not found' });
      return res.status(403).json({ msg: 'Not authorized' });
    }

    return res.json(updated);
  } catch (err) {
    console.error('PUT /api/tasks/:id error:', err.message);
    return res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE (atomic)
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Task.findOneAndDelete({ _id: id, user: req.user.id });
    if (!deleted) {
      const exists = await Task.findById(id);
      if (!exists) return res.status(404).json({ msg: 'Task not found' });
      return res.status(403).json({ msg: 'Not authorized' });
    }

    return res.json({ msg: 'Task deleted', id });
  } catch (err) {
    console.error('DELETE /api/tasks/:id error:', err.message);
    return res.status(500).json({ msg: 'Server error' });
  }
});


module.exports = router;
