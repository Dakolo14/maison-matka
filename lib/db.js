// Server-only: property storage in Neon Postgres.
//
// Public pages read through getPublishedProperties / getPublishedProperty,
// which are cached under the "properties" tag. The admin refreshes the whole
// site after every save, so changes show up straight away.
import { neon } from "@neondatabase/serverless";
import { unstable_cache } from "next/cache";
import { seedProperties } from "./properties";

const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;

export const hasDatabase = Boolean(sql);

let ready;

// Creates the tables on first use and copies in the starting listings once.
// Runs as one transaction behind an advisory lock, so parallel build workers
// and server instances can't trip over each other. The "seeded" marker means
// deleting every listing later won't bring the starting ones back.
function ensureReady() {
  ready ??= (async () => {
    const seed = seedProperties.map((p) => ({
      id: Number(p.id),
      title: p.title,
      city: p.city,
      type: p.type,
      status: p.status,
      featured: Boolean(p.featured),
      price: p.price,
      beds: p.beds,
      baths: p.baths,
      sqft: p.sqft,
      images: p.images,
      summary: p.summary,
      description: p.desc,
    }));
    await sql.transaction([
      sql`SELECT pg_advisory_xact_lock(4207731)`,
      sql`
        CREATE TABLE IF NOT EXISTS properties (
          id          SERIAL PRIMARY KEY,
          title       TEXT NOT NULL,
          city        TEXT NOT NULL DEFAULT '',
          type        TEXT NOT NULL DEFAULT '',
          status      TEXT NOT NULL DEFAULT 'For Sale',
          featured    BOOLEAN NOT NULL DEFAULT FALSE,
          published   BOOLEAN NOT NULL DEFAULT TRUE,
          price       INTEGER NOT NULL DEFAULT 0,
          beds        TEXT NOT NULL DEFAULT '',
          baths       TEXT NOT NULL DEFAULT '',
          sqft        TEXT NOT NULL DEFAULT '',
          images      JSONB NOT NULL DEFAULT '[]',
          summary     TEXT NOT NULL DEFAULT '',
          description TEXT NOT NULL DEFAULT '',
          created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`,
      sql`CREATE TABLE IF NOT EXISTS app_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
      sql`
        WITH claimed AS (
          INSERT INTO app_meta (key, value) VALUES ('seeded', NOW()::text)
          ON CONFLICT (key) DO NOTHING RETURNING key
        )
        INSERT INTO properties
          (id, title, city, type, status, featured, price, beds, baths, sqft, images, summary, description)
        SELECT id, title, city, type, status, featured, price, beds, baths, sqft, images, summary, description
        FROM jsonb_to_recordset(${JSON.stringify(seed)}::jsonb) AS s(
          id INT, title TEXT, city TEXT, type TEXT, status TEXT, featured BOOLEAN, price INT,
          beds TEXT, baths TEXT, sqft TEXT, images JSONB, summary TEXT, description TEXT)
        WHERE EXISTS (SELECT 1 FROM claimed)
        ON CONFLICT (id) DO NOTHING`,
      // New listings must get ids after the starting ones. Done once.
      sql`
        WITH claimed AS (
          INSERT INTO app_meta (key, value) VALUES ('sequence', NOW()::text)
          ON CONFLICT (key) DO NOTHING RETURNING key
        )
        SELECT setval(pg_get_serial_sequence('properties', 'id'), (SELECT COALESCE(MAX(id), 1) FROM properties))
        FROM claimed`,
    ]);
  })().catch((err) => {
    ready = undefined;
    throw err;
  });
  return ready;
}

function toProperty(row) {
  return {
    id: String(row.id),
    title: row.title,
    city: row.city,
    type: row.type,
    status: row.status,
    featured: row.featured,
    published: row.published,
    price: row.price,
    beds: row.beds,
    baths: row.baths,
    sqft: row.sqft,
    images: row.images?.length ? row.images : ["/images/hero-bg.jpg"],
    summary: row.summary,
    desc: row.description,
  };
}

const seedFallback = () =>
  seedProperties.map((p) => ({ ...p, published: true, featured: Boolean(p.featured) })).reverse();

async function selectAll({ publishedOnly }) {
  if (!sql) return seedFallback();
  await ensureReady();
  const rows = publishedOnly
    ? await sql`SELECT * FROM properties WHERE published ORDER BY id DESC`
    : await sql`SELECT * FROM properties ORDER BY id DESC`;
  return rows.map(toProperty);
}

// ---- Public site -----------------------------------------------------------

export const getPublishedProperties = unstable_cache(
  () => selectAll({ publishedOnly: true }),
  ["properties"],
  {
    tags: ["properties"],
  },
);

export async function getPublishedProperty(id) {
  return (await getPublishedProperties()).find((p) => p.id === String(id)) ?? null;
}

// ---- Admin -----------------------------------------------------------------

export const getAllProperties = () => selectAll({ publishedOnly: false });

export async function getPropertyById(id) {
  if (!/^\d+$/.test(String(id))) return null;
  if (!sql) return seedFallback().find((p) => p.id === String(id)) ?? null;
  await ensureReady();
  const rows = await sql`SELECT * FROM properties WHERE id = ${Number(id)}`;
  return rows[0] ? toProperty(rows[0]) : null;
}

function requireDb() {
  if (!sql) throw new Error("The database isn't connected (DATABASE_URL is missing).");
}

export async function createProperty(d) {
  requireDb();
  await ensureReady();
  const rows = await sql`
    INSERT INTO properties
      (title, city, type, status, featured, published, price, beds, baths, sqft, images, summary, description)
    VALUES
      (${d.title}, ${d.city}, ${d.type}, ${d.status}, ${d.featured}, ${d.published}, ${d.price},
       ${d.beds}, ${d.baths}, ${d.sqft}, ${JSON.stringify(d.images)}::jsonb, ${d.summary}, ${d.desc})
    RETURNING id`;
  return String(rows[0].id);
}

export async function updateProperty(id, d) {
  requireDb();
  await ensureReady();
  await sql`
    UPDATE properties SET
      title = ${d.title}, city = ${d.city}, type = ${d.type}, status = ${d.status},
      featured = ${d.featured}, published = ${d.published}, price = ${d.price},
      beds = ${d.beds}, baths = ${d.baths}, sqft = ${d.sqft},
      images = ${JSON.stringify(d.images)}::jsonb, summary = ${d.summary}, description = ${d.desc},
      updated_at = NOW()
    WHERE id = ${Number(id)}`;
}

export async function setPublished(id, published) {
  requireDb();
  await ensureReady();
  await sql`UPDATE properties SET published = ${published}, updated_at = NOW() WHERE id = ${Number(id)}`;
}

export async function deleteProperty(id) {
  requireDb();
  await ensureReady();
  await sql`DELETE FROM properties WHERE id = ${Number(id)}`;
}
