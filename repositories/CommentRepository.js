const db = require('../db');
const Comment = require('../models/Comment');

class CommentRepository {

    static getByIssue(issueId) {
        return new Promise((resolve, reject) => {
            db.all("SELECT * FROM comments WHERE issue_id = ?", [issueId], (err, rows) => {
                if (err) reject(err);
                else resolve(rows.map(r => new Comment(r.id, r.issue_id, r.user_id, r.body)));
            });
        });
    }

    static create(comment) {
        return new Promise((resolve, reject) => {
            db.run(
                "INSERT INTO comments (issue_id, user_id, body) VALUES (?,?,?)",
                [comment.issue_id, comment.user_id, comment.body],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    }
}

module.exports = CommentRepository;
