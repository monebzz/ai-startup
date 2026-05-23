import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from 'sonner'
import './globals.css'

export const metadata: Metadata = {
  title: 'MailPersonify — AI Cold Email Personalizer',
  description:
    'Paste any website URL. Our AI reads it, understands it, and writes a personalized cold email that sounds like you spent an hour researching them.',
  keywords: ['cold email', 'AI email', 'email personalization', 'sales outreach', 'cold outreach'],
  openGraph: {
    title: 'MailPersonify — AI Cold Email Personalizer',
    description: 'Turn any website into a hyper-personalized cold email in seconds.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorBackground: '#111118',
          colorPrimary: '#6C63FF',
          colorText: '#F5F5F7',
          colorTextSecondary: '#A0A0B0',
          colorInputBackground: '#1A1A24',
          colorInputText: '#F5F5F7',
          borderRadius: '12px',
          fontFamily: 'Poppins, sans-serif',
        },
      }}
    >
      <html lang="en" className="dark" data-scroll-behavior="smooth">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
            rel="stylesheet"
          />
        </head>
        <body
          className="antialiased"
          style={{
            fontFamily: "'Poppins', sans-serif",
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
          }}
        >
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#111118',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#F5F5F7',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '14px',
                borderRadius: '12px',
              },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  )
}
