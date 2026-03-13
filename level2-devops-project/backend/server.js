const express = require("express");
const redis = require("redis");
const { Pool } = require("pg");
const client = require("prom-client");

const app = express();
const port = 5000;

client.collectDefaultMetrics();

/* PostgreSQL connection */
const pool = new Pool({
  user: "devops",
  host: "postgres-db",
  database: "appdb",
  password: "devops",
  port: 5432
});

/* Redis connection */
const redisClient = redis.createClient({
  url: "redis://redis-cache:6379"
});

redisClient.connect();

/* API endpoint */
app.get("/api", async (req, res) => {
  try {

    const cached = await redisClient.get("visits");

    if (cached) {
      const count = parseInt(cached) + 1;
      await redisClient.set("visits", count);
      return res.send("Hello from Backend 🚀 Visits: " + count);
    }

    await redisClient.set("visits", 1);
    res.send("Hello from Backend 🚀 Visits: 1");

  } catch (err) {
    res.send("Error: " + err.message);
  }
});

/* Prometheus metrics */
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
