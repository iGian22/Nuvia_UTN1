import {Router} from 'express';import auth from './auth.routes.js';import events from './event.routes.js';import categories from './category.routes.js';
const r=Router();r.use('/auth',auth);r.use('/events',events);r.use('/categories',categories);export default r;
