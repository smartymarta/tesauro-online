from supabase import create_client

url = "https://wjwlnvkkqpklivapszgi.supabase.co"
key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indqd2xudmtrcXBrbGl2YXBzemdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxOTU3MjMsImV4cCI6MjA5Mzc3MTcyM30.Yt1D6_QhuNxPQdLXXqaJOv4PeBVje7zoDkHdYBGwERc"

supabase = create_client(url, key)

sources = supabase.table('sources').select('id').execute().data
terms = supabase.table('terms').select('id, term_it, source_reference').execute().data

print(f"Trovate {len(sources)} fonti e {len(terms)} termini")

for term in terms:
    ref = term.get('source_reference', '')
    sid = None
    
    if 'AI Act' in ref or '2024/1689' in ref: sid = sources[0]['id']
    elif 'CoE' in ref or 'Framework' in ref: sid = sources[1]['id']
    elif '23894' in ref: sid = sources[2]['id']
    elif '22989' in ref: sid = sources[3]['id']
    elif '11621' in ref: sid = sources[4]['id']
    
    if sid:
        try:
            supabase.table('term_sources').insert({'term_id': term['id'], 'source_id': sid}).execute()
            print(f"✓ {term['term_it']}")
        except:
            pass

print("✅ Fatto!")
