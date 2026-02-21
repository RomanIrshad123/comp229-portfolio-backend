const createError = require("http-errors");
const Project = require("../models/project");
const { toClient } = require("./helpers");

// POST /api/projects
const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Project added successfully.",
      data: toClient(project),
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/projects
const getAllProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      message: "Projects list retrieved successfully.",
      data: projects.map(toClient),
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/projects/:id
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return next(createError(404, "Project not found"));

    return res.json({
      success: true,
      message: "Project retrieved successfully.",
      data: toClient(project),
    });
  } catch (err) {
    return next(err);
  }
};

// PUT /api/projects/:id
const updateProject = async (req, res, next) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return next(createError(404, "Project not found"));

    return res.json({
      success: true,
      message: "Project updated successfully.",
    });
  } catch (err) {
    return next(err);
  }
};

// DELETE /api/projects/:id
const deleteProject = async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "Project not found"));

    return res.json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
};