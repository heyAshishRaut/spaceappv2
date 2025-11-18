
import testimonial from "../public/testimonials2.svg"
import AnimatedSection from "./components/animatedSection"
import LandingChat from "./components/landingChat"
import {
    MessageCircle,
    DoorOpen,
    MonitorSmartphone,
    ShieldCheck,
    Users,
    FileIcon
} from "lucide-react"
import Image from "next/image"
import CreateAndJoinButton from "./components/createAndJoinButton"
import ProfileOrAccount from "./components/profileOrAccount"

const features = [
    {
        title: "Real-time Messaging",
        description: "Stay connected with instant message delivery powered by WebSockets.",
        icon: <MessageCircle className="h-6 w-6 md:h-8 md:w-8 text-violet-500" strokeWidth={1} />
    },
    {
        title: "Create or Join Rooms",
        description: "Seamlessly create new chat rooms or join existing ones with a simple click.",
        icon: <DoorOpen className="h-6 w-6 md:h-8 md:w-8 text-pink-500" strokeWidth={1} />
    },
    {
        title: "File Sharing",
        description: "Share moments instantly by sending images, documents, and media effortlessly.",
        icon: <FileIcon className="h-6 w-6 md:h-8 md:w-8 text-emerald-500" strokeWidth={1} />
    },
    {
        title: "Custom Room Participants",
        description: "Create invite-only rooms with flexible access controls and participant management.",
        icon: <Users className="h-6 w-6 md:h-8 md:w-8 text-sky-500" strokeWidth={1} />
    },
    {
        title: "Responsive Design",
        description: "Looks stunning on mobile, tablet, and desktop — always pixel perfect.",
        icon: <MonitorSmartphone className="h-6 w-6 md:h-8 md:w-8 text-orange-500" strokeWidth={1} />
    },
    {
        title: "Auth & Privacy First",
        description: "End-to-end privacy with secure login and user-controlled identity.",
        icon: <ShieldCheck className="h-6 w-6 md:h-8 md:w-8 text-yellow-500" strokeWidth={1} />
    }
];

const review = [
    {
        name: "Riya Sharma",
        description: "Space feels like the chat app I didn't know I needed. Super smooth, minimal, and real-time magic!"
    },
    {
        name: "Riya Sharma",
        description: "Space feels like the chat app I didn't know I needed. Super smooth, minimal, and real-time magic!"
    },
    {
        name: "Riya Sharma",
        description: "Space feels like the chat app I didn't know I needed. Super smooth, minimal, and real-time magic!"
    },
    {
        name: "Riya Sharma",
        description: "Space feels like the chat app I didn't know I needed. Super smooth, minimal, and real-time magic!"
    }
]

