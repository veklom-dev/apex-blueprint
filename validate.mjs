import fs from "fs";
import path from "path";

const root = process.cwd();
const errors = [];

const required = ["README.md", "veklom.yaml", "assets/veklom-logo.svg", "public/veklom-favicon.svg", "public/veklom-mark.svg"];
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) {
    errors.push(`Missing required file: ${file}`);
  }
}

const yaml = fs.readFileSync(path.join(root, "veklom.yaml"), "utf8");
for (const tok of ['id: "VGS-004"', 'canonical_url: "https://apex.veklom.com/"', 'legal_name: "Veklom Inc."', "government_endorsement_claimed: false"]) {
  if (!yaml.includes(tok)) errors.push(`veklom.yaml missing: ${tok}`);
}
if (/(sk_live_|ghp_|AKIA|PRIVATE KEY|CDP_API_KEY_SECRET)/i.test(yaml)) {
  errors.push("Potential secret detected in veklom.yaml");
}

if (errors.length > 0) {
  console.error("APEX VGS-004 VALIDATION FAILED:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("APEX VGS-004 VALIDATION PASSED (README.md, veklom.yaml, brand SVGs, canonical_url=https://apex.veklom.com/).");
