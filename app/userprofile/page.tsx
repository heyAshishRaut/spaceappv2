// "use client"
// import Image, {StaticImageData} from "next/image"
// import {authClient} from "@/lib/auth-client"
// import {GreenButton, WhiteButton} from "@/app/components/buttons"
// import {useEffect, useState} from "react"
// import {useRouter} from 'next/navigation'
// import Loader from "../components/loader"
//
// import av01 from "../../public/avatars/av1.png"
// import av02 from "../../public/avatars/av2.png"
// import av03 from "../../public/avatars/av3.png"
// import av04 from "../../public/avatars/av4.png"
// import av05 from "../../public/avatars/av5.png"
// import av06 from "../../public/avatars/av6.png"
//
// const avatars = {
//     "av01" : {
//         image: av01
//     },
//     "av02" : {
//         image: av02
//     },
//     "av03" : {
//         image: av03
//     },
//     "av04" : {
//         image: av04
//     },
//     "av05" : {
//         image: av05
//     },
//     "av06" : {
//         image: av06
//     }
// }
//
// export default function Page() {
//     const [loading, setLoading] = useState(false)
//     const router = useRouter()
//
//     const {data: session, isPending, error} = authClient.useSession()
//
//     const [avatar, setAvatar] = useState<string | StaticImageData | null>(null)
//     const [fullName, setFullName] = useState<string>("")
//
//     useEffect(() => {
//         if (session?.user?.email) {
//             // @ts-ignore
//             setAvatar(session.user.image)
//             setFullName(session.user?.name)
//         }
//     }, [session])
//
//     function cancelHandler() {
//         setFullName(session?.user.name || "")
//         setAvatar(session?.user.image || null)
//     }
//
//     async function updateHandler() {
//         if (avatar === null || fullName === "") {
//             return
//         }
//
//         setLoading(true)
//
//         try {
//             if (session?.user.image != avatar && avatar !== null) {
//                 const res = await fetch("/api/update-image", {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         email: session?.user.email,
//                         image: avatar
//                     }),
//                 })
//                 if (!res.ok) {
//                     throw new Error()
//                 }
//             }
//             if (session?.user.name != fullName && fullName !== "") {
//                 const res = await fetch("/api/update-name", {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         email: session?.user.email,
//                         name: fullName
//                     }),
//                 })
//                 if (!res.ok) {
//                     throw new Error()
//                 }
//             }
//             setLoading(false)
//         } catch (e) {
//             console.log("Error")
//         }
//         finally {
//             setLoading(false)
//         }
//     }
//
//     return (
//         <div className="h-screen w-screen font-switzer bg-black flex flex-col text-white font-switzer">
//             {/* Navbar + Landing Section */}
//
//             <div
//                 className="h-screen w-screen flex flex-col">
//                 {/* Navbar */}
//                 <div className="h-16 w-full border-b-[1px] border-gray-500/40
//                     px-[8px]
//                     md:px-[50px]
//                     lg:px-[120px]
//                     ">
//                     {/* Navbar contents */}
//                     <div
//                         className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex items-center justify-between px-4">
//                         <div className="font-gambarino text-3xl font-semibold">Space.</div>
//
//                     </div>
//                 </div>
//
//                 {/* Main section */}
//                 <div className="flex-1 w-full
//                     px-[8px]
//                     md:px-[50px]
//                     lg:px-[120px]
//                     ">
//                     {/* Main section content */}
//                     <div
//                         className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex flex-col gap-y-6 items-center justify-center">
//                         <div className={`flex flex-col items-center gap-y-6`}>
//                             <div className={`border-1 border-gray-500/40 h-[88px] w-[88px] p-2`}>
//                                 {
//                                     session && (
//                                         // @ts-ignore
//                                         <Image src={session?.user.image.startsWith()} height={80} width={80} alt="User Image"
//                                                className={`rounded-2xl`}/>
//                                     )
//                                 }
//                             </div>
//                             <div>
//                                 <table className={`border-1 border-gray-500/40`}>
//                                     <tbody>
//                                     <tr>
//                                         <td onClick={() =>  setAvatar("av01")}
//                                             className={`cursor-pointer p-2 md:p-3 border-b border-gray-500/40 border-r`}>
//                                             <Image src={av01} height={60} width={60} alt="Image01"
//                                                    className={`rounded-xl`}/>
//                                         </td>
//                                         <td onClick={() => setAvatar("av02")}
//                                             className={`cursor-pointer p-2 md:p-3 border-b border-gray-500/40 border-r`}>
//                                             <Image src={av02} height={60} width={60} alt="Image01"
//                                                    className={`rounded-xl`}/>
//                                         </td>
//                                         <td onClick={() => setAvatar("av03")}
//                                             className={`cursor-pointer p-2 md:p-3 border-b border-gray-500/40`}>
//                                             <Image src={av03} height={60} width={60} alt="Image01"
//                                                    className={`rounded-xl`}/>
//                                         </td>
//                                     </tr>
//                                     <tr>
//                                         <td onClick={() => setAvatar("av04")}
//                                             className={`cursor-pointer p-2 md:p-3 border-r border-gray-500/40`}>
//                                             <Image src={av04} height={60} width={60} alt="Image01"
//                                                    className={`rounded-xl`}/>
//                                         </td>
//                                         <td onClick={() => setAvatar("av05")}
//                                             className={`cursor-pointer p-2 md:p-3 border-r border-gray-500/40`}>
//                                             <Image src={av05} height={60} width={60} alt="Image01"
//                                                    className={`rounded-xl`}/>
//                                         </td>
//                                         <td onClick={() => setAvatar("av06")}
//                                             className={`cursor-pointer p-2 md:p-3`}>
//                                             <Image src={av06} height={60} width={60} alt="Image01"
//                                                    className={`rounded-xl`}/>
//                                         </td>
//                                     </tr>
//                                     </tbody>
//                                 </table>
//                             </div>
//                         </div>
//
//                         <div
//                             className={`w-[350px] md:w-[450px] h-[60px] md:h-[65px] flex gap-x-2 items-center p-2 border border-gray-500/40`}>
//                             {/* @ts-ignore */}
//                             <input value={fullName} onChange={(e) => setFullName(e.target.value)}
//                                    placeholder={"Full Name"}
//                                    className={`focus:border-gray-500/40 border-1 border-transparent outline-none text-[14px] px-4 h-full w-full bg-gray-500/20 rounded-full`}/>
//                         </div>
//
//                         <div className={`flex gap-x-4`}>
//                             <WhiteButton onClick={cancelHandler}>Cancel</WhiteButton>
//                             <GreenButton disabled={loading} onClick={updateHandler}>
//                                 {
//                                     loading ? (
//                                         <Loader/>
//                                     ) : (
//                                         "Update"
//                                     )
//                                 }
//                             </GreenButton>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }