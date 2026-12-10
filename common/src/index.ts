import { z } from "zod";

// Signup validation
export const signupInput = z.object({
    email: z.email(),
    password: z.string().min(6),
    name: z.string().optional()
})

// Siginin validation
export const signinInput = z.object({
    email: z.email(),
    password: z.string().min(6)
})

// Blog validation
export const blogCreation = z.object({
    title: z.string().min(1),
    content: z.string().min(1)
})

// Blog Update
export const blogUpdate = z.object({
    title: z.string().min(1),
    content: z.string().min(1),
    id: z.uuid()
})

export type SignupInput = z.infer<typeof signupInput>
export type SigninInput = z.infer<typeof signinInput>
export type BlogCreation = z.infer<typeof blogCreation>
export type BlogUpdate = z.infer<typeof blogUpdate>