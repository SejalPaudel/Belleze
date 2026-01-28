<<<<<<< HEAD
const { createReview, deleteReview, getReviewsByProduct } = require('../controllers/reviewController');
=======
const { createReview, deleteReview, getReviewById, updateReview, getReviewsByProduct} =require('../controllers/reviewController');
>>>>>>> bf97249913c63ea0c994f05eb49270c38dd74b7f
const authGuard = require('../helpers/authGuard');

const express = require('express').Router();

express.post("/createreview",authGuard, createReview);
express.delete("/deletereview/:id", deleteReview);
<<<<<<< HEAD
express.get("/:productId", getReviewsByProduct);
=======
express.get("/getreview/:id", authGuard, getReviewsByProduct);
// express.put("/updatereview/:id", authGuard, updateReview);

>>>>>>> bf97249913c63ea0c994f05eb49270c38dd74b7f
module.exports = express;