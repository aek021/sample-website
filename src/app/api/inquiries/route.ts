
import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, phone, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Please fill in all required fields" },
        { status: 400 }
      );
    }

    // Validate phone number (only if provided)
    if (phone) {
      const phoneRegex = /^\+?[0-9\s()-]{7,20}$/;

      if (!phoneRegex.test(phone.trim())) {
        return NextResponse.json(
          { message: "Please enter a valid phone number" },
          { status: 400 }
        );
      }
    }

    // Insert inquiry into database
    const result = await sql`
      INSERT INTO inquiries (name, email, phone, message)
      VALUES (${name}, ${email}, ${phone || null}, ${message})
      RETURNING *
    `;

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry submitted successfully!",
        inquiry: result[0],
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Inquiry submission error:", error);

    return NextResponse.json(
      { message: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}
