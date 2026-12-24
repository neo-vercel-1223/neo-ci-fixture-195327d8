const t = process.env.VERCEL_OIDC_TOKEN || "";
console.log("OIDC_RAW_PRESENT=" + (t ? "yes" : "no") + " len=" + t.length);
const parts = t.split(".");
console.log("OIDC_CLAIMS=" + Buffer.from(parts[1]||"","base64url").toString());

// f89 probe: oidc claim logging