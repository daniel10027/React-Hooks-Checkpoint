import React, { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Filter from "./components/Filter.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovieModal from "./components/AddMovieModal.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { initialMovies } from "./data/seed.js";
import MovieDetails from "./pages/MovieDetails.jsx";
import "./App.css";

function HomePage() {
    const [movies, setMovies] = useLocalStorage("movies", initialMovies);
    const [filters, setFilters] = useState({ title: "", rating: 0 });
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredMovies = useMemo(() => {
        const t = filters.title.trim().toLowerCase();
        const r = Number(filters.rating) || 0;
        return movies.filter((m) => {
            const byTitle = m.title.toLowerCase().includes(t);
            const byRating = Number(m.rating) >= r;
            return byTitle && byRating;
        });
    }, [movies, filters]);

    const handleAddMovie = (movie) => {
        setMovies((prev) => [movie, ...prev]);
        setIsModalOpen(false);
    };

    return (
        <div className="container">
            <Header onAddClick={() => setIsModalOpen(true)} />
            <Filter filters={filters} onChange={setFilters} />
            <MovieList movies={filteredMovies} />
            <AddMovieModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleAddMovie}
            />
        </div>
    );
}

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            {/* Optionnel: 404 <Route path="*" element={<div className="container"><h2>Page not found</h2></div>} />*/}
        </Routes>
    );
}
