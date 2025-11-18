// Create Room
import {NextRequest, NextResponse} from "next/server"
import {prisma} from "@/lib/prisma"
import {redis} from "@/lib/upstash"

type CreateRoom = {
    fullName: string
    email: string
    image: string

    roomName: string
}

type Member = {
    name: string
    email: string
    image: string
}

type Message = {
    userEmail: string
    type: "text" | "reaction" | "poll" | "file"
    content: object
    likeCount: number
}

export async function POST(req: NextRequest) {
    try {
        const {fullName, email, image, roomName} = (await req.json()) as CreateRoom

        // Check user is in room or not
        const checkUser = await redis.get(`onlineUsers:${email}`)

        if (checkUser) {
            return NextResponse.json(
                {message: "Each user can be in one space at a time!"},
                {status: 400}
            )
        }

        // Total rooms currently active (max 5)
        const totalRooms = await redis.keys(`rooms:*`)

        if(totalRooms && totalRooms.length >= 5) {
            return NextResponse.json(
                {message: "Space reached it's limit, please try later!"},
                {status: 400}
            )
        }

        // Create room
        const shareableId = Math.floor(100000 + Math.random() * 900000).toString();

        const createRoom = await prisma.room.create(
            {
                // @ts-ignore
                data: {
                    shareableId: shareableId,
                    title: roomName,
                    description: ""
                },
            }
        )

        // Mark as currently active
        await redis.set(`rooms:${createRoom.id}`, "true", { ex: 2 * 60 * 60 })

        // Add user to room
        await prisma.member.create({
            data: {
                name: fullName,
                email: email,
                isAdmin: true,
                image: image,
                roomId: createRoom.id
            }
        })

        // Mark user as - in room
        await redis.set(`onlineUsers:${email}`, createRoom.id, { ex: 2 * 60 * 60 })

        return NextResponse.json(
            { roomId: createRoom.id },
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