import { Character, CharacterListResponse } from "./character.model";

export abstract class CharacterRepository {
  abstract getAll(page: number): Promise<CharacterListResponse>;
  abstract getById(id: string): Promise<Character>;
}
