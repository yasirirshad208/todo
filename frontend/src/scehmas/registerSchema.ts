import {z} from "zod"

export const registerSchema = z.object({
    name: z.string(),
    username: z.string().min(3, "Username must be at least 3 characters"),
    password: z.string().min(6, "Password must be at least 6 characters"),
})

export type RegisterForm = z.infer<typeof registerSchema>;