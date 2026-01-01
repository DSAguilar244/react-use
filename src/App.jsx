import React, { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() !== "") {
      setItems([...items, input]);
      setInput("");
    }
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Lista de elementos</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Agregar elemento"
          style={{ flex: 1 }}
        />
        <button onClick={handleAdd}>Agregar</button>
      </div>
      <ul style={{ marginTop: 24 }}>
        {items.map((item, idx) => (
          <li key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span>{item}</span>
            <button onClick={() => handleDelete(idx)} style={{ color: "red" }}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
