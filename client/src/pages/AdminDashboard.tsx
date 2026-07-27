const adminStats = [
  { label: 'Active users', value: '1,240' },
  { label: 'Pending reviews', value: '18' },
  { label: 'Reported issues', value: '6' }
]

function AdminDashboard() {
  return (
    <section className="dashboard-section">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Admin dashboard</p>
          <h2>Platform operations overview</h2>
        </div>
        <a className="primary-btn" href="/admin/reports">Review reports</a>
      </div>

      <div className="stat-grid">
        {adminStats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AdminDashboard
