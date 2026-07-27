const highlights = [
  'Secure authentication and role-based access',
  'Resume uploads and company profile management',
  'Advanced search, filters, and application workflows',
  'Admin analytics, moderation, and notifications'
]

function LandingPage() {
  return (
    <section className="hero-section">
      <div className="hero-card">
        <p className="eyebrow">CareerConnect Pro</p>
        <h2>Build the future of hiring with a modern, scalable job platform.</h2>
        <p className="hero-copy">
          This is the foundation for a real SaaS product where students discover opportunities,
          companies manage hiring pipelines, and administrators oversee the platform with confidence.
        </p>
        <div className="hero-actions">
          <a className="primary-btn" href="/login">Get started</a>
          <a className="secondary-btn" href="/jobs">Explore jobs</a>
        </div>
      </div>

      <div className="info-grid">
        {highlights.map((item) => (
          <article key={item} className="info-card">
            <h3>Product capability</h3>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default LandingPage
