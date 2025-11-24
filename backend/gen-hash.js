import bcrypt from "bcryptjs";
const pw = "Admin@123";
const h = await bcrypt.hash(pw, 10);
console.log(h);