export default function Landing() {

    return (
        <div className="w-screen bg-black flex flex-col text-white font-switzer">
            {/* Navbar + Landing Section */}
            <AnimatedSection>
                <div
                    className="w-screen flex flex-col">
                    {/* Navbar */}
                    <div className="h-16 w-full border-b-[1px] border-gray-500/40
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                        {/* Navbar contents */}
                        <div className="h-full w-full border-l-[1px] border-r-[1px] border-gray-500/40 flex items-center justify-between px-4">
                            <div className="font-gambarino text-3xl font-semibold">Space.</div>

                            <div className="flex gap-x-10 items-center text-[13px] md:text-[14px]">
                                <a href="#features" className="hidden md:block cursor-pointer">Features</a>
                                <a href="#contacts" className="hidden md:block cursor-pointer">Contact</a>
                                <a href="#testimonials" className="hidden md:block cursor-pointer">Testimonials</a>
                                <ProfileOrAccount/>
                            </div>

                        </div>
                    </div>

                    {/* Main section */}
                    <div className="h-[600px] w-full
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                        {/* Main section content */}
                        <div className="h-full w-full flex gap-x-4 border-l-[1px] border-r-[1px] border-b-[1px] border-gray-500/40 p-4 bg-cover" style={{ backgroundImage: "url('/start2.jpg')" }}>
                            <div className="lg:w-[50%] md:w-[45%] h-full flex items-center">
                                <div className="font-gambarino flex flex-col gap-y-4">
                                    <div className="text-4xl pb-10 text-center md:self-start font-semibold">Space - Where Conversations Orbit.</div>
                                    <div className="font-switzer text-lg md:text-xl text-gray-300 self-center md:self-start text-center md:text-start">Create your own unique spaces, invite friends or teammates, and chat in real time.
                                        Share ideas, files, and reactions — all in one seamless, interactive platform.</div>
                                    <CreateAndJoinButton/>
                                </div>
                            </div>
                            <div className="lg:w-[50%] md:w-[55%] hidden h-full md:flex justify-center p-4 bg-cover">
                                <div className="h-full lg:w-[80%] md:w-full font-switzer">
                                    <LandingChat />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Image for Chat Page */}
                <div
                    className="h-[700px] w-full
                px-[8px]
                md:px-[50px]
                lg:px-[120px]
                ">
                    <div className="h-full w-full border-l-[1px] border-r-[1px] border-b-[1px] border-gray-500/40"></div>
                </div>
            </AnimatedSection>

            {/* Features */}
            <AnimatedSection>
                <div id="features"
                    className="w-full
                    px-[8px]
                    md:px-[50px]
                    lg:px-[120px]
                    ">
                    <div className="py-24 px-4 w-full border-l-[1px] border-r-[1px] border-b-[1px] border-gray-500/40">
                        <div className="flex flex-col gap-y-2">
                            <div className="text-3xl font-gambarino text-white">Features</div>
                            <div className="font-switzer text-lg md:text-xl text-gray-300">Purposeful features, made for seamless conversations.</div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-20 font-switzer text-md">
                            {features.map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-col gap-2 p-4 md:p-6 border border-gray-500/40 hover:bg-gray-600/20 cursor-pointer"
                                >
                                    <div className="flex-shrink-0 pb-2 md:pb-4">{feature.icon}</div>
                                    <div className="flex flex-col gap-y-1 md:gap-y-2">
                                        <h3 className="text-white text-lg">{feature.title}</h3>
                                        <p className="text-gray-400 text-[15px] md:text-base">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-20 font-switzer text-md">
                            <div className="cursor-default h-[500px] border-[1px] border-gray-500/40 p-2">
                                <div className="font-gambarino bg-cover h-full w-full text-2xl font-semibold md:font-normal p-4 flex items-start text-center" style={{ backgroundImage: `url(/06.webp)` }}>
                                    Study together, even if you're miles apart.
                                </div>
                            </div>
                            <div className="cursor-default h-[500px] border-[1px] border-gray-500/40 p-2">
                                <div className="font-gambarino bg-cover h-full w-full text-2xl font-semibold md:font-normal p-4 flex items-center text-center" style={{ backgroundImage: `url(/07.webp)` }}>
                                    Map out memories together, before you even pack.
                                </div>
                            </div>
                            <div className="cursor-default h-[500px] border-[1px] border-gray-500/40 p-2">
                                <div className="font-gambarino bg-cover h-full w-full text-2xl font-semibold md:font-normal p-4 flex items-end text-center" style={{ backgroundImage: `url(/04.webp)` }}>
                                    Stream the screen, Scream in the chat.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>


            {/* Testimonial */}
            <AnimatedSection>
                <div id="testimonials" className="w-full
                px-[8px]
                md:px-[50px]
                lg:px-[120px]
                ">
                    <div className="w-full border-l-[1px] border-r-[1px] border-b-[1px] p-4 border-gray-500/40">
                        <div className="h-full w-full flex items-center justify-between gap-x-10">
                            <div className="flex-1 h-full flex flex-col py-16">
                                <div className="flex flex-col gap-y-2 pb-6">
                                    <div className="font-gambarino text-3xl">Testimonials</div>
                                    <div className="text-lg md:text-xl text-gray-300">Voices from our Space community</div>
                                </div>
                                <div className="flex-1 w-full flex items-center">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-switzer text-sm md:text-md">
                                        {review.map((e, idx) => (
                                            <div
                                                key={idx}
                                                className="flex flex-col gap-2 p-3 md:p-4 border border-gray-500/40 cursor-default"
                                            >
                                                <div className="flex flex-col gap-y-8 md:gap-y-4">

                                                    <p className="text-gray-400 text-[15px] md:text-base">{e.description}</p>
                                                    <div className="text-white text-sm md:text-base flex justify-between">
                                                        <div>{e.name}</div>
                                                        <div className="flex gap-x-1 md:gap-x-2 items-center">
                                                            <svg className="h-4 md:h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#FFD43B" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" /></svg>
                                                            <div className="">3 / 5</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="h-[90%] hidden lg:block">
                                <Image src={testimonial} alt="testimonial" width={250} height={250} />
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>


            <AnimatedSection>
                <div className="w-full
            px-[8px]
            md:px-[50px]
            lg:px-[120px]
            ">
                    <div className="h-[600px] w-full border-l-[1px] border-r-[1px] border-b-[1px] p-4 border-gray-500/40">
                        <div className="h-full w-full bg-cover flex items-center" style={{ backgroundImage: `url(./message.jpg)` }}>
                            <div className="flex flex-col gap-y-6 justify-center">

                                <div className="flex flex-col gap-y-2 pb-8">
                                    <div className="text-3xl font-gambarino">Your Voice Matters</div>
                                    <div className="text-lg md:text-xl text-gray-300">Help us grow by sharing your feedback. Every word counts.</div>
                                </div>

                                <div className="w-full flex flex-col gap-y-3 px-1 md:px-0 text-[14px] text-gray-300">
                                    <input placeholder="Fullname" type="text" className="bg-black/30 focus:border-white/50 duration-20  w-full py-3 px-4 border-[1px] rounded-xl border-gray-500/40 outline-none" />
                                    <input placeholder="Email" type="text" className="bg-black/30 focus:border-white/50 duration-20 w-full py-3 px-4 border-[1px] rounded-xl border-gray-500/40 outline-none" />
                                    <textarea
                                        style={{
                                            maxHeight: '170px',
                                            overflowY: 'scroll',
                                            scrollbarWidth: 'none',
                                            msOverflowStyle: 'none',
                                            WebkitOverflowScrolling: 'touch',
                                        }}
                                        placeholder="Write your message"
                                        className="focus:border-white/50 duration-20 bg-black/30 px-4 py-3 w-full rounded-xl border-[1px] border-gray-500/40 outline-none resize-none [&::-webkit-scrollbar]:hidden"
                                        rows={5}
                                    />
                                    <div className="flex gap-x-3">
                                        {/* <ButtonP name="Send" /> */}
                                        {/* <ButtonT name="Cancel" /> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AnimatedSection>


            <AnimatedSection>
                <div id="contacts" className="w-full mb-24
                px-[8px]
                md:px-[50px]
                lg:px-[120px]
                ">
                    <div className="h-[500px] w-full flex flex-col gap-y-10 items-center justify-center border-l-[1px] border-r-[1px] border-b-[1px] p-4 border-gray-500/40">
                        <div className="flex flex-col gap-y-2 items-center justify-center">
                            <div className="text-lg text-gray-300">Designed and developed by</div>
                            <div className="text-4xl font-gambarino">Ashish Raut</div>
                        </div>

                        <div className="flex text-xl">
                            {/* GitHub */}
                            <div className="relative group">
                                <a href="" target="_blank" className="hover:bg-gray-600/40 cursor-pointer h-14 w-14 flex items-center justify-center border border-gray-400/50">
                                    G
                                </a>
                                <div className="absolute top-[70px] left-1/2 -translate-x-1/2 px-2 py-1 text-[15px] bg-black text-white rounded opacity-0 group-hover:opacity-100 transition duration-200 whitespace-nowrap">
                                    GitHub
                                </div>
                            </div>

                            {/* Email*/}
                            <div className="relative group">
                                <a href="" target="_blank" className="hover:bg-gray-600/40 cursor-pointer h-14 w-14 flex items-center justify-center border border-gray-400/50">
                                    E
                                </a>
                                <div className="absolute top-[70px] left-1/2 -translate-x-1/2 px-2 py-1 text-[15px] bg-black text-white rounded opacity-0 group-hover:opacity-100 transition duration-200 whitespace-nowrap">
                                    Email
                                </div>
                            </div>

                            {/* LinkedIn */}
                            <div className="relative group">
                                <a href="" target="_blank" className="hover:bg-gray-600/40 cursor-pointer h-14 w-14 flex items-center justify-center border border-gray-400/50">
                                    L
                                </a>
                                <div className="absolute top-[70px] left-1/2 -translate-x-1/2 px-2 py-1 text-[15px] bg-black text-white rounded opacity-0 group-hover:opacity-100 transition duration-200 whitespace-nowrap">
                                    LinkedIn
                                </div>
                            </div>

                            {/* Twitter */}
                            <div className="relative group">
                                <a href="" target="_blank" className="hover:bg-gray-600/40 cursor-pointer h-14 w-14 flex items-center justify-center border border-gray-400/50">
                                    X
                                </a>
                                <div className="absolute top-[70px] left-1/2 -translate-x-1/2 px-2 py-1 text-[15px] bg-black text-white rounded opacity-0 group-hover:opacity-100 transition duration-200 whitespace-nowrap">
                                    Twitter
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </AnimatedSection>
        </div>
    )
} 
