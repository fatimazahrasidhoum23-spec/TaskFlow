import { computed, Injectable, signal } from '@angular/core';

export interface Produit {
  id: number;
  nom: string;
  prix: number;
}

export interface LignePanier {
  produit: Produit;
  quantite: number;
}

@Injectable({ providedIn: 'root' })
export class PanierService {
  private readonly _lignes = signal<LignePanier[]>([]);
  readonly lignes = this._lignes.asReadonly();

  readonly nombreArticles = computed(() =>
    this._lignes().reduce((nb, ligne) => nb + ligne.quantite, 0),
  );

  readonly totalPrix = computed(() =>
    this._lignes().reduce((somme, ligne) => somme + ligne.produit.prix * ligne.quantite, 0),
  );

  ajouter(produit: Produit): void {
    this._lignes.update((lignes) => {
      const existante = lignes.find((l) => l.produit.id === produit.id);
      if (!existante) {
        return [...lignes, { produit, quantite: 1 }];
      }
      return lignes.map((l) => (l === existante ? { ...l, quantite: l.quantite + 1 } : l));
    });
  }

  retirer(produitId: number): void {
    this._lignes.update((lignes) =>
      lignes
        .map((l) => (l.produit.id === produitId ? { ...l, quantite: l.quantite - 1 } : l))
        .filter((l) => l.quantite > 0),
    );
  }
}