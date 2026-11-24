import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import customerModel from "../model/customer.model.js";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const email = process.argv[2] || process.env.ADMIN_EMAIL;
if (!email) {
  console.error("Usage: node server/scripts/make-admin.js <email> (or set ADMIN_EMAIL)");
  process.exit(1);
}

try {
  await mongoose.connect(process.env.dbUrl);
  const customer = await customerModel.findOneAndUpdate(
    { email: email.trim() },
    { $set: { role: "admin" } },
    { new: true }
  );
  if (!customer) {
    throw new Error("No account found for that email. Register the account first.");
  }
  console.log(`Promoted ${customer.email} to admin.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
