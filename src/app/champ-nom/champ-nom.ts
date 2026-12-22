import { Component, model } from '@angular/core';

@Component({
  selector: 'app-champ-nom',
  templateUrl: './champ-nom.html',
  styleUrl: './champ-nom.css',
})
export class ChampNom {
  readonly nom = model('');

  protected onInput(event: Event): void {
    this.nom.set((event.target as HTMLInputElement).value);
  }
}