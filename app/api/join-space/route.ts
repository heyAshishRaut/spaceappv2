// Join Room
import {NextRequest, NextResponse} from "next/server"
import {prisma} from "@/lib/prisma"
import {redis} from "@/lib/upstash"

type JoinRoom = {
    fullName: string
    email: string
    image: string
    shareableId: string
}

export async function POST(req: NextRequest) {
    try {
        const {fullName, email, image, shareableId} = (await req.json()) as JoinRoom

        // Check user is already is room or not
        const checkUser = await redis.get(`onlineUsers:${email}`)

        if (checkUser === "true") {
            return NextResponse.json(
                {message: "Each user can be in one space at a time!"},
                {status: 400}
            )
        }

        // Verify room ID
        const roomInfo = await prisma.room.findUnique({
            where: { shareableId },
            include: {
                _count: {
                    select: { members: true }
                }
            }
        })

        // Total participants check (max 10)
        if(roomInfo && roomInfo._count.members >= 10) {
            return NextResponse.json(
                { error: "Room reached max limit" },
                { status: 400 }
            )
        }

        // Add member (All checks done)
        await prisma.member.create({
            // @ts-ignore
            data: {
                name: fullName,
                email: email,
                isAdmin: false,
                image: image,
                roomId: roomInfo?.id
            }
        })

        // Mark user as - in room
        await redis.set(`onlineUsers:${email}`, roomInfo?.id, { ex: 2 * 60 * 60 })

        return NextResponse.json(
            { roomId: roomInfo?.id },
            { status: 200 }
        )
    }

    catch(e) {
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        )
    }
}