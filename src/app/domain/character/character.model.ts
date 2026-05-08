import { Info } from "../shared.model";

export interface CharacterListResponse {
  info: Info;
  results: Character[];
}

export interface CharacterDto {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin: CharacterOrigin;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface Character {
  id: string;
  name: string;
  status: Status;
  species: Species;
  gender: Gender;
  origin: CharacterOrigin;
  imageUrl: string;
  episodes: string[];
  createdAt: string;
  characterUrl: string;
}

export interface CharacterOrigin {
  name: string;
  url: string;
}

export type Gender = "Female" | "Male" | "unknown";

export type Species = "Alien" | "Human";

export type Status = "Alive" | "Dead" | "unknown";

export interface Location {
  name: string;
  url: string;
}
