import { Playfair_Display, Inter, Caveat, Kalam } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--sans", display: "swap" });
const brush = Kalam({ subsets: ["devanagari", "latin"], weight: ["400", "700"], variable: "--brush", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--hand", display: "swap" });

export const metadata = {
  title: "Aditya Kumar Mishra — AI Developer & Python Software Engineer",
  description:
    "Interactive book-style portfolio of Aditya Kumar Mishra: GenAI, RAG, LangChain, LangGraph, FastAPI, Python.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${hand.variable} ${brush.variable}`}><Script id="strip-ext-attrs" strategy="beforeInteractive">{`(function(){var A=["bis_skin_checked","bis_register","__processed_2cf415a3-8f4d-4f23-9591-96db501660e1__"];function c(n){if(n&&n.removeAttribute){for(var i=0;i<A.length;i++)n.removeAttribute(A[i]);}}function sweep(r){c(r);if(r.querySelectorAll){var l=r.querySelectorAll("[bis_skin_checked],[bis_register]");for(var i=0;i<l.length;i++)c(l[i]);}}sweep(document.documentElement);new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==="attributes")c(m.target);else for(var j=0;j<m.addedNodes.length;j++)if(m.addedNodes[j].nodeType===1)sweep(m.addedNodes[j]);}}).observe(document.documentElement,{attributes:true,childList:true,subtree:true,attributeFilter:["bis_skin_checked","bis_register"]});})();`}</Script>
        {children}</body>
    </html>
  );
}
