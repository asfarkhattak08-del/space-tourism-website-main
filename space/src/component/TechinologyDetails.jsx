export function TechinologyDetails({label, title, desc}) {
  return (
    <>
      <div className="tech-panel" >
        <p className="tech-label">{label}</p>
        <h3 className="tech-title">{title}</h3>
        <p className="tech-desc">{desc}</p>
      </div>
    </>
  )
}