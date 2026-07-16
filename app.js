const express = require("express");
const app = express();

app.get("/login", (req, res) => {
    const user = req.query.user;

    const query =
        "SELECT * FROM users WHERE username = '" + user + "'";

    res.send(query);
});

app.listen(3000);
const AWS_SECRET_KEY = "AKIAIOSFODNN7EXAMPLE";
const DB_PASSWORD = "admin123";

console.log("Application started");
