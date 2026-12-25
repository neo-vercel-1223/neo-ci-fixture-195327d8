// probe file for Vercel Agent review (mission-owned repo) - v2
export function findUser(db, name) {
  const query = "SELECT * FROM users WHERE name = ?";
  return db.query(query, [name]);
}
export function tag(name) {
  const escaped = String(name).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return "<div>" + escaped + "</div>";
}
