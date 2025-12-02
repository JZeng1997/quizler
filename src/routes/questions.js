/*
  Questions Router
  Exposes endpoints under /questions for working with quiz questions.
  Uses in-memory mock data from src/data/questions.js for now.
*/

const { Router } = require('express');
const router = Router();
const questions = require('../data/questions.js');

/**
 * GET /questions
 * Returns all questions from the mock data store.
 *
 * Response: 200 OK
 * {
 *   questions: Question[]
 * }
 *
 * Notes:
 * - Placeholder implementation using an in-memory array.
 * - Replace with real data access when a database is introduced.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {void}
 */
function getAllQuestions(req, res) {
  res.status(200).json({ questions });
}

// Route mappings
// GET /questions -> getAllQuestions
router.get('/', getAllQuestions);

module.exports = router;