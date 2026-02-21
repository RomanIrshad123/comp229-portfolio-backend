require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const createError = require("http-errors");

const connectDB = require("./config/db");

// routes 
const referenceRoutes = require("./routes/reference.routes");
const projectRoutes = require("./routes/project.routes");
const serviceRoutes = require("./routes/service.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

// connect MongoDB
connectDB();

// middlewares
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// API routes
app.use("/api/references", referenceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/users", userRoutes);

// root test
app.get("/", (req, res) => {
  res.json({ message: "Backend is working successfully" });
});

// 404
app.use((req, res, next) => next(createError(404, "Route not found")));

// global error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server error",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));