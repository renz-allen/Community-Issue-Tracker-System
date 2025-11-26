const Project = require('../models/Project');
const ProjectRepository = require('../repositories/ProjectRepository');

exports.getAll = async (req, res) => {
    const projects = await ProjectRepository.getAll();
    res.json(projects);
};

exports.create = async (req, res) => {
    const { name, description, created_by } = req.body;

    const project = new Project(null, name, description, created_by);
    const id = await ProjectRepository.create(project);

    res.json({ id });
};
