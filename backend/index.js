const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const todoRoutes = require("./routes/todos");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(morgan("dev"));
app.use(express.json());

app.use("/api/todos", todoRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({
    error: "Internal Server Error"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});