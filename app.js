const express = require("express");
const os = require("os");
const Database = require("better-sqlite3");

const app = express();

const PORT = process.env.PORT || 80;

const APP_VERSION = process.env.APP_VERSION || "2.0.0";

const ENVIRONMENT = process.env.ENV || "development";

const START_TIME = Date.now();

const db = new Database("notes.db");

db.prepare(`
    CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`).run();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

function getUptime() {

    const seconds = Math.floor((Date.now() - START_TIME) / 1000);

    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    return `${hours}h ${minutes}m`;
}

app.get("/", (req, res) => {

    const notes = db.prepare(`
        SELECT * FROM notes
        ORDER BY id DESC
    `).all();

    res.render("index", {
        notes,
        hostname: os.hostname(),
        uptime: getUptime(),
        version: APP_VERSION,
        environment: ENVIRONMENT
    });
});

app.post("/notes", (req, res) => {

    const { title } = req.body;

    if (title && title.trim() !== "") {

        db.prepare(`
            INSERT INTO notes (title)
            VALUES (?)
        `).run(title);
    }

    res.redirect("/");
});

app.post("/notes/delete/:id", (req, res) => {

    db.prepare(`
        DELETE FROM notes
        WHERE id = ?
    `).run(req.params.id);

    res.redirect("/");
});

app.get("/health", (req, res) => {

    res.json({
        status: "healthy",
        environment: ENVIRONMENT,
        version: APP_VERSION,
        hostname: os.hostname()
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`MiniPaasTest running on port ${PORT}`);
});