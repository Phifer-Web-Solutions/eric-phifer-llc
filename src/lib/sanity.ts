import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_SANITY_DATASET ?? 'production',
  useCdn: !import.meta.env.DEV,
  apiVersion: '2024-01-01',
})

export function urlFor(source: { asset?: { url?: string } } | null | undefined): string {
  return source?.asset?.url ?? ''
}
