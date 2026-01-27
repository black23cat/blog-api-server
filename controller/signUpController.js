const queries = require('../lib/queries.js');
const { signUpValidation } = require('../validator/authValidator');
const { validationResult, matchedData } = require('express-validator');
const passwordServices = require('../validator/passwordServices');

async function signupPost(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }
  try {
    const { fullname, username, email, password } = matchedData(req);
    const hashedPassword = await passwordServices.hashPassword(password);
    const user = await queries.createUser(
      fullname,
      username,
      email,
      hashedPassword
    );
    return res.status(201).json({
      message: 'User Created...',
      user,
    });
  } catch (err) {
    return res.json(err);
  }
}

module.exports = {
  signupPost: [signUpValidation, signupPost],
};
