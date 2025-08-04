import React from "react";

export default function TeamTree({ node, onAddPokemon, onAddTeam }) {
  return (
    <div style={{ marginLeft: "20px", borderLeft: "1px solid #ccc", paddingLeft: "10px" }}>
      <h3>{node.name} {node.type === "Composite" && "(Time)"}</h3>

      {/* Moves se for Pokémon */}
      {node.moves && node.moves.length > 0 && (
        <ul>
          {node.moves.map((m, i) => <li key={i}>{m}</li>)}
        </ul>
      )}

      {/* Botões para adicionar */}
      {node.type === "Composite" && (
        <>
          <button onClick={() => onAddPokemon(node.id)}>Adicionar Pokémon</button>
          <button onClick={() => onAddTeam(node.id)}>Adicionar Subtime</button>
        </>
      )}

      {/* Render recursivo dos filhos */}
      {node.children && node.children.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          {node.children.map((child) => (
            <TeamTree
              key={child.id}
              node={child}
              onAddPokemon={onAddPokemon}
              onAddTeam={onAddTeam}
            />
          ))}
        </div>
      )}
    </div>
  );
}
