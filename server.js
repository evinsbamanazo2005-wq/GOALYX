
const express = require("express");

const app = express();
app.use(express.json());

const API_KEY = process.env.API_FOOTBALL_KEY;
const API_URL = "https://v3.football.api-sports.io";

app.get("/", (req, res) => {
  res.send("GOALYX fonctionne !");
});

app.get("/api/fixtures", async (req, res) => {
  try {
    if (!API_KEY) {
      return res.status(500).json({
        error: "Clé API non configurée sur Render"
      });
    }

    const response = await fetch(
      `${API_URL}/fixtures?date=${req.query.date || "2026-12-07"}`,
      {
        headers: {
          "x-apisports-key": API_KEY
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: "Erreur lors de la récupération des matchs"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`GOALYX lancé sur le port ${PORT}`);
});
