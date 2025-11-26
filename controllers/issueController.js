const Issue = require('../models/Issue');
const IssueRepository = require('../repositories/IssueRepository');

exports.getAll = async (req, res) => {
    const issues = await IssueRepository.getAll();
    res.json(issues);
};

exports.getOne = async (req, res) => {
    const issue = await IssueRepository.getById(req.params.id);
    res.json(issue);
};

exports.create = async (req, res) => {
    try {
        const { project_id, title, description, priority, reporter_id, assignee_id } = req.body;

        // Create issue instance
        const issue = new Issue(
            null,
            project_id,
            title,
            description,
            "open",
            priority,
            reporter_id,
            assignee_id
        );

        // Insert into DB → returns new ID
        const id = await IssueRepository.create(issue);

        // Fetch newly inserted issue
        const newIssue = await IssueRepository.getById(id);

        // Return the full record
        return res.status(201).json(newIssue);

    } catch (err) {
        console.error("Create Issue Error:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};
