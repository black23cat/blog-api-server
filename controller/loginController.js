require('dotenv').config();
const jwt = require('jsonwebtoken');
const passport = require('passport');
const { loginValidation } = require('../validator/authValidator');
const { validationResult } = require('express-validator');

async function loginPost(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }
  next();
}

async function handleLoginAuth(req, res, next) {
  passport.authenticate('local', { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.status(400).json(info);
    }
    const secret = process.env.JWT_SECRET;
    jwt.sign({ user }, secret, { expiresIn: '24h' }, function (err, token) {
      if (err) {
        return next(err);
      }
      return res.json(token);
    });
  })(req, res, next);
}

module.exports = {
  loginPostValidation: [loginValidation, loginPost],
  loginPostAuth: [handleLoginAuth],
};
