import { redirect } from "next/navigation";

export default async function RedirectPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await Promise.resolve(params); // Simula acceso asíncrono

  const res = await fetch(`http://localhost:3000/api/redirect/${id}`);
  if (res.ok) {
    const url = await res.text();
    redirect(url);
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-red-500 text-xl">URL no encontrada</p>
    </div>
  );
}
