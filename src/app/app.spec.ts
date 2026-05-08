import { ActivatedRoute, provideRouter, RouterOutlet } from '@angular/router';
import { render } from '@testing-library/angular';
import { screen } from '@testing-library/dom';
import { App } from './app';
import { AppHeader } from './application/components/app-header/app-header';
import { routes } from './app.routes';

describe('App', () => {
  test('should create the app', async () => {
    await render(App, {
      imports: [RouterOutlet, AppHeader],
      providers: [provideRouter(routes)],
    });
    expect(screen.getByRole('main')).toBeVisible();
  });

  test('should render header', async () => {
    await render(App, {
      imports: [RouterOutlet ,AppHeader],
      providers: [provideRouter(routes)],
    });
    expect(screen.getByRole('navigation')).toBeVisible();
  });
});
