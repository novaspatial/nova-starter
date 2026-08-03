'use client'

import dynamic from 'next/dynamic'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { GridPattern } from '@/components/ui/GridPattern'

const VideoBackground = dynamic(
  () =>
    import('@/components/ui/VideoBackground').then((mod) => ({
      default: mod.VideoBackground,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="mx-4 mt-2 mb-4 overflow-hidden rounded-4xl">
        <div className="aspect-[2.4/1] animate-pulse bg-media-skeleton" />
      </div>
    ),
  },
)

export function RootLayout({
  children,
  videoSrc,
  videoPoster,
  hideFooter = false,
}: {
  children: React.ReactNode
  videoSrc?: string
  videoPoster?: string
  hideFooter?: boolean
}) {
  return (
    <>
      <Navbar />

      {videoSrc && (
        <div className="bg-canvas">
          <VideoBackground src={videoSrc} poster={videoPoster} />
        </div>
      )}

      <div className="relative flex flex-auto overflow-hidden bg-canvas">
        <div className="relative isolate flex w-full flex-col">
          <GridPattern
            className="absolute inset-x-0 -top-14 -z-10 h-[1000px] w-full mask-[linear-gradient(to_bottom_left,white_40%,transparent_50%)] fill-mesh-fill stroke-mesh-stroke"
            yOffset={-96}
            interactive
          />

          <main className="w-full flex-auto">{children}</main>

          {!hideFooter && <Footer />}
        </div>
      </div>
    </>
  )
}
