const { execFileSync } = require("child_process");
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const host = String(Object.values(urls)[0] || "").replace(/^https?:\/\//, "");
console.log("HOST=" + host);
const r = execFileSync("curl", ["-sS", "--max-time", "25", "-w", "\nHTTPCODE=%{http_code}\n", "https://" + host + "/api/echo"], { encoding: "utf8" });
console.log("RESP=" + r.slice(0, 600));
