import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <a routerLink="/characters" class="header__logo">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Rick_and_Morty.svg" alt="Rick and Morty" class="header__logo-img" />
      </a>
      <nav class="header__nav">
        <a
          routerLink="/characters"
          routerLinkActive="header__link--active"
          class="header__link"
        >
          Characters
        </a>
        <a
          routerLink="/episodes"
          routerLinkActive="header__link--active"
          class="header__link"
        >
          Episodes
        </a>
      </nav>
    </header>
  `,
  styleUrl: './app-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppHeader {}
