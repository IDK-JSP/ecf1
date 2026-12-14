import {z} from 'zod';

export const loginSchema = z.object({
    name: z.string(),
    password: z.string(),
})
export const registerSchema = z.object({
    name: z.string().min(3).max(50),
    password: z.string().min(8).max(72), // bcrypt ignore tout ce qui dépasse 72 octets
});