import { auth } from "@/lib/auth"

import SigninRedirect from "./signin-redirect"
import { headers } from "next/headers"
import UserProfile from "@/app/components/userProfile"
import { avatarMap } from "@/lib/avatars"

export default async function ProfileOrAccount() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    // @ts-ignore
    const imageSrc = session?.user.image?.startsWith("http") ? session?.user.image : avatarMap[session?.user.image] || avatarMap.av01;

    return (
        <div>
            {
                session ? (
                    <div className={`flex items-center gap-x-3`}>
                        <UserProfile name={session.user.name} email={session.user.email} image={imageSrc} />
                    </div>
                ) : (
                    <SigninRedirect />
                )
            }
        </div>

    )
}