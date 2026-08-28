require("dotenv").config();

const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const bcrypt = require("bcrypt");

// Save password to MySQL
app.post("/save-password", async (req, res) => {
    try {
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                success: false,
                message: "Password is required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
            "INSERT INTO users (password_hash) VALUES (?)",
            [hashedPassword],
            (err, result) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({
                        success: false,
                        message: "Database Error"
                    });
                }

                res.json({
                    success: true,
                    message: "Password saved successfully!"
                });
            }
        );
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
});

// Show latest stored hash
app.post("/show-hash", (req, res) => {

    db.query(
        "SELECT password_hash FROM users ORDER BY id DESC LIMIT 1",
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (result.length === 0) {
                return res.json({
                    hash: "No password found in database."
                });
            }

            res.json({
                hash: result[0].password_hash
            });

        }
    );

});
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});