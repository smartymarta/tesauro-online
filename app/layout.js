import './globals.css'

export const metadata = {
  title: 'Tesauro Governance IA | AI Governance Thesaurus',
  description: "Dizionario tesauro sulla governance dell'intelligenza artificiale - Tesi di Dottorato",
  keywords: ['AI', 'governance', 'tesauro', 'AI Act', 'normativa', 'IA generativa'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>
        <nav className="navbar">
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="nav-brand">
              <h1>Tesauro della Governance dell'IA</h1>
              <p className="subtitle">AI Governance Thesaurus</p>
              <div className="nav-links">
                <a href="/">Esplora</a>
                <a href="/about">Info</a>
                <a href="/sources">Fonti</a>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <img src="/ATENEO-34.png" alt="Unimi" style={{ height: '60px' }} />
              <img src="/HH-BLU.png" alt="HumanAll" style={{ height: '60px' }} />
            </div>
          </div>
        </nav>

        <main className="main-content">
          {children}
        </main>

        <footer className="footer">
          <div className="container">
            <p>© 2026 - Marta A. Tamborini, dottoranda "ILF", Università degli Studi di Milano</p>
            <p className="footer-note">
              Conforme a ISO 25964 | Basato su AI Act (Reg UE 1689/2024), ISO 22989, Framework Convention CoE (2024), l. 132/2025
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}