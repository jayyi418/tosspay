import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TossPay 강의 플랫폼',
  description: '최고의 온라인 강의를 만나보세요',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

