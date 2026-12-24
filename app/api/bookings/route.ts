import { z } from "zod";
import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validation/bookingValidation";
import { connectDB } from "@/lib/db";
import { Booking } from "@/models/bookingModel";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = bookingSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { errors: z.flattenError(result.error).fieldErrors },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    await Booking.create(result.data);
    return NextResponse.json({ ok:true}, { status: 201 });
  } catch (error) {
    console.error("Failed to save booking", error);
    return NextResponse.json({ error: "server error"}, { status: 500 });
  }
}