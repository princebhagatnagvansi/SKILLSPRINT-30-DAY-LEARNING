import mongoose from 'mongoose';
const topicSchema=new mongoose.Schema({ name:{type:String,required:true}, completed:{type:Boolean,default:false}, completedAt:Date },{_id:true});
const questionSchema=new mongoose.Schema({ topic:{type:String,required:true}, target:{type:Number,default:0,min:0}, completed:{type:Number,default:0,min:0} },{_id:true});
const videoSchema=new mongoose.Schema({ topic:String,url:String,publicId:String,uploadedAt:Date,notes:String },{_id:true});
const daySchema=new mongoose.Schema({ dayNumber:{type:Number,required:true}, title:String, topics:[topicSchema], questionGroups:[questionSchema], video:videoSchema, notes:{type:String,default:''} },{_id:true});
const planSchema=new mongoose.Schema({ user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true}, title:{type:String,required:true,default:'30 Day Interview Sprint'}, days:[daySchema] },{timestamps:true});
export default mongoose.model('StudyPlan',planSchema);
