import React, { useId } from "react";

export default function Filter({ filters, onChange }) {
    const titleId = useId();
    const ratingId = useId();

    return (
        <div className="panel filter">
            <input
                id={titleId}
                className="input"
                placeholder="Search by title…"
                value={filters.title}
                onChange={(e) => onChange({ ...filters, title: e.target.value })}
            />

            <select
                id={ratingId}
                className="select"
                value={filters.rating}
                onChange={(e) => onChange({ ...filters, rating: Number(e.target.value) })}
            >
                <option value={0}>Rating ≥ 0</option>
                <option value={1}>Rating ≥ 1</option>
                <option value={2}>Rating ≥ 2</option>
                <option value={3}>Rating ≥ 3</option>
                <option value={4}>Rating ≥ 4</option>
                <option value={5}>Rating = 5</option>
            </select>
        </div>
    );
}
