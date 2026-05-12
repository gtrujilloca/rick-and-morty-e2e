import { CharacterRepository } from "@/domain/character/character-repository";
import { generateCharacterMock } from "@/domain/mocks/character.mock";
import { render, screen } from "@testing-library/angular";
import CharactersPage from "./characters-page";

describe('CharactersPage', () => {


  test('should render characters page title', async () => {
    await render(CharactersPage);
    expect(screen.getByRole('heading', { name: /characters page/i })).toBeInTheDocument();
  });


  test('should render characters cards', async () => {
    const characterMock = generateCharacterMock();
    await render(CharactersPage, {
      componentProviders: [
        {
          provide: CharacterRepository,
          useValue: {
            getAll: vi.fn().mockResolvedValue({
              info: { count: 2, pages: 1, next: null, prev: null },
              results: [characterMock]
            })
          }
        }
      ]
    });
    const articles = await screen.findAllByRole('article');
    expect(articles).toHaveLength(1);
    expect(screen.getByRole('heading', { name: characterMock.name })).toBeInTheDocument();
  });

  test('should no render characters cards if error occurs', async () => {
    const errorLogSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    await render(CharactersPage, {
      componentProviders: [
        {
          provide: CharacterRepository,
          useValue: {
            getAll: vi.fn().mockRejectedValue(new Error('Failed to fetch characters'))
          }
        }
      ]
    });
    const articles = screen.queryAllByRole('article');
    expect(articles).toHaveLength(0);
    expect(console.error).toHaveBeenCalled();
    errorLogSpy.mockRestore();
  });
})