const { body } = require('express-validator');
const queries = require('../lib/queries');

const signUpValidation = [
  // Validate and sanitize user sign up forms
  body('fullname')
    .trim()
    .escape()
    .isString()
    .notEmpty()
    .withMessage('Fullname must not empty.')
    .isAlpha('en-US', { ignore: ' ' })
    .withMessage('Fullname must only contain letters.')
    .isLength({ min: 1, max: 50 })
    .withMessage('Fullname must be between 1 adn 50 characters.'),
  body('email')
    .trim()
    .escape()
    .notEmpty()
    .withMessage('Email must be filled.')
    .normalizeEmail({ gmail_remove_dots: false })
    .isEmail()
    .withMessage('Please enter a valid email address')
    .custom(async (value) => {
      //Custom validators to check if email is already used
      const email = await queries.findUserByEmail(value);
      if (email) {
        throw new Error(`Email '${value}' already in use.`);
      }
    }),
  body('username')
    .trim()
    .escape()
    .notEmpty()
    .withMessage('Username cannot be empty')
    .custom(async (value) => {
      // custom validators to check if useranme is already used
      const username = await queries.findUserByUsername(value);
      if (username) {
        throw new Error(`Username '${value}' already in use.`);
      }
    }),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be 6 or more characters.')
    // Regex for 1 uppercase letters and 1 number and have minimum 6 characters length
    .matches(/^(?=.*[A-Z])(?=.*\d).{6,}$/)
    .withMessage(
      'Password must contain at least 1 Capital letters and 1 number.'
    ),
  body('passwordConfirm').custom((value, { req }) => {
    // Custom validators to match password and password confirmation
    const match = value === req.body.password;
    if (!match) {
      throw new Error('Password did not match.');
    }
    return match;
  }),
];

const loginValidation = [
  // Validate and sanitize user login forms
  body('username')
    .trim()
    .escape()
    .notEmpty()
    .withMessage('Email or Username must be filled.'),
  body('password').notEmpty().withMessage('Please fill the password field.'),
];

module.exports = {
  signUpValidation,
  loginValidation,
};
