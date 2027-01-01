import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await sql`SELECT NOW()`;

    return NextResponse.json({
      success: true,
      message: "Database connected successfully!",
      time: result[0].now,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Database connection failed" },
      { status: 500 }
    );
  }
}