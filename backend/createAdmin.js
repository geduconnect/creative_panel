import { db } from "./db.js";
import bcrypt from "bcrypt";

const createAdmin = async () => {
  const name = "Super Admin";
  const email = "admin@example.com";
  const plainPassword = "Admin@123"; 

  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  await db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword]
  );

  console.log("Admin inserted successfully");
  process.exit();
};

createAdmin();
