export const calculateTotal = (prixUnitaire, quantite, nbrPieces) => {
  return Number(prixUnitaire) * Number(quantite) * Number(nbrPieces);
};