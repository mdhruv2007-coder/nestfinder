import { useEffect, useRef, useState } from 'react'
import { CloseIcon } from './Icons'

function Slide({ src, alt }) {
  const [failed, setFailed] = useState(!src)
  if (failed) {
    return (
      <div className="grid h-64 w-full max-w-lg place-items-center rounded-2xl bg-gray-200 text-sm font-semibold text-ink/60">
        Photo unavailable
      </div>
    )
  }
  return <img src={src} alt={alt} onError={() => setFailed(true)} className="max-h-full max-w-full rounded-xl object-contain" />
}

// fullscreen photo viewer: arrow keys change photo, Esc closes (native dialog)
export default function Lightbox({ images, index, title, onIndexChange, onClose }) {
  const dialog = useRef(null)
  const total = images.length

  useEffect(() => {
    const el = dialog.current
    const root = document.documentElement
    if (!el.open) el.showModal()
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = ''
      if (el.open) el.close()
    }
  }, [])

  const go = (step) => onIndexChange((index + step + total) % total)

  function handleKeyDown(e) {
    if (total < 2) return
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  const nav =
    'absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-3xl leading-none text-white backdrop-blur transition hover:bg-white/30'

  return (
    <dialog
      ref={dialog}
      aria-label={`${title} photos`}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none flex-col bg-ink/95 p-0 text-white backdrop:bg-ink open:flex"
    >
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-sm font-semibold" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button
          type="button"
          aria-label="Close photo viewer"
          onClick={onClose}
          className="grid size-11 place-items-center rounded-full bg-white/15 transition hover:bg-white/30"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <div
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20"
      >
        {total > 1 && (
          <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={`${nav} left-3 sm:left-5`}>
            <span aria-hidden="true">‹</span>
          </button>
        )}
        <Slide key={images[index]} src={images[index]} alt={`${title}, photo ${index + 1} of ${total}`} />
        {total > 1 && (
          <button type="button" aria-label="Next photo" onClick={() => go(1)} className={`${nav} right-3 sm:right-5`}>
            <span aria-hidden="true">›</span>
          </button>
        )}
      </div>
    </dialog>
  )
}
