import React, { useState } from "react";

function FerForm({ onAddFer, prixMainDoeuvre }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [numero, setNumero] = useState("");
  const [ferApporte, setFerApporte] = useState("");
  const [pourcentage, setPourcentage] = useState("");
 
  const [date, setDate] = useState("");
  const [prixUnitaire, setPrixUnitaire] = useState("")
  const [produits, setProduits] = useState([{ produit: "", nombrePiece: "" }]);
  

  // Ajouter un nouveau produit
  const addProduit = () => {
    setProduits([...produits, { produit: "", nombrePiece: "" }]);
  };

   // Mettre à jour un produit
  const handleProduitChange = (index, field, value) => {
    const updated = [...produits];
    updated[index][field] = value;
    setProduits(updated);
  };


  const handleAdd = () => {
    if (!nom || !prenom || !numero || !ferApporte  || !date) return;

    const quantiteFinale = (Number(ferApporte) - (Number(pourcentage)) / 100);
    const mainDoeuvre = quantiteFinale * Number(prixUnitaire);

    const newFer = {
      nom,
      prenom,
      numero,
      ferApporte: Number(ferApporte),
      pourcentage: Number(pourcentage),
      prixUnitaire: Number(prixUnitaire),
      quantiteFinale,
      mainDoeuvre,
      date,
      paiements: [] ,
      retraits: [],
       produits: produits.map((p) => ({
        produit: p.produit,
        nombrePiece: Number(p.nombrePiece) || 0
      }))
    };

    onAddFer(newFer);

    setNom(""); 
    setPrenom(""); 
    setNumero("");
    setFerApporte(""); 
    setPourcentage(""); 
    setPrixUnitaire(""); 
    setDate("");
    setProduits([{ produit: "", nombrePiece: "" }]);
  };

  return (
    <div className="border p-3 mb-3">
      <h4>Ajouter Client (fer)</h4>
      <input className="form-control mb-2" placeholder="Nom" value={nom} onChange={e => setNom(e.target.value)} />
      <input className="form-control mb-2" placeholder="Prénom" value={prenom} onChange={e => setPrenom(e.target.value)} />
      <input className="form-control mb-2" placeholder="Téléphone" value={numero} onChange={e => setNumero(e.target.value)} />
      <input className="form-control mb-2" type="number" placeholder="Fer apporté (kg)" value={ferApporte} onChange={e => setFerApporte(e.target.value)} />
      
      <input className="form-control mb-2" type="number" placeholder="Pourcentage (%)" value={pourcentage} onChange={e => setPourcentage(e.target.value)} />
      <input className="form-control mb-2" type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input className="form-control mb-2" type="number" placeholder="Prix unitaire (TND/kg)" value={prixUnitaire} onChange={e => setPrixUnitaire(e.target.value)} />
{/* Champs dynamiques pour les produits */}
      {produits.map((p, index) => (
        <div key={index} className="border p-2 mb-2">
          <input
            className="form-control mb-1"
            placeholder="Type/nom du produit"
            value={p.produit}
            onChange={(e) => handleProduitChange(index, "produit", e.target.value)}
          />
          <input
            className="form-control mb-1"
            type="number"
            placeholder="Nombre de pièces"
            value={p.nombrePiece}
            onChange={(e) => handleProduitChange(index, "nombrePiece", e.target.value)}
          />
        </div>
      ))}

      <button className="btn btn-secondary mb-2" onClick={addProduit}>
        + Ajouter un produit
      </button>
      <button className="btn btn-primary" onClick={handleAdd}>
        Ajouter Client
      </button>
    </div>
  );
}

export default FerForm;