# Billetterie de Lomé

Point de départ de la démo CI/CD. Un billet coûte 1 000 FCFA et le tarif initial est le même pour toutes les quantités.

## Démarrer en local

Avec Node.js 22.12 ou une version 22.x plus récente, exécuter depuis ce dossier :

```powershell
npm.cmd ci
npm.cmd test
npm.cmd start
```

Ouvrir http://localhost:4200. Pour compiler la version destinée à GitHub Pages, exécuter `npm.cmd run build -- --base-href ./`.

## Préparer la démo sur GitHub

1. Créer un dépôt GitHub public vide. Dans **Settings → Pages → Build and deployment → Source**, choisir **GitHub Actions**.
2. Initialiser Git dans ce dossier, créer la branche `main`, faire un premier commit et le pousser vers le dépôt. Le workflow teste, compile et déploie la version initiale. Vérifier que 5 billets coûtent 5 000 FCFA sur la page publique.
3. Créer une branche `remise-groupe`. Dans `tests/prix.test.mjs`, remplacer les trois paires de valeurs par `[[4, 4000], [5, 4500], [6, 5400]]`.
4. Dans `src/prix.mjs`, essayer `return quantite * PRIX_UNITAIRE * (quantite > 5 ? 0.9 : 1);`. Pousser ce changement et les tests ensemble, puis ouvrir une pull request vers `main`. Seul le cas des 5 billets échoue.
5. Pendant l’exposé, remplacer `>` par `>=`, pousser la correction et attendre la réussite du job `verifier`.
6. Fusionner la pull request et suivre le job `deployer` dans **Actions**. Actualiser la page publique et vérifier que 5 billets coûtent désormais 4 500 FCFA.
