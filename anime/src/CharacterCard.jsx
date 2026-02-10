export default function CharacterCard({ char, onClick }) {
  return (
    <div className="card">
      <img
        src={char.images.jpg.image_url}
        alt={char.name}
        onClick={() => onClick(char.mal_id)}
      />
      <div className="card-content">
        <h3>{char.name}</h3>
        <p>Favorites: {char.favorites}</p>
      </div>
    </div>
  );
}
