class Issue {
    constructor(id, project_id, title, description, status, priority, reporter_id, assignee_id) {
        this.id = id;
        this.project_id = project_id;
        this.title = title;
        this.description = description;
        this.status = status;
        this.priority = priority;
        this.reporter_id = reporter_id;
        this.assignee_id = assignee_id;
    }
}

module.exports = Issue;
