import pg from "pg";

const { Pool } = pg;

export type FeatureRow = {
  id: number;
  title: string;
  description: string;
  display_order: number;
};

export type PlantRow = {
  id: number;
  feature_id: number;
  name: string;
  price_cents: number;
  stock: number;
  image_url: string;
  display_order: number;
};

const connectionString = process.env.DATABASE_URL;

export const pool = new Pool({
  connectionString
});

export async function getFeatures() {
  const result = await pool.query<FeatureRow>(
    `select id, title, description, display_order
     from features
     order by display_order asc, id asc`
  );

  return result.rows.map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    displayOrder: row.display_order
  }));
}

export async function getPlantsByFeature(featureId: number) {
  const result = await pool.query<PlantRow>(
    `select id, feature_id, name, price_cents, stock, image_url, display_order
     from plants
     where feature_id = $1
     order by display_order asc, id asc`,
    [featureId]
  );

  return result.rows.map((row) => ({
    id: row.id,
    featureId: row.feature_id,
    name: row.name,
    priceCents: row.price_cents,
    stock: row.stock,
    imageUrl: row.image_url,
    displayOrder: row.display_order
  }));
}
