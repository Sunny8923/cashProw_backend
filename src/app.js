const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

const routes = require("./routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Backend running ✅" });
});

app.use("/api", routes);

const { errorHandler } = require("./middlewares/errorMiddleware");
app.use(errorHandler);

module.exports = app;
