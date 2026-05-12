import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { EpisodeRepository } from '@/domain/episode/episode-repository';
import { Episode } from '@/domain/episode/episode.model';
import { ItemsGridWrapper } from '@/application/components/items-grid-wrapper/items-grid-wrapper';
import { EpisodeCard } from '@/application/components/episode-card/episode-card';
import { EpisodeRestRepository } from '@/infrastructure/episode-rest.repository';

@Component({
  selector: 'app-episodes-page',
  imports: [ItemsGridWrapper, EpisodeCard],
  providers: [{ provide: EpisodeRepository, useClass: EpisodeRestRepository }],
  template: `
      <h1>Episodes Page</h1>
      <app-items-grid-wrapper
        [isLoading]="isLoading()"
        [items]="episodes()"
      >
        <ng-template let-episode>
          <app-episode-card [episode]="episode" />
        </ng-template>
      </app-items-grid-wrapper>
    `,
  styleUrl: './episodes-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class EpisodesPage {
  private readonly _episodeRepository = inject(EpisodeRepository);
  episodes = signal<Episode[]>([]);
  isLoading = signal(false);

  ngOnInit(): void {
    this.isLoading.set(true);
    this._episodeRepository.getAll(1)
      .then(response => {
        this.episodes.set(response.results);
      })
      .catch(error => {
        console.error('Error fetching episodes:', error);
        this.episodes.set([]);
      })
      .finally(() => this.isLoading.set(false));

  }
}
