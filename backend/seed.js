import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import db from "./db.js";
dotenv.config();

async function seed() {
  try {
    console.log("Seeding users...");

    const passwordAdmin = await bcrypt.hash("Admin@123", 10);
    const passwordCro = await bcrypt.hash("Cro@123", 10);

    const users = [
      ["Admin User", "admin@example.com", passwordAdmin, "admin"],
      ["CRO User", "cro@example.com", passwordCro, "cro"],
    ];

    for (const u of users) {
      const [exists] = await db.query("SELECT id FROM users WHERE email=?", [u[1]]);
      if (exists.length === 0) {
        await db.query(
          "INSERT INTO users(name, email, password, role) VALUES(?,?,?,?)",
          u
        );
        console.log(`Created user: ${u[1]}`);
      } else {
        console.log(`Already exists: ${u[1]}`);
      }
    }

    console.log("Seed completed.");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
