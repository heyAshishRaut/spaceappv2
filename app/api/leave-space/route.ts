import {NextRequest, NextResponse} from "next/server"
import {prisma} from "@/lib/prisma"
import {redis} from "@/lib/upstash"

type LeaveSpace = {
    email: string
}

export async function DELETE(req: NextRequest) {
    try {
        const { email } = await req.json() as LeaveSpace

        const roomId = await redis.get(`onlineUsers:${email}`)

        if(!roomId) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 400 }
            )
        }

        await redis.del(`onlineUsers:${email}`)

        await prisma.member.delete({
            where: {
                roomId: roomId,
                email: email
            }
        })

        return NextResponse.json(
            { message: "You've left the space" },
            { status: 200 }
        )
    }
    catch(e) {
        return NextResponse.json(
            { error: "Error" },
            { status: 500 }
        )
    }
}