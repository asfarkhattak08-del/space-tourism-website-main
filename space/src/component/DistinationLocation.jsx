export function DistinationLocation({id ,title ,desc ,distance ,day}) {
  return (
    <>
      <div className="dest-panel" id={`panel-${id}`}>
        <h3 className="dest-title">{title}</h3>
        <p className="dest-desc">{desc}</p>
        <div className="dest-stats">
          <div><p className="stat-label">AVG. DISTANCE</p><p className="stat-value">{distance}</p></div>
          <div><p className="stat-label">EST. TRAVEL TIME</p><p className="stat-value">{day}</p></div>
        </div>
      </div>
    </>
  )
}