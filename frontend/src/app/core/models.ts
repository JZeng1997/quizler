export interface Question {
  id: number;
  text: string;
}

export interface Option {
  id: number;
  questionId: number;
  text: string;
  isCorrect: boolean;
}

export interface CreateQuestionPayload {
  text: string;
  options: Array<{ text: string; isCorrect: boolean }>;
}
