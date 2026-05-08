import { Character, CharacterDto } from "../character/character.model";

export function generateCharacterDtoMock(): CharacterDto {
  return {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    episode: ['https://rickandmortyapi.com/api/episode/1'],
    url: 'https://rickandmortyapi.com/api/character/1',
    created: '2017-11-04T18:48:46.250Z',
  }
}

export function generateCharacterMock(): Character {
  return {
    id: '1',
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
    episodes: ['https://rickandmortyapi.com/api/episode/1'],
    imageUrl: 'https://rickandmortyapi.com/api/character/1',
    createdAt: '2017-11-04T18:48:46.250Z',
    characterUrl: 'https://rickandmortyapi.com/api/character/1',
  }
}