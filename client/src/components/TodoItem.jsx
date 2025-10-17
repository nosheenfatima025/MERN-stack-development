
import React, { useState } from "react";
import "./TodoItem.css";

function TodoItem({ todo, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(todo.title);
    const [discription, setDiscription] = useState(todo.discription || "");
    const handleSave = () => {
        onUpdate(todo._id, { title, discription });
        setIsEditing(false);
    };

    return (
        <div className="todo-item">
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <textarea
                        value={discription}
                        onChange={(e) => setDiscription(e.target.value)}
                        placeholder="Enter description"
                    />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setIsEditing(false)}>Cancel</button>
                </>
            ) : (
                <>
                    <h3>{todo.title}</h3>
                    <p>{todo.discription || "No description"}</p> {}
                    <div className="todo-actions">
                        <button onClick={() => setIsEditing(true)}>Edit</button>
                        <button onClick={() => onDelete(todo._id)}>Delete</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default TodoItem;
