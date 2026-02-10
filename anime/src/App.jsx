import { useState } from "react";
import SearchBar from "./SearchBar";
import CharacterCard from "./CharacterCard";
import CharacterModal from "./CharacterModal";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [selectedChar, setSelectedChar] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchCharacter = async (query) => {
    if (!query) return;
    setLoading(true);

    try {
      const res = await fetch(`https://api.jikan.moe/v4/characters?q=${query}`);
      const data = await res.json();
      setCharacters(data.data);
    } catch (err) {
      console.error("Error fetching characters", err);
    }

    setLoading(false);
  };

  const openDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`https://api.jikan.moe/v4/characters/${id}/full`);
      const data = await res.json();
      setSelectedChar(data.data);
    } catch (err) {
      console.error("Error fetching details", err);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Anime Character Explorer</h1>
      <SearchBar onSearch={searchCharacter} />

      {loading && <p className="loader">Loading...</p>}

      <div className="grid">
        {characters.map((char) => (
          <CharacterCard key={char.mal_id} char={char} onClick={openDetails} />
        ))}
      </div>

      {selectedChar && (
        <CharacterModal
          character={selectedChar}
          onClose={() => setSelectedChar(null)}
        />
      )}
    </div>
  );
}
