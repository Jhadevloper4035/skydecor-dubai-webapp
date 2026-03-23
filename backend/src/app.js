const express = require("express");
const config = require("./config/index")

const app = express();


app.get("/health", (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            message: "App is running",
            env: config.env,
            port: config.port
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            error
        })
    }
})


module.exports = app;
