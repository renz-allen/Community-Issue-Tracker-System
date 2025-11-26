class Comment {
    constructor(id, issue_id, user_id, body) {
        this.id = id;
        this.issue_id = issue_id;
        this.user_id = user_id;
        this.body = body;
    }
}

module.exports = Comment;
