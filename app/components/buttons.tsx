"use client"
import { motion } from "motion/react"

type ButtonProps = {
    onClick: () => void
    disabled?: boolean 
    children: React.ReactNode
}

export default function BlueButton({ onClick, disabled = false, children }: ButtonProps) {
    return (
        <motion.button
            initial = {{
                scale: 1
            }}
            whileTap = {{
                scale: 0.95
            }}
            onClick={onClick}
            disabled={disabled}
            className="cursor-pointer font-switzer bg-[#123458] min-w-[85px] h-[38px] flex items-center justify-center rounded-xl text-[13px]">
            {children}
        </motion.button>
    )
}

export function WhiteButton({ onClick, disabled = false, children }: ButtonProps) {
    return (
        <motion.button
            initial = {{
                scale: 1
            }}
            whileTap = {{
                scale: 0.95
            }}
            onClick={onClick}
            disabled={disabled}
            className="cursor-pointer font-switzer bg-[#F1F0E9] text-black min-w-[85px] h-[38px] flex items-center justify-center rounded-xl text-[13px]">
            {children}
        </motion.button>
    )
}

export function RedButton({ onClick, disabled = false, children }: ButtonProps) {
    return (
        <motion.button
            initial = {{
                scale: 1
            }}
            whileTap = {{
                scale: 0.95
            }}
            onClick={onClick}
            disabled={disabled}
            className="cursor-pointer text-white font-switzer bg-[#ED3500] min-w-[85px] h-[38px] flex items-center justify-center rounded-xl text-[13px]">
            {children}
        </motion.button>
    )
}

export function GreenButton({ onClick, disabled = false, children }: ButtonProps) {
    return (
        <motion.button
            initial = {{
                scale: 1
            }}
            whileTap = {{
                scale: 0.95
            }}
            onClick={onClick}
            disabled={disabled}
            className="cursor-pointer font-switzer bg-[#004733] min-w-[85px] h-[38px] flex items-center justify-center rounded-xl text-[13px]">
            {children}
        </motion.button>
    )
}