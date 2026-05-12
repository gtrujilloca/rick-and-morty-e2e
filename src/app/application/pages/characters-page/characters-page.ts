import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ItemsGridWrapper } from "@/application/components/items-grid-wrapper/items-grid-wrapper";
import { CharacterCard } from '@/application/components/character-card/character-card';
import { CharacterRepository } from '@/domain/character/character-repository';
import { CharacterRestRepository } from '@/infrastructure/character-rest.repository';
import { Character } from '@/domain/character/character.model';

@Component({
  selector: 'app-characters-page',
  imports: [ItemsGridWrapper, CharacterCard],
  providers: [{ provide: CharacterRepository, useClass: CharacterRestRepository }],
  template: `
      <h1>Characters Page</h1>
      <app-items-grid-wrapper
        [isLoading]="isLoading()"
        [items]="characters()"
      >
        <ng-template let-character>
          <app-character-card [character]="character" />
        </ng-template>
      </app-items-grid-wrapper>
  `,
  styleUrl: './characters-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CharactersPage implements OnInit {
  private readonly _characterRepository = inject(CharacterRepository);
  characters = signal<Character[]>([]);
  isLoading = signal(false);

  ngOnInit(): void {
    this.isLoading.set(true);
    this._characterRepository.getAll(1)
      .then(response => {
         this.characters.set(response.results);
      })
      .catch(error => {
        console.error('Error fetching characters:', error);
        this.characters.set([]);
      })
      .finally(() => this.isLoading.set(false));

  }


}
