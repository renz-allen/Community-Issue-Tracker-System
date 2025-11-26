const express = require('express');
const app = express();
app.use(express.json());

// --- In-memory "databases" ---
let issues = [];
let comments = [];
let projects = [];
let users = [];

// Utility to generate unique IDs
const generateId = () => Date.now() + Math.floor(Math.random() * 1000);

// ===================
// --- Issues CRUD ---
// ===================

// Create
app.post('/issues', (req, res) => {
  const { project_id, title, description, status, priority, reporter_id, assignee_id } = req.body;

  if (!project_id || !title || !description || !status || !priority || !reporter_id || !assignee_id) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newIssue = {
    id: generateId(),
    project_id,
    title,
    description,
    status,
    priority,
    reporter_id,
    assignee_id
  };

  issues.push(newIssue);
  res.status(201).json(newIssue);
});

// Read all
app.get('/issues', (req, res) => res.json(issues));

// Read one
app.get('/issues/:id', (req, res) => {
  const issue = issues.find(i => i.id == req.params.id);
  if (!issue) return res.status(404).json({ error: 'Issue not found' });
  res.json(issue);
});

// Update
app.put('/issues/:id', (req, res) => {
  const issue = issues.find(i => i.id == req.params.id);
  if (!issue) return res.status(404).json({ error: 'Issue not found' });

  const { project_id, title, description, status, priority, reporter_id, assignee_id } = req.body;

  if (project_id) issue.project_id = project_id;
  if (title) issue.title = title;
  if (description) issue.description = description;
  if (status) issue.status = status;
  if (priority) issue.priority = priority;
  if (reporter_id) issue.reporter_id = reporter_id;
  if (assignee_id) issue.assignee_id = assignee_id;

  res.json(issue);
});

// Delete
app.delete('/issues/:id', (req, res) => {
  const index = issues.findIndex(i => i.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Issue not found' });

  const deleted = issues.splice(index, 1);
  res.json({ message: 'Issue deleted', issue: deleted[0] });
});

// ===================
// --- Comments CRUD ---
// ===================

// Create
app.post('/comments', (req, res) => {
  const { issue_id, user_id, body } = req.body;
  if (!issue_id || !user_id || !body) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newComment = { id: generateId(), issue_id, user_id, body };
  comments.push(newComment);
  res.status(201).json(newComment);
});

// Read all
app.get('/comments', (req, res) => res.json(comments));

// Read one
app.get('/comments/:id', (req, res) => {
  const comment = comments.find(c => c.id == req.params.id);
  if (!comment) return res.status(404).json({ error: 'Comment not found' });
  res.json(comment);
});

// Update
app.put('/comments/:id', (req, res) => {
  const comment = comments.find(c => c.id == req.params.id);
  if (!comment) return res.status(404).json({ error: 'Comment not found' });

  const { issue_id, user_id, body } = req.body;
  if (issue_id) comment.issue_id = issue_id;
  if (user_id) comment.user_id = user_id;
  if (body) comment.body = body;

  res.json(comment);
});

// Delete
app.delete('/comments/:id', (req, res) => {
  const index = comments.findIndex(c => c.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Comment not found' });

  comments.splice(index, 1);
  res.json({ message: 'Comment deleted' });
});

// ===================
// --- Projects CRUD ---
// ===================

// Create
app.post('/projects', (req, res) => {
  const { name, description, created_by } = req.body;
  if (!name || !description || !created_by) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newProject = { id: generateId(), name, description, created_by };
  projects.push(newProject);
  res.status(201).json(newProject);
});

// Read all
app.get('/projects', (req, res) => res.json(projects));

// Read one
app.get('/projects/:id', (req, res) => {
  const project = projects.find(p => p.id == req.params.id);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

// Update
app.put('/projects/:id', (req, res) => {
  const project = projects.find(p => p.id == req.params.id);
  if (!project) return res.status(404).json({ error: 'Project not found' });

  const { name, description, created_by } = req.body;
  if (name) project.name = name;
  if (description) project.description = description;
  if (created_by) project.created_by = created_by;

  res.json(project);
});

// Delete
app.delete('/projects/:id', (req, res) => {
  const index = projects.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Project not found' });

  const deleted = projects.splice(index, 1);
  res.json({ message: 'Project deleted', project: deleted[0] });
});

// ===================
// --- Users CRUD ---
// ===================

// Create
app.post('/users', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newUser = { id: generateId(), name, email, password, role };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Read all
app.get('/users', (req, res) => res.json(users));

// Read one
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Update
app.put('/users/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const { name, email, password, role } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (password) user.password = password;
  if (role) user.role = role;

  res.json(user);
});

// Delete
app.delete('/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'User not found' });

  const deleted = users.splice(index, 1);
  res.json({ message: 'User deleted', user: deleted[0] });
});

// ===================
// --- Start server ---
// ===================
app.listen(3000, () => console.log('API running on http://localhost:3000'));
