const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../tasks.json");

const getTasks = (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(filePath));
  res.json(tasks);
};

const addTask = (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(filePath));
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
  res.status(201).json(newTask);
};

const updateTask = (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(filePath));
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1)
    return res.status(404).json({ message: "Task not found" });

  tasks[index] = { ...tasks[index], ...req.body };
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
  res.json(tasks[index]);
};

const deleteTask = (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(filePath));
  const id = parseInt(req.params.id);
  const updatedTasks = tasks.filter(t => t.id !== id);

  fs.writeFileSync(filePath, JSON.stringify(updatedTasks, null, 2));
  res.json({ message: "Task deleted" });
};

module.exports = { getTasks, addTask, updateTask, deleteTask };
