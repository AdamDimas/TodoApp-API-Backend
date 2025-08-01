const { nanoid } = require("nanoid");
const { Pool } = require("pg");

class TodosService {
  constructor() {
    this._pool = new Pool();
  }

  async addTodo({ title, body, owner }) {
    const id = `todo-${nanoid(16)}`;
    const createdAt = new Date().toISOString();
    const query = {
      text: "INSERT INTO todos (id, title, body, completed, owner, created_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id",
      values: [id, title, body, false, owner, createdAt],
    };

    const result = await this._pool.query(query);
    return result.rows[0].id;
  }

  async getTodos(owner) {
    const query = {
      text: "SELECT id, title, body, completed, created_at FROM todos WHERE owner = $1 ORDER BY created_at DESC",
      values: [owner],
    };

    const result = await this._pool.query(query);
    return result.rows;
  }

  async getTodoById(id) {
    const query = {
      text: "SELECT id, title, body, completed, owner FROM todos WHERE id = $1",
      values: [id],
    };

    const result = await this._pool.query(query);
    if (!result.rowCount) {
      throw new Error("Todo tidak ditemukan");
    }

    return result.rows[0];
  }

  async editTodoById(id, { title, body, completed }) {
    const query = {
      text: "UPDATE todos SET title = $1, body = $2, completed = $3 WHERE id = $4 RETURNING id",
      values: [title, body, completed, id],
    };

    const result = await this._pool.query(query);
    if (!result.rowCount) {
      throw new Error("Gagal memperbarui todo. Id tidak ditemukan");
    }
  }

  async deleteTodoById(id) {
    const query = {
      text: "DELETE FROM todos WHERE id = $1 RETURNING id",
      values: [id],
    };

    const result = await this._pool.query(query);
    if (!result.rowCount) {
      throw new Error("Gagal menghapus todo. Id tidak ditemukan");
    }
  }

  async verifyTodoOwner(id, owner) {
    const query = {
      text: "SELECT owner FROM todos WHERE id = $1",
      values: [id],
    };

    const result = await this._pool.query(query);
    if (!result.rowCount) {
      throw new Error("Todo tidak ditemukan");
    }

    const todo = result.rows[0];
    if (todo.owner !== owner) {
      throw new Error("Anda tidak berhak mengakses resource ini");
    }
  }
}

module.exports = TodosService;
