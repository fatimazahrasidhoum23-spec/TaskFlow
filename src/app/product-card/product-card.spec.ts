import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Produit } from '../services/panier-service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  readonly produit = input.required<Produit>();
  readonly ajoute = output<Produit>();

  protected onAjouter(): void {
    this.ajoute.emit(this.produit());
  }
}