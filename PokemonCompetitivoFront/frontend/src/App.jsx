import React, { useEffect, useState } from "react";
import TeamTree from "./components/TeamTree";
import PokemonForm from "./components/PokemonForm";
import TeamForm from "./components/TeamForm";
import { getTeams, createTeam, addPokemon, addSubTeam } from "./services/timeService";

function App() {
  const [teams, setTeams] = useState([]);
  const [showPokemonForm, setShowPokemonForm] = useState(null);
  const [showTeamForm, setShowTeamForm] = useState(null);
  const [newTeamName, setNewTeamName] = useState("");

  useEffect(() => {
    carregarTimes();
  }, []);

  async function carregarTimes() {
    const res = await getTeams();
    setTeams(res);
  }

  async function handleCreateTeam(e) {
    e.preventDefault();
    await createTeam(newTeamName);
    setNewTeamName("");
    carregarTimes();
  }

  async function handleSavePokemon(teamId, pokemon) {
    await addPokemon(teamId, pokemon);
    setShowPokemonForm(null);
    carregarTimes();
  }

  async function handleSaveSubTeam(parentId, name) {
    await addSubTeam(parentId, name);
    setShowTeamForm(null);
    carregarTimes();
  }

  return (
    <div>
      <h1>Pokémon Competitivo</h1>

      <form onSubmit={handleCreateTeam}>
        <input
          placeholder="Nome do novo time"
          value={newTeamName}
          onChange={(e) => setNewTeamName(e.target.value)}
          required
        />
        <button type="submit">Criar Time</button>
      </form>

      {teams.length > 0 ? (
        teams.map((team) => (
          <TeamTree
            key={team.id}
            node={team}
            onAddPokemon={(id) => setShowPokemonForm(id)}
            onAddTeam={(id) => setShowTeamForm(id)}
          />
        ))
      ) : (
        <p>Nenhum time criado ainda.</p>
      )}

      {showPokemonForm && (
        <PokemonForm
          teamId={showPokemonForm}
          onSave={handleSavePokemon}
          onCancel={() => setShowPokemonForm(null)}
        />
      )}

      {showTeamForm && (
        <TeamForm
          parentId={showTeamForm}
          onSave={handleSaveSubTeam}
          onCancel={() => setShowTeamForm(null)}
        />
      )}
    </div>
  );
}

export default App;
