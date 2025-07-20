import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { cityName, zipCode } = await req.json();
  await executeQuery("INSERT INTO City (CityName, ZIPCode) VALUES (:cityName, :zipCode)", [cityName, zipCode]);
  return NextResponse.json({ success: true });
}
