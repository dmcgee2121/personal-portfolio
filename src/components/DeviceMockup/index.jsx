import { useState } from 'react'

// Phone frame that can cycle through several real app screens.
export function PhoneMockup({ screens, tone = 'blue', label }) {
  const [index, setIndex] = useState(0)
  const current = screens[index]

  return (
    <figure className={`phone-wrap tone-${tone}`}>
      <div className="phone">
        <span className="phone-notch" aria-hidden="true" />
        <img
          key={current.src}
          className="phone-screen"
          src={current.src}
          alt={current.alt}
          width="520"
          height={current.height || 1040}
          loading="lazy"
          decoding="async"
        />
      </div>
      {screens.length > 1 ? (
        <div className="phone-tabs" role="group" aria-label={`${label} screens`}>
          {screens.map((screen, i) => (
            <button
              key={screen.name}
              type="button"
              className={`phone-tab${i === index ? ' phone-tab-active' : ''}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {screen.name}
            </button>
          ))}
        </div>
      ) : null}
    </figure>
  )
}

export function BrowserMockup({ src, alt, url, tone = 'blue' }) {
  return (
    <figure className={`browser tone-${tone}`}>
      <div className="browser-bar" aria-hidden="true">
        <span /> <span /> <span />
        <em>{url}</em>
      </div>
      <img src={src} alt={alt} width="1100" height="646" loading="lazy" decoding="async" />
    </figure>
  )
}
