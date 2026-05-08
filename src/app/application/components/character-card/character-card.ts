import { Component, input } from '@angular/core';
import { Character } from '../../../domain/character/character.model';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [],
  template: `
    <article class="card">
      <img [src]="character().imageUrl" [alt]="character().name" class="card__image" />
      <div class="card__body">
        <h2 class="card__name">{{ character().name }}</h2>
        <span class="card__status" [attr.data-status]="character().status">
          {{ character().status }}
        </span>
        <p class="card__meta">{{ character().species }} · {{ character().gender }}</p>
        <p class="card__origin">{{ character().origin.name }}</p>
      </div>
    </article>
  `,
  styleUrl: './character-card.css',
})
export class CharacterCard {
  character = input.required<Character>();
}
