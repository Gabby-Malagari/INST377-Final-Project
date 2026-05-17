const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

/* =========================
   GET TRENDING TRACKS
========================= */

app.get("/api/trending", async (req, res) => {
  try {
    const response = await fetch(
      "https://openwhyd.org/hot/electro?format=json"
    );

    const data = await response.json();

    res.json(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch trending tracks"
    });
  }
});

/* =========================
   GET SAVED TRACKS
========================= */

app.get("/api/saved-tracks", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("saved_tracks")
      .select("*");

    if (error) {
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to get saved tracks"
    });
  }
});

/* =========================
   SAVE TRACK
========================= */

app.post("/api/saved-tracks", async (req, res) => {
  try {
    const { name, username, image, source } = req.body;

    const { data, error } = await supabase
      .from("saved_tracks")
      .insert([
        {
          name,
          username,
          image,
          source
        }
      ])
      .select();

    if (error) {
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to save track"
    });
  }
});

/* =========================
   START SERVER
========================= */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});