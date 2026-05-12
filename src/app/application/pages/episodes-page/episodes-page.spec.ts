import { render, screen } from "@testing-library/angular";
import EpisodesPage from "./episodes-page";
import { generateEpisodeMock } from "@/domain/mocks/episode.mock";
import { EpisodeRepository } from "@/domain/episode/episode-repository";

describe('EpisodesPage', () => {


  test('should render episodes page title', async () => {
    await render(EpisodesPage);
    expect(screen.getByRole('heading', { name: /episodes page/i })).toBeInTheDocument();
  })

  test('should render episodes cards', async () => {
    const episodeMock = generateEpisodeMock();

    await render(EpisodesPage, {
      componentProviders: [
        {
          provide: EpisodeRepository,
          useValue: {
            getAll: vi.fn().mockResolvedValue({
              info: { count: 2, pages: 1, next: null, prev: null },
              results: [episodeMock]
            })
          }
        }
      ]
    });
    const articles = await screen.findAllByRole('article');
    expect(articles).toHaveLength(1);
    expect(screen.getByRole('heading', { name: episodeMock.name })).toBeInTheDocument();
  });

  test('should no render episodes cards if error occurs', async () => {
    const errorLogSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    await render(EpisodesPage, {
      componentProviders: [
        {
          provide: EpisodeRepository,
          useValue: {
            getAll: vi.fn().mockRejectedValue(new Error('Failed to fetch episodes'))
          }
        }
      ]
    });
    const articles = screen.queryAllByRole('article');
    expect(articles).toHaveLength(0);
    expect(console.error).toHaveBeenCalled();
    errorLogSpy.mockRestore();
  });


});