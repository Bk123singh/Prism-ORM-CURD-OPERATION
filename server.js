const express = require('express');
const instagramRoutes = require('./routes/instagramRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', instagramRoutes);

app.get('/', (req, res) => {
  res.send('Prisma ORM Instagram CRUD API is running');
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Invalid JSON payload',
      message: 'Please send valid JSON with double-quoted property names',
      details: err.message,
    });
  }
  next(err);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
