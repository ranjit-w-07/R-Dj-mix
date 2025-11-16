import React, { useState } from "react";
import { songs } from "../data/songs";
import SongCard from "./SongCard";

const SongList = () => {
  const [selectedCategory, setSelectedCategory] = useState("Home");

  // Filter Logic
  const filteredSongs =
    selectedCategory === "Home"
      ? songs
      : songs.filter((song) => song.category === selectedCategory);

  return (
    <div className="container mt-4">

      {/* Category Buttons */}
      <div className="text-center mb-4">
        <button onClick={() => setSelectedCategory("Home")} className="btn btn-dark mx-2">
          Home
        </button>
        <button onClick={() => setSelectedCategory("Marathi Dj")} className="btn btn-warning mx-2">
          Marathi Dj
        </button>
        <button onClick={() => setSelectedCategory("Hindi Dj")} className="btn btn-danger mx-2">
          Hindi Dj
        </button>
        <button onClick={() => setSelectedCategory("Latest Uploaded")} className="btn btn-success mx-2">
          Latest Uploaded
        </button>
      </div>

      {/* Songs Grid */}
      <div className="row">
        {filteredSongs.map((song) => (
          <div key={song.id} className="col-md-4 col-sm-6 mb-4">
            <SongCard song={song} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SongList;
