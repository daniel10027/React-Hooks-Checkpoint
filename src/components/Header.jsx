import React from "react";

export default function Header({ onAddClick }) {
    return (
        <div className="header">
            <div className="brand">🎥 React Hooks Movie App</div>
            <button className="btn" onClick={onAddClick}>+ Add Movie</button>
        </div>
    );
}
