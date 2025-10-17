import express, { json } from "express";
import path from "path";
import { promises as fs } from "fs";
import { fileURLToPath } from "url";

const PORT = 3000;
const server = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

server.use(json());
server.use(express.static(path.join(__dirname, "public")));

let tasks = [];
const filePath = path.join(__dirname, "./toDo.json");

(async () => {
  try {
    const fileData = await fs.readFile(filePath, "utf-8");
    tasks = JSON.parse(fileData);
  } catch {
    tasks = [];
  }
})();

server.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
server.get("/tasks", async (req, res) => {
  res.json(tasks);
});

server.post("/add-task", async (req, res) => {
  const { task } = req.body;

  if (!task) return res.status(400).json({ error: "Brak treści zadania" });

  tasks.push({ id: Date.now(), task });

  await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
  res.json({ messsage: "Task added", task });
});

server.delete("/delete-task/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid id" });
  }

  tasks = tasks.filter((task) => task.id !== id);

  try {
    await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
    res.json({ message: "Task deleted" });
  } catch (error) {
    console.log("Error" + error);
    res.status(500).json({ message: "Could not delete task" });
  }
});

server.listen(PORT, () => {
  console.log(`Serwer is running on: http://localhost:${PORT}`);
});
