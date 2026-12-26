import { useState } from 'react'
import { site } from '../../data/site.js'

// Digital business card: tap to flip to the QR code, save the contact, or share the site.
export default function ContactCard() {
  const [flipped, setFlipped] = useState(false)
  const [note, setNote] = useState('')

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: site.name, text: `${site.name}, ${site.title.toLowerCase()}`, url: site.url })
        return
      }
      await navigator.clipboard.writeText(site.url)
      setNote('Link copied.')
    } catch (error) {
      // Closing the share sheet is not a problem worth reporting.
      if (error?.name !== 'AbortError') setNote(`Copy this link: ${site.url}`)
    }
  }

  return (
    <div className="bcard-wrap">
      <button
        type="button"
        className={`bcard${flipped ? ' bcard-flipped' : ''}`}
        onClick={() => setFlipped((value) => !value)}
        aria-label={flipped ? 'QR code for this website. Tap to show the front of the card.' : `${site.name}, ${site.title}. Tap to show the QR code.`}
      >
        <span className="bcard-inner">
          <span className="bcard-face bcard-front">
            <span className="bcard-mark">DM</span>
            <span className="bcard-name">{site.name}</span>
            <span className="bcard-title">{site.title}</span>
            <span className="bcard-line">Slotzy · Leftly</span>
            <span className="bcard-flip">Tap for QR code</span>
          </span>
          <span className="bcard-face bcard-back">
            <img src={site.qr} alt="" width="200" height="200" />
            <span>Scan to open this site</span>
          </span>
        </span>
      </button>

      <div className="bcard-actions">
        <a className="button button-primary" href={site.contactFile}>Save my contact</a>
        <button type="button" className="button button-secondary" onClick={share}>Share this site</button>
        <a className="button button-secondary" href={site.qrDownload} download="donavan-mcgee-qr.png">Download QR code</a>
      </div>
      <p className="bcard-note" role="status">{note}</p>
    </div>
  )
}
