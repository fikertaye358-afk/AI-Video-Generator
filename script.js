const btn = document.getElementById("generateBtn");
const prompt = document.getElementById("prompt");
const loading = document.getElementById("loading");
const video = document.getElementById("videoPlayer");

btn.addEventListener("click", async () => {

    if (prompt.value.trim() === "") {
        alert("Please enter a video script.");
        return;
    }

    loading.style.display = "block";
    video.style.display = "none";

    try {

        const response = await fetch("http://localhost:3000/generate-video", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt.value
            })
        });

        const data = await response.json();

        loading.style.display = "none";

        if (data.video) {

            video.src = data.video;
            video.style.display = "block";

        } else {

            alert(data.error || "Video generation failed.");

        }

    } catch (err) {

        loading.style.display = "none";

        alert("Server is not running.");

    }

});
