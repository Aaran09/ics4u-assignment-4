export const GENRES = {
  movie: [
    { id: "28", label: "Action", value: "action" },
    { id: "12", label: "Adventure", value: "adventure" },
    { id: "16", label: "Animation", value: "animation" },
    { id: "80", label: "Crime", value: "crime" },
    { id: "10751", label: "Family", value: "family" },
    { id: "14", label: "Fantasy", value: "fantasy" },
    { id: "36", label: "History", value: "history" },
    { id: "27", label: "Horror", value: "horror" },
    { id: "9648", label: "Mystery", value: "mystery" },
    { id: "878", label: "Sci-Fi", value: "sci-fi" },
  ],
  tv: [
    { id: "10759", label: "Action", value: "action" },
    { id: "16", label: "Animation", value: "animation" },
    { id: "35", label: "Comedy", value: "comedy" },
    { id: "80", label: "Crime", value: "crime" },
    { id: "99", label: "Documentary", value: "documentary" },
    { id: "18", label: "Drama", value: "drama" },
    { id: "10751", label: "Family", value: "family" },
    { id: "10762", label: "Kids", value: "kids" },
    { id: "9648", label: "Mystery", value: "mystery" },
    { id: "10765", label: "Sci-Fi", value: "sci-fi" },
  ],
};

export const MOVIE_CATEGORIES = [
  { label: "Now Playing", value: "now_playing" },
  { label: "Popular", value: "popular" },
  { label: "Top Rated", value: "top_rated" },
  { label: "Upcoming", value: "upcoming" },
];

export const TV_CATEGORIES = [
  { label: "Airing Today", value: "airing_today" },
  { label: "On The Air", value: "on_the_air" },
  { label: "Popular", value: "popular" },
  { label: "Top Rated", value: "top_rated" },
];

export const NAV_LINKS = [
  { label: "Movie", match: "/movie/category", to: "/movie/category/now_playing" },
  { label: "TV", match: "/tv/category", to: "/tv/category/airing_today" },
  { label: "Trending", match: "/trending", to: "/trending/movie?interval=day" },
  { label: "Genre", match: "/genre", to: "/genre/movie/action" },
];

export const SEARCH_OPTIONS = [
  { label: "Movie", value: "movie" },
  { label: "TV", value: "tv" },
  { label: "Person", value: "person" },
];

export const INTERVAL_OPTIONS = [
  { label: "Today", value: "day" },
  { label: "Week", value: "week" },
];

export const GITHUB_URL = "https://github.com/Aaran09/ics4u-assignment-4";
export const LINKEDIN_URL = "https://linkedin.com/in/YOUR_LINKEDIN";
