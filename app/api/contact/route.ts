import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contactValidation";

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json;
    } catch {
        return NextResponse.json({ error: "Invalid JSON"}, { status: 400 });
    }

    const result = contactSchema.
}