const crypto = require("crypto");
function encLen(n) {
  if (n < 128) return Buffer.from([n]);
  const b = [];
  let x = n;
  while (x > 0) { b.unshift(x & 0xff); x = Math.floor(x / 256); }
  return Buffer.from([0x80 | b.length, ...b]);
}
function tlv(tag, content) { return Buffer.concat([Buffer.from([tag]), encLen(content.length), content]); }
function seq(...items) { return tlv(0x30, Buffer.concat(items)); }
function setOf(...items) { return tlv(0x31, Buffer.concat(items)); }
function oid(bytes) { return tlv(0x06, Buffer.from(bytes)); }
function utf8(s) { return tlv(0x0c, Buffer.from(s, "utf8")); }
function utctime(d) {
  const p = (x) => String(x).padStart(2, "0");
  const s = p(d.getUTCFullYear() % 100) + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + "Z";
  return tlv(0x17, Buffer.from(s, "ascii"));
}
function int(v) {
  let b;
  if (typeof v === "number") { b = Buffer.from([v]); }
  else b = v;
  if (b[0] & 0x80) b = Buffer.concat([Buffer.from([0]), b]);
  return tlv(0x02, b);
}
function bitstr(b) { return tlv(0x03, Buffer.concat([Buffer.from([0]), b])); }
function octet(b) { return tlv(0x04, b); }
function ctxN(n, content) { return tlv(0xa0 + n, content); }
function pem(label, der) {
  const b64 = der.toString("base64").replace(/(.{64})/g, "$1\n").replace(/\n$/, "");
  return `-----BEGIN ${label}-----\n${b64}\n-----END ${label}-----\n`;
}
function makeCert(host) {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
  const spki = publicKey.export({ type: "spki", format: "der" });
  const alg = seq(oid([0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x0b]), tlv(0x05, Buffer.alloc(0)));
  const name = seq(setOf(seq(oid([0x55, 0x04, 0x03]), utf8(host))));
  const nb = utctime(new Date(Date.now() - 86400000));
  const na = utctime(new Date(Date.now() + 86400000 * 30));
  const san = ctxN(3, seq(seq(oid([0x55, 0x1d, 0x11]), octet(seq(tlv(0x82, Buffer.from(host, "ascii")))))));
  const tbs = seq(ctxN(0, int(2)), int(Buffer.from([1])), alg, name, seq(nb, na), name, spki, san);
  const sig = crypto.createSign("sha256").update(tbs).sign(privateKey);
  const cert = seq(tbs, alg, bitstr(sig));
  return { certPem: pem("CERTIFICATE", cert), keyPem: privateKey.export({ type: "pkcs8", format: "pem" }) };
}
module.exports = { makeCert };
