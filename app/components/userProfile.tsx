"use client"
import { useRouter } from 'next/navigation'
import Image, { StaticImageData } from "next/image"
import { RedButton, WhiteButton } from "@/app/components/buttons"
import { useEffect, useRef, useState } from "react"
import { authClient } from "@/lib/auth-client"
import Loader from "./loader"
import { motion, AnimatePresence } from "motion/react"
import { avatarMap } from "@/lib/avatars"

const outsideClick = (callback: () => void) => {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if(ref.current && !ref.current.contains(event.target as Node)) {
                callback()
            }
        }
        document.addEventListener("click", handleClick)
        return () => {
            document.removeEventListener("click", handleClick)
        }
    }, [callback])
    return ref
}

export default function UserProfile({name, email, image}: { name: string, email: string, image: any }) {
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    const ref = outsideClick(() => setIsOpen(false))

    function updateProfile() {
        router.push("/userprofile")
    }

    async function handleLogout() {
        try {
            setLoading(true)
            const { error } =  await authClient.signOut()
            setLoading(false)
            if(error) {
                return
            }
            router.push("/")
        }
        catch(e) {
            console.log("Error")
        }
    }

    return (
        <div className="relative">
            <div onClick={() => setIsOpen(true)} className="h-[43px] w-[43px] flex items-center justify-center rounded-full border-3 border-gray-200/70 cursor-pointer">
            <Image src={image} alt="user-profile" height={40} width={40} className={`rounded-full`} />
            </div>
            <AnimatePresence mode="wait">
                {
                    isOpen && (
                        <motion.div
                            initial = {{
                                scale: 0.90,
                                y: -10,
                                filter: `blur(10px)`
                            }}
                            animate = {{
                                scale: 1,
                                y: 0,
                                filter: `blur(0px)`
                            }}
                            transition = {{
                                duration: 0.4,
                                ease: "easeOut"
                            }}
                            ref={ref} className={`absolute h-[300px] w-[300px] right-0 top-17 p-4 flex flex-col justify-between rounded-3xl bg-black/10 backdrop-blur-md border border-gray-500/40`}>
                            <div onClick={updateProfile} className={`cursor-pointer absolute right-4 top-4 hover:bg-neutral-300/15 bg-neutral-400/15 border border-white/10 p-3 rounded-full`}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#FFFFFF" fill="none">
                                    <path d="M3.78181 16.3092L3 21L7.69086 20.2182C8.50544 20.0825 9.25725 19.6956 9.84119 19.1116L20.4198 8.53288C21.1934 7.75922 21.1934 6.5049 20.4197 5.73126L18.2687 3.58024C17.495 2.80658 16.2406 2.80659 15.4669 3.58027L4.88841 14.159C4.30447 14.7429 3.91757 15.4947 3.78181 16.3092Z" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M14 6L18 10" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <div className={`flex flex-col gap-y-6`}>
                                <Image src={image} alt="user-profile" height={80} width={80} className={`rounded-xl`} />
                                <div className={`flex flex-col gap-y-1`}>
                                    <div className={`text-2xl`}>{name}</div>
                                    <div className={`text-neutral-400`}>{email}</div>
                                </div>
                            </div>
                            <div className={`self-end flex gap-x-4`}>
                                <WhiteButton onClick={() => setIsOpen(false)}>Cancel</WhiteButton>
                                <RedButton onClick={handleLogout}>
                                    {
                                        loading ? (
                                            <Loader/>
                                        ) : "Logout"
                                    }
                                </RedButton>
                            </div>
                        </motion.div>
                    )
                }
            </AnimatePresence>
        </div>
    )
}