'use client'

import { useState, useEffect } from 'react'
import { getTerm } from '../../../lib/supabase'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function TermDetail() {
  const params = useParams()
  const [term, setTerm] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      loadTerm()
    }
  }, [params.id])

  async function loadTerm() {
    try {
      const data = await getTerm(params.id)
      setTerm(data)
    } catch (error) {
      console.error('Errore caricamento termine:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Caricamento...</div>
      </div>
    )
  }

  if (!term) {
    return (
      <div className="container">
        <div className="empty-state">
          <h3>Termine non trovato</h3>
          <Link href="/">Torna alla home</Link>
        </div>
      </div>
    )
  }

  // Raggruppa relazioni per tipo
  const relationsByType = {
    BT: [], // Broader Terms (Termini più ampi)
    NT: [], // Narrower Terms (Termini più ristretti)
    RT: [], // Related Terms (Termini correlati)
    UF: [], // Use For (Usato per)
  }

  term.term_relationships?.forEach(rel => {
    if (relationsByType[rel.relationship_type]) {
      relationsByType[rel.relationship_type].push(rel)
    }
  })

  const relationLabels = {
    BT: 'Termini più ampi (BT)',
    NT: 'Termini più ristretti (NT)',
    RT: 'Termini correlati (RT)',
    UF: 'Usato per (UF)',
  }

  return (
    <div className="container term-detail">
      <Link href="/" style={{ color: 'var(--secondary-color)', marginBottom: '1rem', display: 'inline-block' }}>
        ← Torna all'elenco
      </Link>

      {/* Header */}
      <div className="detail-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>
              {term.term_it}
            </h1>
            {term.acronym && (
              <span className="tag" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                {term.acronym}
              </span>
            )}
          </div>
          <span className="term-category" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
            {term.category}
          </span>
        </div>
        
        <p style={{ fontSize: '1.125rem', fontStyle: 'italic', color: 'var(--text-light)' }}>
          {term.term_en}
        </p>
      </div>

      {/* Definizione */}
      <div className="detail-section">
        <h2>Definizione</h2>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>{term.definition_it}</p>
        
        {term.definition_en && (
          <>
            <h3 style={{ marginTop: '1rem', fontSize: '1rem', color: 'var(--text-light)' }}>English definition</h3>
            <p style={{ fontSize: '1rem', lineHeight: '1.8', color: 'var(--text-light)' }}>{term.definition_en}</p>
          </>
        )}
      </div>

      {/* Scope Note */}
      {term.scope_note_it && (
        <div className="detail-section">
          <h2>Nota di campo (Scope Note)</h2>
          <p style={{ fontSize: '1rem', lineHeight: '1.8', backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: '6px' }}>
            {term.scope_note_it}
          </p>
        </div>
      )}

      {/* Varianti e sinonimi */}
      {term.term_variants?.length > 0 && (
        <div className="detail-section">
          <h2>Varianti e sinonimi</h2>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {term.term_variants.map(variant => (
              <span key={variant.id} className="tag" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                {variant.variant} ({variant.variant_type})
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Relazioni semantiche */}
      {Object.values(relationsByType).some(arr => arr.length > 0) && (
        <div className="detail-section">
          <h2>Relazioni semantiche (ISO 25964)</h2>
          <div className="relationships">
            {Object.entries(relationsByType).map(([type, rels]) => {
              if (rels.length === 0) return null
              
              return (
                <div key={type} className="relationship-group">
                  <h3>{relationLabels[type]}</h3>
                  <ul className="relationship-list">
                    {rels.map(rel => (
                      <li key={rel.id}>
                        <Link href={`/terms/${rel.related_term.id}`}>
                          {rel.related_term.term_it}
                        </Link>
                        {rel.related_term.term_en && (
                          <span style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginLeft: '0.5rem' }}>
                            ({rel.related_term.term_en})
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Fonti normative */}
      {term.term_sources?.length > 0 && (
        <div className="detail-section">
          <h2>Fonti normative</h2>
          <ul className="source-list">
            {term.term_sources.map(ts => {
              const source = ts.sources
              return (
                <li key={ts.id} className="source-item">
                  <div className="source-title">
                    {source.title}
                    {source.reference_code && (
                      <span style={{ marginLeft: '0.5rem', color: 'var(--text-light)' }}>
                        ({source.reference_code})
                      </span>
                    )}
                  </div>
                  <div className="source-meta">
                    {source.jurisdiction && `Giurisdizione: ${source.jurisdiction}`}
                    {ts.specific_reference && ` | ${ts.specific_reference}`}
                  </div>
                  {source.url && (
                    <a 
                      href={source.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.875rem', color: 'var(--secondary-color)' }}
                    >
                      Vai alla fonte →
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* Metadata */}
      <div className="detail-section" style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
        <p>
          Creato: {new Date(term.created_at).toLocaleDateString('it-IT')} | 
          Aggiornato: {new Date(term.updated_at).toLocaleDateString('it-IT')} | 
          Status: {term.status}
        </p>
      </div>
    </div>
  )
}
