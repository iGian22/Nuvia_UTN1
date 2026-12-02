import { Router } from 'express';
import { body } from 'express-validator';
import * as c from '../controllers/category.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';

const r = Router();

r.get('/', c.list);

r.post(
  '/',
  authenticate,
  [
    body('name').trim().isLength({ min: 2, max: 50 }),
    body('color').optional().matches(/^#[0-9a-fA-F]{6}$/)
  ],
  validate,
  c.create
);

r.put(
  '/:id',
  authenticate,
  [
    body('name').optional().trim().isLength({ min: 2, max: 50 }),
    body('color').optional().matches(/^#[0-9a-fA-F]{6}$/)
  ],
  validate,
  c.update
);

r.delete('/:id', authenticate, c.remove);

export default r;
