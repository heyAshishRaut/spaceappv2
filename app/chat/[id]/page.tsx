"use client"
import {AnimatePresence, motion} from "motion/react"
import {useEffect, useState} from "react"
import Toggle from "@/app/components/toggle-button"
import {RedButton} from "@/app/components/buttons"

export default function Page() {
    // Theme
    const [darkMode, setDarkMode] = useState<string>("true")

    useEffect(() => {
        setDarkMode(localStorage.getItem(`space-chat-mode`) || "true")

        if (!darkMode) {
            localStorage.setItem(`space-chat-mode`, "true")
        }
    }, [])

    function changeMode() {
        const updated = darkMode === "true" ? "false" : "true"
        setDarkMode(updated)
        localStorage.setItem("space-chat-mode", updated)
    }

    // Files + Poll (Mobile only)
    const [addFileOrPollDialog, setAddFileOrPollDialog] = useState(false)
    // Settings
    const [settings, setSettings] = useState(false)

    // Poll
    const [createPoll, setCreatePoll] = useState(false)

    const [pollTitle, setPollTitle] = useState("")
    const [pollOptions, setPollOptions] = useState<string[]>([])
    const [selectMultiple, setSelectMultiple] = useState<boolean>(false)

    return (
        <div
            className={`h-screen w-screen font-switzer ${darkMode === "true" ? "bg-black text-white" : "bg-white text-black"} flex flex-col font-switzer`}>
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

                        <div className={`flex items-center gap-x-4 md:gap-x-6`}>
                            {/* Room title */}
                            <div className={`font-gambarino font-semibold text-2xl`}>Random Room</div>

                            {/* Settings Dialog */}
                            <motion.div
                                initial={{
                                    scale: 1
                                }}
                                whileTap={{
                                    scale: 0.90
                                }}
                                onClick={() => setSettings(!settings)}
                                className={`cursor-pointer relative h-[44px] w-[44px] rounded-full border border-gray-500/40 flex items-center justify-center`}>
                                <div>
                                    {
                                        settings ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                                 viewBox="0 0 24 24"
                                                 strokeWidth="1.5" stroke="currentColor" className="size-6">
                                                <path strokeLinecap="round" strokeLinejoin="round"
                                                      d="M6 18 18 6M6 6l12 12"/>
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                                 viewBox="0 0 24 24"
                                                 strokeWidth="1.5" stroke="currentColor" className="size-5">
                                                <path strokeLinecap="round" strokeLinejoin="round"
                                                      d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25"/>
                                            </svg>
                                        )
                                    }

                                </div>
                            </motion.div>

                            <AnimatePresence>
                                {
                                    settings ? (
                                        <motion.div
                                            initial={{
                                                opacity: 0,
                                                scale: 0.90,
                                                filter: `blur(10px)`,
                                                y: -20
                                            }}
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                                filter: `blur(0px)`,
                                                y: 0
                                            }}
                                            exit={{
                                                opacity: 0,
                                                scale: 0.90,
                                                filter: `blur(10px)`,
                                                y: -20
                                            }}
                                            transition={{
                                                duration: 0.3
                                            }}
                                            className={`absolute p-1 top-[72px] right-[16px] md:right-[128px] text-[14px] rounded-2xl flex flex-col gap-y-1 w-65 ${darkMode === "true" ? "bg-black" : "bg-white"} border border-gray-500/40`}>
                                            <div
                                                className={`hover:bg-gray-500/20 rounded-xl flex items-center justify-between h-[50px] px-2`}>
                                                <div>Select Theme</div>
                                                <Toggle turnOn={darkMode} setTurnOn={setDarkMode}/>
                                            </div>

                                            <div
                                                className={`hover:bg-gray-500/20 rounded-xl flex items-center justify-between h-[50px] px-2`}>
                                                <div>Leave Space</div>
                                                <RedButton onClick={() => console.log("Hello")}>Leave</RedButton>
                                            </div>
                                        </motion.div>
                                    ) : ""
                                }
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Main section */}
                <div className="flex-1 w-full
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                    {/* Main section content */}
                    <div className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex">

                        {/* Left side lines */}
                        <div className={`hidden md:block w-24 h-full border-r-[1px] border-gray-500/40`}>
                            <svg
                                className="w-full h-full pointer-events-none"
                                xmlns="http://www.w3.org/2000/svg"
                                preserveAspectRatio="none"
                            >
                                <defs>
                                    <pattern
                                        id="diagonalLines"
                                        patternUnits="userSpaceOnUse"
                                        width="8"
                                        height="8"
                                        patternTransform="rotate(-45)"
                                    >
                                        <line
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="8"
                                            stroke="rgba(156, 163, 175)"
                                            strokeWidth="0.7"
                                        />
                                    </pattern>
                                </defs>

                                <rect width="100%" height="100%" fill="url(#diagonalLines)"/>
                            </svg>
                        </div>

                        {/* Participants */}
                        <div className={`hidden w-[280px] h-full border-r-[1px] border-gray-500/40 md:flex flex-col`}>
                            <div className={`h-[50px] w-full border-b-[1px] border-gray-500/40`}></div>
                        </div>

                        {/* Chat section */}
                        <div className={`flex-1 h-full flex flex-col`}>

                            {/* Chat View */}
                            <div className={`flex-1 w-full`}></div>

                            {/* Type message */}
                            <div
                                className={`relative min-h-[60px] w-full md:px-10 border-t-[1px] border-gray-500/40 flex items-center gap-x-1.5 md:gap-x-2 p-2`}>

                                {/* Send File and Poll option button - Mobile */}
                                <motion.div
                                    initial={{
                                        scale: 1
                                    }}
                                    whileTap={{
                                        scale: 0.90
                                    }}
                                    onClick={() => setAddFileOrPollDialog(!addFileOrPollDialog)}
                                    className={`md:hidden cursor-pointer h-full w-[44px] rounded-full border border-gray-500/40 flex items-center justify-center`}>
                                        {
                                            addFileOrPollDialog ? (
                                                <svg xmlns="http://www.w3.org/2000/svg"
                                                     fill={darkMode !== "true" ? "#000" : "#FFF"}
                                                     viewBox="0 0 24 24"
                                                     strokeWidth="1.5" stroke={darkMode !== "true" ? "#000" : "#FFF"}
                                                     className={`h-[19px] w-[19px] md:h-[20px] md:w-[20px]`}>
                                                    <path strokeLinecap="round" strokeLinejoin="round"
                                                          d="M6 18 18 6M6 6l12 12"/>
                                                </svg>
                                            ) : (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill={darkMode !== "true" ? "#000" : "#FFF"}
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5" stroke={darkMode !== "true" ? "#000" : "#FFF"}
                                                    className={`h-[19px] w-[19px] md:h-[20px] md:w-[20px]`}>
                                                    <path strokeLinecap="round" strokeLinejoin="round"
                                                          d="M12 4.5v15m7.5-7.5h-15"/>
                                                </svg>
                                            )
                                        }
                                </motion.div>

                                {/* Send File */}
                                <motion.div
                                    initial={{
                                        scale: 1
                                    }}

                                    whileTap={{
                                        scale: 0.90
                                    }}
                                    className={`hidden md:flex cursor-pointer h-full w-[44px] rounded-full border border-gray-500/40 items-center justify-center`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                         className={`h-[19px] w-[19px] md:h-[20px] md:w-[20px]`}
                                         color={darkMode !== "true" ? "#000" : "#FFF"} fill="none">
                                        <path
                                            d="M6 17.9745C6.1287 19.2829 6.41956 20.1636 7.07691 20.8209C8.25596 22 10.1536 22 13.9489 22C17.7442 22 19.6419 22 20.8209 20.8209C22 19.6419 22 17.7442 22 13.9489C22 10.1536 22 8.25596 20.8209 7.07691C20.1636 6.41956 19.2829 6.1287 17.9745 6"
                                            stroke={darkMode !== "true" ? "#000" : "#FFF"} strokeWidth="1"/>
                                        <path
                                            d="M2 10C2 6.22876 2 4.34315 3.17157 3.17157C4.34315 2 6.22876 2 10 2C13.7712 2 15.6569 2 16.8284 3.17157C18 4.34315 18 6.22876 18 10C18 13.7712 18 15.6569 16.8284 16.8284C15.6569 18 13.7712 18 10 18C6.22876 18 4.34315 18 3.17157 16.8284C2 15.6569 2 13.7712 2 10Z"
                                            stroke={darkMode !== "true" ? "#000" : "#FFF"} strokeWidth="1"/>
                                        <path d="M5 18C8.42061 13.2487 12.2647 6.9475 18 11.6734"
                                              stroke={darkMode !== "true" ? "#000" : "#FFF"} strokeWidth="1"/>
                                    </svg>
                                </motion.div>

                                {/* Poll Option */}
                                <motion.div
                                    initial={{
                                        scale: 1
                                    }}
                                    whileTap={{
                                        scale: 0.90
                                    }}
                                    className={`hidden md:flex cursor-pointer h-full w-[44px] rounded-full border border-gray-500/40 items-center justify-center`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                         strokeWidth="1" stroke={darkMode !== "true" ? "#000" : "#FFF"}
                                         className="size-5">
                                        <path strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"
                                              d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"/>
                                    </svg>
                                </motion.div>

                                {/* Send file and Poll option for Mobile */}
                                <AnimatePresence>
                                    {
                                        addFileOrPollDialog ? (
                                            <motion.div
                                                initial={{
                                                    opacity: 0,
                                                    scale: 0.90,
                                                    filter: `blur(10px)`,
                                                    y: 10
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    scale: 1,
                                                    filter: `blur(0px)`,
                                                    y: 0
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    scale: 0.90,
                                                    filter: `blur(10px)`,
                                                    y: 10
                                                }}
                                                transition={{
                                                    duration: 0.3
                                                }}
                                                className={`md:hidden absolute bottom-[68px] rounded-2xl text-[14px] ${darkMode === "true" ? "bg-black" : "bg-white"} border border-gray-500/40 w-40 flex flex-col p-1`}>
                                                <div
                                                    className={`hover:bg-gray-500/15 cursor-pointer h-[40px] w-full rounded-xl pl-2  flex gap-x-4 items-center`}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                                         viewBox="0 0 24 24"
                                                         strokeWidth="1.5" stroke="currentColor" className="size-5">
                                                        <path strokeLinecap="round" strokeLinejoin="round"
                                                              d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"/>
                                                    </svg>
                                                    <div>Create Poll</div>
                                                </div>

                                                <div
                                                    className={`hover:bg-gray-500/15 cursor-pointer h-[40px] w-full rounded-xl pl-2 flex gap-x-4 items-center`}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                                                         className={`h-[19px] w-[19px] md:h-[20px] md:w-[20px]`}
                                                         color={darkMode !== "true" ? "#000" : "#FFF"} fill="none">
                                                        <path
                                                            d="M6 17.9745C6.1287 19.2829 6.41956 20.1636 7.07691 20.8209C8.25596 22 10.1536 22 13.9489 22C17.7442 22 19.6419 22 20.8209 20.8209C22 19.6419 22 17.7442 22 13.9489C22 10.1536 22 8.25596 20.8209 7.07691C20.1636 6.41956 19.2829 6.1287 17.9745 6"
                                                            stroke={darkMode !== "true" ? "#000" : "#FFF"}
                                                            strokeWidth="1"/>
                                                        <path
                                                            d="M2 10C2 6.22876 2 4.34315 3.17157 3.17157C4.34315 2 6.22876 2 10 2C13.7712 2 15.6569 2 16.8284 3.17157C18 4.34315 18 6.22876 18 10C18 13.7712 18 15.6569 16.8284 16.8284C15.6569 18 13.7712 18 10 18C6.22876 18 4.34315 18 3.17157 16.8284C2 15.6569 2 13.7712 2 10Z"
                                                            stroke={darkMode !== "true" ? "#000" : "#FFF"}
                                                            strokeWidth="1"/>
                                                        <path d="M5 18C8.42061 13.2487 12.2647 6.9475 18 11.6734"
                                                              stroke={darkMode !== "true" ? "#000" : "#FFF"}
                                                              strokeWidth="1"/>
                                                    </svg>

                                                    <div>Send File</div>
                                                </div>
                                            </motion.div>
                                        ) : ""
                                    }
                                </AnimatePresence>

                                <div
                                    className={`h-full flex-1 rounded-full border border-gray-500/40 flex items-center justify-start`}>

                                </div>

                                {/* Send Message */}
                                <motion.div
                                    initial={{
                                        scale: 1
                                    }}
                                    whileTap={{
                                        scale: 0.90
                                    }}
                                    className={`touch-none cursor-pointer h-full w-[44px] rounded-full bg-[#087eff] flex items-center justify-center`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                         viewBox="0 0 24 24"
                                         strokeWidth="1.5" stroke="#FFF"
                                         className={`h-[16px] w-[16px] md:h-[18px] md:w-[18px]`}>
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
                                    </svg>
                                </motion.div>
                            </div>
                        </div>

                        {/* Right side lines */}
                        <div className={`hidden md:block w-24 h-full border-l-[1px] border-gray-500/40`}>
                            <svg
                                className="w-full h-full pointer-events-none"
                                xmlns="http://www.w3.org/2000/svg"
                                preserveAspectRatio="none"
                            >
                                <defs>
                                    <pattern
                                        id="diagonalLines"
                                        patternUnits="userSpaceOnUse"
                                        width="8"
                                        height="8"
                                        patternTransform="rotate(-45)"
                                    >
                                        <line
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="8"
                                            stroke="rgba(156, 163, 175)"
                                            strokeWidth="0.7"
                                        />
                                    </pattern>
                                </defs>

                                <rect width="100%" height="100%" fill="url(#diagonalLines)"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}