export const PRIX_UNITAIRE = 1000;

/** @param {number} quantite */
export function calculerTotal(quantite) {
  const total = quantite * PRIX_UNITAIRE;

  if (quantite >= 5){
    return total * 0.9; // 10% de réduction
  }
  return total;
}
