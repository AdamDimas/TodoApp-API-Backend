const routes = (handler) => [
  {
    method: "POST",
    path: "/todos",
    handler: handler.postTodoHandler,
    options: {
      auth: "todoapp_jwt",
    },
  },
  {
    method: "GET",
    path: "/todos",
    handler: handler.getTodosHandler,
    options: {
      auth: "todoapp_jwt",
    },
  },
  {
    method: "GET",
    path: "/todos/{id}",
    handler: handler.getTodoByIdHandler,
    options: {
      auth: "todoapp_jwt",
    },
  },
  {
    method: "PUT",
    path: "/todos/{id}",
    handler: handler.putTodoByIdHandler,
    options: {
      auth: "todoapp_jwt",
    },
  },
  {
    method: "DELETE",
    path: "/todos/{id}",
    handler: handler.deleteTodoByIdHandler,
    options: {
      auth: "todoapp_jwt",
    },
  },
];

module.exports = routes;
