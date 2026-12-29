const express=require('express');
const createAnnouncements = require('../controller/announcementController');
const adminMiddleware = require('../middlewares/adminMiddleware');
const announcementRouter=express.Router();
announcementRouter.post('/announcements',adminMiddleware,createAnnouncements);
module.exports=announcementRouter;