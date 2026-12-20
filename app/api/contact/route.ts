import { z } from "zod";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contactValidation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { errors: z.flattenError(result.error).fieldErrors },
      { status: 400 }
    );
  }

  console.log("New contact message:", result.data); // temporary
  return NextResponse.json({ ok: true }, { status: 201 });
}