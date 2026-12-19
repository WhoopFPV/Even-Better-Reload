const express = require("express");
const fs = require("fs");

const config = JSON.parse(fs.readFileSync("./Config/config.json").toString());
const app = express.Router();

app.get("/hotconfigs/v2/*", async (req, res) => {
    res.json({
        "HotConfigData": [
            {
            "AppId": "livefn",
            "EpicApp": "FortniteLivefn",
            "Modules": [
                {
                    "ModuleName": "GameServiceMcp",
                    "Endpoints": {
                        "Android": `${config.ip}:${config.port}`,
                        "DedicatedServer": `${config.ip}:${config.port}`,
                        "Default": `${config.ip}:${config.port}`,
                        "IOS": `${config.ip}:${config.port}`,
                        "Linux": `${config.ip}:${config.port}`,
                        "Mac": `${config.ip}:${config.port}`,
                        "PS4": `${config.ip}:${config.port}`,
                        "PS5": `${config.ip}:${config.port}`,
                        "Switch": `${config.ip}:${config.port}`,
                        "Windows": `${config.ip}:${config.port}`,
                        "XB1": `${config.ip}:${config.port}`,
                        "XSX": `${config.ip}:${config.port}`,
                        "XboxOneGDK": `${config.ip}:${config.port}`
                    }
                }]
            }
        ]
    });
});

module.exports = app;