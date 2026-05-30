import * as yup from "yup";

export const loginValidationSchema = yup.object().shape({
    phone: yup.string().required("Phone number is required").matches(/^\d{10}$/, "Phone number must be 10 digits"),
    password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
});