import {eventService as s} from '../services/event.service.js';
export const list=async(req,res,next)=>{try{res.json(await s.list({...req.query,userId:req.user?.id}));}catch(e){next(e);}};
export const get=async(req,res,next)=>{try{res.json(await s.get(req.params.id));}catch(e){next(e);}};
export const create=async(req,res,next)=>{try{res.status(201).json(await s.create(req.body,req.user.id));}catch(e){next(e);}};
export const update=async(req,res,next)=>{try{res.json(await s.update(req.params.id,req.body,req.user.id));}catch(e){next(e);}};
export const remove=async(req,res,next)=>{try{await s.remove(req.params.id,req.user.id);res.json({message:'Evento eliminado'});}catch(e){next(e);}};
