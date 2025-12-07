const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static assets
app.use(express.static(path.join(__dirname, "public")));

// Simple middleware to inject global vars into all views
app.use((req, res, next) => {
  res.locals.siteTitle = "WEB322 Study Hub";
  next();
});

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

// Fallback 404
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () => {
  console.log(`WEB322 Hub running at http://localhost:${PORT}`);
});
