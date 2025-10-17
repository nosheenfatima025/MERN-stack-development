import React, { useState, useEffect } from "react";
import TodoItem from "./TodoItem";
import "./TodoList.css";
import api from "../utils/api";

function TodoList() {
    const [todos, setTodos] = useState([]);
    const [newTitle, setNewTitle] = useState("");
    const [newDesc, setNewDesc] = useState("");

    // Fetch all todos
    const fetchTodos = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await api.get("/todos", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setTodos(res.data);
        } catch (err) {
            console.error("Error fetching todos:", err);
        }
    };

    // Add a new todo
    const addTodo = async () => {
        if (!newTitle) {
            alert("Title is required!");
            return;
        }

        try {
            const token = localStorage.getItem("token");
            await api.post(
                "/todos",
                {
                    title: newTitle,
                    discription: newDesc,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setNewTitle("");
            setNewDesc("");
            fetchTodos();
        } catch (err) {
            console.error("Error adding todo:", err);
            alert("Failed to add todo");
        }
    };

    // Delete a todo
    const deleteTodo = async (id) => {
        try {
            const token = localStorage.getItem("token");
            await api.delete(`/todos/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchTodos();
        } catch (err) {
            console.error("Error deleting todo:", err);
        }
    };

    // Update a todo (completed, title, or description)
    const updateTodo = async (id, updatedData) => {
        try {
            const token = localStorage.getItem("token");
            await api.put(`/todos/${id}`, updatedData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchTodos();
        } catch (err) {
            console.error("Error updating todo:", err);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    return (
        <div className="todo-container">
            <h2>Your Todo List</h2>

            <div className="add-todo">
                <input
                    type="text"
                    placeholder="Enter title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Enter description"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                />
                <button onClick={addTodo}>Add</button>
            </div>

            <div className="todo-list">
                {todos.map((todo) => (
                    <TodoItem
                        key={todo._id}
                        todo={todo}
                        onDelete={deleteTodo}
                        onUpdate={updateTodo}
                    />
                ))}
            </div>
        </div>
    );
}

export default TodoList;

