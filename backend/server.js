const express = require("express");
const path = require("path");
const currencyRoutes = require("./routes/currency.routes");

const app = express();

// serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// REST API routes
app.use("/", currencyRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
