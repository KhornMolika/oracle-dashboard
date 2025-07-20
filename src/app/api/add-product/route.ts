import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { productName, productPrice } = await req.json();
  await executeQuery("INSERT INTO Product (Name, Price, CategoryID, SupplierID) VALUES (:name, :price, 1, 1)", [productName, productPrice]);
  return NextResponse.json({ success: true });
}
