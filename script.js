const searchBtn = document.getElementById('search-btn');
const movieInput = document.getElementById('movie-input');
const moviesGrid = document.getElementById('movies-grid');
const loadingElement = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

searchBtn.addEventListener('click', performSearch);
movieInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

async function performSearch() {
    const query = movieInput.value.trim();
    if (!query) return;

    // UI Reset
    moviesGrid.innerHTML = '';
    errorMessage.classList.add('hidden');
    loadingElement.classList.remove('hidden');

    try {
        // theapache64 movie_db endpoint construction
        const url = `https://theapache64.com/movie_db/search?keyword=${encodeURIComponent(query)}`;
        
        const response = await fetch(url);
        const result = await response.json();

        // Check the structured API response wrapper error rule
        if (result.error || !result.data) {
            throw new Error(result.message || "Movie not found. Try another keyword.");
        }

        loadingElement.classList.add('hidden');
        displayMovieCard(result.data);

    } catch (error) {
        loadingElement.classList.add('hidden');
        errorMessage.innerText = error.message;
        errorMessage.classList.remove('hidden');
    }
}

function displayMovieCard(movie) {
    // Map keys explicitly returned by theapache64 database instance schema
    const title = movie.name || "Unknown Title";
    const poster = movie.poster_url && movie.poster_url !== "N/A" ? movie.poster_url : "https://via.placeholder.com/380x500?text=No+Poster";
    const rating = movie.rating ? `⭐ ${movie.rating}` : "NR";
    const genre = movie.genre ? movie.genre.split(',').join(' | ') : "Genre N/A";
    const plot = movie.plot || "No plot description available.";

    moviesGrid.innerHTML = `
        <div class="movie-card">
            <img src="${poster}" alt="${title}" class="movie-poster" onerror="this.src='https://via.placeholder.com/380x500?text=No+Poster'">
            <div class="movie-info">
                <div class="movie-title-row">
                    <h3 class="movie-title">${title}</h3>
                    <span class="movie-rating">${rating}</span>
                </div>
                <span class="movie-genre">${genre}</span>
                <p class="movie-plot">${plot}</p>
            </div>
        </div>
    `;
}