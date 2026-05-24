import cors from "cors";
import "dotenv/config";
import express from "express";
import { getFeatures, getPlantsByFeature, pool } from "./db";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ ok: true });
});

app.get("/api/features", async (_request, response) => {
  try {
    const features = await getFeatures();
    response.json({ features });
  } catch (error) {
    console.error("Failed to load features", error);
    response.status(500).json({
      error: "Unable to load feature data from the database."
    });
  }
});

app.get("/api/features/:featureId/plants", async (request, response) => {
  const featureId = Number(request.params.featureId);

  if (!Number.isInteger(featureId) || featureId < 1) {
    response.status(400).json({ error: "Feature id must be a positive integer." });
    return;
  }

  try {
    const plants = await getPlantsByFeature(featureId);
    response.json({ plants });
  } catch (error) {
    console.error("Failed to load plants", error);
    response.status(500).json({
      error: "Unable to load plant data from the database."
    });
  }
});

const server = app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});

function shutdown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
