// Mock "questions" table
// Each question has: id (number), text (string)

/**
 * @typedef {Object} Question
 * @property {number} id
 * @property {string} text
 */

/** @type {Question[]} */
const questions = [
  { id: 1, text: 'What is the capital of France?' },
  { id: 2, text: 'Which language runs in a web browser?' },
  { id: 3, text: 'What does HTTP stand for?' },
  { id: 4, text: 'Which company developed the React library?' },
];

module.exports = questions;
