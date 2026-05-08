import { Character } from '@/domain/character/character.model';
import { generateCharacterDtoMock } from '@/domain/mocks/character.mock';
import { CharacterRestRepository } from './character-rest.repository';

const mockInfo = { count: 826, pages: 42, next: 'https://rickandmortyapi.com/api/character?page=2', prev: null };

describe('CharacterRestRepository', () => {
  let repository: CharacterRestRepository;
  const characterDtoMock = generateCharacterDtoMock();

  beforeEach(() => {
    repository = new CharacterRestRepository();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getAll', () => {
    test('should return mapped characters with info for a given page', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: async () => ({ info: mockInfo, results: [characterDtoMock] }),
      } as Response);

      const result = await repository.getAll(1);

      const { image, episode, created, id, url, ...rest } = characterDtoMock;

      const expectedCharacter = {
        ...rest,
        id: id.toString(),
        imageUrl: image,
        episodes: episode,
        createdAt: created,
        characterUrl: url,
      } as Character;

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('?page=1'));
      expect(result.info).toEqual(mockInfo);
      expect(result.results).toHaveLength(1);
      expect(result.results[0]).toEqual(expectedCharacter);
    });

    test('should default to page 1 when no argument is provided', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: async () => ({ info: mockInfo, results: [characterDtoMock] }),
      } as Response);

      await repository.getAll();

      expect(fetch).toHaveBeenCalledWith(expect.stringContaining('?page=1'));
    });

    test('should throw when the response is not ok', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: false,
      } as Response);

      await expect(repository.getAll(1)).rejects.toThrow('Failed to fetch characters from API.');
    });
  });
});