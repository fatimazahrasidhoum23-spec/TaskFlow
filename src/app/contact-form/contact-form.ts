import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChampNom } from '../champ-nom/champ-nom';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, ChampNom],
 
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  // 1) email : signal "à la main" (valeur lue + événement input)
  protected readonly email = signal('');

  // 2) nom : signal lié en double sens avec ngModel
  protected readonly nom = signal('');

  protected readonly envoye = signal<{ nom: string; email: string } | null>(null);

  protected readonly formulaireValide = computed(
    () => this.nom().trim().length > 0 && this.email().includes('@'),
  );

  protected onEmailInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
  }

  protected envoyer(): void {
    this.envoye.set({ nom: this.nom(), email: this.email() });
  }
}