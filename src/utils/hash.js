const { pbkdf2, hash, verify } = require('crypto')

const PASSWORD_LENGTH = 256;
const BYTE_TO_STRING_ENCODING = 'hex';
const ITERATIONS = 10000;
const DIGEST = 'sha256';

const generateHashPassword = async (password, salt) => {
  return new Promise((resolve, reject) => {
    pbkdf2(password, salt, ITERATIONS, PASSWORD_LENGTH, DIGEST, (err, hash) => {
      if (err) {
        return reject(err);
      }

      resolve(hash.toString(BYTE_TO_STRING_ENCODING));
    });
  });
}


const verifyPassword = async (password, passwordHash, salt) => {
  return new Promise((resolve, reject) => {
    pbkdf2(password, salt, ITERATIONS, PASSWORD_LENGTH, DIGEST, (err, hash) => {
      if (err) {
        return reject(err);
      }

      resolve(passwordHash === hash.toString(BYTE_TO_STRING_ENCODING));
    });
  });
}

module.exports = {
  generateHashPassword,
  verifyPassword
}
