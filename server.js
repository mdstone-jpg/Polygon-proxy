const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const POLYGON_KEY = "Aw5jMluLU6xA7HgMEO5U3dPK4xyLyIFB";
const PORT = process.env.PORT || 3000;

// Proxy any Polygon aggs request
// Usage: GET /aggs/AAPL?from=2025-01-01&to=2026-06-20
app.get("/aggs/:ticker", async (req, res) => {
  const { ticker } = req.params;
  const { from, to } = req.query;

  if (!ticker || !from || !to) {
    return res.status(400).json({ error: "Missing ticker, from, or to" });
  }

  try {
    const url = `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${from}/${to}?adjusted=true&sort=asc&limit=400&apiKey=${POLYGON_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get("/", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
