import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
    title: "Space",
    description: "Realtime chats reimagined.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link rel="stylesheet" href="https://api.fontshare.com/css?f[]=switzer@300&f[]=gambarino@400&display=swap"></link>
            </head>

            <body className="overflow-x-hidden">
                {children}
            </body>

        </html>
    )
}
