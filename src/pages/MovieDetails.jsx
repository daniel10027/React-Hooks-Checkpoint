import React from "react";
import { Link, useParams } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import { initialMovies } from "../data/seed";
import RatingStars from "../components/RatingStars";

export default function MovieDetails() {
    const { id } = useParams();
    const [movies] = useLocalStorage("movies", initialMovies);
    const movie = movies.find((m) => m.id === id);

    if (!movie) {
        return (
            <div className="container">
                <h2>Movie not found</h2>
                <Link className="btn secondary" to="/">← Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="details panel">
                <div className="details-media">
                    {movie.posterURL ? (
                        <img
                            src={movie.posterURL}
                            alt={`${movie.title} poster`}
                            loading="lazy"
                            style={{ width: "100%", borderRadius: 12 }}
                        />
                    ) : (
                        <div className="placeholder">No poster</div>
                    )}
                </div>

                <div className="details-content">
                    <h1 style={{ marginTop: 0 }}>{movie.title}</h1>
                    <div style={{ marginBottom: 12 }}>
                        <RatingStars value={movie.rating} />
                    </div>
                    <p style={{ lineHeight: 1.6 }}>{movie.description}</p>

                    {movie.trailerURL && (
                        <div className="video-wrapper">
                            <iframe
                                src={movie.trailerURL}
                                title={`${movie.title} trailer`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    )}

                    <div style={{ marginTop: 16 }}>
                        <Link className="btn secondary" to="/">← Back to Home</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
