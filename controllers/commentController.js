const db = require("../db");

// GET all comments
exports.getAllComments = (req, res) => {
    db.all("SELECT * FROM comments", [], (err, rows) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(rows);
    });
};

// CREATE a new comment (FIXED to accept `body`)
exports.createComment = (req, res) => {
    const { issue_id, user_id, body } = req.body;

    if (!issue_id || !user_id || !body) {
        return res.status(400).json({ error: "Missing fields" });
    }

    const sql = `
        INSERT INTO comments (issue_id, user_id, comment)
        VALUES (?, ?, ?)
    `;

    db.run(sql, [issue_id, user_id, body], function (err) {
        if (err) return res.status(500).json({ error: "Database error" });

        res.json({
            message: "Comment created",
            id: this.lastID
        });
    });
};

// UPDATE a comment
exports.updateComment = (req, res) => {
    const { body } = req.body;
    const id = req.params.id;

    if (!body) return res.status(400).json({ error: "Comment text required" });

    const sql = `UPDATE comments SET comment = ? WHERE id = ?`;

    db.run(sql, [body, id], function (err) {
        if (err) return res.status(500).json({ error: "Database error" });

        if (this.changes === 0) {
            return res.status(404).json({ error: "Comment not found" });
        }

        res.json({ message: "Comment updated" });
    });
};

// DELETE a comment
exports.deleteComment = (req, res) => {
    const id = req.params.id;

    db.run("DELETE FROM comments WHERE id = ?", [id], function (err) {
        if (err) return res.status(500).json({ error: "Database error" });

        if (this.changes === 0) {
            return res.status(404).json({ error: "Comment not found" });
        }

        res.json({ message: "Comment deleted" });
    });
};
