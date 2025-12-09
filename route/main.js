const express = require('express');
const route = express.Router();

route.get('/', (req, res) => {
  res.render('Login');
});

route.get('/sign', (req, res) => {
  res.render('signup');
});

route.get('/login', (req, res) => {});

module.exports = route;
