import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

type Data = {
    email: string,
    name: string
}

export async function POST(req: NextRequest, res: NextResponse) {
    const { email, name } = (await req.json()) as Data
    console.log(email + " " + name)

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
                name: name,
                updatedAt: new Date()
            }
        })

        return NextResponse.json(
            { message: "Name Updated" },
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