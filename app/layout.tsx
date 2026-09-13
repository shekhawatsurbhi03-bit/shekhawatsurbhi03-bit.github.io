import type { Metadata } from "next";
import "./globals.css";
import "./projects.css";
export const metadata: Metadata = {
  metadataBase:new URL("https://shekhawatsurbhi03-bit.github.io"),
  title:"Surbhi Shekhawat | Cybersecurity Portfolio",
  description:"Melbourne-based cybersecurity graduate with practical projects in vulnerability assessment, penetration testing, SOC monitoring, security risk and development.",
  openGraph:{title:"Surbhi Shekhawat | Cybersecurity Portfolio",description:"Cybersecurity graduate with practical security projects and a focus on clear outcomes.",type:"website",images:[{url:"/og.png",width:1200,height:630,alt:"Surbhi Shekhawat — Cybersecurity Portfolio"}]},
  twitter:{card:"summary_large_image",title:"Surbhi Shekhawat | Cybersecurity Portfolio",description:"Cybersecurity graduate with practical security projects.",images:["/og.png"]},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
