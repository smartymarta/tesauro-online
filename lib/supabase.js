import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Funzioni helper per il tesauro
export async function getTerms(filters = {}) {
  let query = supabase
    .from('terms')
    .select(`
      *,
      term_sources (
        sources (*)
      ),
      term_relationships!term_id (
        relationship_type,
        related_term:related_term_id (
          id,
          term_it,
          term_en
        )
      ),
      term_variants (*)
    `)
    .order('term_it')

  if (filters.category) {
    query = query.eq('category', filters.category)
  }

  if (filters.search) {
    query = query.or(`term_it.ilike.%${filters.search}%,term_en.ilike.%${filters.search}%,definition_it.ilike.%${filters.search}%`)
  }

  if (filters.status) {
    query = query.eq('status', filters.status)
  }

  const { data, error } = await query

  if (error) throw error
  return data
}

export async function getTerm(id) {
  const { data, error } = await supabase
    .from('terms')
    .select(`
      *,
      term_sources (
        sources (*)
      ),
      term_relationships!term_id (
        relationship_type,
        related_term:related_term_id (
          id,
          term_it,
          term_en
        )
      ),
      term_variants (*)
    `)
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function getSources() {
  const { data, error } = await supabase
    .from('sources')
    .select('*')
    .order('title')

  if (error) throw error
  return data
}

export async function getCategories() {
  const { data, error } = await supabase
    .from('terms')
    .select('category')
    .neq('category', null)

  if (error) throw error
  
  // Estrai categorie uniche
  const uniqueCategories = [...new Set(data.map(t => t.category))]
  return uniqueCategories.sort()
}
