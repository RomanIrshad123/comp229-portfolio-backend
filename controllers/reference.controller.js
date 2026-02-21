const createError = require("http-errors");
const Reference = require("../models/reference");
const { toClient } = require("./helpers");

// POST /api/references
const createReference = async (req, res, next) => {
  try {
    const reference = await Reference.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Reference added successfully.",
      data: toClient(reference),
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/references
const getAllReferences = async (req, res, next) => {
  try {
    const references = await Reference.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      message: "References list retrieved successfully.",
      data: references.map(toClient),
    });
  } catch (err) {
    return next(err);
  }
};

// GET /api/references/:id
const getReferenceById = async (req, res, next) => {
  try {
    const reference = await Reference.findById(req.params.id);
    if (!reference) return next(createError(404, "Reference not found"));

    return res.json({
      success: true,
      message: "Reference retrieved successfully.",
      data: toClient(reference),
    });
  } catch (err) {
    return next(err);
  }
};

// PUT /api/references/:id
const updateReference = async (req, res, next) => {
  try {
    const updated = await Reference.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return next(createError(404, "Reference not found"));

    return res.json({
      success: true,
      message: "Reference updated successfully.",
    });
  } catch (err) {
    return next(err);
  }
};

// DELETE /api/references/:id
const deleteReference = async (req, res, next) => {
  try {
    const deleted = await Reference.findByIdAndDelete(req.params.id);
    if (!deleted) return next(createError(404, "Reference not found"));

    return res.json({
      success: true,
      message: "Reference deleted successfully.",
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  createReference,
  getAllReferences,
  getReferenceById,
  updateReference,
  deleteReference,
};