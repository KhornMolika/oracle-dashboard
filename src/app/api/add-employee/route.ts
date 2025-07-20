import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { employeeName, employeePosition } = await req.json();
  await executeQuery("INSERT INTO Employee (FullName, Position) VALUES (:name, :position)", [employeeName, employeePosition]);
  return NextResponse.json({ success: true });
}
