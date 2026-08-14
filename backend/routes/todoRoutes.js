const express = require('express');
const Todo = require('../models/Todo');

const router = express.Router();

// Get all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Create a new todo
router.post('/', async (req, res) => {
  try {
    const { text, priority, category } = req.body;
    if (!text) {
      return res.status(400).json({ message: 'Text is required' });
    }
    const newTodo = new Todo({ text, priority: priority || 'medium', category: category || 'General' });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Update a todo (toggle completed or edit fields)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { completed, text, priority, category } = req.body;
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { ...(completed !== undefined && { completed }), ...(text && { text }), ...(priority && { priority }), ...(category && { category }) },
      { new: true }
    );
    if (!updatedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Delete a todo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTodo = await Todo.findByIdAndDelete(id);
    if (!deletedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
