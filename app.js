const path = require('path');
const express = require('express');
const { generateItinerary } = require('./travel_planner');

const app = express();
const port = process.env.PORT || 5000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'templates'));
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  const destinations = ['Paris', 'Tokyo', 'New York', 'Bali', 'Rome', 'London'];
  const styles = ['Luxury', 'Comfort', 'Budget'];
  const interests = ['Culture', 'Adventure', 'Food', 'Nature', 'Shopping'];
  const paces = ['Relaxed', 'Balanced', 'Active'];

  res.render('index', { destinations, styles, interests, paces });
});

app.post('/plan', (req, res) => {
  const itinerary = generateItinerary(req.body);
  res.render('results', { itinerary });
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log(`Travel planner running at http://127.0.0.1:${port}`);
  });
}

module.exports = app;