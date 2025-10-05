const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// EJS
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => res.render('index'));
app.get('/about', (req, res) => res.render('about'));
app.get('/projects', (req, res) => res.render('projects'));
app.get('/experience', (req, res) => res.render('experience'));
app.get('/contact', (req, res) => res.render('contact'));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
