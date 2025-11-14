export const metadata = {
  title: 'Hiran - Nature\'s Seed Spreader',
  description: 'Interactive exploration of deer as ecosystem engineers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
