const API_URL = "https://localhost:7243/api/Team"; 

export async function getTeams() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function createTeam(name) {
  const res = await fetch(`${API_URL}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(name),
  });
  return res.json();
}

export async function addPokemon(teamId, pokemon) {
  const res = await fetch(`${API_URL}/addPokemon/${teamId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pokemon),
  });
  return res.json();
}

export async function addSubTeam(parentId, name) {
  const res = await fetch(`${API_URL}/addSubTeam/${parentId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(name),
  });
  return res.json();
}