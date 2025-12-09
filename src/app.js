const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const PORT = process.env.PORT;
const routes = require('../route/main');
const hbs = require('hbs');
const mongoose = require('mongoose');
const path = require('path');
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookie = require('cookie-parser');
const user = require('../models/user');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookie());
app.use('', routes);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.listen(PORT, (req, res) => {
  console.log(`server is started on ${PORT}`);
});

app.get('/', (req, res) => {
  res.render('Login');
});
app.post('/', async (req, res) => {
  let data = await User.findOne({ email: req.body.email });

  // res.json(data);
  // console.log(data);

  bcrypt.compare(req.body.password, data.password, function (err, result) {
    if (result) {
      let token = jwt.sign({ email: data.email }, 'ttttst');
      res.cookie('token', token);
      res.send('yes you can logged');
    } else res.send('someting went wrong');
  });
});

app.post('/sign', async (req, res) => {
  try {
    const { username, email, password, age } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      age,
    });
    let token = jwt.sign({ email }, 'ttttst');
    res.cookie('token', token);
    res.status(200).json({ message: 'created user✅', user });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get('/logout', (req, res) => {
  res.cookie('token', '');
  res.redirect('/sign');
});

// app.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // ✅ This is the REAL password user typed
//     console.log('Entered password:', password);

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: 'User not found ❌' });
//     }

//     // ✅ This is the HASHED password from DB
//     console.log('Stored hashed password:', user.password);

//     const isMatch = await bcrypt.compare(password, user.password);

//     console.log('Password match:', isMatch);

//     if (!isMatch) {
//       return res.status(400).json({ message: 'Invalid password ❌' });
//     }

//     res.status(200).json({ message: 'Login successful ✅' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

mongoose
  .connect(process.env.DB_URL)
  .then((res) => {
    console.log('mongodb connected');
  })
  .catch((err) => {
    console.log('getting error', err);
  });

// const data = await User.create({
//   username,
//   email,
//   password,
//   age,
// });
// res.json({ message: 'user added ✅', data });

// if (!data) {
//   res.status(200).json({ message: error.message });
// }
