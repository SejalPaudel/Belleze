const { createReview, deleteReview, getReviewsByProduct } = require('../controllers/reviewController');
const authGuard = require('../helpers/authGuard');

const express = require('express').Router();

express.post("/createreview",authGuard, createReview);
express.delete("/deletereview/:id", deleteReview);
express.get("/:productId", getReviewsByProduct);
// express.put("/updatereview/:id", authGuard, updateReview);

module.exports = express;