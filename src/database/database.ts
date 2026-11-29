import Database from 'better-sqlite3';
import path from 'node:path';
import fs from 'node:fs';
import {projectRoot} from '../config/paths.js';
export const db = new Database(path.join(projectRoot, 'src/database/game.db'));
db.exec(fs.readFileSync(path.join(projectRoot, 'src/database/schema.sql'), 'utf8'));
