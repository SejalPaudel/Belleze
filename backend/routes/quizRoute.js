
const express = require("express").Router();
const { submitQuiz, getResults} = require("../controllers/skinquizController");

express.post("/submit", submitQuiz);
express.get("/results", getResults);

module.exports = express;
