const express = require("express");
const cors = require("cors");
const Replicate = require("replicate");

const app = express();

app.use(cors());
app.use(express.json());

// እዚህ ቦታ ላይ የ Replicate API Key ህን አስገባ
const replicate = new Replicate({
    auth: "YOUR_REPLICATE_API_KEY", // <--- API Key ህን እዚህ ተካ
});

app.post("/generate-video", async (req, res) => {
    try {
        const { prompt } = req.body;
        console.log("Generating video for script:", prompt);

        // AI ቪዲዮ የሚፈጥረው ሞዴል (Minimax / Luma / Stable Video)
        const output = await replicate.run(
            "minimax/video-01",
            {
                input: {
                    prompt: prompt
                }
            }
        );

        console.log("Generated Video URL:", output);

        // አዲሱን በ AI የተሰራውን ቪዲዮ መልስ
        res.json({
            video: output
        });

    } catch (error) {
        console.error("Error generating video:", error);
        res.status(500).json({ error: "ቪዲዮ መፍጠር አልተቻለም፡ " + error.message });
    }
});

app.listen(3000, () => {
    console.log("AI Video Server running on http://localhost:3000");
});