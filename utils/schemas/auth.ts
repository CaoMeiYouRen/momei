import { z } from 'zod'

export const loginSchema = z.object({
    email: z.string()
        .min(1, { error: 'common.email_required' }),
    password: z.string()
        .min(1, { error: 'common.password_required' }),
})

export const registerSchema = z.object({
    name: z.string().min(1, { error: 'pages.register.name_required' }),
    email: z.string().min(1, { error: 'common.email_required' }),
    password: z.string().min(1, { error: 'common.password_required' }),
    confirmPassword: z.string().min(1, { error: 'pages.register.confirm_password_required' }),
    agreed: z.boolean().refine((val) => val, { error: 'legal.agreement_required' }),
}).refine((data) => data.password === data.confirmPassword, {
    error: 'pages.register.password_mismatch',
    path: ['confirmPassword'],
})
