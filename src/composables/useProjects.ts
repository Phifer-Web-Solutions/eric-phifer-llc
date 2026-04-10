import { ref, onMounted } from 'vue'
import { sanityClient } from '@/lib/sanity'

export interface Project {
  _id: string
  name: string
  slug: { current: string }
  category: string
  filter: string
  role: string
  collaborator?: string
  description: string
  stack: string[]
  url?: string
  image?: { asset: { _ref: string; url: string }; crop?: Record<string, number>; hotspot?: Record<string, number> }
  featured: boolean
  comingSoon: boolean
  order: number
}

const QUERY = `*[_type == "project"] | order(order asc) {
  _id, name, slug, category, filter, role, collaborator, description,
  stack, url, featured, comingSoon, order,
  image { ..., asset-> { _id, url } }
}`

export function useProjects() {
  const projects = ref<Project[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  onMounted(async () => {
    try {
      projects.value = await sanityClient.fetch<Project[]>(QUERY)
    } catch (e) {
      error.value = 'Failed to load projects'
      console.error(e)
    } finally {
      loading.value = false
    }
  })

  return { projects, loading, error }
}
