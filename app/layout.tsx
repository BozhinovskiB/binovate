import type { Metadata } from 'next';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import { Header, Footer } from '@/components/layout';
export const metadata: Metadata={title:{default:'Binovate | Business technology, engineered better',template:'%s | Binovate'},description:'Microsoft Dynamics 365, Power Platform and intelligent automation consultancy.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main id="main">{children}</main><Footer/></body></html>}
