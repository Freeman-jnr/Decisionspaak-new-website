import { gallery, galleryLarge, galleryOrder, isFace } from '../content'
import { PhotoTile } from './lightbox'
import { CONTAINER, Reveal } from './reveal'

function sizeClass(index: number) {
  if (isFace(index)) return 'col-span-1 row-span-1'
  if (galleryLarge.includes(index)) return 'col-span-6 row-span-4'
  return 'col-span-3 row-span-3'
}

export function Gallery() {
  return (
    <section className="bg-[#FAFAF8] py-20 text-[#0D0A02] lg:py-28">
      <div className={CONTAINER}>
        <Reveal>
          <h2 className="max-w-2xl font-sans font-bold tracking-[-0.04em] text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1]">
            {gallery.title}
          </h2>
          <p className="mt-4 text-[#5C5952]">{gallery.intro}</p>
        </Reveal>

        <div className="@container mt-12">
          <div className="grid grid-flow-dense auto-rows-[calc((100cqw-2.5rem)/6)] grid-cols-6 gap-2 sm:auto-rows-[calc((100cqw-3.5rem)/8)] sm:grid-cols-8 md:auto-rows-[calc((100cqw-5.5rem)/12)] md:grid-cols-12">
            {galleryOrder.map((photoIndex, i) => (
              <Reveal
                key={photoIndex}
                y={20}
                delay={(i % 4) * 0.05}
                className={sizeClass(photoIndex)}
              >
                <PhotoTile
                  index={photoIndex}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="h-full w-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
