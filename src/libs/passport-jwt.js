const passport = require('passport');
const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');

const { findUserById } = require('../services/users')

passport.use(new JwtStrategy({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
}, (jwtPayload, done) => {
  findUserById(jwtPayload.sub)
    .then((user = null) => {
      done(null, user)
    })
    .catch((error) => {
      done(error, null)
    })
}))

module.exports = passport

