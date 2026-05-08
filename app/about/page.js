export default function About() {
  return (
    <div className="container">
      <div className="term-detail">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Sul Tesauro</h1>
        
        <div className="detail-section">
          <h2>Obiettivo</h2>
          <p>
            La governance dell'intelligenza artificiale necessita di un approccio interdisciplinare e il primo scoglio è quello di una terminologia 
            condivisa e comprensibile tra informatici e giuristi. 
            Per questo nasce il dizionairio tesauro, come strumento di ricerca accademica per studiose e studiosi della governance dell'intelligenza artificiale,
            sviluppato da Marta A. Tamborini, nell'ambito del suo percorso di dottorato. L'obiettivo è fornire un sistema di organizzazione della conoscenza
            strutturato secondo gli standard ISO 25964 per facilitare la comprensione e dei concetti chiave e la loro applicazione pratica nel governo
            dell'intelligenza artificiale.
          </p>
        </div>

        <div className="detail-section">
          <h2>Metodologia</h2>
          <p>
            Con l'auspicio di trasformarlo in una versione vollaborativa, questo dizionario tesauro è stato costruito mediante estrazione terminologica sistematica dalle principali fonti normative
            e tecniche in materia di governance dell'IA:
          </p>
          <ul style={{ marginTop: '1rem', marginLeft: '1.5rem', lineHeight: '1.8' }}>
          <li><strong>Regolamento UE 2024/1689 (AI Act)</strong> - Normativa europea di riferimento per l'intelligenza artificiale</li>
          <li><strong>Framework Convention on AI (Council of Europe, 2024)</strong> - Primo trattato internazionale su IA, diritti umani, democrazia e stato di diritto</li>
          <li><strong>ISO/IEC 23894:2023</strong> - Standard internazionale sulla gestione del rischio nei sistemi di IA</li>
          <li><strong>UNI CEI EN ISO/IEC 22989:2023</strong> - Norma italiana su concetti e terminologia dell'intelligenza artificiale</li>
          <li><strong>UNI 11621-8:2026</strong> - Norma italiana sui profili professionali nell'ambito ICT e IA</li>
          </ul>
        </div>

        <div className="detail-section">
          <h2>Struttura secondo ISO 25964</h2>
          <p>
            Ogni termine è organizzato secondo lo standard internazionale per tesauri (ISO 25964), includendo:
          </p>
          <ul style={{ marginTop: '1rem', marginLeft: '1.5rem', lineHeight: '1.8' }}>
            <li><strong>Termine preferito (PT)</strong> - In italiano e inglese</li>
            <li><strong>Definizione</strong> - Basata sulle fonti normative</li>
            <li><strong>Relazioni semantiche</strong> - Broader Terms (BT), Narrower Terms (NT), Related Terms (RT), Use For (UF)</li>
            <li><strong>Scope Note</strong> - Contesto d'uso e chiarimenti</li>
            <li><strong>Fonti normative</strong> - Riferimenti precisi ad articoli e disposizioni</li>
          </ul>
        </div>

        <div className="detail-section">
          <h2>Caratteristiche</h2>
          <ul style={{ marginLeft: '1.5rem', lineHeight: '1.8' }}>
            <li>✅ Conforme a ISO 25964 (standard per tesauro)</li>
            <li>🌐 Bilingue italiano-inglese</li>
            <li>📚 Fonti normative documentate con precisione</li>
            <li>🔄 Relazioni semantiche tra concetti</li>
            <li>🔍 Ricerca full-text e filtri per categoria</li>
            <li>🤝 Piattaforma collaborativa per espansione futura</li>
          </ul>
        </div>

        <div className="detail-section">
          <h2>Autore</h2>
          <p>
            Progetto di ricerca di Marta Annamaria Tamborini, dottoranda "ILF"<br />
            Focus: Governance dell'Intelligenza Artificiale<br />
            Anno: 2026
          </p>
        </div>

        <div className="detail-section">
          <h2>Licenza e Uso</h2>
          <p>
            Questo tesauro è rilasciato per scopi di ricerca accademica. Per citazioni:
          </p>
          <p style={{ 
            backgroundColor: 'var(--bg-secondary)', 
            padding: '1rem', 
            borderRadius: '6px',
            fontFamily: 'monospace',
            fontSize: '0.875rem',
            marginTop: '0.5rem'
          }}>
            [Autore]. (2026) Marta A. Tamborini, Tesauro sulla Governance dell'IA. . 
            https://[url-pubblicazione]
          </p>
        </div>

        <div className="detail-section">
          <h2>Contatti e Contributi</h2>
          <p>
            Per segnalazioni, suggerimenti o contributi al tesauro, contattare:<br />
            📧 [email@università.it]
          </p>
          <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-light)' }}>
            <em>Versione beta - Il tesauro è in continua espansione e raffinamento</em>
          </p>
        </div>
      </div>
    </div>
  )
}
