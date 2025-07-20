import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { supplierName, supplierContact } = await req.json();
  await executeQuery("INSERT INTO Supplier (SupplierName, Contact) VALUES (:name, :contact)", [supplierName, supplierContact]);
  return NextResponse.json({ success: true });
}
