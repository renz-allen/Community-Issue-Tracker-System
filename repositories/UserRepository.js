const db = require('../db');
const User = require('../models/User');

class UserRepository {

    static findByEmail(email) {
        return new Promise((resolve, reject) => {
            db.get("SELECT * FROM user_table WHERE email = ?", [email], (err, row) => {
                if (err) reject(err);
                else resolve(row ? new User(row.id, row.name, row.email, row.password, row.role) : null);
            });
        });
    }

    static findById(id) {
        return new Promise((resolve, reject) => {
            db.get("SELECT * FROM user_table WHERE id = ?", [id], (err, row) => {
                if (err) reject(err);
                else resolve(row ? new User(row.id, row.name, row.email, row.password, row.role) : null);
            });
        });
    }

    static create(user) {
        return new Promise((resolve, reject) => {
            db.run(
                "INSERT INTO user_table (name, email, password, role) VALUES (?,?,?,?)",
                [user.name, user.email, user.password, user.role],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    }
}

module.exports = UserRepository;
