import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ItemList from "./components/ItemList";
import NewItemForm from "./components/NewItemForm";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);

  // Charger les articles depuis l'API
  useEffect(() => {
    fetch("http://localhost:3001/items")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error(err));
  }, []);

  // Ajouter un nouvel article
  function handleAddItem(newItem) {
    setItems([...items, newItem]);
  }

  return (
    <div className="App">
      <Header />
      <NewItemForm onAddItem={handleAddItem} />
      <ItemList items={items} />
      <Footer />
    </div>
  );
}

export default App;
