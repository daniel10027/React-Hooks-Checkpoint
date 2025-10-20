import React from "react";
import RatingStars from "./RatingStars.jsx";

export default function MovieCard({ movie }) {
    const { title, description, posterURL, rating } = movie;
    const hasPoster =
        posterURL && typeof posterURL === "string" && posterURL.startsWith("http");

    return (
        <article className="card panel">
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
        </article>
    );
}
