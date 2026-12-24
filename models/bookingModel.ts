import { Schema, models, model } from "mongoose";
import type { BookingInput } from "@/lib/validation/bookingValidation";

const bookingSchema = new Schema<BookingInput>(
    {
        name: { type: String, required: true, trim: true, maxlength: 100 },
        phone: { type: String, required: true, trim: true },
        service: { type: String, required: true,trim: true  },
        date: { type: Date, required: true },
        notes: { type: String, required: false, trim: true },
    },
    {
        timestamps: true
    }
)

export const Booking = models.Booking || model("Booking", bookingSchema);