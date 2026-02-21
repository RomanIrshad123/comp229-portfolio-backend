const createError = require("http-errors");
const Service = require("../models/service");
const { toClient } = require("./helpers");

// CREATE SERVICE
exports.createService = async (req, res, next) => {
  try {
    const saved = await Service.create(req.body);

    res.status(201).json({
      success: true,
      message: "Service added successfully.",
      data: toClient(saved),
    });
  } catch (err) {
    next(err);
  }
};

// GET ALL SERVICES
exports.getAllServices = async (req, res, next) => {
  try {
    const services = await Service.find();

    res.json({
      success: true,
      message: "Services list retrieved successfully.",
      data: services.map(toClient),
    });
  } catch (err) {
    next(err);
  }
};

// GET SERVICE BY ID
exports.getServiceById = async (req, res, next) => {
  try {
    const found = await Service.findById(req.params.id);

    if (!found) return next(createError(404, "Service not found"));

    res.json({
      success: true,
      message: "Service retrieved successfully.",
      data: toClient(found),
    });
  } catch (err) {
    next(err);
  }
};

// UPDATE SERVICE
exports.updateService = async (req, res, next) => {
  try {
    const updated = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) return next(createError(404, "Service not found"));

    res.json({
      success: true,
      message: "Service updated successfully.",
    });
  } catch (err) {
    next(err);
  }
};

// DELETE SERVICE
exports.deleteService = async (req, res, next) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);

    if (!deleted) return next(createError(404, "Service not found"));

    res.json({
      success: true,
      message: "Service deleted successfully.",
    });
  } catch (err) {
    next(err);
  }
};