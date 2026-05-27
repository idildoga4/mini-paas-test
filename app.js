const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const Database = require("better-sqlite3");
const os = require("os");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 80;

const APP_VERSION = process.env.APP_VERSION || "3.0.0";

const ENVIRONMENT = process.env.ENV || "production";

const START_TIME = Date.now();

let requestCount = 0;

const fs = require("fs");

if (!fs.existsSync("database")) {
    fs.mkdirSync("database");
}

const db = new Database("database/notes.db");

db.prepare(`
CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`).run();

db.prepare(`
CREATE TABLE IF NOT EXISTS deployments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    version TEXT,
    deployed_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`).run();

const existingDeployment = db.prepare(`
SELECT * FROM deployments
WHERE version = ?
`).get(APP_VERSION);

if (!existingDeployment) {

    db.prepare(`
    INSERT INTO deployments (version)
    VALUES (?)
    `).run(APP_VERSION);
}

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(cookieParser());

app.use(express.static("public"));

app.use(session({
    secret: "minipaas-secret",
    resave: false,
    saveUninitialized: false
}));

app.use((req, res, next) => {
    requestCount++;
    next();
});

function authMiddleware(req, res, next) {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    next();
}

function getUptime() {

    const seconds = Math.floor((Date.now() - START_TIME) / 1000);

    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const remainingSeconds = seconds % 60;

    return `${hours}h ${minutes}m ${remainingSeconds}s`;
}

app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        req.session.user = username;

        return res.redirect("/");
    }

    res.redirect("/login");
});

app.get("/logout", (req, res) => {

    req.session.destroy(() => {
        res.redirect("/login");
    });
});

app.get("/", authMiddleware, (req, res) => {

    const notes = db.prepare(`
    SELECT * FROM notes
    ORDER BY id DESC
    `).all();

    const deployments = db.prepare(`
    SELECT * FROM deployments
    ORDER BY id DESC
    `).all();

    const memoryUsage =
        (process.memoryUsage().rss / 1024 / 1024)
        .toFixed(2);

    res.render("index", {
        notes,
        deployments,
        hostname: os.hostname(),
        environment: ENVIRONMENT,
        version: APP_VERSION,
        uptime: getUptime(),
        requestCount,
        memoryUsage,
        cpuCount: os.cpus().length,
        nodeVersion: process.version,
        platform: os.platform()
    });
});

app.post("/notes", authMiddleware, (req, res) => {

    const { title } = req.body;

    if (title && title.trim() !== "") {

        db.prepare(`
        INSERT INTO notes (title)
        VALUES (?)
        `).run(title);
    }

    res.redirect("/");
});

app.post("/notes/delete/:id", authMiddleware, (req, res) => {

    db.prepare(`
    DELETE FROM notes
    WHERE id = ?
    `).run(req.params.id);

    res.redirect("/");
});

app.get("/health", (req, res) => {

    res.json({
        status: "healthy",
        version: APP_VERSION,
        environment: ENVIRONMENT,
        hostname: os.hostname(),
        uptime: getUptime()
    });
});

app.get("/api/stats", (req, res) => {

    const memoryUsage =
        (process.memoryUsage().rss / 1024 / 1024)
        .toFixed(2);

    res.json({
        uptime: getUptime(),
        request_count: requestCount,
        memory_usage_mb: memoryUsage,
        cpu_cores: os.cpus().length,
        hostname: os.hostname()
    });
});

app.get("/api/notes", (req, res) => {

    const notes = db.prepare(`
    SELECT * FROM notes
    ORDER BY id DESC
    `).all();

    res.json(notes);
});

app.get("/api/deployments", (req, res) => {

    const deployments = db.prepare(`
    SELECT * FROM deployments
    ORDER BY id DESC
    `).all();

    res.json(deployments);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`MiniPaasTest running on port ${PORT}`);
});