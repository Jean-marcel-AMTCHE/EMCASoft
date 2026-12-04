require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('JWT_SECRET manquant ou trop court (32 caractères minimum).');
  process.exit(1);
}

const origines = [process.env.FRONTEND_URL, 'http://localhost:5173'].filter(Boolean);

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || origines.includes(origin)) return cb(null, true);
    cb(new Error('Origine non autorisée'));
  }
}));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false
}));
app.use(express.json({ limit: '10kb' }));

app.get('/', (req, res) => res.json({ message: 'API EMCASoft en ligne' }));
app.use('/api/auth', require('./routes/auth'));

app.use((err, req, res, next) => {
  console.error('Erreur :', err.message);
  res.status(err.message === 'Origine non autorisée' ? 403 : 500)
    .json({ message: 'Requête refusée.' });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connecté');
    app.listen(process.env.PORT, () =>
      console.log(`Serveur sur le port ${process.env.PORT}`));
  })
  .catch((err) => console.error('Erreur MongoDB :', err.message));