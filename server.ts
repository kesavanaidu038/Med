import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("medicines.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS medicines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    brand_name TEXT NOT NULL,
    generic_name TEXT,
    brand_variants TEXT,
    form TEXT,
    frequency TEXT,
    duration TEXT,
    spelling_mistakes TEXT,
    non_relevant_instructions TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    type TEXT NOT NULL, -- 'image', 'text', 'link'
    content TEXT NOT NULL,
    metadata TEXT, -- JSON string for additional info like analysis result
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    user_id TEXT PRIMARY KEY,
    bio TEXT,
    phone TEXT,
    preferences TEXT -- JSON string
  )
`);

// Seed initial data if empty
const count = db.prepare("SELECT COUNT(*) as count FROM medicines").get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare(`
    INSERT INTO medicines (brand_name, generic_name, brand_variants, form, frequency, duration, non_relevant_instructions)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  insert.run(
    "Clavam", 
    "Amoxicillin + Clavulanic Acid", 
    "Clavam 625, Moxikind-CV 625, Augmentin 625 Duo", 
    "Tablet (Tab)", 
    "BD (Twice a day)", 
    "5 to 7 days", 
    "Often taken with food to reduce side effects; must complete full course"
  );

  insert.run(
    "Pantocid", 
    "Pantoprazole", 
    "Pantocid 40, Pan 40, Pantop", 
    "Capsule (Cap)", 
    "OD (Once a day)", 
    "7 to 14 days", 
    "Usually enteric-coated; usually before breakfast; prescribed for GERD"
  );

  insert.run(
    "Azithral", 
    "Azithromycin", 
    "Azithral 500, Zithromax, Aziwok", 
    "Tablet (Tab)", 
    "OD (Once a day)", 
    "3 to 5 days", 
    "Often prescribed as a 3-day course"
  );

  insert.run(
    "Cetzine", 
    "Cetirizine", 
    "Cetzine, Alerid, Cetcip", 
    "Tablet (Tab) or Syrup", 
    "OD (Once a day)", 
    "5 to 7 days", 
    "Usually at bedtime due to mild sedation; or as needed for allergies"
  );
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/medicines", (req, res) => {
    try {
      const medicines = db.prepare("SELECT * FROM medicines ORDER BY created_at DESC").all();
      res.json(medicines);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch medicines" });
    }
  });

  app.post("/api/medicines", (req, res) => {
    const { 
      brand_name, 
      generic_name, 
      brand_variants, 
      form, 
      frequency, 
      duration, 
      spelling_mistakes, 
      non_relevant_instructions 
    } = req.body;

    if (!brand_name) {
      return res.status(400).json({ error: "Brand name is required" });
    }

    try {
      const info = db.prepare(`
        INSERT INTO medicines (
          brand_name, generic_name, brand_variants, form, frequency, duration, spelling_mistakes, non_relevant_instructions
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        brand_name, 
        generic_name || "", 
        brand_variants || "", 
        form || "", 
        frequency || "", 
        duration || "", 
        spelling_mistakes || "", 
        non_relevant_instructions || ""
      );
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Failed to add medicine" });
    }
  });

  app.delete("/api/medicines/:id", (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM medicines WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete medicine" });
    }
  });

  // History Routes
  app.get("/api/history/:userId", (req, res) => {
    const { userId } = req.params;
    try {
      const history = db.prepare("SELECT * FROM history WHERE user_id = ? ORDER BY created_at DESC").all(userId);
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  app.post("/api/history", (req, res) => {
    const { userId, type, content, metadata } = req.body;
    try {
      const info = db.prepare(`
        INSERT INTO history (user_id, type, content, metadata)
        VALUES (?, ?, ?, ?)
      `).run(userId, type, content, JSON.stringify(metadata));
      res.json({ id: info.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Failed to save history" });
    }
  });

  // Profile Routes
  app.get("/api/profile/:userId", (req, res) => {
    const { userId } = req.params;
    try {
      let profile = db.prepare("SELECT * FROM profiles WHERE user_id = ?").get(userId);
      if (!profile) {
        profile = { user_id: userId, bio: "", phone: "", preferences: "{}" };
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  app.post("/api/profile", (req, res) => {
    const { userId, bio, phone, preferences } = req.body;
    try {
      db.prepare(`
        INSERT INTO profiles (user_id, bio, phone, preferences)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET
          bio = excluded.bio,
          phone = excluded.phone,
          preferences = excluded.preferences
      `).run(userId, bio, phone, JSON.stringify(preferences));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update profile" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
