import React from "react";

export default function RatingStars({ value = 0 }) {
    const stars = Array.from({ length: 5 }, (_, i) => i < value);
    return (
        <span className="stars" aria-label={`Rating ${value} of 5`}>
      {stars.map((filled, idx) => (
          <span className="star" key={idx}>{filled ? "★" : "☆"}</span>
      ))}
    </span>
    );
}
