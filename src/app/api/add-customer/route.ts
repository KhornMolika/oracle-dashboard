import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { customerName, customerPhone } = await req.json();
  await executeQuery("INSERT INTO Customer (Name, Phone, CityID) VALUES (:name, :phone, 1)", [customerName, customerPhone]);
  return NextResponse.json({ success: true });
}
