// Transforme une URL YouTube de type "watch?v=" ou "youtu.be" en URL "embed/...".
export function toEmbedUrl(url) {
    if (!url) return "";
    try {
        const u = new URL(url);

        // youtu.be/VIDEO_ID
        if (u.hostname === "youtu.be") {
            const id = u.pathname.replace("/", "");
            return `https://www.youtube.com/embed/${id}`;
        }

        // www.youtube.com/watch?v=VIDEO_ID
        if (u.hostname.includes("youtube.com")) {
            const id = u.searchParams.get("v");
            if (id) return `https://www.youtube.com/embed/${id}`;
            // si c'est déjà un /embed/.. on renvoie tel quel
            if (u.pathname.startsWith("/embed/")) {
                return url;
            }
        }
        // Autres plateformes : on renvoie l'URL telle quelle (au cas où elle serait déjà embeddable)
        return url;
    } catch {
        return url; // URL mal formée -> on retourne tel quel
    }
}
