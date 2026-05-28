export default function SkillCard({ category, icon, title, description }) {
  return (
    <article className="card skill-card">
      <div className="skill-card-header">
        <p className="skill-icon" aria-hidden="true">
          {icon || '*'}
        </p>
        <p className="skill-category">{category}</p>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
