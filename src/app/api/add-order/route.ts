import { executeQuery } from "@/lib/oracle";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { orderDate, quantity, subtotal } = await req.json();
  await executeQuery("INSERT INTO Orders (OrderDate, CustomerID, EmployeeID) VALUES (TO_DATE(:orderDate, 'YYYY-MM-DD'), 1, 1)", [orderDate]);
  await executeQuery("INSERT INTO OrderItem (OrderID, ProductID, Quantity, Subtotal) VALUES (1, 4, :quantity, :subtotal)", [quantity, subtotal]);
  return NextResponse.json({ success: true });
}
