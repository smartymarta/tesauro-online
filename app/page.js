'use client'

import { useState, useEffect } from 'react'
import { getTerms, getCategories } from '../lib/supabase'
import Link from 'next/link'

export default function Home() {
  const [terms, setTerms] = useState([])
  const [filteredTerms, setFilteredTerms] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Filtri
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    filterTerms()
  }, [searchQuery, selectedCategory, terms])

  async function loadData() {
    try {
      const [termsData, categoriesData] = await Promise.all([
        getTerms(),
        getCategories()
      ])
      setTerms(termsData)
      setFilteredTerms(termsData)
      setCategories(categoriesData)
    } catch (error) {
      console.error('Errore caricamento dati:', error)
    } finally {
      setLoading(false)
    }
  }

  function filterTerms() {
    let filtered = terms

    // Filtra per categoria
    if (selectedCategory) {
      filtered = filtered.filter(t => t.category === selectedCategory)
    }

    // Filtra per ricerca testuale
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(t => 
        t.term_it?.toLowerCase().includes(query) ||
        t.term_en?.toLowerCase().includes(query) ||
        t.definition_it?.toLowerCase().includes(query) ||
        t.acronym?.toLowerCase().includes(query)
      )
    }

    setFilteredTerms(filtered)
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <p>Caricamento tesauro...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      {/* Statistiche */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{terms.length}</div>
          <div className="stat-label">Termini totali</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{categories.length}</div>
          <div className="stat-label">Categorie</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{filteredTerms.length}</div>
          <div className="stat-label">Risultati filtrati</div>
        </div>
      </div>

      {/* Ricerca e filtri */}
      <div className="search-section">
        <div className="container">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Cerca termini, definizioni, acronimi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="filter-group">
            <select 
              className="filter-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">Tutte le categorie</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {(searchQuery || selectedCategory) && (
              <button 
                className="filter-select"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('')
                }}
                style={{ cursor: 'pointer', backgroundColor: '#fee2e2', borderColor: '#fecaca' }}
              >
                Azzera filtri
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Griglia termini */}
      {filteredTerms.length === 0 ? (
        <div className="empty-state">
          <h3>Nessun termine trovato</h3>
          <p>Prova a modificare i filtri di ricerca</p>
        </div>
      ) : (
        <div className="terms-grid">
          {filteredTerms.map(term => (
            <Link href={`/terms/${term.id}`} key={term.id} style={{ textDecoration: 'none' }}>
              <div className="term-card">
                <div className="term-header">
                  <div>
                    <h3 className="term-title">{term.term_it}</h3>
                    {term.acronym && (
                      <span className="tag" style={{ marginRight: '0.5rem' }}>
                        {term.acronym}
                      </span>
                    )}
                    <div className="term-en">{term.term_en}</div>
                  </div>
                  <span className="term-category">{term.category}</span>
                </div>
                
                <p className="term-definition">
                  {term.definition_it.length > 200 
                    ? term.definition_it.substring(0, 200) + '...' 
                    : term.definition_it}
                </p>

                {term.term_sources?.length > 0 && (
                  <div className="term-meta">
                    <span className="tag">
                      📚 {term.term_sources.length} {term.term_sources.length === 1 ? 'fonte' : 'fonti'}
                    </span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
