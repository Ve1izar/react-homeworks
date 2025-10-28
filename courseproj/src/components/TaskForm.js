import React, { useState } from "react";

export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [priority, setPriority] = useState("Середній");
    const [tags, setTags] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return alert("Введіть назву справи!");
        const newTask = {
            id: Date.now(),
            title,
            description,
            date,
            priority,
            tags: tags.split(",").map((t) => t.trim())
        };
        onAdd(newTask);
        setTitle("");
        setDescription("");
        setDate("");
        setTags("");
        setPriority("Середній");
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Назва справи" value={title} onChange={(e) => setTitle(e.target.value)} />
            <textarea placeholder="Опис" value={description} onChange={(e) => setDescription(e.target.value)} />
            <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
            <input type="text" placeholder="Теги (через кому)" value={tags} onChange={(e) => setTags(e.target.value)} />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option>Низький</option>
                <option>Середній</option>
                <option>Високий</option>
            </select>
            <button type="submit">Додати</button>
        </form>
    );
}
