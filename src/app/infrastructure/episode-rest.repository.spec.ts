import { generateEpisodeDtoMock } from '@/domain/mocks/episode.mock';
import { EpisodeRestRepository } from './episode-rest.repository';

describe('EpisodeRestRepository', () => {
  let repository: EpisodeRestRepository;
  const episodeDtoMock = generateEpisodeDtoMock();

  beforeEach(() => {
    repository = new EpisodeRestRepository();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('should return mapped episodes with info for a given page', async () => {
    const serviceResponse = { info: { count: 51, pages: 3, next: 'https://rickandmortyapi.com/api/episode?page=2', prev: null }, results: [episodeDtoMock] };

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => (serviceResponse),
    } as Response);

    const result = await repository.getAll(1);

    const { id, created, air_date,...rest } = episodeDtoMock;

    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('?page=1'));
    expect(result.info).toEqual(serviceResponse.info);
    expect(result.results).toHaveLength(1);
    expect(result.results[0]).toEqual({
      ...rest,
      id: id.toString(),
      createdAt: created,
      airDate: air_date,
    });
  });

  test('should default to page 1 when no argument is provided', async () => {
    const serviceResponse = { info: { count: 51, pages: 3, next: 'https://rickandmortyapi.com/api/episode?page=2', prev: null }, results: [episodeDtoMock] };

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => (serviceResponse),
    } as Response);

    const result = await repository.getAll();

    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('?page=1'));
    expect(result.results).toHaveLength(1);
  });

  test('should throw when the response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
    } as Response);

    await expect(repository.getAll()).rejects.toThrow('Failed to fetch episodes from API.');
  });

  test('should get episode by ID and return mapped episode', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => (episodeDtoMock),
    } as Response);

    const result = await repository.getById('1');

    const { id, created, air_date, ...rest } = episodeDtoMock;

    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/1'));
    expect(result).toEqual({
      ...rest,
      id: id.toString(),
      createdAt: created,
      airDate: air_date,
    });
  });

  test('should throw when episode with given ID is not found', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      status: 404,
      ok: false,
    } as Response);

    await expect(repository.getById('999')).rejects.toThrow('Episode with ID 999 not found.');
  });

  test('should throw when fetching episode by ID fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      status: 500,
      ok: false,
    } as Response);

    await expect(repository.getById('1')).rejects.toThrow('Failed to fetch character with ID 1 from API.');
  });
});