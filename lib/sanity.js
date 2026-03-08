import sanityClient from '@sanity/client'

const projectId = process.env.SANITY_PROJECT_ID || ''
const dataset = process.env.SANITY_DATASET || 'production'

export const client = projectId ? sanityClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: true,
}) : null

export const writeClient = projectId && process.env.SANITY_WRITE_TOKEN ? sanityClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
}) : null
