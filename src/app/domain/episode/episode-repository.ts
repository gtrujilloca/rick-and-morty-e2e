import { Episode, EpisodeListResponse } from "./episode.model";

export abstract class EpisodeRepository {
  abstract getAll(page: number): Promise<EpisodeListResponse>;
  abstract getById(id: string): Promise<Episode>;
}
