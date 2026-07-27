const companyStats = [
  { label: 'Open roles', value: '8' },
  { label: 'Applications', value: '41' },
  { label: 'Response rate', value: '76%' }
]

function CompanyDashboard() {
  return (
    <section className="dashboard-section">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Company dashboard</p>
          <h2>Manage your hiring pipeline</h2>
        </div>
        <a className="primary-btn" href="/jobs/new">Post a job</a>
      </div>

      <div className="stat-grid">
        {companyStats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CompanyDashboard
