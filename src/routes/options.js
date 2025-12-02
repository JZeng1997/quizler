/*
  Options Router
  Exposes endpoints under /options for working with question options.
  Uses in-memory mock data from src/data/options.js for now.
*/

const { Router } = require('express');
const router = Router();
const options = require('../data/options.js');

/**
 * GET /options/:id
 * Returns all options for the specified question id.
 *
 * Path Params:
 * - id: number (required) — the question ID
 *
 * Responses:
 * - 200 OK
 *   {
 *     questionId: number,
 *     options: Option[]
 *   }
 * - 400 Bad Request on missing/invalid id
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {void}
 */
function getQuestionOptions(req, res) {
  const rawId = req.params.id;
  const id = Number(rawId);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'Invalid or missing id path parameter. Expected positive integer.' });
  }

  const result = options.filter(option => option.questionId === id);

  if (result.length === 0) {
    return res.status(404).json({ message: 'No options found for the specified question. Confirm question exists.' });
  }

  return res.status(200).json({
    questionId: id,
    options: result,
  });
}

// Route mapping: GET /options/:id -> getQuestionOptions
router.get('/:id', getQuestionOptions);

module.exports = router;