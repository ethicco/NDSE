const passport = require('passport');

const signInController = async (req, res, next) => {
  passport.authenticate('local', (err, user) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json({
        error: "Неверный логин или пароль",
        status: "error"
      })
    }

    req.logIn(user, (error) => {
      if (error) {
        return next(error);
      }

      return res.status(200).json(
        {
          data: {
            id: user.id,
            email: user.email,
            name: user.name,
            contactPhone: user.contactPhone,
          },
          status: "ok"
        }
      );
    });
  })(req, res, next);
}

module.exports = { signInController };