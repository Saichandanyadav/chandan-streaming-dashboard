import './globals.css'
import Header from '../components/Header'

export const metadata = { title: 'Streaming Dashboard' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Header />
        {children}
      </body>
    </html>
  )
}