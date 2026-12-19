import db from '../db.js';
import { questions } from './questions.js';

const insert = db.prepare(`
    INSERT OR IGNORE INTO questions (id, question, options, correct, explanation)
    VALUES (@id, @question, @options, @correct, @explanation)
`);

const seed = db.transaction((qs) => {
    for (const q of qs) {
        insert.run({
            id: q.id,
            question: q.question,
            options: JSON.stringify(q.options),
            correct: q.correct,
            explanation: q.explanation
        });
    }
});

seed(questions);
console.log(`✅ ${questions.length} Fragen geseedet`);