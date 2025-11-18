"use client"
import {authClient} from "@/lib/auth-client"
import BlueButton, {GreenButton, WhiteButton} from "@/app/components/buttons"
import {useState} from "react"
import {useRouter} from 'next/navigation'
import Loader from "../components/loader"

import {REGEXP_ONLY_DIGITS} from "input-otp"
import {InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator} from "@/components/ui/input-otp"

export default function Page() {
    const {data: session} = authClient.useSession()
    const router = useRouter()

    const [val, setVal] = useState("")
    const [submit, setSubmit] = useState(false)

    function cancelHandler() {
        setVal("")
    }

    async function joinSpaceHandler() {
        try {
            if(val === "" || val.length < 6) {
                console.log("Invalid Code")
                return
            }
            setSubmit(true)
            const res = await fetch("/api/join-space", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    fullName: session?.user.name,
                    email: session?.user.email,
                    image: session?.user.image,
                    shareableId: val
                }),
            })
            setSubmit(false)

            if(!res.ok) {
                console.log("Error")
                return
            }
            const result = await res.json()
            router.push(`/chat/${result.roomId}`)

        }
        catch(e) {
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
                        <div className={`w-[80%] md:w-[35%] flex flex-col gap-y-3`}>
                            <div className={`text-4xl font-semibold`}>Join Space</div>
                            <div className={`self-center my-6 flex flex-col gap-y-4 font-switzer text-gray-300`}>
                                <div>Enter Space Code</div>
                                <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS} value={val} onChange={(value) => setVal(value)}>
                                    <InputOTPGroup>
                                        <InputOTPSlot
                                            className={`h-12 w-12 md:h-14 md:w-14 rounded-xl text-[14px] md:text-lg mr-1 border border-gray-500/40`}
                                            index={0}/>
                                        <InputOTPSlot
                                            className={`h-12 w-12 md:h-14 md:w-14 rounded-xl text-[14px] md:text-lg mr-1 border border-gray-500/40`}
                                            index={1}/>
                                        <InputOTPSlot
                                            className={`h-12 w-12 md:h-14 md:w-14 rounded-xl text-[14px] md:text-lg mr-1 border border-gray-500/40`}
                                            index={2}/>
                                    </InputOTPGroup>
                                    <InputOTPSeparator/>
                                    <InputOTPGroup>
                                        <InputOTPSlot
                                            className={`h-12 w-12 md:h-14 md:w-14 rounded-xl text-[14px] md:text-lg mr-1 border border-gray-500/40`}
                                            index={3}/>
                                        <InputOTPSlot
                                            className={`h-12 w-12 md:h-14 md:w-14 rounded-xl text-[14px] md:text-lg mr-1 border border-gray-500/40`}
                                            index={4}/>
                                        <InputOTPSlot
                                            className={`h-12 w-12 md:h-14 md:w-14 rounded-xl text-[14px] md:text-lg border border-gray-500/40`}
                                            index={5}/>
                                    </InputOTPGroup>
                                </InputOTP>
                            </div>

                            <div className={`mb-6 text-[14px] w-full border-[1px] rounded-xl text-neutral-300 bg-blue-500/10 border-blue-500/40 p-3`}>
                                Be Respectful, no hate speech, keep conversation on topic, and avoid sharing personal information.
                            </div>

                            <div className={`self-end flex gap-x-3`}>
                                <WhiteButton onClick={cancelHandler}>Cancel</WhiteButton>
                                <BlueButton onClick={joinSpaceHandler}>
                                    {
                                        submit ? (
                                            <Loader/>
                                        ) : "Join"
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