
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const applicationroutes = require("./routes/applicationroutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/applications", applicationroutes);

// Test route
app.get("/", (req, res) => {
    res.send("ApplyTrack API is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
