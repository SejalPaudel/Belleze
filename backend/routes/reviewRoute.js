const { createReview, deleteReview, getReviewById, updateReview, getReviewsByProduct} =require('../controllers/reviewController');
const authGuard = require('../helpers/authGuard');

const express = require('express').Router();

express.post("/createreview",authGuard, createReview);
express.delete("/deletereview/:id", authGuard,deleteReview);
express.get("/getreview/:id", authGuard, getReviewsByProduct);
// express.put("/updatereview/:id", authGuard, updateReview);

module.exports = express;