import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,unique:true,maxlength:50},slug:{type:String,required:true,unique:true},description:{type:String,default:'',maxlength:180},color:{type:String,default:'#9877ff'}},{timestamps:true});
export default mongoose.model('Category',schema);
