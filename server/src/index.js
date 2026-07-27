import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import jobsRoutes from './routes/jobs.js'

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'CareerConnect Pro API' })
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' })
})

app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobsRoutes)

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
