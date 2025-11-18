import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

type Data = {
    email: string,
    image: any
}

export async function POST(req: NextRequest, res: NextResponse) {
    const { email, image } = (await req.json()) as Data

    try {
        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        })

        if(!user) {
            return NextResponse.json(
                { message: "Account not exists" },
                { status: 403 }
            )
        }

        if(user.updatedAt && Date.now() - new Date(user.updatedAt).getTime() < 24 * 60 * 60 * 1000) {
            return NextResponse.json(
                { message: "You can update once a day" },
                { status: 403 }
            )
        }

        const res = await prisma.user.update({
            where: {
                email: email
            },
            data: {
                image: image,
                updatedAt: new Date()
            }
        })

        return NextResponse.json(
            { message: "Name Updated" },
            { status: 200 }
        )
    }
    catch(e) {
        console.log(e)
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        )
    }
}