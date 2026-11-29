"use client"

import Form, { Field } from "@/_component/form"
import { createUser } from "@/_lib/schema"
import { useState } from "react"

const formFields : Field[] = [
    {
        name : "username",
        placeholder : "enter your username",
        required : true
    },
    {
        name : "displayName",
        placeholder : "enter your display name",
    },
    {
        name : "description",
        placeholder : "description",
    },
]

export default function CreateAccountPage() {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = (e : React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)

        const formData = new FormData(e.currentTarget)
        const username = formData.get("username")
        const displayName = formData.get("displayName")
        const description = formData.get("description")

        const parseResult = createUser.safeParse({
            username : username,
            displayName : displayName,
            description : description
        })
        if (!parseResult.success) {
            setError(parseResult.error.issues[0].message)
            return
        }

        setIsLoading(true)
    }

    return (
        <section className="flex flex-col gap-4 items-center">
            <p>
                create account
            </p>

            <Form title={"CREATE\nYOUR\nACCOUNT"} fields={formFields} onSubmit={handleSubmit} error={error} isLoading={isLoading} />
        </section>
    )
}