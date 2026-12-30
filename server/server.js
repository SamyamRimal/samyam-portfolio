
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

app.use(express.json());

// Your first route
app.get("/", (req, res) => {
  res.send("My portfolio backend is running!");
});

// Projects API
app.get("/api/projects", (req, res) => {
  const projects = [
    {
      id: 1,
      title: "Personal Portfolio",
      description: "My portfolio built with React.",
      technologies: ["React", "CSS", "JavaScript"],
    },
    {
      id: 2,
      title: "Java Practice Projects",
      description: "Projects built while learning Java and OOP.",
      technologies: ["Java", "OOP"],
    },
  ];

  res.json(projects);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
