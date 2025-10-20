import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Filter from "./components/Filter.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovieModal from "./components/AddMovieModal.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { initialMovies } from "./data/seed.js";
import "./App.css";

export default function App() {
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
