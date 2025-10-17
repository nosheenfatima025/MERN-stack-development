const Todo = require("../models/Todo");

// Get all todos
const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(todos);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// Create todo
const createTodo = async (req, res) => {
    try {
        const { title, discription, duedate } = req.body;
        if (!title)
            return res.status(401).json({ message: "Title required!" });

        const todo = await Todo.create({
            user: req.user.id,
            title,
            discription,
            duedate,
        });

        res.status(201).json(todo);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// Update todo
const updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo)
            return res.status(400).json({ message: "Todo not found" });

        if (todo.user.toString() != req.user.id)
            return res.status(403).json({ message: "Not authorized" });

        const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// Delete todo
const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo)
            return res.status(400).json({ message: "Todo not found" });

        if (todo.user.toString() != req.user.id)
            return res.status(403).json({ message: "Not authorized" });

        await Todo.deleteOne({ _id: req.params.id });
        res.json({ message: "Todo deleted!" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
