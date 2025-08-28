import React, { useState, useEffect } from "react";
import ClientForm from "./ClientForm";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";


function AddLivraisonForm({ onAdd }) {
  const [quantite, setQuantite] = useState("");
  const [date, setDate] = useState("");

  return (
    <div className="d-flex mt-1">
      <input
        type="number"
        placeholder="Quantité"
        value={quantite}
        onChange={(e) => setQuantite(e.target.value)}
        className="form-control me-2"
        style={{ width: "100px" }}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="form-control me-2"
        style={{ width: "150px" }}
      />
      <button
        className="btn btn-sm btn-secondary"
        onClick={() => {
          if (quantite && date) {
            onAdd(quantite, date);
            setQuantite("");
            setDate("");
          }
        }}
      >
        Livrer
      </button>
    </div>
  );
}

function ClientTable() {
  const [clients, setClients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [paymentAmounts, setPaymentAmounts] = useState({});
  const [searchTerm, setSearchTerm] = useState(""); // recherche

  // Charger les clients depuis localStorage
  useEffect(() => {
    const savedClients = JSON.parse(localStorage.getItem("clients")) || [];
    setClients(savedClients);
  }, []);

  // Sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  const handleAddClient = (newClient) => {
    setClients([...clients, newClient]);
    setShowForm(false);
  };

  // Gestion paiement
  const handlePaymentChange = (index, value) => {
    setPaymentAmounts({ ...paymentAmounts, [index]: value });
  };

  const addPayment = (index) => {
    const montant = Number(paymentAmounts[index]);
    if (!montant) return;

    const updatedClients = [...clients];
    const client = updatedClients[index];

    if (montant > client.reste) {
      alert("Montant supérieur au reste à payer");
      return;
    }

    client.paiements.push({ montant, date: new Date().toLocaleString() });
    client.reste -= montant;

    setClients(updatedClients);
    setPaymentAmounts({ ...paymentAmounts, [index]: "" });
  };

  // const printReceip = () => {
  //   exportClientPDF();
  // }

  const exportClientPDF = (clientIndex) => {
    const c = clients[clientIndex];
    if (!c) return;
  
    const pdf = new jsPDF();
  
    pdf.setFontSize(14);
    pdf.text(`Client: ${c.nom} ${c.prenom}`, 14, 20);
    pdf.setFontSize(12);
    pdf.text(`Numéro: ${c.numero}`, 14, 28);
    pdf.text(`Date: ${c.date}`, 14, 36);
    pdf.text(`Reste: ${c.reste} TND`, 14, 44);
  
    const productsData = c.produits.map((p) => {
      const livree = p.livraisons
        ? p.livraisons.reduce((sum, l) => sum + l.quantite, 0)
        : 0;
      const reste = p.quantite - livree;
  
      return [p.produit, p.nombrePiece, p.quantite, livree, reste];
    });
  
    autoTable(pdf, {
      startY: 50,
      head: [["Produit", "Nb pièces", "Quantité", "Livrée", "Reste"]],
      body: productsData,
      theme: "grid",
    });
  
    pdf.save(`Client-${clientIndex + 1}.pdf`);
  };

  // Gestion livraisons
  const handleAddLivraison = (clientIndex, produitIndex, quantite, date) => {
    const updatedClients = [...clients];
    const produit = updatedClients[clientIndex].produits[produitIndex];

    if (!produit.livraisons) {
      produit.livraisons = [];
    }

    const totalLivree = produit.livraisons.reduce(
      (sum, l) => sum + l.quantite,
      0
    );

    if (totalLivree + Number(quantite) > produit.quantite) {
      alert("Impossible de livrer plus que la quantité commandée !");
      return;
    }

    produit.livraisons.push({ quantite: Number(quantite), date });

    setClients(updatedClients);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Clients</h2>
        <button
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          + Ajouter Client
        </button>
      </div>

      {showForm && <ClientForm onAddClient={handleAddClient} />}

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

      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Numéro</th>
            <th>Produits & Livraisons</th>
            <th>Prix Total</th>
            <th>Date</th>
            <th>Paiements</th>
            <th>Reste</th>
            <th>Ajouter Paiement</th>
          </tr>
        </thead>
        <tbody>
          {clients
            .filter((c) =>
              c.nom.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((c, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{c.nom}</td>
                <td>{c.prenom}</td>
                <td>{c.numero}</td>
                <td>
                  {c.produits.map((p, i) => {
                    const livree = p.livraisons
                      ? p.livraisons.reduce((sum, l) => sum + l.quantite, 0)
                      : 0;
                    const reste = p.quantite - livree;

                    return (
                      <div key={i} className="border p-2 mb-2">
                        <div>
                          <strong>{p.produit}</strong> ({p.nombrePiece} pièces)
                        </div>
                        <div>Quantité totale : {p.quantite} kg</div>
                        <div>Déjà livré : {livree} kg</div>
                        <div>Reste : {reste} kg</div>

                        {p.livraisons &&
                          p.livraisons.map((l, j) => (
                            <div key={j}>
                              ➤ {l.quantite} kg livré le {l.date}
                            </div>
                          ))}

                        <AddLivraisonForm
                          onAdd={(qte, date) =>
                            handleAddLivraison(index, i, qte, date)
                          }
                        />
                      </div>
                    );
                  })}
                </td>
                <td>{c.totalClient} TND</td>
                <td>{c.date}</td>
                <td>
                  {c.paiements &&
                    c.paiements.map((p, i) => (
                      <div key={i}>
                        {p.montant} TND à {p.date}
                      </div>
                    ))}
                </td>
                <td>{c.reste} TND</td>
                <td>
                  <input
                    type="number"
                    placeholder="Montant payé"
                    value={paymentAmounts[index] || ""}
                    onChange={(e) =>
                      handlePaymentChange(index, e.target.value)
                    }
                    className="form-control mb-1"
                  />
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => addPayment(index)}
                  >
                    Ajouter Paiement
                  </button>
                  <tbody>

      <tr key={index} id={`client-${index}`}>
        <td>
          <button
            className="btn btn-sm btn-success"
            onClick={() => exportClientPDF(index)}
          >
            Export PDF
          </button>
        </td>
      </tr>
  </tbody>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default ClientTable;