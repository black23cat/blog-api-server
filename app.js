const express = require('express');
const cors = require('cors');
// Import required Router
const signUpRouter = require('./router/signUpRouter');
const loginRouter = require('./router/loginRouter');
const postRouter = require('./router/postRouter');
const userRouter = require('./router/userRouter');
const adminRouter = require('./router/adminRouter');

require('dotenv').config();
require('./config/passport-local');
require('./config/passport-jwt');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    optionsSuccessStatus: 200,
    origin: '*',
  })
);

app.get('/', (req, res) => {
  res.json('Hello');
});

app.use('/api/sign-up', signUpRouter);
app.use('/api/login', loginRouter);
app.use('/api/post', postRouter);
app.use('/api/admin', adminRouter);
app.use('/user', userRouter);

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
