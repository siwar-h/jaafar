import React, { useState } from "react";

function FerForm({ onAddFer, prixMainDoeuvre }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [numero, setNumero] = useState("");
  const [ferApporte, setFerApporte] = useState("");
  const [pourcentage, setPourcentage] = useState("");
  const [date, setDate] = useState("");
  const [prixUnitaire, setPrixUnitaire] = useState("")

  const handleAdd = () => {
    if (!nom || !prenom || !numero || !ferApporte || !pourcentage || !date) return;

    const quantiteFinale = (Number(ferApporte) * Number(pourcentage)) / 100;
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
      retraits: []
    };

    onAddFer(newFer);

    setNom(""); setPrenom(""); setNumero("");
    setFerApporte(""); setPourcentage(""); setPrixUnitaire(""); setDate("");
  };

  return (
    <div className="border p-3 mb-3">
      <h4>Ajouter Fer Apporté</h4>
      <input className="form-control mb-2" placeholder="Nom" value={nom} onChange={e => setNom(e.target.value)} />
      <input className="form-control mb-2" placeholder="Prénom" value={prenom} onChange={e => setPrenom(e.target.value)} />
      <input className="form-control mb-2" placeholder="Téléphone" value={numero} onChange={e => setNumero(e.target.value)} />
      <input className="form-control mb-2" type="number" placeholder="Fer apporté (kg)" value={ferApporte} onChange={e => setFerApporte(e.target.value)} />
      <input className="form-control mb-2" type="number" placeholder="Pourcentage (%)" value={pourcentage} onChange={e => setPourcentage(e.target.value)} />
      <input className="form-control mb-2" type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input 
  className="form-control mb-2" 
  type="number" 
  placeholder="Prix unitaire (TND/kg)" 
  value={prixUnitaire} 
  onChange={e => setPrixUnitaire(e.target.value)} 
/>

      <button className="btn btn-primary" onClick={handleAdd}>Ajouter</button>
    </div>
  );
}

export default FerForm;