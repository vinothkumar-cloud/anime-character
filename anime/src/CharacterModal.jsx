export default function CharacterModal({ character, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>
          ✖
        </span>
        <img src={character.images.jpg.image_url} alt={character.name} />
        <h2>{character.name}</h2>
        <p>
          <strong>Favorites:</strong> {character.favorites}
        </p>
        <p>
          <strong>About:</strong>{" "}
          {character.about
            ? character.about.substring(0, 500) + "..."
            : "No description available."}
        </p>

        <h3>Anime Appearances</h3>
        <ul>
          {character.anime.map((a, i) => (
            <li key={i}>
              {a.anime.title} ({a.role})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
