import localFont from "next/font/local";
import "./globals.css";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import theme from './theme'
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from "@mui/material/CssBaseline";
import NavBar from './components/navBar'
import Footer from "./components/sections/footer";
import Head from 'next/head'
import { Analytics } from "@vercel/analytics/react"
import { Metadata } from "next";
// import HeaderSocial from './components/sections/social'
import dynamic from 'next/dynamic'
 
const HeaderSocial = dynamic(() => import('./components/sections/social'), { ssr: false })


export const metadata = {
  title: "Two Paths",
  description: "Get personalised practitioner-led treatment to optimise your health and address chronic conditions, all remotely.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppRouterCacheProvider>
        {/* <meta name="viewport" content="width=device-width, initial-scale=0.1"/> */}
        <ThemeProvider theme={theme}>
        <CssBaseline />
        <Analytics/>
        <NavBar/>
        <HeaderSocial/>
        {children}
        <Footer/>
        </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
