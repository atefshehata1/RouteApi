import * as zod from "zod"

export const SchemaLogin = zod.object({
        
        email:zod.string().nonempty('Email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid email format'),
        password: zod.string().nonempty('password is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character ')
    })
   


