import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Episode } from '../../../domain/episode/episode.model';

@Component({
  selector: 'app-episode-card',
  imports: [],
  template: `
    <article class="episode-card">
      <div class="episode-card__code">
        <span class="episode-card__season">S{{ season() }}</span>
        <span class="episode-card__separator">·</span>
        <span class="episode-card__ep">EP{{ episodeNumber() }}</span>
      </div>
      <div class="episode-card__body">
        <h2 class="episode-card__name">{{ episode().name }}</h2>
        <p class="episode-card__date" aria-label="{{ episode().airDate }}">{{ episode().airDate }}</p>
        <p class="episode-card__characters" aria-label="{{ episode().characters.length }} characters">{{ episode().characters.length }} characters</p>
      </div>
    </article>
  `,
  styleUrl: './episode-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EpisodeCard {
  episode = input.required<Episode>();

  season = computed(() => this.episode().episode.slice(1, 3));
  episodeNumber = computed(() => this.episode().episode.slice(4, 6));
}
