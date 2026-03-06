// eslint-disable-next-line import/no-extraneous-dependencies
import { createConnection } from 'mysql2';

let db = null;
class DB {
  constructor() {
    db = createConnection({
      host: 'localhost',
      user: 'root',
      password: 'DB_PASSWORD',
      database: 'advanced-chat-app',
    });
    db.connect((err) => {
      if (err) console.log(err);
    });
  }

  addUser(data) {
    // eslint-disable-next-line no-async-promise-executor
    return new Promise(async (resolve, reject) => {
      if (await this.isUserExist(data)) {
        resolve(true);
      } else {
        db.execute(
          'INSERT INTO users (name, user_id) VALUES (?,?)',
          [data.name, data.user_id],
          (err, rows) => {
            if (err) reject(new Error(err));
            else resolve(rows);
          },
        );
      }
    });
  }

  // eslint-disable-next-line class-methods-use-this
  isUserExist(data) {
    return new Promise((resolve, reject) => {
      db.execute(
        'SELECT * FROM users WHERE name = ?',
        [data.name],
        (err, rows) => {
          if (err) reject(new Error(err));
          else resolve(rows[0]);
        },
      );
    });
  }

  // eslint-disable-next-line class-methods-use-this
  fetchUserMessages(data) {
    // eslint-disable-next-line no-unused-vars
    const messages = [];
    return new Promise((resolve, reject) => {
      db.query(
        'SELECT * from messages where name =?',
        [data.name],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        },
      );
    });
  }

  // eslint-disable-next-line class-methods-use-this
  storeUserMessage(data) {
    return new Promise((resolve, reject) => {
      db.query(
        'INSERT INTO messages (message, user_id, name) VALUES (?,?,?)',
        [data.message, data.user_id, data.name],
        (err, rows) => {
          if (err) reject(new Error(err));
          else resolve(rows);
        },
      );
    });
  }
}

export default DB;
