const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi",
    rating: 8.8,
    keywords: ["dream", "mind", "heist", "science"],
    description: "A thief who steals corporate secrets through dream-sharing technology."
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    rating: 9.0,
    keywords: ["hero", "joker", "gotham", "crime"],
    description: "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos."
  },
  {
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 8.6,
    keywords: ["space", "time", "family", "black hole"],
    description: "Explorers travel through a wormhole in space to ensure humanity's survival."
  },
  {
    title: "La La Land",
    genre: "Romance",
    rating: 8.0,
    keywords: ["music", "dreams", "love", "hollywood"],
    description: "A jazz musician and an aspiring actress navigate love and ambition in LA."
  },
  {
    title: "The Notebook",
    genre: "Romance",
    rating: 7.8,
    keywords: ["love", "drama", "memory"],
    description: "A couple's love story spans decades, told through an old notebook."
  },
  {
    title: "The Conjuring",
    genre: "Horror",
    rating: 7.5,
    keywords: ["ghost", "haunted", "family"],
    description: "Paranormal investigators help a family terrorized by a dark presence."
  },
  {
    title: "Parasite",
    genre: "Drama",
    rating: 8.6,
    keywords: ["social", "family", "class"],
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship."
  },
  {
    title: "Forrest Gump",
    genre: "Drama",
    rating: 8.8,
    keywords: ["life", "history", "love"],
    description: "The life story of Forrest Gump, who witnesses defining historical events."
  },
  {
    title: "The Hangover",
    genre: "Comedy",
    rating: 7.7,
    keywords: ["friends", "vegas", "party"],
    description: "Three groomsmen lose their about-to-be-wed buddy on a wild night in Vegas."
  },
  {
    title: "Toy Story",
    genre: "Comedy",
    rating: 8.3,
    keywords: ["animation", "friendship", "toys"],
    description: "A cowboy doll is profoundly threatened by the arrival of a new spaceman toy."
  }
];
function getRecommendations(preferences) {
  const { genre, minRating, keyword } = preferences;
  const lowerKeyword = keyword.trim().toLowerCase();
  return movies
    .map((movie) => {
      let score = 0;
      if (genre === "any" || movie.genre === genre) {
        score += 2;
      } else {
        score -= 1;
      }
      if (movie.rating >= minRating) {
        score += (movie.rating - minRating) * 0.8;
      } else {
        score -= (minRating - movie.rating) * 2;
      }
      if (lowerKeyword) {
        const inText =
          movie.title.toLowerCase().includes(lowerKeyword) ||
          movie.description.toLowerCase().includes(lowerKeyword) ||
          movie.keywords.some((k) => k.toLowerCase().includes(lowerKeyword));

        if (inText) {
          score += 3;
        } else {
          score -= 1;
        }
      }
      return { movie, score };
    })
    .filter((entry) => entry.score > 0) 
    .sort((a, b) => b.score - a.score) 
    .slice(0, 6) 
    .map((entry) => entry.movie);
}
function renderRecommendations(recommendations) {
  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = "";

  if (!recommendations.length) {
    const msg = document.createElement("div");
    msg.className = "empty-state";
    msg.textContent =
      "No strong matches found. Try lowering the minimum rating or changing the genre.";
    resultsContainer.appendChild(msg);
    return;
  }
  recommendations.forEach((movie) => {
    const item = document.createElement("div");
    item.className = "result-item";
    const header = document.createElement("div");
    header.className = "result-header";
    const title = document.createElement("div");
    title.className = "result-title";
    title.textContent = movie.title;
    const meta = document.createElement("div");
    meta.className = "result-meta";
    meta.textContent = `${movie.genre} • Rating: ${movie.rating.toFixed(1)}`;
    header.appendChild(title);
    header.appendChild(meta);
    const description = document.createElement("div");
    description.className = "result-description";
    description.textContent = movie.description;
    const tags = document.createElement("div");
    tags.className = "result-tags";
    const genreTag = document.createElement("span");
    genreTag.className = "tag tag-genre";
    genreTag.textContent = movie.genre;
    const ratingTag = document.createElement("span");
    ratingTag.className = "tag tag-rating";
    ratingTag.textContent = `⭐ ${movie.rating.toFixed(1)}`;
    tags.appendChild(genreTag);
    tags.appendChild(ratingTag);
    item.appendChild(header);
    item.appendChild(description);
    item.appendChild(tags);
    resultsContainer.appendChild(item);
  });
}
function handleRecommendClick() {
  const genre = document.getElementById("genre").value;
  const minRating = parseFloat(
    document.getElementById("minRating").value || "0"
  );
  const keyword = document.getElementById("keyword").value || "";
  const prefs = { genre, minRating, keyword };
  const recs = getRecommendations(prefs);
  renderRecommendations(recs);
}
document.addEventListener("DOMContentLoaded", () => {
  document
    .getElementById("recommendBtn")
    .addEventListener("click", handleRecommendClick);
  renderRecommendations(getRecommendations({ genre: "any", minRating: 7, keyword: "" }));
});