"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"

export default function LandingChat() {
    const [currentChat, setCurrentChat] = useState("")
    const [showEmoji, setShowEmoji] = useState(false);
    const [allEmoji, setAllEmoji] = useState<string[]>(["❤️", "😂", "🙂", "✋", "😢"]);

    const [chats, setChats] = useState([
        {
            name: "",
            content: "Just finished watching Oppenheimer 🤯 Cinematography was wild!",
            time: "09:41 AM"
        },
        {
            name: "Rohan Singh",
            content: "Broooo! Been meaning to watch that! Is it better than Interstellar?",
            time: "09:43 AM"
        },
        {
            name: "Piyush Sharma",
            content: "Wait wait wait... no spoilers please 🙅‍♀️ Also, anyone up for a weekend movie marathon?",
            time: "09:47 AM"
        },
        {
            name: "",
            content: "Movie night sounds awesome - I'm in! ✋",
            time: "09:48 AM"
        }
    ]);

    function SendChat() {
        if (currentChat !== "") {
            const now = new Date();
            const formattedTime = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            });

            let current = {
                name: "",
                content: currentChat,
                time: formattedTime
            }
            setChats(prev => [...prev, current])
            setCurrentChat("")
        }
    }

    return (
        <div style={{ wordSpacing: '0.1em' }} className=" text-sm h-full w-full flex flex-col gap-y-4 font-switzer text-gray-300/80">
            <div
                style={{
                    overflowY: 'scroll',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    WebkitOverflowScrolling: 'touch',
                }}
                className="flex-1 w-full flex flex-col gap-y-4 [&::-webkit-scrollbar]:hidden">
                {
                    chats.map((e, i) => (
                        <div key={i} className={`${e.name ? "self-start" : "self-end"} bg-transparent flex flex-col gap-y-1 max-w-[70%] border-[1px] border-gray-500/40 py-2 px-4 rounded-2xl`}>
                            <div className={` ${e.name ? "display-none" : "display-block"} text-gray-200 text-[12px] self-start`}>{e.name}</div>
                            <div>{e.content}</div>
                            <div className={`${e.name ? "self-end" : "self-start"} text-[12px]`}>{e.time}</div>
                        </div>
                    ))
                }
            </div>

            <div className="h-12 w-full flex gap-x-2 relative">
                <AnimatePresence>
                    {
                        showEmoji && (
                        <motion.div
                            initial = {{
                                opacity: 0,
                                filter: `blur(10px)`,
                                y: 10
                            }}
                            animate = {{
                                opacity: 1,
                                filter: `blur(0px)`,
                                y: 0
                            }}
                            exit = {{
                                opacity: 0,
                                filter: `blur(10px)`,
                                y: 10
                            }}
                            transition = {{
                                duration: 0.1,
                                ease: "easeIn"
                            }}
                            className="flex gap-x-3 absolute bottom-full mb-2 left-6 -translate-x-1/2 px-4 py-3 bg-transparent backdrop-blur-sm rounded-[25px] border-[1px] border-gray-500/40 z-10">
                            {
                                allEmoji.map((emoji, i) => (
                                    <button onClick={() => {setCurrentChat(prev => prev + emoji)}} key={i} className="cursor-pointer h-6 w-6 flex items-center justify-center text-xl">{emoji}</button>
                                ))
                            }
                        </motion.div>
                    )}
                </AnimatePresence>
                <motion.button
                    initial = {{
                        scale: 1,
                        filter: `blur(0px)`
                    }}
                    whileTap = {{
                        scale: 0.90,
                        filter: `blur(5px)`
                    }}
                    onClick={() => setShowEmoji(!showEmoji)} className="cursor-pointer hover:border-none hover:bg-gray-300/20 backdrop-blur-sm h-12 w-12 rounded-full border-[1px] border-gray-500/40 flex items-center justify-center text-gray-400">
                    {
                        showEmoji ? (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#FFF" fill="none">
                                <path d="M18 6L6.00081 17.9992M17.9992 18L6 6.00085" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#FFF" fill="none">
                                    <path d="M12.001 5.00003V19.002" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M19.002 12.002L4.99998 12.002" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                        )
                    }   
                </motion.button>

                <motion.input
                    initial = {{
                        scale: 1
                    }}
                    whileTap = {{
                        scale: 0.98
                    }}
                    value={currentChat} onChange={(e) => { setCurrentChat(e.target.value) }} placeholder="Type something . . ." className="text-gray-300/80 outline-none backdrop-blur-sm bg-transparent flex-1 h-full border-[1px] border-gray-500/40 rounded-[25px] flex items-center px-4 text-sm" />

                <motion.button
                    initial = {{
                        scale: 1,
                        filter: `blur(0px)`
                    }}
                    whileTap = {{
                        scale: 0.90,
                        filter: `blur(5px)`
                    }}
                    onClick={SendChat} className="cursor-pointer hover:border-none hover:bg-gray-300/20 backdrop-blur-sm h-12 w-12 rounded-full border-[1px] border-gray-500/40 flex items-center justify-center text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#FFF" fillRule="evenodd" d="M8.512 4.43a.75.75 0 0 1 1.057.082l6 7a.75.75 0 0 1 0 .976l-6 7a.75.75 0 0 1-1.138-.976L14.012 12L8.431 5.488a.75.75 0 0 1 .08-1.057Z" clipRule="evenodd" /></svg>
                </motion.button>
            </div>
        </div>
    )
}