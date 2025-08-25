import React from "react";

function ItemCard({ item }) {
  return (
    <div className="item-card">
      <h3>{item.name}</h3>
      <p>Prix : {item.price} $</p>
    </div>
  );
}

export default ItemCard;