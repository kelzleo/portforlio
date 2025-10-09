const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// parse form bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// make current year available in all views
app.use((req, res, next) => {
  res.locals.currentYear = new Date().getFullYear();
  next();
});

// EJS
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => res.render('index'));
app.get('/about', (req, res) => res.render('about'));
app.get('/projects', (req, res) => res.render('projects'));
app.get('/experience', (req, res) => res.render('experience'));
app.get('/contact', (req, res) => {
  const sent = req.query.sent === '1';
  res.render('contact', { sent });
});

// contact POST - simple console log and redirect (change to email/db later)
app.post('/contact', (req, res) => {
  console.log('[contact] ', req.body);
  // you can integrate nodemailer or a DB here
  res.redirect('/contact?sent=1');
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
