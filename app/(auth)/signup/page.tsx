"use client"

import { useState } from "react"
import { authUser } from "@/_lib/schema"

export default function SignUpPage() {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)
        
        const data = new FormData(e.currentTarget)
        const email = data.get("email")
        const password = data.get("password")

        if (!email && !password) {
            setError("Email and Password are empty!")
            return
        }
        
        const result = authUser.safeParse({ email : email, password : password })
        if (!result.success) {
            setError(result.error.issues[0].message)
            return
        }

        setIsLoading(true)
    }

    return (
        <section className="flex flex-col items-center">
            <p>
                Sign up
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input type="email" name="email" className="border" />

                <input type="password" name="password" className="border" />

                <button type="submit">
                    Submit
                </button>
            </form>

            {error != null && (
                <div>
                    {error}
                </div>
            )}
        </section>
    )
}