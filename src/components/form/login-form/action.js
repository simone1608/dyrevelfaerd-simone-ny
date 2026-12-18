"use server"

import * as z from "zod"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const loginSchema = z.object({
    username: z.string().min(4, "Du skal udfylde brugernavn"),
    password: z.string().min(4, "Password skal være mindts 4 karektere")
})

export default async function LoginAction(prevState, formData) {

    const username = formData.get("username")
    const password = formData.get("password")

    const validated = loginSchema.safeParse({ username, password })

    if (!validated.success) {

        return {
            username,
            password,
            errors: z.flattenError(validated.error).fieldErrors
        }
    }

    const result = await fetch("http://localhost:4000/auth/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(validated.data)
    })

    if (!result.ok) {
        return {
            username,
            password,
            errors: {
                formError: "Brugernavn eller adganskode er ikke korrekt"
            }
        }
    }

    const data = await result.json();

    cookieStore.set("accessToken", data.token, {
        maxAge: 60 * 60,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    })

    redirect("/admin")

}
