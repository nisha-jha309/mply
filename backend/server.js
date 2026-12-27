import app from "./src/app.js";

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
    console.log(`IAN Pilot backend running on http://localhost:${PORT}`);
});
