import { type Metadata } from 'next'

import { RootLayout } from '@/components/layout/RootLayout'

import { KitchenSink } from './KitchenSink'

export const metadata: Metadata = {
  title: 'Kitchen sink',
  robots: { index: false, follow: false },
}

export default function KitchenSinkPage() {
  return (
    <RootLayout>
      <KitchenSink />
    </RootLayout>
  )
}
