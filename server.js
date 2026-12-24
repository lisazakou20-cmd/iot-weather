const express = require("express");
const mongoose = require("mongoose");
const readingRoutes = require("./routes/readingRoutes");
const { fetchAndStore } = require("./utils/fetchWeather");

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/api", readingRoutes);

const PORT = process.env.PORT || 3000;
const collect = () => fetchAndStore().catch(e => console.error(e.message));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connecté");
    app.listen(PORT, () => console.log("Serveur sur le port " + PORT));
    collect();
    setInterval(collect, 60 * 60 * 1000);
  })
  .catch(e => { console.error(e.message); process.exit(1); });