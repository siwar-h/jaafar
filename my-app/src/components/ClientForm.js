import React, { useState } from "react";
import { calculateTotal } from "../utils/calculate";
import CalculatorModal from "./CalculatorModal"; // importer

function ClientForm({ onAddClient }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [numero, setNumero] = useState("");
  const [produits, setProduits] = useState([
    { produit: "", nombrePiece: "", prixUnitaire: "", quantite: "", totalPrix: ""}
  ]);
  const [totalClient, setTotalClient] = useState("");

  const [showCalc, setShowCalc] = useState(null); // index du produit où la calc est ouverte

  const addProduit = () => {
    setProduits([...produits, { produit: "", nombrePiece: "", prixUnitaire: "", quantite: "", totalPrix: "" }]);
  };

  const handleProduitChange = (index, field, value) => {
    const updated = [...produits];
    updated[index][field] = value;
    updated[index]['totalPrix'] = updated[index]['prixUnitaire'] 
      && updated[index]['quantite'] 
      && updated[index]['nombrePiece'] 
      ? calculateTotal(updated[index]['prixUnitaire'], updated[index]['quantite'], updated[index]['nombrePiece']) 
      : 0;
    setProduits(updated);
    const TOT = updated.reduce((acc, p)=> acc + p.totalPrix, 0);
    setTotalClient(TOT);
  };

  const handleAddClient = () => {
    if (!nom || !prenom || !numero) return;
    if (produits.some(p => !p.produit || !p.nombrePiece || !p.prixUnitaire || !p.quantite)) return;
    const produitsAvecTotal = produits.map(p => ({
      ...p,
      prixUnitaire: Number(p.prixUnitaire),
      nombrePiece: Number (p.nombrePiece),
      quantite: Number(p.quantite),
      totalPrix:Number(p.totalPrix)
    }));

    const newClient = {
      nom,
      prenom,
      numero,
      produits: produitsAvecTotal,
      totalClient: Number(totalClient),
      reste: Number(totalClient),
      paiements: [],
      date: new Date().toLocaleString()
    };

    onAddClient(newClient);

    setNom(""); setPrenom(""); setNumero("");
    setProduits([{ produit: "", nombrePiece: "", prixUnitaire: "", quantite: "" }]);
  };

  const handleCalcResult = (value, index) => {
    const updated = [...produits];
    updated[index].quantite = value; // remplir quantité automatiquement
    setProduits(updated);
    setShowCalc(null); // fermer la calc
  };

  return (
    <div className="container my-4">
      <h2>Ajouter Client</h2>

      <div className="mb-2">
        <input placeholder="Nom" value={nom} onChange={e => setNom(e.target.value)} className="form-control mb-2" />
        <input placeholder="Prénom" value={prenom} onChange={e => setPrenom(e.target.value)} className="form-control mb-2" />
        <input placeholder="Numéro" value={numero} onChange={e => setNumero(e.target.value)} className="form-control mb-2" />
      </div>

      <h4>Produits</h4>
      {produits.map((p, index) => (
        <div key={index} className="border p-2 mb-2">
          <input placeholder="Produit" value={p.produit}
            onChange={e => handleProduitChange(index, "produit", e.target.value)}
            className="form-control mb-1" />
          <div className="d-flex gap-2">
            <input placeholder="NombrePiece" value={p.nombrePiece}
              onChange={e => handleProduitChange(index, "nombrePiece", e.target.value)}
              className="form-control mb-1" />
            <button className="btn btn-outline-dark" onClick={() => setShowCalc(index)}>⚖️</button>
          </div>
          <input placeholder="Prix Unitaire" type="number" value={p.prixUnitaire}
            onChange={e => handleProduitChange(index, "prixUnitaire", e.target.value)}
            className="form-control mb-1" />
          <input placeholder="Quantité (kg)" type="number" value={p.quantite}
            onChange={e => handleProduitChange(index, "quantite", e.target.value)}
            className="form-control mb-1" />
          <strong>Total : {p.totalPrix} TND</strong>
        </div>
      ))}

      <button className="btn btn-secondary mb-3" onClick={addProduit}>+ Ajouter un produit</button>

      <div className="mb-2">
        <strong>Total Client : {totalClient > 0 ? totalClient : 0 } TND</strong>
      </div>

      <button className="btn btn-primary" onClick={handleAddClient}>Ajouter Client</button>

      {showCalc !== null && (
        <CalculatorModal
          onClose={() => setShowCalc(null)}
          onResult={(val) => handleCalcResult(val, showCalc)}
        />
      )}
    </div>
  );
}

export default ClientForm;