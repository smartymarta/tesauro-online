-- Schema per Tesauro Governance IA
-- Da eseguire nell'editor SQL di Supabase

-- Tabella principale dei termini
CREATE TABLE terms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Termine principale
  term_it TEXT NOT NULL UNIQUE,
  term_en TEXT NOT NULL,
  acronym TEXT,
  
  -- Definizione e contesto
  definition_it TEXT NOT NULL,
  definition_en TEXT,
  scope_note_it TEXT,
  scope_note_en TEXT,
  
  -- Categorizzazione
  category TEXT NOT NULL,
  subcategory TEXT,
  
  -- Metadata
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'reviewed', 'published')),
  contributors TEXT[]
);

-- Tabella delle fonti normative
CREATE TABLE sources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Identificazione fonte
  source_type TEXT NOT NULL CHECK (source_type IN ('regulation', 'law', 'standard', 'guideline', 'other')),
  title TEXT NOT NULL,
  title_en TEXT,
  
  -- Riferimenti
  jurisdiction TEXT, -- 'EU', 'IT', 'International'
  reference_code TEXT, -- es: 'Reg. UE 2024/1689', 'ISO 22989:2022'
  article TEXT, -- articolo o sezione specifica
  url TEXT,
  
  -- Date
  publication_date DATE,
  effective_date DATE
);

-- Tabella relazioni termine-fonte (molti a molti)
CREATE TABLE term_sources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  term_id UUID REFERENCES terms(id) ON DELETE CASCADE,
  source_id UUID REFERENCES sources(id) ON DELETE CASCADE,
  
  -- Dettagli citazione
  specific_reference TEXT, -- es: "Art. 3, comma 1"
  quote_text TEXT,
  
  UNIQUE(term_id, source_id)
);

-- Tabella relazioni semantiche tra termini (ISO 25964)
CREATE TABLE term_relationships (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  term_id UUID REFERENCES terms(id) ON DELETE CASCADE,
  related_term_id UUID REFERENCES terms(id) ON DELETE CASCADE,
  
  -- Tipo di relazione secondo ISO 25964
  relationship_type TEXT NOT NULL CHECK (
    relationship_type IN ('BT', 'NT', 'RT', 'UF', 'USE')
  ),
  
  -- Note sulla relazione
  notes TEXT,
  
  UNIQUE(term_id, related_term_id, relationship_type)
);

-- Tabella varianti e sinonimi
CREATE TABLE term_variants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  term_id UUID REFERENCES terms(id) ON DELETE CASCADE,
  variant TEXT NOT NULL,
  variant_type TEXT CHECK (variant_type IN ('synonym', 'acronym', 'abbreviation', 'deprecated')),
  language TEXT DEFAULT 'it'
);

-- Indici per performance
CREATE INDEX idx_terms_category ON terms(category);
CREATE INDEX idx_terms_status ON terms(status);
CREATE INDEX idx_terms_it ON terms(term_it);
CREATE INDEX idx_terms_en ON terms(term_en);
CREATE INDEX idx_sources_type ON sources(source_type);
CREATE INDEX idx_sources_jurisdiction ON sources(jurisdiction);
CREATE INDEX idx_relationships_type ON term_relationships(relationship_type);

-- Funzione per aggiornare timestamp automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger per updated_at
CREATE TRIGGER update_terms_updated_at BEFORE UPDATE ON terms
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Abilita Row Level Security (RLS)
ALTER TABLE terms ENABLE ROW LEVEL SECURITY;
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE term_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE term_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE term_variants ENABLE ROW LEVEL SECURITY;

-- Policy per lettura pubblica
CREATE POLICY "Lettura pubblica terms" ON terms FOR SELECT USING (true);
CREATE POLICY "Lettura pubblica sources" ON sources FOR SELECT USING (true);
CREATE POLICY "Lettura pubblica term_sources" ON term_sources FOR SELECT USING (true);
CREATE POLICY "Lettura pubblica term_relationships" ON term_relationships FOR SELECT USING (true);
CREATE POLICY "Lettura pubblica term_variants" ON term_variants FOR SELECT USING (true);

-- Policy per scrittura (solo autenticati - da personalizzare)
CREATE POLICY "Scrittura autenticati terms" ON terms FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Scrittura autenticati sources" ON sources FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Scrittura autenticati term_sources" ON term_sources FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Scrittura autenticati term_relationships" ON term_relationships FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Scrittura autenticati term_variants" ON term_variants FOR ALL USING (auth.role() = 'authenticated');
