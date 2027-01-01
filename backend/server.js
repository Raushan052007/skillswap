const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Welcome to SkillSwap Backend!");
});

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`SkillSwap server running on port ${PORT}`);
    });
};

startServer();


//- express: Backend server banata hai.
//- cors: Frontend ko backend se connect hone deta hai.
//- dotenv: .env file se configuration read karta hai.
//- express.json(): JSON data receive karta hai.
//- app.get("/"): Test API banata hai.
//- app.listen(): Server start karta hai.