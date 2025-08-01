const autoBind = require("auto-bind");

class UsersHandler {
  constructor(service, validator) {
    this._service = service;
    this._validator = validator;

    autoBind(this);
  }

  async postUserHandler(request, h) {
    this._validator.validateUserPayload(request.payload);
    const userId = await this._service.addUser(request.payload);

    return h
      .response({
        status: "success",
        message: "User berhasil ditambahkan",
        data: {
          userId,
        },
      })
      .code(201);
  }

  async getUserByIdHandler(request, h) {
    const { id: userId } = request.auth.credentials;
    const user = await this._service.getUserById(userId);

    return {
      status: "success",
      data: {
        ...user,
      },
    };
  }
}

module.exports = UsersHandler;
