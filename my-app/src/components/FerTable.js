import React, { useState, useEffect } from "react";
import FerForm from "./FerForm";

function FerTable() {
  const [fers, setFers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Charger depuis localStorage
  useEffect(() => {
    const savedFers = JSON.parse(localStorage.getItem("fers")) || [];
    setFers(savedFers);
  }, []);

  // Sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem("fers", JSON.stringify(fers));
  }, [fers]);

  const handleAddFer = (newFer) => {
    setFers([...fers, newFer]);
    setShowForm(false);
  };

  const handleAddPaiement = (index, montant, date) => {
    const updatedFers = [...fers];
    updatedFers[index].paiements.push({ montant: Number(montant), date });
    setFers(updatedFers);
  };

  const handleAddRetrait = (index, quantite, date) => {
    const updatedFers = [...fers];
    const totalRetire = updatedFers[index].retraits.reduce((sum, r) => sum + r.quantite, 0);

    if (totalRetire + Number(quantite) > updatedFers[index].quantiteFinale) {
      alert("⚠️ Impossible de retirer plus que la quantité finale !");
      return;
    }

    updatedFers[index].retraits.push({ quantite: Number(quantite), date });
    setFers(updatedFers);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Fer Apporté</h2>
        <button className="btn btn-success" onClick={() => setShowForm(!showForm)}>
          + Ajouter Fer
        </button>
      </div>

      {showForm && <FerForm onAddFer={handleAddFer} />}

      {/* Recherche */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Rechercher par nom..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control"
        />
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Téléphone</th>
            <th>Fer apporté (kg)</th>
            <th>Pourcentage</th>
            <th>Prix unitaire (TND/kg)</th>
            <th>Quantité finale (kg)</th>
            <th>Main d’œuvre (TND)</th>
            <th>Total payé</th>
            <th>Reste paiement</th>
            <th>Paiements (tranches)</th>
            <th>Total retiré</th>
            <th>Reste fer</th>
            <th>Retraits (tranches)</th>
            <th>Date</th>
            <th>Ajouter Paiement</th>
            <th>Ajouter Retrait</th>
          </tr>
        </thead>
        <tbody>
          {fers
            .filter((f) => f.nom.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((f, index) => {
              const totalPayé = f.paiements.reduce((sum, p) => sum + p.montant, 0);
              const restePaiement = f.mainDoeuvre - totalPayé;

              const totalRetire = f.retraits.reduce((sum, r) => sum + r.quantite, 0);
              const resteFer = f.quantiteFinale - totalRetire;

              return (
                <tr key={index}>
                  <td>{f.nom}</td>
                  <td>{f.prenom}</td>
                  <td>{f.numero}</td>
                  <td>{f.ferApporte}</td>
                  <td>{f.pourcentage} %</td>
                  <td>{f.prixUnitaire}</td>
                  <td>{f.quantiteFinale}</td>
                  <td>{f.mainDoeuvre} TND</td>
                  <td>{totalPayé} TND</td>
                  <td>{restePaiement} TND</td>
                  <td>
                    {f.paiements.map((p, i) => (
                      <div key={i}>{p.montant} TND ({p.date})</div>
                    ))}
                  </td>
                  <td>{totalRetire} kg</td>
                  <td>{resteFer} kg</td>
                  <td>
                    {f.retraits.map((r, i) => (
                      <div key={i}>{r.quantite} kg ({r.date})</div>
                    ))}
                  </td>
                  <td>{f.date}</td>
                  <td>
                    <AddPaiementForm onAdd={(montant, date) => handleAddPaiement(index, montant, date)} />
                  </td>
                  <td>
                    <AddRetraitForm onAdd={(quantite, date) => handleAddRetrait(index, quantite, date)} />
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

// Formulaire pour ajouter un paiement
function AddPaiementForm({ onAdd }) {
  const [montant, setMontant] = useState("");
  const [date, setDate] = useState("");

  return (
    <div className="d-flex">
      <input type="number" placeholder="Montant" value={montant} onChange={(e) => setMontant(e.target.value)} className="form-control me-2" style={{ width: "90px" }} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="form-control me-2" style={{ width: "140px" }} />
      <button className="btn btn-sm btn-primary" onClick={() => { if (montant && date) { onAdd(montant, date); setMontant(""); setDate(""); } }}>+</button>
    </div>
  );
}

// Formulaire pour ajouter un retrait
function AddRetraitForm({ onAdd }) {
  const [quantite, setQuantite] = useState("");
  const [date, setDate] = useState("");

  return (
    <div className="d-flex">
      <input type="number" placeholder="Quantité (kg)" value={quantite} onChange={(e) => setQuantite(e.target.value)} className="form-control me-2" style={{ width: "90px" }} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="form-control me-2" style={{ width: "140px" }} />
      <button className="btn btn-sm btn-warning" onClick={() => { if (quantite && date) { onAdd(quantite, date); setQuantite(""); setDate(""); } }}>-</button>
    </div>
  );
}

export default FerTable;