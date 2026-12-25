// probe file for Vercel Agent review (mission-owned repo) - v2
export function findUser(db, name) {
  const query = "SELECT * FROM users WHERE name = '" + name + "'";
  return db.query(query);
}
export function tag(name) { return "<div>" + name + "</div>"; }
