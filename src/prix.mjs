export const PRIX_UNITAIRE = 1000;

/** @param {number} quantite */
export function calculerTotal(quantite) {
  return quantite * PRIX_UNITAIRE;
}
