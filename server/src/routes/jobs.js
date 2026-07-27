import express from 'express'
import prisma from '../lib/prisma.js'

const router = express.Router()

router.get('/', async (_req, res) => {
  try {
    const jobs = await prisma.job.findMany({ orderBy: { createdAt: 'desc' } })
    return res.json(jobs)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch jobs', error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { title, company, location, type, salary, description } = req.body
    if (!title || !company || !location || !type || !salary || !description) {
      return res.status(400).json({ message: 'All job fields are required' })
    }

    const job = await prisma.job.create({
      data: { title, company, location, type, salary, description }
    })

    return res.status(201).json(job)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create job', error: error.message })
  }
})

export default router
