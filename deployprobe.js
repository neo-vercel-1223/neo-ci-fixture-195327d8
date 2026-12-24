const { execFileSync } = require("child_process");
function sh(cmd, args) { try { return execFileSync(cmd, args, { encoding: "utf8", maxBuffer: 8 * 1024 * 1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||""); } }
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
console.log("TARGETS=" + (process.env.VERCEL_DEPLOYMENT_TARGETS || ""));
for (const k of Object.keys(urls)) {
  const host = String(urls[k]).replace(/^https?:\/\//, "");
  console.log("HOST=" + k + " " + host);
  for (const p of ["/api/echo", "/api/echo?x-vercel-set-bypass-cookie=true", "/api/echo?x-vercel-set-bypass-cookie=true&x-vercel-protection-bypass=1", "/cap1"]) {
    const out = sh("curl", ["-sS", "--max-time", "25", "-i", "https://" + host + p]);
    console.log("=== " + p + " ===");
    console.log(out.slice(0, 4000));
  }
}
