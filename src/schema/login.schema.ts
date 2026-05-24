import * as Yup from 'yup';

export const loginSchema = Yup.object({
    email: Yup.string()
        .email("Please enter a valid email")
        .required("Email is required"),
    password: Yup.string()
        .min(6, "Minimum 6 characters required")
        .max(8, "Maximum 8 characters allowed")
        .required("Password is required")
});

export const registerSchema = Yup.object({
    fullName: Yup.string()
        .min(2, "Full name must be at least 2 characters")
        .max(50, "Full name must be less than 50 characters")
        .required("Full name is required"),
    email: Yup.string()
        .email("Please enter a valid email")
        .required("Email is required"),
    password: Yup.string()
        .min(6, "Minimum 6 characters required")
        .max(8, "Maximum 8 characters allowed")
        .required("Password is required")
});

export type RegisterSchemaType = Yup.InferType<typeof registerSchema>;

export type LoginSchemaType = Yup.InferType<typeof loginSchema>;