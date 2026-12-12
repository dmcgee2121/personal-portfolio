import Reveal from '../Reveal/index.jsx'
import { lifecycle } from '../../data/products.js'

export default function Lifecycle() {
  return (
    <ol className="lifecycle">
      {lifecycle.map((item, i) => (
        <Reveal as="li" key={item.step} className="lifecycle-item" delay={i * 70}>
          <span className="lifecycle-step">{item.step}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}
