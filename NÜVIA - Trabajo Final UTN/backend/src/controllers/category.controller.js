import {categoryService as s} from '../services/category.service.js';
export const list=async(req,res,next)=>{try{res.json(await s.list());}catch(e){next(e);}};
export const create=async(req,res,next)=>{try{res.status(201).json(await s.create(req.body));}catch(e){next(e);}};
export const update=async(req,res,next)=>{try{res.json(await s.update(req.params.id,req.body));}catch(e){next(e);}};
export const remove=async(req,res,next)=>{try{await s.remove(req.params.id);res.json({message:'Categoría eliminada'});}catch(e){next(e);}};
