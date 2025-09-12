import { z } from 'zod';

export const authSchema = {
  signIn: z.object({
    email: z.email(),
    password: z.string(),
  }),
  signUp: z.object({
    username: z.string().min(3, "Username must be at least 3 characters long"),
    email: z.email("Please enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string(),
  }).refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "Passwords do not match"
  })
}
