const Jwt = require('@hapi/jwt');
const InvariantError = require('../exceptions/InvariantError');

const TokenManager = {
  generateAccessToken: (payload) => Jwt.token.generate(payload, process.env.ACCESS_TOKEN_KEY, {
    ttlSec: 15 * 60, // 15 menit
    aud: false,
    iss: false,
    sub: false,
  }),

  generateRefreshToken: (payload) => Jwt.token.generate(payload, process.env.REFRESH_TOKEN_KEY, {
    ttlSec: 7 * 24 * 60 * 60, // 7 hari
    aud: false,
    iss: false,
    sub: false,
  }),

  verifyRefreshToken: (token) => {
    try {
      const { decoded } = Jwt.token.verify(token, process.env.REFRESH_TOKEN_KEY, {
        aud: false,
        iss: false,
        sub: false,
      });
      return decoded.payload;
    } catch (err) {
      throw new InvariantError('Refresh token tidak valid');
    }
  },
};

module.exports = TokenManager;
