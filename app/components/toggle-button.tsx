"use client"
import { useState, useEffect } from "react"

type ToggleProps = {
    turnOn: string
    setTurnOn: (val: string) => void
}

export default function Toggle({ turnOn, setTurnOn }: ToggleProps) {
    const [scale, setScale] = useState(false)

    useEffect(() => {
        setScale(true)
        const timer = setTimeout(() => setScale(false), 200)
        return () => clearTimeout(timer)
    }, [turnOn])

    return (
        <div className={`cursor-pointer relative w-16 h-7 rounded-full flex items-center ${turnOn === "true" ? "bg-[#34C759]" : "bg-gray-400"}`}>
            <div onClick={() => setTurnOn("false")} className="h-full w-1/2 z-10"></div>
            <div onClick={() => setTurnOn("true")} className="h-full w-1/2 z-10"></div>
            <div

                onClick={() => setTurnOn(turnOn === "true" ? "false" : "true")}
                style={{
                    transform: scale ? "scale(1.5)" : "scale(1)",
                }}
                className={`absolute transition-all duration-300 ease-in-out h-6 w-[39px] ${scale ? "bg-white/10 backdrop-blur-md" : "bg-white"} rounded-full transition-all duration-200 ease-in-out z-20 mx-0.5
                    ${turnOn === "true" ? "left-[21px]" : "left-0"}`}
            ></div>
        </div>
    )
}
