import {Router} from 'express';
import * as controller from '../controllers/game.controller.js';
export const gameRoutes = Router();
gameRoutes.get('/', controller.list);
gameRoutes.get('/:id', controller.get);
gameRoutes.post('/', controller.create);
gameRoutes.put('/:id', controller.update);
gameRoutes.delete('/:id', controller.remove);
