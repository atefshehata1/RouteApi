import * as zod from "zod"

export const SchemaRegister = zod.object({
         name: zod.string().nonempty('Name is required').min(3, 'Name must be at least 3 characters long').max(20, 'Name must be at most 20 characters long'),
        email:zod.string().nonempty('Email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid email format'),
        password: zod.string().nonempty('password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character '),
        rePassword: zod.string().nonempty("confirm password is required"),
        gender: zod.string().regex(/^(male|female)$/, "invalid gender"),

        dateOfBirth: zod.coerce.date().refine((value) => {
        let today = new Date().getFullYear();
        let birthDate = value.getFullYear();
        return (today - birthDate) >= 18 
    }, "You must be at least 18 years old"),
    }).refine((data) => data.password == data.rePassword, {
    message: "passwords do not match",
    path: ["rePassword"] // path of error
})


