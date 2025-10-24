import { z } from "zod";

export const signupUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  passwordHash: z.string(),
});

export const userJWTSchema = z.object({
  user: userSchema.omit({ passwordHash: true }),
});
