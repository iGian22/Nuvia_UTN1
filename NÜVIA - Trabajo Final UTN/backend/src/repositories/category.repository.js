import Category from '../models/Category.js';
export const categories={list:()=>Category.find().sort({name:1}),byId:(id)=>Category.findById(id),create:(data)=>Category.create(data),update:(id,data)=>Category.findByIdAndUpdate(id,data,{new:true,runValidators:true}),remove:(id)=>Category.findByIdAndDelete(id)};
