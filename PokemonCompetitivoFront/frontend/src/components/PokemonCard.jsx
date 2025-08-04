export default function PokemonCard({ pokemon, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{pokemon.name}</h3>
      <p><b>Type:</b> {pokemon.type}</p>
      <p><b>Iten:</b> {pokemon.iten}</p>
      <ul>
        {pokemon.moves.map((m, i) => <li key={i}>{m}</li>)}
      </ul>
      <button onClick={() => onEdit(pokemon)}>Editar</button>
      <button onClick={() => onDelete(pokemon.id)}>Remover</button>
    </div>
  );
}
