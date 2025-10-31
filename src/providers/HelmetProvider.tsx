import { HelmetProvider } from 'react-helmet-async'
import { ReactNode } from 'react'

export function HelmetProviderRoot({ children }: { children: ReactNode }) {
  return <HelmetProvider>{children}</HelmetProvider>
}

