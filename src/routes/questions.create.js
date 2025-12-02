/*
  Questions Create Router
  Hosts POST /questions to create a new question with its own set of options.
  Uses in-memory mock data from src/data/questions.js and src/data/options.js for now.
*/

const { Router } = require('express');
const router = Router();
const questions = require('../data/questions.js');
const options = require('../data/options.js');

/**
 * POST /question
 * Creates a new question with its own set of options.
 *
 * Request Body (application/json):
 * {
 *   text: string, // required, non-empty
 *   options: [ // required, array with >= 2 items
 *     { text: string, isCorrect: boolean }
 *   ]
 * }
 *
 * Rules/Validation:
 * - text must be a non-empty string.
 * - options must be an array with at least 2 entries.
 * - each option.text must be a non-empty string.
 * - exactly one option must have isCorrect === true (to match current quiz model).
 *
 * Responses:
 * - 201 Created
 *   {
 *     question: { id: number, text: string },
 *     options: Array<{ id: number, questionId: number, text: string, isCorrect: boolean }>
 *   }
 * - 400 Bad Request on validation errors
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {void}
 */
function createQuestionWithOptions(req, res) {
  const { text, options: optionInputs } = req.body || {};

  // Basic validation
  if (typeof text !== 'string' || text.trim().length === 0) {
    return res.status(400).json({ message: 'Invalid body: "text" is required and must be a non-empty string.' });
  }

  if (!Array.isArray(optionInputs) || optionInputs.length < 2) {
    return res.status(400).json({ message: 'Invalid body: "options" must be an array with at least 2 items.' });
  }

  // Validate each option and count correct ones
  let correctCount = 0;
  for (const opt of optionInputs) {
    if (!opt || typeof opt.text !== 'string' || opt.text.trim().length === 0) {
      return res.status(400).json({ message: 'Invalid body: each option must have a non-empty "text" field.' });
    }
    if (typeof opt.isCorrect !== 'boolean') {
      return res.status(400).json({ message: 'Invalid body: each option must include boolean "isCorrect".' });
    }
    if (opt.isCorrect) correctCount += 1;
  }

  if (correctCount !== 1) {
    return res.status(400).json({ message: 'Invalid body: exactly one option must have isCorrect=true.' });
  }

  // Generate new IDs
  const nextQuestionId = (questions.length ? Math.max(...questions.map(q => q.id)) : 0) + 1;
  const nextOptionBaseId = (options.length ? Math.max(...options.map(o => o.id)) : 0) + 1;

  // Create and insert question
  const newQuestion = { id: nextQuestionId, text: text.trim() };
  questions.push(newQuestion);

  // Create and insert options mapped to the new question
  const createdOptions = optionInputs.map((opt, idx) => {
    const created = {
      id: nextOptionBaseId + idx,
      questionId: newQuestion.id,
      text: opt.text.trim(),
      isCorrect: !!opt.isCorrect,
    };
    options.push(created);
    return created;
  });

  return res.status(201).json({
    question: newQuestion,
    options: createdOptions,
  });
}

// Route mapping: POST /questions -> createQuestionWithOptions
router.post('/', createQuestionWithOptions);

module.exports = router;
