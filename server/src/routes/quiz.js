import { Router } from 'express';
import { questions } from '../data/questions.js';

const router = Router();

router.get('/questions', (req, res) => {
  res.json(questions);
});

router.post('/answer', (req, res) => {
  const { questionId, answer } = req.body;

  if (typeof questionId !== 'string' || typeof answer !== 'number') {
    return res.status(400).json({ error: 'questionId (string) und answer (number) erforderlich' });
  }

  const question = questions.find(q => q.id === questionId);
  if (!question) {
    return res.status(404).json({ error: 'Frage nicht gefunden' });
  }
  if (answer < 0 || answer >= question.options.length) {
    return res.status(400).json({ error: 'answer out of range' });
  }

  res.json({
    correct: answer === question.correct,
    correctIndex: question.correct,
    explanation: question.explanation
  });
});

export default router;