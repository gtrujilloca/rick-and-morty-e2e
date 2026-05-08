import { Injectable } from "@angular/core";
import { CharacterRepository } from "@/domain/character/character-repository";
import {
  CharacterListResponse,
  Character,
  CharacterDto,
  Status,
  Species,
  Gender,
} from "@/domain/character/character.model";
import { environment } from "../../environments/environment";

@Injectable()
export class CharacterRestRepository implements CharacterRepository {
  private readonly baseUrl = `${environment.baseApiPath}/character`;

  async getAll(page: number = 1): Promise<CharacterListResponse> {
    const response = await fetch(`${this.baseUrl}?page=${page}`);

    if (!response.ok) throw new Error("Failed to fetch characters from API.");

    const data = await response.json();
    const characters = data.results.map((character: CharacterDto) =>
      this.fromObject(character),
    );
    return { info: data.info, results: characters };
  }

  async getById(id: string): Promise<Character> {
    const response = await fetch(`${this.baseUrl}/${id}`);

    if (response.status === 404)
      throw new Error(`Character with ID ${id} not found.`);
    if (!response.ok)
      throw new Error(`Failed to fetch character with ID ${id} from API.`);

    const data = await response.json();
    return this.fromObject(data);
  }

  private fromObject(character: CharacterDto): Character {
    const {
      id,
      name,
      status,
      species,
      gender,
      origin,
      image,
      episode,
      url,
      created,
    } = character;

    return {
      id: id.toString(),
      name,
      status: status as Status,
      species: species as Species,
      gender: gender as Gender,
      origin,
      imageUrl: image,
      episodes: episode,
      characterUrl: url,
      createdAt: created,
    };
  }
}
