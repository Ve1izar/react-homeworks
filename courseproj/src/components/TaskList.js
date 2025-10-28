import React, { useState } from "react";

export default function TaskList({ tasks, onDelete, onEdit }) {
    const [editingTask, setEditingTask] = useState(null);
    const [editedText, setEditedText] = useState("");

    const handleEdit = (task) => {
        setEditingTask(task);
        setEditedText(task.title);
    };

    const saveEdit = () => {
        onEdit({ ...editingTask, title: editedText });
        setEditingTask(null);
    };

    return (
        <div className="task-list">
            {tasks.length === 0 ? <p>Справ немає.</p> : null}
            {tasks.map((task) => (
                <div key={task.id} className="task">
                    {editingTask?.id === task.id ? (
                        <>
                            <input
                                type="text"
                                value={editedText}
                                onChange={(e) => setEditedText(e.target.value)}
                            />
                            <button onClick={saveEdit}>💾</button>
                        </>
                    ) : (
                        <>
                            <h3>{task.title}</h3>
                            <p>{task.description}</p>
                            <p>🕒 {new Date(task.date).toLocaleString()}</p>
                            <p>🏷️ {task.tags.join(", ")}</p>
                            <p>🔥 Пріоритет: {task.priority}</p>
                            <button onClick={() => handleEdit(task)}>✏️</button>
                            <button onClick={() => onDelete(task.id)}>🗑️</button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}
