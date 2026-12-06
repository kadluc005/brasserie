import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { calculerTotal, PRIX_UNITAIRE } from './prix.mjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './billetterie.html',
})
class Billetterie {
  readonly prixUnitaire = PRIX_UNITAIRE;
  readonly format = new Intl.NumberFormat('fr-FR');
  quantite = 5;

  get valide(): boolean {
    return Number.isInteger(this.quantite) && this.quantite >= 1 && this.quantite <= 999;
  }

  get total(): number {
    return calculerTotal(this.quantite);
  }
}

bootstrapApplication(Billetterie).catch(console.error);
