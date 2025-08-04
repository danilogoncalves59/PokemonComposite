import React, { useState } from "react";

export default function TeamForm({ parentId, onSave, onCancel }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSave(parentId, name);
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: "10px 0" }}>
      <input
        placeholder="Nome do Subtime"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <button type="submit">Criar</button>
      <button type="button" onClick={onCancel}>Cancelar</button>
    </form>
  );
}
