import React, { useState } from "react";
import { evaluate } from "mathjs";

function CalculatorModal({ onClose, onResult }) {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleCalculate = () => {
    try {
      const value = evaluate(expression);
      setResult(value);
      onResult(value); // renvoyer le résultat au parent (ClientForm)
    } catch {
      setResult("Erreur");
    }
  };

  return (
    <div className="modal show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content p-3">
          <h5>Calcul Poids Pièce ⚖️</h5>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Exemple: (20*20*3.14)/4"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
          />
          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={handleCalculate}>
              Calculer
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Fermer
            </button>
          </div>
          {result !== "" && <h6 className="mt-2">Résultat: {result} kg</h6>}
        </div>
      </div>
    </div>
  );
}

export default CalculatorModal;