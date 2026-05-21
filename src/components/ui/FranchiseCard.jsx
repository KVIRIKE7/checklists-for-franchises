import './FranchiseCard.css'

function FranchiseCard({ franchise }) {
  return (
    <div className="card">
      <div className="card-logo-wrapper">
        <img src={franchise.logo} alt={franchise.name} className="card-logo" />
      </div>

      <div className="card-body">
        <h2 className="card-title">{franchise.name}</h2>
        <p className="card-description">{franchise.description}</p>
      </div>

      <div className="card-stats" style={{ backgroundColor: franchise.color }}>
        {franchise.stats.map((stat, index) => (
          <div key={index} className="card-stat">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FranchiseCard