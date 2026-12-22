const express = require('express');
const cors = require('cors');

const env = require('./config/env');
const noteRoutes = require('./routes/noteRoutes');
const reminderRoutes = require('./routes/reminderRoutes');
const authRoutes = require('./routes/authRoutes'); // stub — real implementation in Phase 6

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/notes', noteRoutes);
// Reminders architecture (routes/controller/service/repository) is in
// place, but the underlying table doesn't exist until Phase 5 — see
// docs/DATA_MODEL.md. Mounting this now would 500 on every call.
// app.use('/api', reminderRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('StrideNote API is Running!');
});

app.listen(env.port, () => {
  console.log(`Server running on port ${env.port}`);
});
