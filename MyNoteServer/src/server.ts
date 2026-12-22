import express from 'express';
import cors from 'cors';

import { env } from './config/env';
import noteRoutes from './routes/noteRoutes';
// import reminderRoutes from './routes/reminderRoutes'; // enable once Phase 5 creates the reminders table — see docs/DATA_MODEL.md
import authRoutes from './routes/authRoutes'; // stub — real implementation in Phase 6

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/notes', noteRoutes);
// app.use('/api', reminderRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (_req, res) => {
  res.send('StrideNote API is Running!');
});

app.listen(env.port, () => {
  console.log(`Server running on port ${env.port}`);
});
