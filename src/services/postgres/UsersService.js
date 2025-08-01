const { Pool } = require("pg");
const { nanoid } = require("nanoid");
const bcrypt = require("bcrypt");
const InvariantError = require("../../exceptions/InvariantError");
const NotFoundError = require("../../exceptions/NotFoundError");

class UsersService {
  constructor() {
    this._pool = new Pool();
  }

  async addUser({ name, email, password }) {
    const id = `user-${nanoid(16)}`;

    const hashedPassword = await bcrypt.hash(password, 10);

    // cek duplikat email
    const queryCheck = {
      text: 'SELECT id FROM users WHERE email = $1',
      values: [email],
    };
    const resultCheck = await this._pool.query(queryCheck);

    if (resultCheck.rowCount > 0) {
      throw new InvariantError('Email sudah digunakan');
    }

    const query = {
      text: 'INSERT INTO users (id, name, email, password) VALUES ($1, $2, $3, $4) RETURNING id',
      values: [id, name, email, hashedPassword],
    };

    const result = await this._pool.query(query);
    return result.rows[0].id;
  }

  async verifyUserCredential(email, password) {
    const query = {
      text: 'SELECT id, password FROM users WHERE email = $1',
      values: [email],
    };

    const result = await this._pool.query(query);

    if (!result.rowCount) {
      throw new AuthenticationError('Email tidak ditemukan');
    }

    const { id, password: hashedPassword } = result.rows[0];
    const match = await bcrypt.compare(password, hashedPassword);

    if (!match) {
      throw new AuthenticationError('Password salah');
    }

    return id;
  }

  async getUserById(id) {
    const query = {
      text: 'SELECT id, name, email FROM users WHERE id = $1',
      values: [id],
    };

    const result = await this._pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('User tidak ditemukan');
    }

    return result.rows[0];
  }
}

module.exports = UsersService;
