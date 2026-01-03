const { findByEmail, createUser } = require('../services/users');
const { generateHashPassword } = require('../utils/hash')

const signUpController = async (req, res) => {
  const { email, password, name, contactPhone } = req.body;

  const findUser = await findByEmail(email);
  
  if (findUser) {
    return res.status(400).json({
      error: "email занят",
      status: "error"
    });
  }

  const user = await createUser({
    email,
    passwordHash: await generateHashPassword(password, process.env.PASSWORD_SALT),
    name,
    contactPhone,
  })

  return res.status(201).json({
    data: {
      id: user.id,
      email: user.email,
      name: user.name,
      contactPhone: user.contactPhone,
    },
    status: "ok"
  })
}

module.exports = { signUpController };