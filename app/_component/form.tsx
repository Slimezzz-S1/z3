"use client"

import { ComponentProps } from "react"

interface FormProps {
    title? : string
    fields : Field[]
    onSubmit : (e : React.SubmitEvent<HTMLFormElement>) => void
    error : string | null
    isLoading : boolean
    submitText? : string
}

export type Field = ComponentProps<"input">

export default function Form({ title, fields, error, isLoading, onSubmit, submitText } : FormProps) {
    return (
        <div>
            <form onSubmit={onSubmit} className="flex flex-col gap-3 border-2 rounded-lg p-2">
                {title && (
                    <h1 className="text-4xl font-black whitespace-break-spaces">
                        {title}
                    </h1>
                )}

                {fields.map((field, index) => (
                    <input key={index} className="border rounded-lg px-3 p-1" {...field} />
                ))}

                <button type="submit">
                    {submitText ?? "submit"}
                </button>
            </form>
            {!error && (
                <div>
                    {error}
                </div>
            )}
        </div>
    )
}