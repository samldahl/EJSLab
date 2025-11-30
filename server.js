//import array
const RESTAURANT = require('./restuarant.js');
const MESSAGE = require('./message.js')

const express = require('express');
const app = express();

// Constants and Menu Data

app.set('view engine', 'ejs');
app.set('views', './views.js');

app.get('/menu/:category', (req, res) => {
  const category = req.params.category;  // Get the category from URL
  
  // Filter menu items by category
  const filteredMenu = RESTAURANT.menu.filter(item => item.category === category);
  
  res.render('category', {
    restaurant: RESTAURANT,
    category: category,
    filteredMenu: filteredMenu
  });
});


app.get('/home', (req, res) => {
  res.render('home', {
    restaurant: RESTAURANT,
    message: MESSAGE,
  })
  console.log('hometest');
});

app.get('/', (req, res) => {
  res.send('Double Check the PORT');
});

app.get('/menu', (req, res) => {
  res.render('menu', {
    restaurant: RESTAURANT,
    message: MESSAGE,
  });
});

app.listen(3000);

