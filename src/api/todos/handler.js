const autoBind = require("auto-bind");

class TodosHandler {
  constructor(service, validator) {
    this._service = service;
    this._validator = validator;

    autoBind(this);
  }

  postTodoHandler = async (request, h) => {
    try {
      this._validator.validateTodoPayload(request.payload);
      const { title, body } = request.payload;
      const { id: owner } = request.auth.credentials;

      const todoId = await this._service.addTodo({ title, body, owner });

      return h
        .response({
          status: "success",
          message: "Todo berhasil ditambahkan",
          data: { todoId },
        })
        .code(201);
    } catch (error) {
      return h
        .response({
          status: "fail",
          message: error.message,
        })
        .code(400);
    }
  };

  getTodosHandler = async (request, h) => {
    try {
      const { id: owner } = request.auth.credentials;
      const todos = await this._service.getTodos(owner); // ⬅️ tambahkan await

      return {
        status: "success",
        data: { todos },
      };
    } catch (error) {
      return h
        .response({
          status: "fail",
          message: error.message,
        })
        .code(500);
    }
  };

  getTodoByIdHandler = async (request, h) => {
    try {
      const { id } = request.params;
      const { id: credentialId } = request.auth.credentials;

      const todo = await this._service.getTodoById(id);

      if (todo.owner !== credentialId) {
        return h
          .response({
            status: "fail",
            message: "Anda tidak berhak mengakses todo ini",
          })
          .code(403);
      }

      return {
        status: "success",
        data: { todo },
      };
    } catch (error) {
      return h
        .response({
          status: "fail",
          message: error.message,
        })
        .code(404);
    }
  };

  putTodoByIdHandler = async (request, h) => {
    try {
      this._validator.validateTodoUpdatePayload(request.payload);

      const { id } = request.params;
      const { title, body, completed } = request.payload;
      const { id: credentialId } = request.auth.credentials;

      await this._service.verifyTodoOwner(id, credentialId);
      await this._service.editTodoById(id, { title, body, completed });

      return {
        status: "success",
        message: "Todo berhasil diperbarui",
      };
    } catch (error) {
      return h
        .response({
          status: "fail",
          message: error.message,
        })
        .code(
          error.message === "Anda tidak berhak mengakses resource ini"
            ? 403
            : 400
        );
    }
  };

  deleteTodoByIdHandler = async (request, h) => {
    try {
      const { id } = request.params;
      const { id: credentialId } = request.auth.credentials;

      await this._service.verifyTodoOwner(id, credentialId);
      await this._service.deleteTodoById(id);

      return {
        status: "success",
        message: "Todo berhasil dihapus",
      };
    } catch (error) {
      return h
        .response({
          status: "fail",
          message: error.message,
        })
        .code(
          error.message === "Anda tidak berhak mengakses resource ini"
            ? 403
            : 404
        );
    }
  };
}

module.exports = TodosHandler;
