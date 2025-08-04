import React, { useState } from "react";

export default function PokemonForm({ teamId, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    type: "",
    iten: "",
    moves: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const pokemon = {
      name: form.name,
      type: form.type,
      iten: form.iten, 
      moves: form.moves.split(",").map(m => m.trim())
    };
    onSave(teamId, pokemon);
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: "10px 0" }}>
      <input name="name" placeholder="Name" onChange={handleChange} value={form.name} required />
      <input name="type" placeholder="Type" onChange={handleChange} value={form.type} required />
      <input name="iten" placeholder="iten" onChange={handleChange} value={form.iten} />
      <input name="moves" placeholder="Moves (comma separated)" onChange={handleChange} value={form.moves} />
      <button type="submit">Salvar</button>
      <button type="button" onClick={onCancel}>Cancelar</button>
    </form>
  );
}
