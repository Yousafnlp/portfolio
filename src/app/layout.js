/* eslint-disable @next/next/no-sync-scripts */
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata = {
  title: "Yousaf Ijaz Munawar",
  description:
    "Full Stack Developer, AI Products | Generative AI Engineering | React 19, Next.js, TypeScript, Node.js | Open to remote",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
      </head>
      <body className={`${inter.className} ${serif.variable} bg-[#060608]`}>
        {children}
        <script src="https://unpkg.com/aos@next/dist/aos.js"></script>
        <script
          dangerouslySetInnerHTML={{ __html: "AOS.init({ once: true });" }}
        />
      </body>
    </html>
  );
}
