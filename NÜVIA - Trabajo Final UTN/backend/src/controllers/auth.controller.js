import {authService} from '../services/auth.service.js';
export const register=async(req,res,next)=>{try{res.status(201).json(await authService.register(req.body));}catch(e){next(e);}};
export const login=async(req,res,next)=>{try{res.json(await authService.login(req.body));}catch(e){next(e);}};
export const verify=async(req,res,next)=>{try{res.json(await authService.verify(req.body.token));}catch(e){next(e);}};
export const me=(req,res)=>res.json({user:req.user});
