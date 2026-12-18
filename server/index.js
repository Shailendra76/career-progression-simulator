
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;

const app = express();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      success: true,
      message: "Backend and Neon database connected",
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Root route
app.get("/", (req, res) => {
  res.send("Career Progression Simulator Backend is running!");
});

// Get all career roles with competencies and training
app.get("/api/roles", async (req, res) => {
  try {
    const query = `
      SELECT
        r.level,
        r.name,
        r.experience_range AS exp,
        r.focus,

        COALESCE(
          (
            SELECT json_agg(c.title ORDER BY c.sort_order)
            FROM public.competencies c
            WHERE c.role_id = r.id
              AND c.category = 'functional'
          ),
          '[]'::json
        ) AS func,

        COALESCE(
          (
            SELECT json_agg(c.title ORDER BY c.sort_order)
            FROM public.competencies c
            WHERE c.role_id = r.id
              AND c.category = 'behavioural'
          ),
          '[]'::json
        ) AS beh,

        COALESCE(
          (
            SELECT json_agg(t.title ORDER BY t.sort_order)
            FROM public.trainings t
            WHERE t.role_id = r.id
          ),
          '[]'::json
        ) AS train

      FROM public.roles r
      ORDER BY r.level;
    `;

    const result = await pool.query(query);

    res.json({
      success: true,
      count: result.rows.length,
      roles: result.rows,
    });
  } catch (error) {
    console.error("Error fetching roles:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch career roles",
    });
  }
});
pool.on("connect", () => {
  console.log("PostgreSQL client connected");
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL error:", err.message);
});

async function testDatabase() {
  try {
    const result = await pool.query("SELECT NOW() AS server_time");
    console.log("NEON DATABASE CONNECTED:", result.rows[0]);
  } catch (error) {
    console.error("NEON CONNECTION FAILED:", error.message);
  }
}

testDatabase();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
