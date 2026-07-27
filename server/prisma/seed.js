import prisma from '../src/lib/prisma.js'

async function main() {
  const existing = await prisma.user.findMany()
  if (existing.length === 0) {
    await prisma.user.createMany({
      data: [
        { email: 'student@example.com', password: '$2a$10$R3HqM1W4cG2YEAqlk8YfD.9V1u8dM66oZP4AxS4kzAU5g7nUFXBq.', name: 'Maya Chen', role: 'student' },
        { email: 'company@example.com', password: '$2a$10$R3HqM1W4cG2YEAqlk8YfD.9V1u8dM66oZP4AxS4kzAU5g7nUFXBq.', name: 'Ava Solutions', role: 'company' },
        { email: 'admin@example.com', password: '$2a$10$R3HqM1W4cG2YEAqlk8YfD.9V1u8dM66oZP4AxS4kzAU5g7nUFXBq.', name: 'Jordan Lee', role: 'admin' }
      ]
    })
  }

  const jobsCount = await prisma.job.count()
  if (jobsCount === 0) {
    await prisma.job.createMany({
      data: [
        { title: 'Frontend Developer', company: 'Northstar Labs', location: 'Remote', type: 'Full-time', salary: '$90k-$120k', description: 'Build polished user experiences for SaaS dashboards.' },
        { title: 'Product Analyst', company: 'BrightPath', location: 'New York', type: 'Hybrid', salary: '$80k-$100k', description: 'Turn product metrics into actionable delivery plans.' },
        { title: 'Data Engineer', company: 'Atlas Cloud', location: 'Austin', type: 'Contract', salary: '$70k-$95k', description: 'Support analytics and reporting pipelines.' }
      ]
    })
  }
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
