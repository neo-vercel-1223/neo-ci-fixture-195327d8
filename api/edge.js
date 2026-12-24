export const config = { runtime: "edge" };
export default function handler(request) {
  return new Response(JSON.stringify({ edge: true, headers: Object.fromEntries(request.headers) }), {
    headers: { "content-type": "application/json" },
  });
}
