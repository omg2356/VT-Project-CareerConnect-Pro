const studentStats = [
  { label: 'Applications', value: '24' },
  { label: 'Saved jobs', value: '12' },
  { label: 'Profile strength', value: '92%' }
]

function StudentDashboard() {
  return (
    <section className="dashboard-section">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Student dashboard</p>
          <h2>Welcome back, Maya</h2>
        </div>
        <a className="primary-btn" href="/jobs">Browse jobs</a>
      </div>

      <div className="stat-grid">
        {studentStats.map((stat) => (
          <article key={stat.label} className="stat-card">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default StudentDashboard
