import {validationResult} from 'express-validator';
export function validate(req,res,next){const result=validationResult(req);if(!result.isEmpty())return res.status(422).json({message:'Datos inválidos',errors:result.array()});next();}
