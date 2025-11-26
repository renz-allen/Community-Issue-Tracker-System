const db = require('../db');
const Project = require('../models/project');

class ProjectRepository {

    static getAll() {
        return new Promise((resolve, reject) => {
            db.all("SELECT * FROM projects", [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows.map(r => new Project(r.id, r.name, r.description, r.created_by)));
            });
        });
    }

    static create(project) {
        return new Promise((resolve, reject) => {
            db.run(
                "INSERT INTO projects (name, description, created_by) VALUES (?,?,?)",
                [project.name, project.description, project.created_by],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    }
}

module.exports = ProjectRepository;
