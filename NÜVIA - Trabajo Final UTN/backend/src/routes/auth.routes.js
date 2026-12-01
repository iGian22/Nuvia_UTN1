import {Router} from 'express';import {body} from 'express-validator';
import * as c from '../controllers/auth.controller.js';import {validate} from '../middlewares/validate.middleware.js';import {authenticate} from '../middlewares/auth.middleware.js';
const r=Router();
r.post('/register',[body('name').trim().isLength({min:2,max:80}),body('email').isEmail().normalizeEmail(),body('password').isLength({min:8})],validate,c.register);
r.post('/login',[body('email').isEmail().normalizeEmail(),body('password').notEmpty()],validate,c.login);
r.post('/verify-email',[body('token').isString().notEmpty()],validate,c.verify);
r.get('/me',authenticate,c.me);export default r;
