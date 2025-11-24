// backend/controllers/generateController.js
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import xlsx from "xlsx";
import { createCanvas, loadImage, registerFont } from "canvas";
import archiver from "archiver";
import sharp from "sharp";
import db from "../db.js"; // <- ensure your db.js exports a mysql2 pool (or similar)

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GENERATED_DIR = path.join(__dirname, "../generated");
const UPLOADS_DIR = path.join(__dirname, "../uploads");
const TEMPLATES_DIR = path.join(__dirname, "../templates");
const FONTS_DIR = path.join(__dirname, "../fonts");

// ensure folders exist
for (const d of [GENERATED_DIR, UPLOADS_DIR, TEMPLATES_DIR, FONTS_DIR]) {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
}

// register fonts (if present)
try {
  const regFont = (file, family) => {
    const fp = path.join(FONTS_DIR, file);
    if (fs.existsSync(fp)) registerFont(fp, { family });
  };
  regFont("Poppins-Regular.ttf", "Poppins");
  regFont("Poppins-Bold.ttf", "PoppinsBold");
} catch (err) {
  console.warn(
    "Font registration error (ignore if you don't have fonts):",
    err.message
  );
}

// helper: sanitize filename
const safeFilename = (s) => s.replace(/[^\w.-]+/g, "_");

// remove previous generated files optionally (keep recent)
const clearOldGenerated = () => {
  try {
    const files = fs.readdirSync(GENERATED_DIR);
    for (const f of files) {
      // remove older than N days or all — here remove all to keep clean
      fs.unlinkSync(path.join(GENERATED_DIR, f));
    }
  } catch (err) {
    // ignore
  }
};

// generate image for a single row -> returns { url, filename }
const generateImageForRow = async (templatePath, rowData, positions = null) => {
  const template = await loadImage(templatePath);
  const canvas = createCanvas(template.width, template.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(template, 0, 0, template.width, template.height);

  // If positions provided, positions is array {key, x, y, fontSize, fontFamily, color, weight, align, stroke, textShadow}
  if (Array.isArray(positions) && positions.length) {
    for (const p of positions) {
      const text = (rowData[p.key] ?? p.text ?? "") + "";
      const fontFamily = p.fontFamily || "Poppins";
      const fontSize = p.fontSize || 48;
      const weight = p.fontWeight || "400";
      ctx.font = `${weight} ${fontSize}px "${fontFamily}"`;
      ctx.fillStyle = p.fontColor || "#ffffff";
      ctx.textAlign = p.align || "left";
      ctx.textBaseline = "top";

      if (p.textShadow) {
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 6;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
      } else {
        ctx.shadowColor = "transparent";
      }

      if (p.stroke && p.stroke > 0) {
        ctx.lineWidth = p.stroke;
        ctx.strokeStyle = p.strokeColor || "#000";
        ctx.strokeText(text, p.x, p.y);
      }

      ctx.fillText(text, p.x, p.y);
    }
  } else {
    // Fallback simple: draw Name at bottom center and Address below
    const name = (rowData.Name || rowData.name || "") + "";
    const address = (rowData.Address || rowData.address || "") + "";

    ctx.font = `bold 48px "PoppinsBold"`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(name, canvas.width / 2, canvas.height - 120);

    ctx.font = `28px "Poppins"`;
    ctx.fillText(address, canvas.width / 2, canvas.height - 70);
  }

  // save file
  const fname = safeFilename(
    (rowData.Name || rowData.name || "panel") + "_" + Date.now() + ".png"
  );
  const outPath = path.join(GENERATED_DIR, fname);
  fs.writeFileSync(outPath, canvas.toBuffer("image/png"));

  const url = `${
    process.env.SERVER_URL || `http://localhost:${process.env.PORT || 5000}`
  }/generated/${encodeURIComponent(fname)}`;
  return { url, filename: fname };
};

// POST /api/generate (upload excel/csv)
export const generateFromExcel = async (req, res) => {
  try {
    // ensure user is present from auth middleware
    if (!req.user || !req.user.id)
      return res.status(401).json({ error: "Unauthorized" });

    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const templateFile =
      req.body.template || req.query.template || "template1.png";
    const templatePath = path.join(TEMPLATES_DIR, templateFile);
    if (!fs.existsSync(templatePath))
      return res
        .status(400)
        .json({ error: "Template not found: " + templateFile });

    // parse positions if provided
    let positions = null;
    try {
      positions = req.body.positions ? JSON.parse(req.body.positions) : null;
    } catch (e) {
      positions = null;
    }

    // read excel/csv
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet, { defval: "" });

    if (!rows || rows.length === 0) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (e) {}
      return res.status(400).json({ error: "No data found in file" });
    }

    // optional: clearOldGenerated();
    // clearOldGenerated();

    const results = [];

    for (const row of rows) {
      try {
        const { url, filename } = await generateImageForRow(
          templatePath,
          row,
          positions
        );
        results.push(url);

        // === Save metadata to DB (cro_creatives) ===
        // flexible header mapping, fallback to different possible header names
        const igc_code = row.IGC_Code || row.IGC || row.igc_code || "";
        const name = row.Name || row.name || "";
        const address = row.Address || row.address || "";
        const contact = row.Contact || row.contact || "";

        const university = row.University || row.university || "";
        const course = row.Course || row.course || "";
        const format = row.Format || row.format || ""; // ← added

        // Auto-generate creative text
        const headline = `${name}`;
        const primary_text = `${name} ${address} ${contact}`;

        // Insert into cro_creatives table
        // Insert into cro_creatives table
        try {
          const userId = req.user.id;
          const creative_url = url;
          await db.query(
            `INSERT INTO cro_creatives 
  (user_id, igc_code, name, address, contact, university, course, format, headline, primary_text, creative_url)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              userId,
              igc_code,
              name,
              address,
              contact,
              university,
              course,
              format,
              headline,
              primary_text,
              creative_url,
            ]
          );

          console.log("Creative saved for:", university, course);
        } catch (dbErr) {
          console.error("DB insert error:", dbErr.sqlMessage || dbErr);
        }
      } catch (err) {
        console.error("row gen error", err);
      }
    }

    // remove uploaded file
    try {
      fs.unlinkSync(req.file.path);
    } catch (e) {}

    return res.json({
      success: true,
      message: `Generated ${results.length} images`,
      images: results,
    });
  } catch (err) {
    console.error("generateFromExcel error:", err);
    return res.status(500).json({ error: err.message || "Server error" });
  }
};

