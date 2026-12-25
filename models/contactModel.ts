import { Schema, models, model } from "mongoose";
import type { ContactInput } from "@/lib/validation/contactValidation";

const contactSchema = new Schema<ContactInput>(
    {
        name: { type: String, required: true, trim: true, maxlength: 100 },
        email: { type: String, required: true, trim: true, lowercase: true },
        message: { type: String, required: true, trim: true, maxlength: 2000 },
    },
    {
        timestamps: true
    }
)

export const Contact = models.Contact || model("Contact", contactSchema);