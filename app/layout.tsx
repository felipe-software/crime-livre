import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"

import { Inter } from "next/font/google"
import "mapbox-gl/dist/mapbox-gl.css"

import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
    title: "Mapa do crime no Brasil",
    description: "Crimes no Brasil, do estado até a rua, só com dados públicos."
}

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" }

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="pt-BR" className={inter.variable}>
            <body className="font-sans antialiased">{children}</body>
        </html>
    )
}
