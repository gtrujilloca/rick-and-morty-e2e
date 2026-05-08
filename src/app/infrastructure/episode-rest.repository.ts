import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { EpisodeRepository } from "@/domain/episode/episode-repository";
import { Episode, EpisodeDto, EpisodeListResponse } from "@/domain/episode/episode.model";

@Injectable()
export class EpisodeRestRepository implements EpisodeRepository {
  private readonly baseUrl = `${environment.baseApiPath}/episode`;

  async getAll(page: number = 1): Promise<EpisodeListResponse> {
    const response = await fetch(`${this.baseUrl}?page=${page}`);

    if (!response.ok) throw new Error("Failed to fetch episodes from API.");

    const data = await response.json();
    const episodes = data.results.map((episode: EpisodeDto) =>
      this.fromObject(episode),
    );
    return { info: data.info, results: episodes };
  }

  async getById(id: string): Promise<Episode> {
    const response = await fetch(`${this.baseUrl}/${id}`);

    if (response.status === 404)
      throw new Error(`Episode with ID ${id} not found.`);
    if (!response.ok)
      throw new Error(`Failed to fetch character with ID ${id} from API.`);

    const data = await response.json();
    return this.fromObject(data);
  }

  private fromObject(data: EpisodeDto): Episode {
    const {
      id,
      name,
      air_date,
      episode,
      characters,
      url,
      created
    } = data;

    return {
      id: id.toString(),
      name,
      airDate: air_date,
      episode,
      characters,
      url,
      createdAt: created,
    };
  }
}
