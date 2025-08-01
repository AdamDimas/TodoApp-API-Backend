const AuthenticationsHandler = require("./handler");
const routes = require("./routes");

module.exports = {
  name: "authentications",
  version: "1.0.0",
  register: async (
    server,
    { authenticationsService, usersService, tokenManager, validator }
  ) => {
    const handler = new AuthenticationsHandler(
      authenticationsService, // ✅ sesuaikan dengan yang dikirim
      usersService,
      tokenManager,
      validator
    );
    server.route(routes(handler));
  },
};
