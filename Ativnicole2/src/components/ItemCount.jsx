import React, { useState } from "react";

export default function ItemCount({ stock = 10, initial = 1, onAdd }) {
  const [qty, setQty] = useState(initial);

  function inc() {
    setQty(prev => Math.min(prev + 1, stock));
  }
  function dec() {
    setQty(prev => Math.max(prev - 1, 1));
  }

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <button onClick={dec} disabled={qty <= 1}>-</button>
      <span>{qty}</span>
      <button onClick={inc} disabled={qty >= stock}>+</button>
      <button onClick={() => onAdd(qty)} disabled={stock === 0} style={{ marginLeft: 8 }}>
        {stock === 0 ? "Sem estoque" : "Adicionar"}
      </button>
    </div>
  );
}