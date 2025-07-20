export const dynamic = "force-dynamic"; // <-- Required!

import { NextResponse } from "next/server";
import { executeQuery, dashboardQueries } from "@/lib/database";

export async function GET() {
  try {
    const results: Record<string, any> = {};

    for (const [key, query] of Object.entries(dashboardQueries)) {
      try {
        results[key] = await executeQuery(query);
        console.log(`[Oracle] Query "${key}" returned ${results[key]?.length || 0} rows`);
      } catch (error) {
        console.error(`[Oracle] Error executing "${key}" query:`, error);
        results[key] = [];
      }
    }

    return NextResponse.json({
      ...results,
      _source: "oracle_database",
      _timestamp: new Date().toISOString(),
      _schema: "oracle_19c_custom",
    });
  } catch (error: any) {
    console.error("[Oracle API] Dashboard API error:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch dashboard data",
        details: error instanceof Error ? error.message : "Unknown error",
        _timestamp: new Date().toISOString(),
      },
      { status: 500 },
    );
  }
}
