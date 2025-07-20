import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { categoryName } = await req.json();
  await executeQuery(
    "INSERT INTO Category (CategoryName) VALUES (:categoryName)",
    [categoryName]
  );
  return NextResponse.json({ success: true });
}
