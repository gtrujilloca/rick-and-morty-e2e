import { RouterLink, RouterLinkActive } from '@angular/router';
import { render, screen } from '@testing-library/angular';
import { AppHeader } from './app-header';
describe('AppHeaderComponent', () => {

  test('should render the header title', async () => {
    await render(AppHeader, {
    });
    const icon = screen.getByRole('img', { name: /Rick and Morty/i });
    expect(icon).toBeVisible();
  });

  test('should render the navigation links', async () => {
    await render(AppHeader, {
      imports: [RouterLink, RouterLinkActive],
    });
    const charactersLink = screen.getByRole('link', { name: /Characters/i });
    const episodesLink = screen.getByRole('link', { name: /Episodes/i });

    expect(charactersLink).toBeVisible();
    expect(episodesLink).toBeVisible();
  });
});