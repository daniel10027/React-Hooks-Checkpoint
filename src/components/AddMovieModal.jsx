import React, { useEffect, useId, useMemo, useState } from "react";
import { clampRating } from "../utils/rating.js";

export default function AddMovieModal({ open, onClose, onSubmit }) {
    const titleId = useId();
    const posterId = useId();
    const descriptionId = useId();
    const ratingId = useId();

    const [form, setForm] = useState({
        title: "",
        posterURL: "",
        description: "",
        rating: 0,
    });

    useEffect(() => {
        if (open) setForm({ title: "", posterURL: "", description: "", rating: 0 });
    }, [open]);

    const canSave = useMemo(
        () => form.title.trim().length >= 2 && form.description.trim().length >= 10,
        [form]
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!canSave) return;
        const movie = {
            id: crypto.randomUUID(),
            title: form.title.trim(),
            description: form.description.trim(),
            posterURL: form.posterURL.trim(),
            rating: clampRating(form.rating),
        };
        onSubmit(movie);
    };

    if (!open) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2 style={{ marginTop: 0 }}>Add a new movie</h2>
                <form className="form" onSubmit={handleSubmit}>
                    <div className="row">
                        <div>
                            <label htmlFor={titleId}>Title</label>
                            <input
                                id={titleId}
                                className="input"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="e.g., Interstellar"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor={ratingId}>Rating (0–5)</label>
                            <input
                                id={ratingId}
                                className="input"
                                type="number"
                                min="0"
                                max="5"
                                value={form.rating}
                                onChange={(e) => setForm({ ...form, rating: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor={posterId}>Poster URL</label>
                        <input
                            id={posterId}
                            className="input"
                            value={form.posterURL}
                            onChange={(e) => setForm({ ...form, posterURL: e.target.value })}
                            placeholder="https://…"
                        />
                    </div>

                    <div>
                        <label htmlFor={descriptionId}>Description</label>
                        <textarea
                            id={descriptionId}
                            className="input"
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            placeholder="Write a short synopsis…"
                            required
                        />
                    </div>

                    <div className="actions">
                        <button type="button" className="btn secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn" disabled={!canSave}>
                            Save Movie
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
