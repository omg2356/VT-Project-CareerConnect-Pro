import { useEffect, useState } from 'react'

type Job = {
  id: string
  title: string
  company: string
  location: string
  type: string
  salary: string
  description: string
}

function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/jobs')
        const data = await response.json()
        setJobs(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    void loadJobs()
  }, [])

  if (loading) {
    return <p className="status-message">Loading jobs…</p>
  }

  return (
    <section className="dashboard-section">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Job board</p>
          <h2>Available opportunities</h2>
        </div>
      </div>

      <div className="info-grid">
        {jobs.map((job) => (
          <article key={job.id} className="info-card">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location} · {job.type}</p>
            <p>{job.salary}</p>
            <p>{job.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default JobsPage
