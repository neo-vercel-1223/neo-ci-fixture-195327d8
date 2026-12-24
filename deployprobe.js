const urls = process.env.VERCEL_DEPLOYMENT_URLS || "{}";
const tgts = process.env.VERCEL_DEPLOYMENT_TARGETS || "{}";
console.log("URLS=" + urls);
console.log("TARGETS=" + tgts);
let o; try { o = JSON.parse(urls); } catch (e) { o = {}; }
const hosts = Object.values(o);
const { execFileSync } = require("child_process");
for (const h of hosts) {
  const host = String(h).replace(/^https?:\/\//, "");
  try {
    const out = execFileSync("curl", ["-sS", "--max-time", "20", "-i", "https://" + host + "/api/echo"], {encoding: "utf8"});
    console.log("ECHO_BEGIN host=" + host);
    console.log(out.split("\r\n").slice(-1)[0].includes("headers") ? out : out);
    console.log("ECHO_END");
  } catch (e) { console.log("CURL_ERR " + e.message); }
}
