import './globals.css'

export const metadata = {
  title: 'Achim Naidu - MP Visakhapatnam',
  description: 'Member of Parliament representing Visakhapatnam. Building the future through sustainable development and inclusive governance.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
