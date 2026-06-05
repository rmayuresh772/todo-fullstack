const express = require("express");
const validateTodo = require("../middleware/validateTodo");

const router = express.Router();

let todos = [
  {
    id: 1,
    title: "Learn Express"
  }
];

router.get("/", (req, res) => {
  res.json(todos);
});

router.post("/", validateTodo, (req, res) => {
  const todo = {
    id: Date.now(),
    title: req.body.title
  };

  todos.push(todo);

  res.status(201).json(todo);
});

module.exports = router;