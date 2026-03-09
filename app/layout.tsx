// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "MyApp - Beautiful Next.js App",
//   description: "A beautiful Next.js application with Tailwind CSS",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         {children}
//       </body>
//     </html>
//   );
// }












import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Fluence Demo - Just another WordPress MagikThemes Sites site',
  description: 'Book Store E-commerce Website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-US" id="parallax_scrolling">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="profile" href="http://gmpg.org/xfn/11" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans:400,300,600,700,800&subset=latin,latin-ext" />
      </head>
      <body className={`home page-template page-template-homepage page-template-homepage-php page page-id-193 wp-embed-responsive woocommerce-no-js woo-variation-swatches wvs-theme-fluence wvs-theme-child-fluence wvs-style-squared wvs-attr-behavior-blur wvs-tooltip wvs-css wvs-show-label cms-index-index cms-home-page currency-usd ${inter.className}`}>
        {children}
        <div className="menu-overlay"></div>
      </body>
    </html>
  )
}