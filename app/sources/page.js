'use client'

export default function Sources() {
  const sources = [
    {
      category: "Normativa Europea",
      items: [
        {
          title: "Regolamento (UE) 2024/1689 - AI Act",
          description: "Regolamento che stabilisce regole armonizzate sull'intelligenza artificiale",
          jurisdiction: "Unione Europea",
          date: "13 giugno 2024",
          url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
          status: "In vigore dal 1 agosto 2024"
        },
        {
          title: "Framework Convention on Artificial Intelligence",
          description: "Convenzione quadro del Consiglio d'Europa su intelligenza artificiale, diritti umani, democrazia e stato di diritto",
          jurisdiction: "Consiglio d'Europa",
          date: "2024",
          url: "https://www.coe.int/en/web/artificial-intelligence/convention",
          status: "Aperta alla firma"
        },
        {
          title: "GPAI Code of Practice",
          description: "Codice di condotta per fornitori di modelli di IA per finalità generali",
          jurisdiction: "Unione Europea",
          date: "2024-2025",
          url: "https://digital-strategy.ec.europa.eu/en/policies/ai-code-practice",
          status: "In sviluppo"
        }
      ]
    },
    {
      category: "Normativa Italiana",
      items: [
        {
          title: "Legge n. 132/2025",
          description: "Disposizioni in materia di intelligenza artificiale",
          jurisdiction: "Italia",
          date: "2025",
          url: "#",
          status: "Riferimento ipotetico per la tesi"
        },
        {
          title: "Linee guida AgID sull'IA",
          description: "Indicazioni per l'utilizzo dell'intelligenza artificiale nella Pubblica Amministrazione",
          jurisdiction: "Italia",
          date: "2024-2025",
          url: "https://www.agid.gov.it",
          status: "In sviluppo"
        }
      ]
    },
    {
      category: "Standard Tecnici",
      items: [
        {
          title: "ISO/IEC 22989:2022",
          description: "Information technology — Artificial intelligence — Artificial intelligence concepts and terminology",
          jurisdiction: "Internazionale",
          date: "2022",
          url: "https://www.iso.org/standard/74296.html",
          status: "Pubblicato"
        },
        {
          title: "ISO/IEC 23894:2023",
          description: "Information technology — Artificial intelligence — Guidance on risk management",
          jurisdiction: "Internazionale",
          date: "2023",
          url: "https://www.iso.org/standard/77304.html",
          status: "Pubblicato"
        },
        {
          title: "ISO/IEC 42001:2023",
          description: "Information technology — Artificial intelligence — Management system",
          jurisdiction: "Internazionale",
          date: "2023",
          url: "https://www.iso.org/standard/81230.html",
          status: "Pubblicato"
        },
        {
          title: "ISO 25964",
          description: "Information and documentation — Thesauri and interoperability with other vocabularies",
          jurisdiction: "Internazionale",
          date: "2011-2013",
          url: "https://www.iso.org/standard/53657.html",
          status: "Standard di riferimento per la struttura del tesauro"
        }
      ]
    }
  ]

  return (
    <div className="container">
      <div className="term-detail">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Fonti Normative</h1>
        
        <p style={{ fontSize: '1.125rem', marginBottom: '2rem', color: 'var(--text-light)' }}>
          Il tesauro è costruito mediante estrazione sistematica di terminologia dalle seguenti fonti 
          normative e tecniche, garantendo accuratezza e tracciabilità di ogni definizione.
        </p>

        {sources.map((category, idx) => (
          <div key={idx} className="detail-section">
            <h2>{category.category}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {category.items.map((source, sidx) => (
                <div key={sidx} className="source-item">
                  <div className="source-title">{source.title}</div>
                  <p style={{ marginTop: '0.5rem', lineHeight: '1.6' }}>
                    {source.description}
                  </p>
                  <div className="source-meta" style={{ marginTop: '0.75rem' }}>
                    <div><strong>Giurisdizione:</strong> {source.jurisdiction}</div>
                    <div><strong>Data:</strong> {source.date}</div>
                    <div><strong>Status:</strong> {source.status}</div>
                    {source.url !== "#" && (
                      <div style={{ marginTop: '0.5rem' }}>
                        <a 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}
                        >
                          Vai alla fonte →
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="detail-section" style={{ 
          backgroundColor: 'var(--bg-secondary)', 
          padding: '1.5rem', 
          borderRadius: '8px',
          marginTop: '2rem'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Metodologia di estrazione</h3>
          <p style={{ lineHeight: '1.8' }}>
            La terminologia è stata estratta mediante analisi sistematica degli articoli definitori 
            (es. Art. 3 AI Act), degli allegati tecnici e dei considerando. Ogni termine è stato validato 
            confrontando le definizioni tra le diverse fonti per garantire coerenza e completezza.
            Le relazioni semantiche (BT/NT/RT) sono state costruite analizzando il sistema delle fonti 
            e la struttura concettuale emergente dalla normativa.
          </p>
        </div>

        <div className="detail-section">
          <h3>Aggiornamenti</h3>
          <p>
            Le fonti normative sull'IA sono in rapida evoluzione. Questo tesauro sarà aggiornato 
            periodicamente per riflettere:
          </p>
          <ul style={{ marginTop: '0.5rem', marginLeft: '1.5rem', lineHeight: '1.8' }}>
            <li>Nuove disposizioni normative</li>
            <li>Linee guida e interpretazioni ufficiali</li>
            <li>Standard tecnici aggiornati</li>
            <li>Giurisprudenza rilevante</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
