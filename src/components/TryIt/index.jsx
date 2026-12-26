import Reveal from '../Reveal/index.jsx'
import BookingDemo from '../BookingDemo/index.jsx'
import PaycheckDemo from '../PaycheckDemo/index.jsx'

const demos = {
  slotzy: {
    title: 'Book like a Slotzy client',
    text: 'Pick a service, a day and a time. Then switch sides to see it land on the shop’s calendar.',
    Demo: BookingDemo,
  },
  leftly: {
    title: 'Plan a paycheck like Leftly',
    text: 'Change the paycheck, tap bills on and off, or add your own. The answer updates as you go.',
    Demo: PaycheckDemo,
  },
}

// Small working samples of what each product does. With no `only`, shows both.
export default function TryIt({ only }) {
  const slugs = only ? [only] : ['slotzy', 'leftly']
  return (
    <>
      <div className={`try-grid${only ? ' try-grid-single' : ''}`}>
        {slugs.map((slug, i) => {
          const { title, text, Demo } = demos[slug]
          return (
            <Reveal key={slug} className="try-item" delay={i * 90}>
              <h3>{title}</h3>
              <p>{text}</p>
              <Demo />
            </Reveal>
          )
        })}
      </div>
      <p className="visual-caption try-note">
        {only ? 'A mini version made for this portfolio, not the product itself.' : 'Mini versions made for this portfolio, not the products themselves.'}{' '}
        Nothing you enter is saved or sent.
      </p>
    </>
  )
}
