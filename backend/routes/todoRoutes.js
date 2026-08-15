const express = require('express');
const mongoose = require('mongoose');
const Todo = require('../models/Todo');

const router = express.Router();

// GET all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });

    res.status(200).json(todos);
  } catch (error) {
    console.error('Get todos error:', error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
});

// GET single todo
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid todo ID',
      });
    }

    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        message: 'Todo not found',
      });
    }

    res.status(200).json(todo);
  } catch (error) {
    console.error('Get single todo error:', error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
});

// CREATE new todo
router.post('/', async (req, res) => {
  try {
    const { text, priority, category } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: 'Text is required',
      });
    }

    const newTodo = new Todo({
      text: text.trim(),
      priority: priority || 'medium',
      category: category || 'General',
    });

    const savedTodo = await newTodo.save();

    res.status(201).json(savedTodo);
  } catch (error) {
    console.error('Create todo error:', error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
});

// UPDATE todo
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { completed, text, priority, category } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid todo ID',
      });
    }

    const updateData = {};

    if (completed !== undefined) {
      updateData.completed = completed;
    }

    if (text !== undefined) {
      if (!text.trim()) {
        return res.status(400).json({
          message: 'Text cannot be empty',
        });
      }

      updateData.text = text.trim();
    }

    if (priority !== undefined) {
      updateData.priority = priority;
    }

    if (category !== undefined) {
      updateData.category = category;
    }

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTodo) {
      return res.status(404).json({
        message: 'Todo not found',
      });
    }

    res.status(200).json(updatedTodo);
  } catch (error) {
    console.error('Update todo error:', error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
});

// DELETE todo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid todo ID',
      });
    }

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({
        message: 'Todo not found',
      });
    }

    res.status(200).json({
      message: 'Todo deleted successfully',
    });
  } catch (error) {
    console.error('Delete todo error:', error);

    res.status(500).json({
      message: 'Server Error',
    });
  }
});

module.exports = router;