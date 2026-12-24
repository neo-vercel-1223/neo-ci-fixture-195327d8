const urls = process.env.VERCEL_DEPLOYMENT_URLS || "{}";
const tgts = process.env.VERCEL_DEPLOYMENT_TARGETS || "{}";
console.log("URLS=" + urls);
console.log("TARGETS=" + tgts);
const envkeys = Object.keys(process.env).filter(k => k.includes("OIDC") || k.includes("DEPLOYMENT"));
console.log("ENVKEYS=" + envkeys.join(","));
const t = process.env.VERCEL_OIDC_TOKEN || "";
if (t) {
  console.log("ENVTOKEN_LEN=" + t.length);
  const seg = t.split(".")[1] || "";
  console.log("ENVTOKEN_CLAIMS=" + Buffer.from(seg, "base64url").toString());
}
let o; try { o = JSON.parse(urls); } catch (e) { o = {}; }
const hosts = Object.values(o);
const { execFileSync } = require("child_process");
for (const h of hosts) {
  const host = String(h).replace(/^https?:\/\//, "");
  try {
    const out = execFileSync("curl", ["-sS", "--max-time", "20", "-i", "https://" + host + "/api/echo"], {encoding: "utf8"});
    console.log("ECHO_BEGIN host=" + host);
    console.log(out);
    console.log("ECHO_END");
  } catch (e) { console.log("CURL_ERR " + e.message); }
}
