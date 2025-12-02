// Mock "options" table
// Each option has: id (number), questionId (number), text (string), isCorrect (boolean)

/**
 * @typedef {Object} Option
 * @property {number} id
 * @property {number} questionId
 * @property {string} text
 * @property {boolean} isCorrect
 */

/** @type {Option[]} */
const options = [
  // Q1: What is the capital of France?
  { id: 1, questionId: 1, text: 'Paris', isCorrect: true },
  { id: 2, questionId: 1, text: 'London', isCorrect: false },
  { id: 3, questionId: 1, text: 'Berlin', isCorrect: false },
  { id: 4, questionId: 1, text: 'Madrid', isCorrect: false },

  // Q2: Which language runs in a web browser?
  { id: 5, questionId: 2, text: 'JavaScript', isCorrect: true },
  { id: 6, questionId: 2, text: 'Python', isCorrect: false },
  { id: 7, questionId: 2, text: 'C', isCorrect: false },
  { id: 8, questionId: 2, text: 'Java', isCorrect: false },

  // Q3: What does HTTP stand for?
  { id: 9, questionId: 3, text: 'HyperText Transfer Protocol', isCorrect: true },
  { id: 10, questionId: 3, text: 'High Transfer Text Protocol', isCorrect: false },
  { id: 11, questionId: 3, text: 'Hyperlink Transmission Transport', isCorrect: false },
  { id: 12, questionId: 3, text: 'Hyper Terminal Transfer Process', isCorrect: false },

  // Q4: Which company developed the React library?
  { id: 13, questionId: 4, text: 'Facebook (Meta)', isCorrect: true },
  { id: 14, questionId: 4, text: 'Google', isCorrect: false },
  { id: 15, questionId: 4, text: 'Microsoft', isCorrect: false },
  { id: 16, questionId: 4, text: 'Twitter', isCorrect: false },
];

module.exports = options;
