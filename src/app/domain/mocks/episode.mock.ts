import { Episode, EpisodeDto } from "../episode/episode.model";

export function generateEpisodeDtoMock(): EpisodeDto {
  return {
    id: 1,
    name: 'Pilot',
    air_date: 'December 2, 2013',
    episode: 'S01E01',
    characters: ['https://rickandmortyapi.com/api/character/1'],
    url: 'https://rickandmortyapi.com/api/episode/1',
    created: '2017-11-10T12:56:33.798Z'
  }
}

export function generateEpisodeMock(): Episode {
  return {
    id: '1',
    name: 'Pilot',
    airDate: 'December 2, 2013',
    episode: 'S01E01',
    characters: ['https://rickandmortyapi.com/api/character/1'],
    url: 'https://rickandmortyapi.com/api/episode/1',
    createdAt: '2017-11-10T12:56:33.798Z'
  }
}