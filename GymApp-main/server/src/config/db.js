
const mongoose=require('mongoose');
const config = require('./config');
const connectDb=async()=>{
    try{
        await mongoose.connect(config.MONGO_URI);
        console.log("database connnected successfully");
    }
    catch(err){
        console.log(err);
    }

}
module.exports=connectDb;