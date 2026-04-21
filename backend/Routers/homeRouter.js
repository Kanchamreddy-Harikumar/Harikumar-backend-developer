const express = require('express');
const homeRouter = express.Router();
const { home } = require('../Controllers/homeController.js');
const { authMiddleware } = require('../Middlewares/authMiddleware.js');
const {allAccessMiddleware}=require('../Middlewares/allAccessMiddleware.js');

homeRouter.get('/home',authMiddleware, allAccessMiddleware,home);

module.exports = { homeRouter };