"use client"
import BlueButton from "./buttons"
import { useRouter } from "next/navigation"

export default function SigninRedirect() {
    const router = useRouter()

    return (
        <div className="flex gap-x-2">
            <BlueButton onClick={ () => router.push("/create") }>Sign In</BlueButton>
        </div>
    )
}