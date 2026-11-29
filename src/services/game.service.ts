import * as repository from '../repositories/game.repository.js';
import type {CreateGameInput} from '../models/game.model.js';
export class HttpError extends Error {
 constructor(public status: number, message: string, public details?: string[]) { super(message); }
}
function parseId(value: unknown): number {
 if (typeof value !== 'string' || !/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) <= 0) {
  throw new HttpError(400, 'Identifiant invalide');
 }
 return Number(value);
}
function validate(body: unknown): CreateGameInput {
 if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'Données invalides');
 const {title, editor, genre, releaseYear, rating} = body as Record<string, unknown>;
 const errors: string[] = [];
 if (typeof title !== 'string' || !title.trim()) errors.push('Le titre est obligatoire');
 if (typeof editor !== 'string' || !editor.trim()) errors.push('L’éditeur est obligatoire');
 if (typeof genre !== 'string' || !genre.trim()) errors.push('Le genre est obligatoire');
 if (typeof releaseYear !== 'number' || !Number.isInteger(releaseYear) || releaseYear < 1950 || releaseYear > 2100) errors.push('L’année doit être un entier entre 1950 et 2100');
 if (typeof rating !== 'number' || !Number.isFinite(rating) || rating < 0 || rating > 10) errors.push('La note doit être comprise entre 0 et 10');
 if (errors.length) throw new HttpError(400, 'Données invalides', errors);
 return {title: (title as string).trim(), editor: (editor as string).trim(), genre: (genre as string).trim(), releaseYear: releaseYear as number, rating: rating as number};
}
export function listGames() { return repository.findAll(); }
export function getGame(value: unknown) {
 const game = repository.findById(parseId(value));
 if (!game) throw new HttpError(404, 'Jeu introuvable');
 return game;
}
export function createGame(body: unknown) { return repository.create(validate(body)); }
export function updateGame(value: unknown, body: unknown) {
 const game = getGame(value);
 return repository.update(game.id, validate(body));
}
export function deleteGame(value: unknown) { repository.remove(getGame(value).id); }
