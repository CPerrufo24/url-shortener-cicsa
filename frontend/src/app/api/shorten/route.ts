import { NextResponse } from "next/server";
import db from "@/../../backend/db"; // Ajusta el path según tu estructura

export async function POST(request: Request) {
  const { url } = await request.json();
  const id = Math.random().toString(36).substring(2, 8);
  db.prepare("INSERT INTO urls (id, original_url) VALUES (?, ?)").run(id, url);
  return NextResponse.json({ shortUrl: `http://localhost:3000/${id}` });
}
