# 🚀 Guida Rapida al Deployment

## In 15 minuti il tuo tesauro sarà online! ⏱️

### Step 1: Supabase (5 min)

1. Vai su **[supabase.com](https://supabase.com)** e crea account
2. Clicca "New Project":
   - Nome: `ai-governance-thesaurus`
   - Password: [scegli una password]
   - Region: `Europe West (Frankfurt)`
3. Aspetta che il progetto sia pronto (1-2 minuti)
4. Vai in **Settings → API** e copia:
   - ✅ `Project URL`
   - ✅ `anon public key`
5. Vai in **SQL Editor**, clicca "New Query"
6. Apri il file `supabase-schema.sql`, copia tutto e incolla nell'editor
7. Clicca **Run** → Dovresti vedere "Success"

### Step 2: Configura le variabili (2 min)

1. Crea il file `.env.local` nella root del progetto
2. Copia questo contenuto e sostituisci i valori:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tuoprogettoXXXX.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=la-tua-anon-key-qui
```

### Step 3: Popola il database (3 min)

**Opzione facile: Import manuale**

1. Vai su Supabase → **Table Editor** → Seleziona tabella `terms`
2. Apri il file `core_terms.json`
3. Per ogni termine:
   - Clicca "Insert row"
   - Copia i dati dal JSON
   - Clicca "Save"

Ripeti per tutti i 22 termini (o fai i primi 5-10 per iniziare)

### Step 4: Testa in locale (2 min)

```bash
# Installa dipendenze
npm install

# Avvia il server
npm run dev
```

Apri **http://localhost:3000** - Dovresti vedere il tesauro funzionante!

### Step 5: Deploy su Vercel (3 min)

1. Vai su **[vercel.com](https://vercel.com)** e crea account
2. Clicca "Add New..." → "Project"
3. Importa il tuo progetto:
   - Se su GitHub: seleziona il repository
   - Altrimenti: usa Vercel CLI (vedi sotto)

**Via CLI (alternativa)**:
```bash
# Installa Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Quando chiede le env variables, inserisci:
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY

# Deploy production
vercel --prod
```

✅ **Fatto!** Il tuo tesauro è online su `https://xxx.vercel.app`

---

## 🎨 Personalizzazioni Rapide

### Cambia colori (in `app/globals.css`)

```css
:root {
  --primary-color: #1e3a8a;     /* Blu scuro */
  --secondary-color: #3b82f6;   /* Blu chiaro */
  --accent-color: #10b981;      /* Verde */
}
```

### Cambia titolo (in `app/layout.js`)

```javascript
export const metadata = {
  title: 'Il Mio Tesauro IA',
  description: 'Descrizione personalizzata...'
}
```

### Aggiorna info autore (in `app/about/page.js`)

Cerca la sezione "Autore" e aggiorna i tuoi dati.

---

## ❓ Problemi?

### "Non vedo i termini"
→ Controlla che `.env.local` abbia le credenziali corrette  
→ Verifica in Supabase che la tabella `terms` contenga dati

### "Errore 500"
→ Controlla i log di Vercel  
→ Verifica che le env variables siano impostate anche su Vercel

### "Database connection failed"
→ Verifica che il progetto Supabase sia attivo  
→ Controlla che l'URL sia corretto (deve iniziare con https://)

---

## 📧 Bisogno di aiuto?

Contattami: [tuo-email@università.it]

**Buon lavoro con la tua tesi! 🎓**
