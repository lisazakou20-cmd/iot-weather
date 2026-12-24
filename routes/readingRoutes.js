const router = require("express").Router();
const Reading = require("../models/Reading");
const { fetchAndStore } = require("../utils/fetchWeather");

const handle = fn => (req, res) =>
  fn(req, res).catch(err => res.status(500).json({ error: err.message }));

router.post("/readings/fetch-now", handle(async (req, res) => {
  res.status(201).json(await fetchAndStore());
}));

router.get("/readings/current", handle(async (req, res) => {
  const r = await Reading.findOne().sort({ timestamp: -1 });
  if (!r) return res.status(404).json({ error: "Aucune mesure" });
  res.json(r);
}));

router.get("/readings/last24", handle(async (req, res) => {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  res.json(await Reading.find({ timestamp: { $gte: since } }).sort({ timestamp: -1 }));
}));

router.get("/readings", handle(async (req, res) => {
  res.json(await Reading.find().sort({ timestamp: -1 }));
}));

router.delete("/readings/:id", handle(async (req, res) => {
  const r = await Reading.findByIdAndDelete(req.params.id);
  if (!r) return res.status(404).json({ error: "Introuvable" });
  res.json({ message: "Supprimée" });
}));

module.exports = router;
