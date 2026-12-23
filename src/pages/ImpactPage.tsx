import { Chapters } from './impact/_components/chapters'
import { Closing } from './impact/_components/closing'
import { Gallery } from './impact/_components/gallery'
import { Hero } from './impact/_components/hero'
import { LightboxProvider } from './impact/_components/lightbox'
import { Stats } from './impact/_components/stats'

export function ImpactPage() {
  return (
    <LightboxProvider>
      <Hero />
      <Stats />
      <Chapters />
      <Gallery />
      <Closing />
    </LightboxProvider>
  )
}
