const announcementModel = require("../model/announcement");

const createAnnouncements=async(req,res)=>{
    const {title,description}=req.body;
    if(!title || !description){
        return res.status(400).json({
            message:"Title and Description is required"
        })
    }
    
    const announcement=await announcementModel.create({
        title,description
    })
    return res.status(201).json({
        message:"Announcement Created Successfully",
        data:{
            title,description
        }
    })

}
module.exports=createAnnouncements;