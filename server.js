const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const session = require("express-session");
const authRoutes = require("./routes/auth.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "strict" }
}));

// API
app.use("/api/auth", authRoutes);

// 401 cuando no hay sesion
app.get("/dashboard.html", (req, res, next) => {
    if (!req.session.usuarioId) {
        return res.status(401).sendFile(path.join(__dirname, "../frontend/401.html"));
    }
    next();
});

// Sirve los archivos del frontend
app.use(express.static(path.join(__dirname, "../frontend")));

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
