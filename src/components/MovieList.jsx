import React from "react";
import MovieCard from "./MovieCard.jsx";

export default function MovieList({ movies }) {
    if (!movies.length) {
        return (
            <div className="panel">
                <div className="placeholder">No movies match your filters.</div>
            </div>
        );
    }
    return (
        <div className="grid">
            {movies.map((m) => (
                <MovieCard key={m.id} movie={m} />
            ))}
        </div>
    );
}
