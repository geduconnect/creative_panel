import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createCanvas, loadImage } from "canvas";
import xlsx from "xlsx";
import archiver from "archiver";
import db from "../db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GENERATED_DIR = path.join(__dirname, "../generated");
if (!fs.existsSync(GENERATED_DIR)) fs.mkdirSync(GENERATED_DIR);

// ✅ Generate panels from uploaded Excel/CSV
export const generateFromExcel = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const templateFile = req.query.template || "template.png";
    const templatePath = path.join(__dirname, "../templates", templateFile);
    if (!fs.existsSync(templatePath)) throw new Error("Template not found");

    const template = await loadImage(templatePath);

    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const users = xlsx.utils.sheet_to_json(sheet);

    // Validate columns
    if (users.length > 0) {
      const columns = Object.keys(users[0]);
      if (!columns.includes("Name") || !columns.includes("Address")) {
        fs.unlinkSync(req.file.path);
        return res.status(400).json({
          error: "Excel/CSV must contain columns: Name, Address",
        });
      }
    }

    const images = [];
    for (const user of users) {
      // Save to DB
      await db.query("INSERT INTO users (name, address) VALUES (?, ?)", [
        user.Name,
        user.Address,
      ]);

      // Generate panel
      const canvas = createCanvas(template.width, template.height);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(template, 0, 0);
      ctx.font = "30px Arial";
      ctx.fillStyle = "#000";
      ctx.fillText(user.Name, 200, 300);
      ctx.fillText(user.Address, 200, 350);

      const fileName = `${user.Name}.png`;
      const filePath = path.join(GENERATED_DIR, fileName);
      fs.writeFileSync(filePath, canvas.toBuffer("image/png"));

      images.push(
        `http://localhost:8000/generated/${encodeURIComponent(fileName)}`
      );
    }

    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      message: "Panels generated successfully",
      images,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Generate panels from DB
export const generateFromDB = async (req, res) => {
  try {
    const templateFile = req.query.template || "template.png";
    const templatePath = path.join(__dirname, "../templates", templateFile);
    if (!fs.existsSync(templatePath)) throw new Error("Template not found");

    const template = await loadImage(templatePath);

    const [users] = await db.query("SELECT * FROM users");
    if (users.length === 0)
      return res.status(400).json({ error: "No users in DB" });

    const images = [];
    for (const user of users) {
      const canvas = createCanvas(template.width, template.height);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(template, 0, 0);
      ctx.font = "30px Arial";
      ctx.fillStyle = "#000";
      ctx.fillText(user.name, 200, 300);
      ctx.fillText(user.address, 200, 350);

      const fileName = `${user.name}.png`;
      const filePath = path.join(GENERATED_DIR, fileName);
      fs.writeFileSync(filePath, canvas.toBuffer("image/png"));

      images.push(
        `http://localhost:8000/generated/${encodeURIComponent(fileName)}`
      );
    }

    res.json({ success: true, images });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Download all generated images as ZIP
export const downloadZip = async (req, res) => {
  try {
    const zipPath = path.join(GENERATED_DIR, "panels.zip");
    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", { zlib: { level: 9 } });
    archive.pipe(output);
    archive.directory(GENERATED_DIR, false);
    archive.finalize();

    output.on("close", () => {
      res.download(zipPath);
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Download template Excel/CSV
export const downloadTemplate = (req, res) => {
  const { type } = req.params;
  let filePath;
  if (type === "excel")
    filePath = path.join(__dirname, "../templates/users.xlsx");
  else if (type === "csv")
    filePath = path.join(__dirname, "../templates/users.csv");
  else return res.status(400).json({ error: "Invalid template type" });

  res.download(filePath);
};
