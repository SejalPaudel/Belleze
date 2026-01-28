const { createReview, deleteReview, getReviewsByProduct } = require('../controllers/reviewController');
const authGuard = require('../helpers/authGuard');

const express = require('express').Router();

express.post("/createreview",authGuard, createReview);
express.delete("/deletereview/:id", deleteReview);
express.get("/:productId", getReviewsByProduct);
module.exports = express;