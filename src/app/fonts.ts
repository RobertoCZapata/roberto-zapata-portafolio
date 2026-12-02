import { Barlow, Barlow_Condensed, IBM_Plex_Mono } from 'next/font/google'

// Four files in total. Only the three that paint the first screen are preloaded;
// the mono face is used for small labels and can arrive late.
const display = Barlow_Condensed({ subsets: ['latin'], weight: '800', variable: '--font-display', display: 'swap' })
const body = Barlow({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-body', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: '400', variable: '--font-mono', display: 'swap', preload: false })

export const fontVariables = `${display.variable} ${body.variable} ${mono.variable}`
