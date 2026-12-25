// probe 3 for Vercel Agent review (mission-owned repo)
export function parseUser(raw) {
  const obj = JSON.parse(raw);
  return obj.name.toUpperCase();
}
