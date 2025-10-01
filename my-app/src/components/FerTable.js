import React, { useState, useEffect } from "react";
import FerForm from "./FerForm";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";
import jsPDF from "jspdf";

// 📄 Fonction export PDF individuel
const exportFerPDF = (fer, index) => {
  const doc = new jsPDF();

  // --- Logo ou Nom Société ---
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("STE Jaàfar Barka", 105, 15, { align: "center" });

  // --- Adresse & Contacts ---
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Rue de l’Environnement, Sidi Abdelhamid, Sousse", 105, 22, { align: "center" });
  doc.text("TEL : 40 464 409 - 73 282 480", 105, 28, { align: "center" });

  // --- Ligne séparatrice ---
  doc.setLineWidth(0.5);
  doc.line(14, 32, 196, 32);

  // --- Titre ---
  doc.setFontSize(16);
  doc.setFont("helvetica", "italic");
  doc.text(" Avoir", 105, 42, { align: "center" });

  // --- Infos Client ---
  doc.setFontSize(12);
  doc.text(`Client : ${fer.nom} ${fer.prenom}`, 14, 55);
  doc.text(`Date : ${fer.date}`, 14, 63);

  // --- Calculs ---
  const totalPayé = fer.paiements.reduce((sum, p) => sum + p.montant, 0);
  const restePaiement = fer.mainDoeuvre - totalPayé;
  const totalRetire = fer.retraits.reduce((sum, r) => sum + r.quantite, 0);
  const resteFer = fer.quantiteFinale - totalRetire;

  doc.text(`Montant total : ${fer.mainDoeuvre} TND`, 14, 73);
  doc.text(`Reste paiement : ${restePaiement} TND`, 14, 81);
  doc.text(`Quantité finale : ${fer.quantiteFinale} kg`, 14, 89);

  // --- Produits ---
  autoTable(doc, {
    startY: 100,
    head: [["Type Produit", "Nb pièces"]],
    body: fer.produits.map((p) => [p.produit, p.nombrePiece]),
    theme: "striped",
    styles: { fontSize: 11, halign: "center" },
    headStyles: { fillColor: [41, 128, 185], textColor: 255, fontStyle: "bold" },
  });

  // --- Retraits ---
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Quantité retirée (kg)", "Date"]],
    body: fer.retraits.map((r) => [r.quantite, r.date]),
    theme: "striped",
    styles: { fontSize: 11, halign: "center" },
    headStyles: { fillColor: [39, 174, 96], textColor: 255, fontStyle: "bold" },
  });

  // --- Pied de page ---
  const pageHeight = doc.internal.pageSize.height;
  doc.setFontSize(10);
  doc.setFont("helvetica", "italic");
  doc.text("Merci pour votre confiance ", 105, pageHeight - 10, { align: "center" });

  doc.save(`Fer-${index + 1}.pdf`);
};

// 📄 Export liste complète
const exportPDF = (fers) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("Liste des Clients - Fer Apporté", 105, 15, { align: "center" });

  autoTable(doc, {
    startY: 25,
    head: [
      [
        "Nom",
        "Prénom",
        "Téléphone",
        "Fer apporté (kg)",
        "Pourcentage",
        "Prix unitaire",
        "Quantité finale",
        "Main d’œuvre",
        "Total payé",
        "Reste paiement",
        "Total retiré",
        "Reste fer",
        "Date",
      ],
    ],
    body: fers.map((f) => {
      const totalPayé = f.paiements.reduce((sum, p) => sum + p.montant, 0);
      const restePaiement = f.mainDoeuvre - totalPayé;
      const totalRetire = f.retraits.reduce((sum, r) => sum + r.quantite, 0);
      const resteFer = f.quantiteFinale - totalRetire;

      return [
        f.nom,
        f.prenom,
        f.numero,
        f.ferApporte,
        f.pourcentage + " %",
        f.prixUnitaire + " TND/kg",
        f.quantiteFinale + " kg",
        f.mainDoeuvre + " TND",
        totalPayé + " TND",
        restePaiement + " TND",
        totalRetire + " kg",
        resteFer + " kg",
        f.date,
      ];
    }),
    theme: "striped",
    styles: { fontSize: 10, halign: "center" },
    headStyles: { fillColor: [52, 73, 94], textColor: 255, fontStyle: "bold" },
  });

  // Footer
  const pageHeight = doc.internal.pageSize.height;
  doc.setFontSize(10);
  doc.setFont("helvetica", "italic");
  doc.text("STE Jaàfar Barka - Rue de l’Environnement, Sousse", 105, pageHeight - 10, { align: "center" });

  doc.save("liste_clients.pdf");
};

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
    const totalRetire = updatedFers[index].retraits.reduce(
      (sum, r) => sum + r.quantite,
      0
    );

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
        <div>
          <button
            className="btn btn-success me-2"
            onClick={() => setShowForm(!showForm)}
          >
            + Ajouter Fer
          </button>
          {/* ✅ Bouton PDF global */}
          <button className="btn btn-danger" onClick={() => exportPDF(fers)}>
            📄 Exporter toute la liste
          </button>
        </div>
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
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {fers
            .filter((f) =>
              f.nom.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((f, index) => {
              const totalPayé = f.paiements.reduce(
                (sum, p) => sum + p.montant,
                0
              );
              const restePaiement = f.mainDoeuvre - totalPayé;

              const totalRetire = f.retraits.reduce(
                (sum, r) => sum + r.quantite,
                0
              );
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
                      <div key={i}>
                        {p.montant} TND ({p.date})
                      </div>
                    ))}
                  </td>
                  <td>{totalRetire} kg</td>
                  <td>{resteFer} kg</td>
                  <td>
                    {f.retraits.map((r, i) => (
                      <div key={i}>
                        {r.quantite} kg ({r.date})
                      </div>
                    ))}
                  </td>
                  <td>{f.date}</td>
                  <td>
                    <AddPaiementForm
                      onAdd={(montant, date) =>
                        handleAddPaiement(index, montant, date)
                      }
                    />
                  </td>
                  <td>
                    <AddRetraitForm
                      onAdd={(quantite, date) =>
                        handleAddRetrait(index, quantite, date)
                      }
                    />
                  </td>
                  <td>
                    {/* ✅ Bouton PDF individuel */}
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => exportFerPDF(f, index)}
                    >
                      Export PDF
                    </button>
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
      <input
        type="number"
        placeholder="Montant"
        value={montant}
        onChange={(e) => setMontant(e.target.value)}
        className="form-control me-2"
        style={{ width: "90px" }}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="form-control me-2"
        style={{ width: "140px" }}
      />
      <button
        className="btn btn-sm btn-primary"
        onClick={() => {
          if (montant && date) {
            onAdd(montant, date);
            setMontant("");
            setDate("");
          }
        }}
      >
        +
      </button>
    </div>
  );
}

// Formulaire pour ajouter un retrait
function AddRetraitForm({ onAdd }) {
  const [quantite, setQuantite] = useState("");
  const [date, setDate] = useState("");

  return (
    <div className="d-flex">
      <input
        type="number"
        placeholder="Quantité (kg)"
        value={quantite}
        onChange={(e) => setQuantite(e.target.value)}
        className="form-control me-2"
        style={{ width: "90px" }}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="form-control me-2"
        style={{ width: "140px" }}
      />
      <button
        className="btn btn-sm btn-warning"
        onClick={() => {
          if (quantite && date) {
            onAdd(quantite, date);
            setQuantite("");
            setDate("");
          }
        }}
      >
        -
      </button>
    </div>
  );
}

export default FerTable;