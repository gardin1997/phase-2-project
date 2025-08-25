import React, { useState } from "react";

function NewItemForm({ onAddItem }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      name: name,
      price: parseFloat(price)
    };

    fetch("http://localhost:3001/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem)
    })
      .then((res) => res.json())
      .then((data) => {
        onAddItem(data);
        setName("");
        setPrice("");
      })
      .catch((err) => console.error("Erreur :", err));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Ajouter un nouvel article</h2>
      <input
        type="text"
        placeholder="Nom de l'article"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Prix"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default NewItemForm;