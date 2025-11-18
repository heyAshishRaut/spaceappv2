"use client"
import BlueButton, { WhiteButton } from "./buttons"
import {useRouter} from "next/navigation"

export default function CreateAndJoinButton() {
    const router = useRouter()

    function createHandler() {
        router.push("/create-space")
    }

    function joinHandler() {
        router.push("/join-space")
    }

    return (
        <div className="flex gap-x-3 self-center md:self-start">
            <BlueButton onClick={createHandler}>Create</BlueButton>
            <WhiteButton onClick={joinHandler}>Join</WhiteButton>
        </div>
    )
}