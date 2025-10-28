import React from "react";

export default function FilterBar({ filter, setFilter }) {
    return (
        <div className="filter-bar">
            <input
                type="text"
                placeholder="Пошук..."
                value={filter.search}
                onChange={(e) => setFilter({ ...filter, search: e.target.value })}
            />
            <select value={filter.period} onChange={(e) => setFilter({ ...filter, period: e.target.value })}>
                <option value="all">Усі</option>
                <option value="day">На день</option>
                <option value="week">На тиждень</option>
                <option value="month">На місяць</option>
            </select>
            <input
                type="text"
                placeholder="Тег"
                value={filter.tag}
                onChange={(e) => setFilter({ ...filter, tag: e.target.value })}
            />
            <select
                value={filter.priority}
                onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
            >
                <option value="">Будь-який пріоритет</option>
                <option value="Низький">Низький</option>
                <option value="Середній">Середній</option>
                <option value="Високий">Високий</option>
            </select>
        </div>
    );
}
