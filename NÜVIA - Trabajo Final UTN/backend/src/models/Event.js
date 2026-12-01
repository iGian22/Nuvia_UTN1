import mongoose from 'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true,trim:true,maxlength:120},description:{type:String,required:true,maxlength:3000},location:{type:String,required:true,maxlength:160},startsAt:{type:Date,required:true},endsAt:Date,coverImage:{type:String,default:''},category:{type:mongoose.Schema.Types.ObjectId,ref:'Category',required:true},createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}},{timestamps:true});
schema.index({title:'text',description:'text',location:'text'});
export default mongoose.model('Event',schema);
