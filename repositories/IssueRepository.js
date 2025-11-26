const db = require('../db');
const Issue = require('../models/Issue');

class IssueRepository {

    static getAll() {
        return new Promise((resolve, reject) => {
            db.all("SELECT * FROM issues", [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows.map(r =>
                    new Issue(r.id, r.project_id, r.title, r.description, r.status, r.priority, r.reporter_id, r.assignee_id)
                ));
            });
        });
    }

    static getById(id) {
        return new Promise((resolve, reject) => {
            db.get("SELECT * FROM issues WHERE id = ?", [id], (err, row) => {
                if (err) reject(err);
                else resolve(row ? new Issue(
                    row.id, row.project_id, row.title, row.description,
                    row.status, row.priority, row.reporter_id, row.assignee_id
                ) : null);
            });
        });
    }

    static create(issue) {
        return new Promise((resolve, reject) => {
            db.run(
                "INSERT INTO issues (project_id, title, description, status, priority, reporter_id, assignee_id) VALUES (?,?,?,?,?,?,?)",
                [issue.project_id, issue.title, issue.description, issue.status, issue.priority, issue.reporter_id, issue.assignee_id],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    }
}

module.exports = IssueRepository;
