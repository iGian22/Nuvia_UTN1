import {Router} from 'express';import {body} from 'express-validator';import * as c from '../controllers/category.controller.js';import {authenticate,requireAdmin} from '../middlewares/auth.middleware.js';import {validate} from '../middlewares/validate.middleware.js';
const r=Router();r.get('/',c.list);
r.post('/',authenticate,requireAdmin,[body('name').trim().isLength({min:2,max:50}),body('color').optional().matches(/^#[0-9a-fA-F]{6}$/)],validate,c.create);
r.put('/:id',authenticate,requireAdmin,[body('name').optional().trim().isLength({min:2,max:50}),body('color').optional().matches(/^#[0-9a-fA-F]{6}$/)],validate,c.update);
r.delete('/:id',authenticate,requireAdmin,c.remove);export default r;
