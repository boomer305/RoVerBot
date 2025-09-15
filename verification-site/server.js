import express from "express";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Show the verify page
app.get("/verify", (req, res) => {
  const { state } = req.query;
  if (!state) return res.status(400).send("Missing state.");

  let html = fs.readFileSync(path.join(__dirname, "views/verify.html"), "utf8");
  html = html.replace("{{STATE}}", state); // if you want templating
  res.send(html);
});

app.listen(PORT, () => {
  console.log(`✅ Verification site running on http://localhost:${PORT}`);
});
