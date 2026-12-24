const { execFileSync } = require("child_process");
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const host = String(Object.values(urls)[0] || "").replace(/^https?:\/\//, "");
console.log("HOST=" + host);
const r = execFileSync("curl", ["-sS", "--max-time", "25", "-o", "/tmp/body.txt", "-D", "/tmp/hdr.txt", "-w", "HTTPCODE=%{http_code}", "https://" + host + "/api/echo"], { encoding: "utf8" });
console.log("CODE=" + r);
console.log("HDRS=" + require("fs").readFileSync("/tmp/hdr.txt", "utf8").split("\r\n").slice(0, 8).join(" | "));
console.log("BODY=" + require("fs").readFileSync("/tmp/body.txt", "utf8").slice(0, 200));
