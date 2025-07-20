import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { paymentDate, paymentAmount, paymentMethod, paymentStatus } = await req.json();
  await executeQuery(
    "INSERT INTO Payment (OrderID, PaymentDate, Amount, Method, Status) VALUES (2, TO_DATE(:paymentDate, 'YYYY-MM-DD'), :amount, :method, :status)",
    [paymentDate, paymentAmount, paymentMethod, paymentStatus]
  );
  return NextResponse.json({ success: true });
}
