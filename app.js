const express = require('express');
const passport = require('passport');
const cors = require('cors');
// Import required Router
const signUpRouter = require('./router/signUpRouter');
const loginRouter = require('./router/loginRouter');

require('dotenv').config();
require('./config/passport-local');
require('./config/passport-jwt');

const app = express();
const PORT = process.env.PORT || 3000;
// set path for static files
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    optionsSuccessStatus: 200,
  })
);

app.get('/', (req, res) => {
  res.json('Hello');
});

app.use('/api/sign-up', signUpRouter);
app.use('/api/login', loginRouter);
app.get('/api/protected', (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.status(401).json(info.message);
    }
    return res.json(user);
  })(req, res, next);
});

// Express error catch
app.use((err, req, res, next) => {
  if (err) {
    return res.json(err);
  }
});

app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
  }
  console.log(`Server listening to PORT ${PORT}`);
});
