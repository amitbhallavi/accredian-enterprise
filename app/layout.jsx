import './globals.css'

export const metadata = {
  title: 'Accredian Enterprise | Upskill Your Workforce',
  description: 'Partner with Accredian to deliver world-class learning experiences to your employees.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-secondary">
        {children}
      </body>
    </html>
  )
}
