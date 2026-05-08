import { Info } from "../shared.model";

export interface EpisodeListResponse {
  info: Info;
  results: Episode[];
}

export interface EpisodeDto {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
}

export interface Episode {
  id: string;
  name: string;
  airDate: string;
  episode: string;
  characters: string[];
  url: string;
  createdAt: string;
}