// POST /api/generate/from-db
export const generateFromDB = async (req, res) => {
  try {
    if (!req.user || !req.user.id)
      return res.status(401).json({ error: "Unauthorized" });

    const templateFile =
      req.body.template || req.query.template || "template1.png";
    const templatePath = path.join(TEMPLATES_DIR, templateFile);
    if (!fs.existsSync(templatePath))
      return res.status(400).json({ error: "Template not found" });

    const positions = req.body.positions || null;

    if (!global.db && !globalThis.db) {
      return res.status(500).json({
        error:
          "Database not configured on server. Use generateFromExcel or configure db.",
      });
    }
    const dbConn = global.db || globalThis.db;
    const [rows] = await dbConn.query("SELECT * FROM users"); // update with your actual table

    if (!rows || rows.length === 0)
      return res.status(400).json({ error: "No rows found in DB" });

    const images = [];
    for (const row of rows) {
      const igc_code = row.IGC_Code || row.IGC || row.igc_code || "";
      const name = row.Name || row.name || "";
      const address = row.Address || row.address || "";
      const contact = row.Contact || row.contact || "";

      const university = row.University || row.university || "";
      const course = row.Course || row.course || "";
      // add this 👇
      const format = row.Format || row.format || "";

      // If no data skip
      if (!university && !course && !igc_code && !name) continue;

      const { headline, primary_text, description } = await generateCreative({
        name,
        address,
        contact,
      });

      await db.query(
        `INSERT INTO cro_creatives 
    (user_id, igc_code, name, address, contact, university, course, format, headline, primary_text, creative_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          igc_code,
          name,
          address,
          contact,
          university,
          course,
          format,
          headline,
          primary_text,

          creative_url,
        ]
      );
    }

    return res.json({
      success: true,
      message: `Generated ${images.length} images from DB`,
      images,
    });
  } catch (err) {
    console.error("generateFromDB error:", err);
    return res.status(500).json({ error: err.message || "Server error" });
  }
};

// GET /api/generate/download -> create ZIP on the fly of generated folder
export const downloadZip = async (req, res) => {
  try {
    const files = fs
      .readdirSync(GENERATED_DIR)
      .filter((f) => /\.(png|jpg|jpeg)$/i.test(f));
    if (!files.length)
      return res.status(404).json({ error: "No generated images found" });

    // stream zip
    res.setHeader("Content-Type", "application/zip");
    res.setHeader("Content-Disposition", "attachment; filename=panels.zip");
    const archive = archiver("zip", { zlib: { level: 9 } });
    archive.pipe(res);

    for (const f of files) {
      const p = path.join(GENERATED_DIR, f);
      archive.file(p, { name: f });
    }

    archive.finalize();
  } catch (err) {
    console.error("downloadZip error:", err);
    res.status(500).json({ error: err.message || "Failed to create zip" });
  }
};

// GET /api/generate/template/:type -> download a CSV/XLSX template from templates folder
export const downloadTemplate = (req, res) => {
  try {
    const type = req.params.type;
    let filePath;
    if (type === "excel") filePath = path.join(TEMPLATES_DIR, "users.xlsx");
    else if (type === "csv") filePath = path.join(TEMPLATES_DIR, "users.csv");
    else return res.status(400).json({ error: "Invalid template type" });

    if (!fs.existsSync(filePath))
      return res.status(404).json({ error: "Template file not found" });
    res.download(filePath);
  } catch (err) {
    console.error("downloadTemplate error:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
};
