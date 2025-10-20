import { toEmbedUrl } from "../utils/video";

export const initialMovies = [
    {
        id: crypto.randomUUID(),
        title: "Breaking Bad",
        description:
            "A chemistry teacher turns to a life of crime after a cancer diagnosis.",
        posterURL:
            "https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        rating: 5,
        trailerURL: toEmbedUrl("https://www.youtube.com/watch?v=HhesaQXLuRY"),
    },
    {
        id: crypto.randomUUID(),
        title: "Inception",
        description:
            "A thief who steals corporate secrets through dream-sharing tech is given a chance at redemption.",
        posterURL:
            "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
        rating: 4,
        trailerURL: toEmbedUrl("https://youtu.be/YoHD9XEInc0"),
    },
    {
        id: crypto.randomUUID(),
        title: "The Dark Knight",
        description:
            "Batman faces the Joker, a criminal mastermind bent on chaos in Gotham.",
        posterURL:
            "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_QL75_UX190_CR0,0,190,281_.jpg",
        rating: 5,
        trailerURL: toEmbedUrl("https://www.youtube.com/watch?v=EXeTwQWrcwY"),
    },
];
