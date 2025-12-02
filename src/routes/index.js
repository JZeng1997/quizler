const { Router } = require('express');
const health = require('./health');
const questions = require('./questions');
const questionsCreate = require('./questions.create');
const options = require('./options');

const router = Router();

router.use('/health', health);
// Mounts the Questions routers: base path = /questions
// - GET /questions (list)
router.use('/questions', questions);
// - POST /questions (create)
router.use('/question', questionsCreate);

router.use('/options', options);

// Base welcome route
router.get('/', (req, res) => {
  res.json({ name: 'Quizler API', status: 'ok' });
});

module.exports = router;
