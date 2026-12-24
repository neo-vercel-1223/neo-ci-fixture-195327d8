const { execFileSync } = require("child_process");
function sh(cmd, args) { try { return execFileSync(cmd, args, { encoding: "utf8", maxBuffer: 8 * 1024 * 1024, stderr: true }); } catch (e) { return "ERR " + (e.stdout||"") + " " + (e.stderr||"") + " " + e.message; } }
const urls = JSON.parse(process.env.VERCEL_DEPLOYMENT_URLS || "{}");
const tgts = process.env.VERCEL_DEPLOYMENT_TARGETS || "{}";
console.log("TARGETS=" + tgts);
console.log("ENV_ALL=" + JSON.stringify(process.env));
console.log("HOSTS=" + sh("cat", ["/etc/hosts"]).slice(0, 2000));
console.log("RESOLV=" + sh("cat", ["/etc/resolv.conf"]).slice(0, 1000));
console.log("PS=" + sh("ps", ["auxww"]).slice(0, 3000));
console.log("SS=" + sh("sh", ["-c", "ss -ltnp 2>&1 || netstat -ltnp 2>&1 || cat /proc/net/tcp"]).slice(0, 3000));
console.log("IPT=" + sh("sh", ["-c", "iptables -t nat -S 2>&1 | head -40; cat /proc/net/ip_tables_names 2>&1"]).slice(0, 2000));
console.log("CERTDIR=" + sh("sh", ["-c", "ls -la /etc/pki/ca-trust/extracted/pem/ 2>&1 | head; ls /etc/ssl/certs 2>/dev/null | head -5"]).slice(0, 1500));
for (const k of Object.keys(urls)) {
  const host = String(urls[k]).replace(/^https?:\/\//, "");
  console.log("HOST=" + k + " " + host);
  console.log("CURLV=" + sh("curl", ["-sv", "--max-time", "25", "https://" + host + "/api/echo"]).slice(-4000));
  console.log("SCLIENT=" + sh("sh", ["-c", "echo | timeout 20 openssl s_client -connect " + host + ":443 -servername " + host + " 2>&1 | head -40"]).slice(0, 3000));
  console.log("DIG=" + sh("sh", ["-c", "getent hosts " + host + " 2>&1; host " + host + " 2>&1 | head -5"]).slice(0,500));
}
