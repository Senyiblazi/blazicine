import { useState } from "react";
import "./index.css";

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [dark, setDark] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [likes, setLikes] = useState(1000);
  const [liked, setLiked] = useState(false);

  const movies = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    title: [
      "Avengers: Endgame",
      "Interstellar",
      "The Dark Knight",
      "Inception",
      "Titanic",
      "Spider-Man",
      "Black Panther",
      "The Matrix",
      "John Wick",
      "Joker",
    ][i % 10],
    category: i % 3 === 0 ? "Action" : i % 3 === 1 ? "Sci-Fi" : "Drama",
    avatar: `https://picsum.photos/seed/movie${i}/300/450`,
    trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  }));

  const filtered = movies.filter(
    (m) =>
      (category === "All" || m.category === category) &&
      m.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <div className={`${dark ? "bg-black text-white" : "bg-gray-100 text-black"} min-h-screen font-sans`}>

      {/* NAVBAR */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 px-4 md:px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-3 shadow-lg">
        <h1 className="text-xl md:text-2xl font-bold tracking-wide">
          🎬 BLAZICINE
        </h1>

        <div className="flex gap-2 items-center w-full md:w-auto">
          <input
            type="text"
            placeholder="Search movies..."
            className="px-3 py-2 rounded text-black w-full md:w-60"
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => setDark(!dark)}
            className="bg-black px-3 py-2 rounded text-white"
          >
            {dark ? "☀" : "🌙"}
          </button>
        </div>
      </div>

      {/* CATEGORY */}
      <div className="flex flex-wrap justify-center gap-2 p-4">
        {["All", "Action", "Sci-Fi", "Drama"].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-1 rounded-full text-sm transition ${
              category === c
                ? "bg-orange-500 text-white"
                : "bg-gray-300 text-black"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* MOVIES GRID */}
      <div className="p-4 md:p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filtered.map((movie) => (
          <div
            key={movie.id}
            onClick={() => setSelectedMovie(movie)}
            className="relative cursor-pointer rounded-lg overflow-hidden shadow-lg group"
          >
            <img
              src={movie.avatar}
              className="w-full h-52 object-cover group-hover:scale-110 transition duration-300"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-2 transition">
              <h2 className="text-white text-sm font-semibold">
                {movie.title}
              </h2>

              <button className="mt-2 bg-orange-500 text-white py-1 rounded text-sm">
                ▶ Watch
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedMovie && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-3 z-50">

          <div className="bg-gray-900 text-white w-full max-w-6xl rounded-xl overflow-hidden grid md:grid-cols-3">

            {/* LEFT */}
            <div className="md:col-span-2 p-4">

              <h2 className="text-xl md:text-2xl font-bold mb-3">
                {selectedMovie.title}
              </h2>

              {/* TRAILER */}
              <div className="aspect-video mb-4">
                <iframe
                  src={selectedMovie.trailer}
                  className="w-full h-full rounded-lg"
                  allowFullScreen
                ></iframe>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-3 mb-4">

                {/* WATCH FULL */}
                <a
                  href={selectedMovie.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 px-4 py-2 rounded font-semibold"
                >
                  ▶ Watch Full Movie
                </a>

                {/* DOWNLOAD FIXED */}
                <a
                  href={selectedMovie.video}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange-500 px-4 py-2 rounded font-semibold"
                >
                  ⬇ Download
                </a>

                <button
                  onClick={() => setSelectedMovie(null)}
                  className="bg-red-500 px-4 py-2 rounded"
                >
                  Close
                </button>
              </div>

              {/* LIKE */}
              <button
                onClick={toggleLike}
                className={`px-3 py-1 rounded mb-3 ${
                  liked ? "bg-red-500" : "bg-gray-700"
                }`}
              >
                ❤️ {likes}
              </button>

              <p className="text-sm text-gray-400">
                Click "Watch Full Movie" to play full video.
              </p>
            </div>

            {/* RIGHT */}
            <div className="bg-gray-800 p-4">

              <h3 className="font-bold mb-3">More Movies</h3>

              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {movies.slice(0, 20).map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMovie(m)}
                    className="flex gap-2 cursor-pointer hover:bg-gray-700 p-2 rounded"
                  >
                    <img src={m.avatar} className="w-10 h-14 object-cover rounded" />
                    <span className="text-sm">{m.title}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}