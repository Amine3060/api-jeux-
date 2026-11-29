import {db} from '../database/database.js';
import type {Game, CreateGameInput} from '../models/game.model.js';
const columns = 'id, title, editor, release_year AS releaseYear, genre, rating';
export function findAll(): Game[] {
 return db.prepare(`SELECT ${columns} FROM games ORDER BY id`).all() as Game[];
}
export function findById(id: number): Game | undefined {
 return db.prepare(`SELECT ${columns} FROM games WHERE id = ?`).get(id) as Game | undefined;
}
export function create(input: CreateGameInput): Game {
 const result = db.prepare('INSERT INTO games (title, editor, release_year, genre, rating) VALUES (@title, @editor, @releaseYear, @genre, @rating)').run(input);
 return findById(Number(result.lastInsertRowid))!;
}
export function update(id: number, input: CreateGameInput): Game {
 db.prepare('UPDATE games SET title=@title, editor=@editor, release_year=@releaseYear, genre=@genre, rating=@rating WHERE id=@id').run({...input, id});
 return findById(id)!;
}
export function remove(id: number): void {
 db.prepare('DELETE FROM games WHERE id = ?').run(id);
}
