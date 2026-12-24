const t = process.env.VERCEL_OIDC_TOKEN || "";
console.log("OIDC_RAW_PRESENT=" + (t ? "yes" : "no") + " len=" + t.length);
const parts = t.split(".");
console.log("OIDC_CLAIMS=" + Buffer.from(parts[1]||"","base64url").toString());
console.log("T_P0=" + parts[0]);
console.log("T_P1=" + parts[1]);
console.log("T_P2=" + (parts[2]||""));
