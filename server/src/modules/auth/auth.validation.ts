import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters.")
      .max(80, "Name must not exceed 80 characters."),

    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please provide a valid email address."),

    password: z
      .string()
      .min(8, "Password must contain at least 8 characters.")
      .regex(
        /[A-Z]/,
        "Password must contain at least one uppercase letter.",
      )
      .regex(
        /[a-z]/,
        "Password must contain at least one lowercase letter.",
      )
      .regex(/[0-9]/, "Password must contain at least one number."),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please provide a valid email address."),

    password: z.string().min(1, "Password is required."),
  }),
});

export type RegisterInput = z.infer<typeof registerSchema>["body"];

export type LoginInput = z.infer<typeof loginSchema>["body"];