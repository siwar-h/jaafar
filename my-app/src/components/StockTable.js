import React, { useState } from "react";

function StockTable() {
  const [stockEntries, setStockEntries] = useState([]);
  const [stockDispo, setStockDispo] = useState("");

  // Fonction pour ajouter une entrée
  const ajouterStock = () => {
    if (!stockDispo) return;
    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(), // prend la date du jour
      dispo: stockDispo,
    };
    setStockEntries([...stockEntries, newEntry]);
    setStockDispo("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 Suivi du Stock de Fer Disponible</h2>

      <input
        type="number"
        placeholder="Quantité disponible"
        value={stockDispo}
        onChange={(e) => setStockDispo(e.target.value)}
      />
      <button onClick={ajouterStock}>Ajouter Stock</button>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Stock Disponible (Kg)</th>
          </tr>
        </thead>
        <tbody>
          {stockEntries.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.date}</td>
              <td>{entry.dispo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StockTable;