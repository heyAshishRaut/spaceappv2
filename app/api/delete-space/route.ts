import {NextRequest, NextResponse} from "next/server"
import {prisma} from "@/lib/prisma"
import {redis} from "@/lib/upstash"

type DeleteSpace = {
    email: string
}

export async function DELETE(req: NextRequest) {
    try {
        const { email } = await req.json() as DeleteSpace

        const roomId = await redis.get(`onlineUsers:${email}`) as string

        const adminStatus = await prisma.member.findUnique({
            where: {
                roomId: roomId,
                email: email
            }
        })

        if(adminStatus && !adminStatus.isAdmin) {
            return NextResponse.json(
                { message: "You are not admin" },
                { status: 400 }
            )
        }

        const memberList = await prisma.member.findMany({
            where: {
                roomId: roomId
            },
            select: {
                email: true
            }
        })

        await Promise.all(
            memberList.map(({ email }) =>
                redis.del(`onlineUsers:${email}`)
            )
        )

        await prisma.room.delete({
            where: {
                id: roomId
            }
        })

        await redis.del(`rooms:${roomId}`)

        return NextResponse.json(
            { message: "You've delete the space" },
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