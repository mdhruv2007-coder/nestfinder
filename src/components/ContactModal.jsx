import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CloseIcon } from './Icons'

function ContactDialog({ property, onClose }) {
  const dialog = useRef(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const next = {}
    if (!name.trim()) next.name = 'Enter your name.'
    if (!/^\d{10}$/.test(phone.trim())) next.phone = 'Enter a 10-digit phone number.'
    setErrors(next)
    setSent(Object.keys(next).length === 0)
  }

  const input = (key) =>
    `mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 ${
      errors[key] ? 'border-red-500' : 'border-ink/15'
    }`
  const primary = 'rounded-full bg-accent px-6 py-2.5 font-semibold text-white transition hover:brightness-110'
  const initial = (property.ownerName || '?').trim().charAt(0).toUpperCase()

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="contact-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-3xl bg-cream p-0 text-ink shadow-lift backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-3 right-3 grid size-10 place-items-center rounded-full hover:bg-ink/5"
        >
          <CloseIcon className="size-5" />
        </button>

        {sent ? (
          <div role="status" className="py-4 text-center">
            <span className="relative mx-auto grid size-16 place-items-center">
              <span className="absolute inset-0 rounded-full bg-accent/30 motion-safe:animate-[ping_0.9s_ease-out_1_forwards]" />
              <span className="heart-pop relative grid size-16 place-items-center rounded-full bg-accent text-white">
                <CheckIcon className="size-8" />
              </span>
            </span>
            <h2 id="contact-title" className="mt-4 font-display text-2xl font-semibold">Request sent</h2>
            <p className="mt-2 text-ink/70">
              Thanks, {name.trim()}. Your request is recorded. This is a demo, so nothing was sent.
            </p>
            <button type="button" onClick={onClose} className={`mt-5 ${primary}`}>Close</button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 pr-8">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent/10 font-display text-xl font-semibold text-accent">
                {initial}
              </span>
              <div className="min-w-0">
                <h2 id="contact-title" className="font-display text-xl font-semibold">Contact Owner</h2>
                <p className="truncate text-sm text-ink/60">{property.ownerName}, {property.title}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
              <label className="text-sm font-semibold">
                Name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={input('name')}
                />
                {errors.name && (
                  <span id="contact-name-error" role="alert" className="mt-1 block text-sm font-normal text-red-600">
                    {errors.name}
                  </span>
                )}
              </label>
              <label className="text-sm font-semibold">
                Phone
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  autoComplete="tel-national"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  className={input('phone')}
                />
                {errors.phone && (
                  <span id="contact-phone-error" role="alert" className="mt-1 block text-sm font-normal text-red-600">
                    {errors.phone}
                  </span>
                )}
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={onClose} className="rounded-full border border-ink/15 px-5 py-2.5 font-semibold hover:bg-ink/5">
                  Cancel
                </button>
                <button type="submit" className={primary}>Send request</button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}

export default function ContactModal({ property, open, onClose }) {
  // mounted only while open, so the form starts empty each time
  return open ? <ContactDialog property={property} onClose={onClose} /> : null
}
