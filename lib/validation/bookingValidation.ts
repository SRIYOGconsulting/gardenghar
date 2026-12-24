import { z } from "zod";
import { services } from "@/data/services";

const serviceTitles = services.map((s)=> s.title);

export const bookingSchema = z.object({
    name: z.string().trim().min(2).max(100),
    phone: z.string().trim().regex(/^\+[1-9]\d{7,14}$/, "Enter a valid phone number"),
    service: z
        .string()
        .refine((t) => serviceTitles.includes(t),"Please choose a service"),
    date: z.coerce.date().refine((d) => {
    const today = new Date();
            today.setHours(0, 0, 0, 0);
            return d >= today;
        }, "Please choose a future date"),
    notes: z.string().trim().max(1000).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;