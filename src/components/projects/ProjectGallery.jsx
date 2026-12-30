import { useRef, useState } from 'react'
import { Expand, X } from 'lucide-react'

export default function ProjectGallery({ shots }) {
  const [index, select] = useState(0)
  const dialog = useRef(null)
  const shot = shots[index]
  function move(delta) {
    select(i => (i + delta + shots.length) % shots.length)
  }

  return (
    <figure className="min-w-0 space-y-3">
      <button type="button" onClick={() => dialog.current.showModal()}
        className="relative block w-full rounded-xl overflow-hidden border border-white/15 cursor-zoom-in"
        aria-label="Enlarge screenshot">
        <img src={shot.src} alt={shot.caption} className="w-full aspect-video object-contain bg-black/40" />
        <Expand size={34} className="absolute top-3 right-3 bg-black/80 rounded-md p-2 text-white" />
      </button>
      <figcaption className="text-sm text-[#d6c7b4]" aria-live="polite">
        <span className="text-[#d89b52] font-mono mr-3">{index + 1} / {shots.length}</span>{shot.caption}
      </figcaption>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {shots.map((image, i) => (
          <button key={image.src} type="button" aria-pressed={index === i}
            onClick={() => select(i)} className="shrink-0 w-24 rounded-md border-2 border-transparent opacity-65 aria-pressed:border-[#d89b52] aria-pressed:opacity-100 hover:opacity-100">
            <img loading="lazy" className="w-full rounded aspect-video object-cover" src={image.src} alt={image.caption} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Screenshot viewer"
        onClick={e => { if (e.target === dialog.current) dialog.current.close() }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
        className="m-auto w-[94vw] max-w-6xl bg-[#1c1612] text-[#f5ead9] rounded-xl p-4 backdrop:bg-black/85">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span>{shot.caption}</span>
          <button aria-label="Close screenshot" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <img src={shot.src} alt={shot.caption} className="w-full max-h-[70vh] object-contain" />
        <div className="mt-3 flex justify-between text-[#e7b875]">
          <button onClick={() => move(-1)}>← Previous</button>
          <button onClick={() => move(1)}>Next →</button>
        </div>
      </dialog>
    </figure>
  )
}
