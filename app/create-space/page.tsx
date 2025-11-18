"use client"
import { authClient } from "@/lib/auth-client"
import BlueButton, { WhiteButton } from "@/app/components/buttons"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Loader from "../components/loader"

export default function Page() {
    const {data: session} = authClient.useSession()
    const router = useRouter()

    const [title, setTitle] = useState("")
    const [submit, setSubmit] = useState(false)

    function cancelHandler() {
        setTitle("")
    }

    async function createSpaceHandler() {
        try {
            if (!session || !title) {
                console.log("User | Title not found")
                return
            }

            setSubmit(true)
            const res = await fetch("/api/create-space", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    fullName: session?.user.name,
                    email: session?.user.email,
                    image: session?.user.image,
                    roomName: title
                }),
            })
            setSubmit(false)

            if(!res.ok) {
                console.log("Error")
                return
            }

            const result = await res.json()
            router.push(`/chat/${result.roomId}`)
        } catch (e) {
            console.log("Error")
        }
    }

    return (
        <div className="h-screen w-screen font-switzer bg-black flex flex-col text-white font-switzer">
            {/* Navbar + Landing Section */}

            <div
                className="h-screen w-screen flex flex-col">
                {/* Navbar */}
                <div className="h-16 w-full border-b-[1px] border-gray-500/40
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                    {/* Navbar contents */}
                    <div
                        className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex items-center justify-between px-4">
                        <div className="font-gambarino text-3xl font-semibold">Space.</div>

                    </div>
                </div>

                {/* Main section */}
                <div className="flex-1 w-full
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                    {/* Main section content */}
                    <div
                        className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex flex-col gap-y-6 items-center justify-center">
                        <div className={`w-[85%] md:w-[35%] flex flex-col gap-y-3`}>
                            <div className={`text-4xl font-semibold mb-8`}>Create Space</div>
                            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Space Name"
                                   type="text"
                                   className="bg-black/30 focus:border-white/50 placeholder:text-[14px] duration-20  w-full py-3 px-4 border-[1px] rounded-xl border-gray-500/40 outline-none"/>
                            <div
                                className={`text-[14px] w-full border-[1px] rounded-xl text-neutral-300 bg-red-500/10 border-red-500/40 p-3`}>
                                Your Space is active for 2 hours. After the timer ends, it gets deleted automatically.
                                For convenience and privacy, we recommend deleting the Space once your work is complete.
                            </div>
                            <div
                                className={`text-[14px] w-full border-[1px] rounded-xl text-neutral-300 bg-blue-500/10 border-blue-500/40 p-3`}>
                                Be Respectful, no hate speech, keep conversation on topic, and avoid sharing personal
                                information.
                            </div>
                            <div className={`self-end flex gap-x-3`}>
                                <WhiteButton onClick={cancelHandler}>Cancel</WhiteButton>
                                <BlueButton disabled={submit} onClick={createSpaceHandler}>
                                    {
                                        submit ? (
                                            <Loader/>
                                        ) : "Create"
                                    }
                                </BlueButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}