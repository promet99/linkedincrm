import express from "express";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { cleanMsgData } from "./parse.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3030;
const DB_PATH = path.join(__dirname, "db", "raw_chat.db");

// Enable CORS for all routes
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS",
    );
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization",
    );

    // Handle preflight requests
    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }

    next();
});

app.use(express.json());

// API endpoint to process crawled data
app.post("/api/log", async (req, res) => {
    try {
        let crawledData = req.body;

        if (!crawledData) {
            return res.status(400).json({
                error:
                    "Invalid request body. Expected an array of crawled data.",
            });
        }

        // if not array, make it array
        if (!Array.isArray(crawledData)) {
            crawledData = [crawledData];
        }

        // Clean the data using cleanMsgData
        const cleanedData = cleanMsgData(crawledData);

        // Append each cleaned datum as a JSON line
        for (const datum of cleanedData) {
            await fs.appendFile(
                DB_PATH,
                JSON.stringify(datum) + "\n",
                "utf-8",
            );
        }

        res.json({
            success: true,
            message:
                `Successfully processed and appended ${cleanedData.length} conversation(s)`,
            added: cleanedData.length,
        });
    } catch (error) {
        console.error("Error processing crawled data:", error);
        res.status(500).json({
            error: "Internal server error",
            message: error.message,
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`POST /api/log to process crawled data`);
});
