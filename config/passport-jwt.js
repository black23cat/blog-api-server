const passport = require('passport');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
require('dotenv').config();

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

function verify(jwt_payload, done) {
  const user = jwt_payload.user;
  if (!user) {
    return done(null, false);
  }
  return done(null, user);
}

passport.use(new JwtStrategy(options, verify));
