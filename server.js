
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Mock user credentials
const user = {
    email: "admin@gmail.com",
    password: "password123"
};

// Login API
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    if (email === user.email && password === user.password) {
        return res.status(200).json({
            success: true,
            message: "Login successful!",
            user: {
                email: user.email
            }
        });
    }

    return res.status(401).json({
        success: false,
        message: "Invalid email or password"
    });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
