const express = require("express");

const { Pool } = require("pg");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // get different data from the user

// settings to connect to the database
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "node_api",
    password: "123",
    port: 5432,
});

pool.connect((err) => {
    if (err) {
        console.error("Error connecting to the database", err);
    } else {
        console.log("Connected to the database");
    }
});

// GET endpoint to retrieve all posts
app.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM posts ORDER BY id DESC");
        res.json(result.rows);
    } catch (err) {
        console.error("Error executing query", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.post("/posts/add", async (req, res) => {
    const { title, anons, full_text } = req.body;
    try {
        await pool.query(
            "INSERT INTO posts (title, anons, full_text) VALUES ($1, $2, $3)",
            [title, anons, full_text],
        );
        res.status(201).json({ message: "Post created successfully" });
    } catch (err) {
        console.error("Error executing query", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.delete("/posts/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM posts WHERE id = $1", [id]);
        res.status(200).json({ message: "Post deleted successfully" });
    } catch (err) {
        console.error("Error executing query", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
