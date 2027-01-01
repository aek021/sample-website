import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { fullName, email, phone, deviceName, quantity, message } = body;

    // Validate required fields
    if (!fullName || !email || !phone || !deviceName || !quantity || !message) {
      return NextResponse.json(
        { message: "Please fill in all required fields" },
        { status: 400 }
      );
    }

    // Validate phone number
    const phoneRegex = /^\+?[0-9\s()-]{7,20}$/;
    if (!phoneRegex.test(phone.trim())) {
      return NextResponse.json(
        { message: "Please enter a valid phone number" },
        { status: 400 }
      );
    }

    // Insert quote into database
    const result = await sql`
      INSERT INTO quotes (full_name, email, phone, device_name, quantity, message)
      VALUES (${fullName}, ${email}, ${phone}, ${deviceName}, ${quantity}, ${message})
      RETURNING *
    `;

    return NextResponse.json(
      {
        success: true,
        message: "Quote request submitted successfully!",
        quote: result[0],
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Quote submission error:", error);

    return NextResponse.json(
      { message: "Failed to submit quote request" },
      { status: 500 }
    );
  }
}