const mongoose=require('mongoose');
const announcementSchema=new mongoose.Schema({
    title:{
        type:String,
    minlength:2,
    required:true},
    description:{
        type:String,
        minlength:3,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Admin",
        
    },
    expireAt: {
  type: Date,
  default:null,
},
},{
        timestamps:true
    }
)
const announcementModel=mongoose.model("announcement",announcementSchema);
module.exports=announcementModel