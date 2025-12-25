import './globals.css'
import { Inter } from 'next/font/google'
import { SettingsProvider } from './context/SettingsContext' // Импорт

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'VimeWorld Capsule',
  description: 'Генератор итогов',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <SettingsProvider>
          {children}
        </SettingsProvider>
      </body>
    </html>
  )
}
