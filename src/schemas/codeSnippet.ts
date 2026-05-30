import * as Yup from "yup";

export const createCodeSnippetSchema = Yup.object({
    title: Yup.string()
        .min(5, "min 5 characters allowed")
        .max(100, "max 100 characters allowed")
        .trim()
        .required("Please add a title for the snippet"),
    description: Yup.string().max(500, "max 500 characters allowed").optional().nullable(),
    language: Yup.string()
        .min(2, "min 2 characters allowed")
        .max(100, "max 100 characters allowed")
        .trim()
        .required("Please select or enter the snippet language"),
    code: Yup.string()
        .min(5, "min 5 characters allowed")
        .max(10000, "max 10000 characters allowed")
        .trim()
        .required("Please enter the snippet code"),
    tag: Yup.string()
        .min(2, "min 2 characters allowed")
        .max(100, "max 100 characters allowed")
        .trim()
        .required("Please enter at least one tag"),
});

export type createCodeSnippetSchemaType = Yup.InferType<typeof createCodeSnippetSchema>