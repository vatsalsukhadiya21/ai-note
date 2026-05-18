const { Pool } = require("pg");
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "ainotes",
  password: "210706",
  port: 5432,
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/notes", async (req, res) => {
  try {
    const { content } = req.body;

    await pool.query(
      "INSERT INTO notes (content) VALUES ($1)",
      [content]
    );

    res.json({
      message: "Note saved",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error saving note",
    });
  }
});

app.post("/message", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const result = await model.generateContent(userMessage);

    const response = await result.response;

    const text = response.text();

    res.json({
      reply: text,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      reply: "Something went wrong",
    });
  }
});

pool.query("SELECT NOW()", (err, result) => {
  if (err) {
    console.log(err);
  } else {
    console.log(result.rows);
  }
});
app.get("/notes", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM notes ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error fetching notes",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});