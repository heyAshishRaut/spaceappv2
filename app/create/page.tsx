"use client"
import {authClient} from "@/lib/auth-client"

export default function Page() {
    async function handleGoogle() {
        await authClient.signIn.social({
            provider: "google",
            callbackURL: "/"
        })
    }

    async function handleGitHub() {
        await authClient.signIn.social({
            provider: "github",
            callbackURL: "/"
        })
    }

    return (
        <div className="h-screen w-screen font-switzer bg-black flex flex-col text-white font-switzer">
            {/* Navbar + Landing Section */}

            <div
                className="h-screen w-screen flex flex-col">
                {/* Navbar */}
                <div className="h-16 w-full border-b-[1px] border-gray-500/40
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                    {/* Navbar contents */}
                    <div
                        className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex items-center justify-between px-4">
                        <div className="font-gambarino text-3xl font-semibold">Space.</div>

                    </div>
                </div>

                {/* Main section */}
                <div className="flex-1 w-full
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                    {/* Main section content */}
                    <div className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex flex-col gap-y-3 items-center justify-center p-4 bg-cover">
                        <div className={`font-gambarino text-4xl md:text-5xl font-semibold mb-6`}>Welcome Chief!</div>
                        <div className={`w-[75%] md:w-[35%] flex flex-col gap-y-3`}>
                            <div onClick={handleGoogle} className={`cursor-pointer group h-[50px] md:h-[60px] w-full border-[1px] hover:border-gray-700/40 border-gray-500/40 flex`}>
                                <div className={`w-[50px] md:w-[60px] h-full bg-white flex items-center justify-center`}>
                                    <svg role="img" viewBox="0 0 24 24" className={`h-7 md:h-9 w-7 md:w-9`} xmlns="http://www.w3.org/2000/svg"><title>Google</title><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>
                                </div>
                                <div className={`group-hover:bg-gray-700/40 flex-1 h-full flex items-center justify-center text-md md:text-lg`}>
                                    Sign In with Google
                                </div>
                            </div>

                            <div onClick={handleGitHub} className={`cursor-pointer group h-[50px] md:h-[60px] w-full border-[1px] hover:border-gray-700/40 border-gray-500/40 flex`}>
                                <div className={`w-[50px] md:w-[60px] h-full bg-white flex items-center justify-center`}>
                                    <svg role="img" viewBox="0 0 24 24" className={`h-7 md:h-9 w-7 md:w-9`} xmlns="http://www.w3.org/2000/svg"><title>GitHub</title><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                                </div>
                                <div className={`group-hover:bg-gray-700/40 flex-1 h-full flex items-center justify-center text-md md:text-lg`}>
                                    Sign In with GitHub
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}