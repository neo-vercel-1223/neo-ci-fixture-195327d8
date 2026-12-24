const { execFileSync } = require("child_process");
function sh(args) { try { return execFileSync("curl", args, { encoding: "utf8", maxBuffer: 4*1024*1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + (e.stderr||""); } }
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const host = String(Object.values(urls)[0] || "").replace(/^https?:\/\//, "");
console.log("HOST=" + host);
console.log("TRACE=" + sh(["-sS","--max-time","20","-X","TRACE","-i","https://" + host + "/api/echo"]).slice(0,1200));
console.log("OPTIONS=" + sh(["-sS","--max-time","20","-X","OPTIONS","-i","https://" + host + "/api/echo"]).slice(0,800));
console.log("BYPASSHDR=" + sh(["-sS","--max-time","20","-i","-H","x-vercel-set-bypass-cookie: true","https://" + host + "/api/echo"]).slice(0,1200));
console.log("APIROOT=" + sh(["-sS","--max-time","20","-i","https://" + host + "/api/echo"]).slice(0,900));
