import React from "react";
import { Link } from "react-router-dom";
import RatingStars from "./RatingStars.jsx";

export default function MovieCard({ movie }) {
    const { id, title, description, posterURL, rating } = movie;
    const hasPoster =
        posterURL && typeof posterURL === "string" && posterURL.startsWith("http");

    return (
        <Link to={`/movie/${id}`} className="card panel" style={{ textDecoration: "none", color: "inherit" }}>
            {hasPoster ? (
                <img src={posterURL} alt={`${title} poster`} loading="lazy" />
            ) : (
                <div className="placeholder">No poster</div>
            )}
            <div className="meta">
                <h3>{title}</h3>
                <RatingStars value={rating} />
            </div>
            <p>{description}</p>
        </Link>
    );
}
