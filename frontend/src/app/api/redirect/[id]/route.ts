import db from "@/../../backend/db";

export async function GET(
  request: Request,
  context: { params: { id: string } },
) {
  const { id } = await Promise.resolve(context.params); // Simula acceso asíncrono

  const row = db.prepare("SELECT original_url FROM urls WHERE id = ?").get(id);
  if (row) {
    return new Response(row.original_url, { status: 200 });
  }
  return new Response("URL no encontrada", { status: 404 });
}
