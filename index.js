import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import weatherRouter from './weather.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Other routes...

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Mount weather router
app.use('/api/weather', weatherRouter);

// API information
app.get('/api/info', (req, res) => {
  res.json({
    name: 'Weather Service API',
    version: '1.0.0',
    endpoints: [
      '/api/weather/:city',
      '/api/greet/:name',
      '/api/data'
    ]
  });
});

// Documentation redirect
app.get('/docs', (req, res) => {
  res.redirect('/api/info');
});

// Homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Greeting route
app.get('/api/greet/:name', (req, res) => {
  const name = req.params.name;

  res.status(200).json({
    message: `Hello, ${name}!`
  });
});

// Data routes
app.route('/api/data')
  .get((req, res) => {
    res.status(200).json({
      message: 'Data retrieved successfully'
    });
  })
  .post((req, res) => {
    res.status(201).json({
      message: 'Data created successfully'
    });
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
