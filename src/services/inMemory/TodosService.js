const { nanoid } = require("nanoid");

class TodosService {
  constructor() {
    this._todos = [];
  }

  addTodo({ title, body }) {
    const id = nanoid(16);
    const newTodo = {
      id,
      title,
      body,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this._todos.push(newTodo);
    return id;
  }

  getTodos() {
    return this._todos;
  }
  
  getTodoById(id) {
    const todo = this._todos.find((t) => t.id === id);
    if (!todo) {
      throw new Error("Todo tidak ditemukan");
    }
    return todo;
  }

  updateTodoById(id, { title, body, completed }) {
    const index = this._todos.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error("Gagal memperbarui todo. Id tidak ditemukan");
    }

    this._todos[index] = {
      ...this._todos[index],
      title,
      body,
      completed,
      updatedAt: new Date().toISOString(),
    };
  }

  deleteTodoById(id) {
    const index = this._todos.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error("Todo gagal dihapus. Id tidak ditemukan");
    }

    this._todos.splice(index, 1);
  }
}

module.exports = TodosService;
