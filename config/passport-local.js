const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const queries = require('../lib/queries');
const { comparePassword } = require('../validator/passwordServices');

const verifyCallback = async (username, password, done) => {
  try {
    const findUser = await queries.findUserByUsername(username);
    const findEmail = await queries.findUserByEmail(username);
    const errorMessage = 'Invalid username or password';
    let user = findUser || findEmail;
    if (!user) {
      return done(null, false, { message: errorMessage });
    }
    const match = await comparePassword(password, user.password);
    if (!match) {
      return done(null, false, { message: errorMessage });
    }
    return done(null, user);
  } catch (err) {
    return done(err);
  }
};

passport.use(new LocalStrategy(verifyCallback));
