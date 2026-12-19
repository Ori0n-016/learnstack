import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import quizRouter from './routes/quiz.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());          
app.use(express.json());  

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.use('/api/quiz', quizRouter);
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`🚀 LearnStack API läuft auf http://localhost:${PORT}`);
});