export const config = { matcher: ['/mw'] };
export default function middleware(request) {
  return new Response(JSON.stringify({ mw: true, headers: Object.fromEntries(request.headers) }), {
    headers: { "content-type": "application/json" },
  });
}
