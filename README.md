# 🧠 Tesauro Governance IA | AI Governance Thesaurus

**Dizionario tesauro sulla governance dell'intelligenza artificiale**  
Progetto di Tesi di Dottorato | 2026

[![ISO 25964](https://img.shields.io/badge/Standard-ISO%2025964-blue)](https://www.iso.org/standard/53657.html)
[![AI Act](https://img.shields.io/badge/Source-EU%20AI%20Act-green)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)

## 📋 Descrizione

Tesauro strutturato secondo lo standard ISO 25964 per l'organizzazione della conoscenza nel campo della governance dell'intelligenza artificiale. Include terminologia estratta sistematicamente dalle principali fonti normative europee e italiane, con particolare attenzione a IA generativa e IA agentica.

### Caratteristiche principali

- ✅ **Conforme a ISO 25964** - Standard internazionale per tesauri
- 🌐 **Bilingue** - Italiano e Inglese
- 📚 **Fonti documentate** - Ogni termine con riferimenti normativi precisi
- 🔄 **Relazioni semantiche** - Broader/Narrower/Related Terms (BT/NT/RT)
- 🔍 **Ricerca avanzata** - Full-text e filtri per categoria
- 🤝 **Collaborativo** - Piattaforma per espansione futura

## 🏗️ Architettura Tecnica

### Stack Tecnologico

- **Frontend**: Next.js 14 (App Router) + React 19
- **Database**: Supabase (PostgreSQL)
- **Hosting**: Vercel (frontend gratuito)
- **Backend**: Supabase (tier gratuito fino a 500MB)

### Schema Database

Il database è strutturato in 5 tabelle principali:

```
terms                  // Termini del tesauro
├── term_it           // Termine in italiano (PT)
├── term_en           // Termine in inglese
├── definition_it     // Definizione italiana
├── category          // Categoria
└── ...

sources               // Fonti normative
├── title            // Titolo della fonte
├── reference_code   // Codice (es: Reg. UE 2024/1689)
└── ...

term_sources         // Collegamento termini-fonti (many-to-many)

term_relationships   // Relazioni semantiche (BT/NT/RT/UF)

term_variants        // Varianti e sinonimi
```

## 🚀 Deployment - Guida Passo Passo

### Step 1: Setup Supabase (5 minuti)

1. Vai su [supabase.com](https://supabase.com)
2. Crea un account gratuito
3. Crea un nuovo progetto:
   - Nome progetto: `ai-governance-thesaurus`
   - Database Password: [scegli una password sicura]
   - Region: `Europe West (Frankfurt)` per GDPR compliance

4. **Copia le credenziali**:
   - Vai in `Settings` → `API`
   - Copia `Project URL` (es: `https://xxxxx.supabase.co`)
   - Copia `anon public` key

5. **Crea il database**:
   - Vai in `SQL Editor`
   - Copia tutto il contenuto del file `supabase-schema.sql`
   - Incolla nell'editor e clicca "Run"
   - ✅ Dovresti vedere "Success. No rows returned"

### Step 2: Setup Vercel (5 minuti)

1. Vai su [vercel.com](https://vercel.com)
2. Crea un account gratuito (puoi usare GitHub)
3. Installa Vercel CLI:
   ```bash
   npm install -g vercel
   ```

4. Nel terminale, dalla cartella del progetto:
   ```bash
   vercel login
   ```

### Step 3: Configurazione Ambiente

1. Crea il file `.env.local` nella root del progetto:
   ```bash
   cp .env.local.example .env.local
   ```

2. Modifica `.env.local` con le tue credenziali Supabase:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://tuoprogettoXXXX.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=la-tua-anon-key-qui
   ```

### Step 4: Popolamento Database (2 minuti)

Il file `core_terms.json` contiene 22 termini iniziali estratti dall'AI Act.

**Opzione A: Import manuale via Supabase**
1. Vai su Supabase → Table Editor → `terms`
2. Clicca "Insert row"
3. Copia i dati da `core_terms.json`

**Opzione B: Script automatico** (raccomandato)
```bash
# Installa dipendenze Python
pip install supabase-py python-dotenv

# Esegui script di import
python scripts/import_terms.py
```

### Step 5: Deploy su Vercel

```bash
# Dalla root del progetto
vercel

# Segui il wizard:
# - Link to existing project? No
# - Project name? ai-governance-thesaurus
# - Directory? ./
# - Override settings? No

# Aggiungi le variabili d'ambiente:
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Deploy production
vercel --prod
```

✅ Il tuo tesauro sarà live su `https://ai-governance-thesaurus.vercel.app`

## 💻 Sviluppo Locale

```bash
# Installa dipendenze
npm install

# Avvia server di sviluppo
npm run dev

# Apri browser
open http://localhost:3000
```

## 📊 Struttura dei Termini (ISO 25964)

Ogni termine segue questo schema:

```javascript
{
  // Identificazione
  term_it: "Sistema di intelligenza artificiale",
  term_en: "AI System",
  acronym: "AI",
  
  // Categorizzazione
  category: "Tipologie di sistemi IA",
  subcategory: null,
  
  // Definizioni
  definition_it: "...",
  definition_en: "...",
  scope_note_it: "...",
  
  // Fonti
  sources: [
    {
      title: "AI Act",
      reference: "Art. 3, par. 1",
      url: "..."
    }
  ],
  
  // Relazioni semantiche
  relationships: {
    BT: [],  // Broader Terms (più ampi)
    NT: [],  // Narrower Terms (più ristretti)
    RT: [],  // Related Terms (correlati)
    UF: []   // Use For (usato per)
  }
}
```

## 🔧 Espansione del Tesauro

### Aggiungere nuovi termini

1. **Via interfaccia Supabase** (più semplice):
   - Table Editor → `terms` → Insert row
   
2. **Via script Python**:
   ```python
   from supabase import create_client
   
   supabase = create_client(url, key)
   
   nuovo_termine = {
       "term_it": "...",
       "term_en": "...",
       # ...
   }
   
   supabase.table('terms').insert(nuovo_termine).execute()
   ```

### Aggiungere relazioni semantiche

```sql
-- Esempio: "IA generativa" è NT (narrower) di "Sistema IA"
INSERT INTO term_relationships (term_id, related_term_id, relationship_type)
VALUES (
  (SELECT id FROM terms WHERE term_it = 'Sistema di intelligenza artificiale'),
  (SELECT id FROM terms WHERE term_it = 'IA generativa'),
  'NT'
);
```

## 📁 Struttura del Progetto

```
ai-governance-thesaurus/
├── app/
│   ├── layout.js              # Layout principale
│   ├── page.js                # Homepage con ricerca
│   ├── globals.css            # Stili globali
│   ├── about/
│   │   └── page.js           # Pagina "Info"
│   ├── sources/
│   │   └── page.js           # Pagina "Fonti"
│   └── terms/[id]/
│       └── page.js           # Dettaglio termine
├── lib/
│   └── supabase.js           # Client Supabase
├── public/                   # Asset statici
├── supabase-schema.sql       # Schema database
├── core_terms.json           # 22 termini iniziali
├── populate_db.py            # Script generazione termini
├── package.json
└── README.md                 # Questo file
```

## 🎯 Roadmap

### Fase 1 (Completata) ✅
- [x] Infrastruttura tecnica
- [x] Schema database ISO 25964
- [x] Interfaccia web responsive
- [x] 22 termini core dall'AI Act
- [x] Ricerca e filtri

### Fase 2 (In corso) 🔄
- [ ] Espansione a 50-70 termini prioritari
- [ ] Completamento relazioni semantiche
- [ ] Integrazione fonti ISO 22989
- [ ] Integrazione Framework CoE
- [ ] Terminologia GPAI Code of Practice

### Fase 3 (Futuro) 📅
- [ ] Normativa italiana (L. 132/2025, AgID)
- [ ] Export in formato SKOS/RDF
- [ ] API REST pubblica
- [ ] Sistema di contributi collaborativi
- [ ] Allineamento con EuroVoc/IATE

## 📚 Fonti

### Normativa Europea
- **AI Act** (Reg. UE 2024/1689)
- **Framework Convention CoE 2024**
- **GPAI Code of Practice**

### Standard Tecnici
- **ISO 22989:2022** - AI concepts and terminology
- **ISO 23894:2023** - AI Risk Management
- **ISO 42001:2023** - AI Management System
- **ISO 25964** - Thesauri standard

### Normativa Italiana
- **Legge 132/2025** - Disposizioni in materia di IA
- **Linee guida AgID**

## 📝 Citazione

Per citare questo tesauro:

```
[Autore]. (2026). Tesauro sulla Governance dell'Intelligenza Artificiale. 
Tesi di Dottorato. https://ai-governance-thesaurus.vercel.app
```

## 🤝 Contributi

Il tesauro è aperto a contributi accademici. Per suggerimenti:

1. Segnala issue su GitHub
2. Contatta: [email@università.it]
3. Proponi modifiche via Pull Request

## 📄 Licenza

Progetto di ricerca accademica - Licenza da definire

## 🆘 Supporto

### Problemi comuni

**Database non popolato?**
```bash
# Verifica connessione
npm run dev
# Apri http://localhost:3000
# Se vedi errori nella console, controlla .env.local
```

**Deploy fallito?**
```bash
# Pulisci e riprova
vercel --force
```

**Termini non visibili?**
```sql
-- Verifica in Supabase SQL Editor:
SELECT COUNT(*) FROM terms;
-- Dovrebbe ritornare almeno 22
```

### Contatti

📧 Email: [email@università.it]  
🌐 Website: [url-pubblicazione]  
💬 Issues: GitHub repository

---

**Versione**: 1.0.0-beta  
**Ultimo aggiornamento**: Maggio 2026  
**Status**: Beta pubblica
