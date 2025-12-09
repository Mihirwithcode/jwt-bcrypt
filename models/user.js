const mongoose = require('mongoose');
const base = mongoose.Schema({
  username: String,
  email: String,
  password: String,
  age: Number,
});

module.exports = mongoose.model('data', base);
