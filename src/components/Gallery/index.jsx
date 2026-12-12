import { useEffect, useRef, useState } from 'react'

// Swipeable screenshot gallery with a keyboard-accessible full-size viewer.
export default function Gallery({ items, source }) {
  const [open, setOpen] = useState(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open !== null && !dialog.open) dialog.showModal()
    if (open === null && dialog.open) dialog.close()
  }, [open])

  function show(i, el) {
    openerRef.current = el
    setOpen(i)
  }
  function close() {
    setOpen(null)
    openerRef.current?.focus()
  }
  function step(delta) {
    setOpen((i) => (i === null ? i : (i + delta + items.length) % items.length))
  }
  function onKey(e) {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  const current = open !== null ? items[open] : null

  return (
    <div className="gallery">
      <ul className="gallery-track" aria-label="Screenshots">
        {items.map((item, i) => (
          <li key={item.src} className="gallery-item">
            <button type="button" className="gallery-thumb" onClick={(e) => show(i, e.currentTarget)} aria-label={`Enlarge: ${item.title}`}>
              <img src={item.src} alt={`${item.title}: ${item.text}`} width="640" height="1280" loading="lazy" decoding="async" />
            </button>
            <p className="gallery-title">{item.title}</p>
            <p className="gallery-text">{item.text}</p>
          </li>
        ))}
      </ul>
      {source ? <p className="visual-caption">{source}</p> : null}

      <dialog ref={dialogRef} className="lightbox" onClose={() => setOpen(null)} onCancel={close} onKeyDown={onKey} aria-label="Screenshot viewer">
        {current ? (
          <div className="lightbox-body">
            <img src={current.src} alt={`${current.title}: ${current.text}`} />
            <p className="lightbox-caption">
              <strong>{current.title}</strong> {current.text}
            </p>
            <div className="lightbox-actions">
              <button type="button" className="button button-secondary" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="button button-secondary" onClick={() => step(1)}>Next</button>
              <button type="button" className="button button-primary" onClick={close}>Close</button>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  )
}
