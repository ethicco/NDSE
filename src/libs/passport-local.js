const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { findByEmail, findUserById } = require('../services/users');
const { verifyPassword } = require('../utils/hash');

const verify = (username, password, done) => {
  findByEmail(username)
    .then(async (user) => {
        if (!user) {
          return done(null, false, { 
            message: "Неверный логин или пароль",
          });
        }

        const isVerifyPassword = await verifyPassword(password, user.passwordHash, process.env.PASSWORD_SALT)

        if (!isVerifyPassword) {
          return done(null, false, { 
            message: "Неверный логин или пароль",
          });
        }

        return done(null, { id: user.id, email: user.email, name: user.name, contactPhone: user.contactPhone });
    })
    .catch((error) => done(error));
}

const options = {
  usernameField: "email",
  passwordField: "password"
}

passport.use('local', new LocalStrategy(options, verify));

passport.serializeUser((user, cb) => {
  cb(null, user.id);
});

passport.deserializeUser((id, cb) => {
  findUserById(id)
    .then(user => cb(null, { id: user.id, email: user.email, name: user.name, contactPhone: user.collection }))
    .catch((error) => cb(error))
});

module.exports = passport;