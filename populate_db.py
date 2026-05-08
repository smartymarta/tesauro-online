"""
Script per popolare il database del tesauro con termini core sulla governance IA
Basato su: AI Act, ISO 22989, Framework Convention CoE, GPAI Code, L. 132/2025, AgID
"""

import json

# Termini core estratti dalle fonti
CORE_TERMS = [
    {
        "term_it": "Sistema di intelligenza artificiale",
        "term_en": "AI System",
        "acronym": "AI",
        "category": "Tipologie di sistemi IA",
        "definition_it": "Sistema basato su macchina progettato per operare con vari livelli di autonomia e che può mostrare adattabilità dopo la distribuzione, e che, per obiettivi espliciti o impliciti, inferisce, dall'input ricevuto, come generare output quali previsioni, contenuti, raccomandazioni o decisioni che possono influenzare ambienti fisici o virtuali.",
        "definition_en": "A machine-based system that is designed to operate with varying levels of autonomy and that may exhibit adaptiveness after deployment, and that, for explicit or implicit objectives, infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments.",
        "scope_note_it": "Definizione centrale del Regolamento AI Act. La definizione è tecnologicamente neutrale e si concentra sugli effetti del sistema piuttosto che sulle tecniche utilizzate.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 1"
    },
    {
        "term_it": "IA generativa",
        "term_en": "Generative AI",
        "acronym": "GenAI",
        "category": "Tipologie di sistemi IA",
        "definition_it": "Sistema di intelligenza artificiale capace di generare contenuti (testi, immagini, audio, video, codice) sulla base di input forniti, spesso utilizzando modelli di fondazione addestrati su grandi quantità di dati.",
        "definition_en": "Artificial intelligence system capable of generating content (texts, images, audio, video, code) based on provided inputs, often using foundation models trained on large amounts of data.",
        "scope_note_it": "Categoria di sistemi IA che include Large Language Models (LLM), modelli di diffusione per immagini, e altri modelli generativi. Rilevante per gli obblighi di trasparenza dell'AI Act.",
        "source_jurisdiction": "EU",
        "source_reference": "AI Act (contesto generale)",
        "source_article": "Art. 52 (obblighi di trasparenza)"
    },
    {
        "term_it": "IA agentica",
        "term_en": "Agentic AI",
        "acronym": None,
        "category": "Tipologie di sistemi IA",
        "definition_it": "Sistema di intelligenza artificiale progettato per agire autonomamente per raggiungere obiettivi specifici, prendendo decisioni e compiendo azioni in ambienti complessi con supervisione umana limitata o assente.",
        "definition_en": "Artificial intelligence system designed to act autonomously to achieve specific goals, making decisions and taking actions in complex environments with limited or no human supervision.",
        "scope_note_it": "Concetto emergente caratterizzato da elevata autonomia operativa. Solleva questioni specifiche di governance relative alla supervisione umana (art. 14 AI Act) e alla responsabilità.",
        "source_jurisdiction": "International",
        "source_reference": "Letteratura tecnica e normativa emergente",
        "source_article": "N/A"
    },
    {
        "term_it": "Modello di IA per finalità generali",
        "term_en": "General-Purpose AI Model",
        "acronym": "GPAI",
        "category": "Tipologie di sistemi IA",
        "definition_it": "Modello di IA che, anche quando addestrato con grande quantità di dati mediante auto-supervisione su larga scala, mostra una generalità significativa ed è capace di svolgere in modo competente un'ampia gamma di compiti distinti, indipendentemente dalla modalità con cui il modello è immesso sul mercato, e può essere integrato in una varietà di sistemi a valle.",
        "definition_en": "An AI model, including where such an AI model is trained with a large amount of data using self-supervision at scale, that displays significant generality and is capable of competently performing a wide range of distinct tasks regardless of the way the model is placed on the market and that can be integrated into a variety of downstream systems.",
        "scope_note_it": "Categoria chiave introdotta dall'AI Act. Include modelli linguistici di grandi dimensioni (LLM) e modelli multimodali. Soggetti a obblighi specifici se presentano rischio sistemico.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 63"
    },
    {
        "term_it": "Fornitore",
        "term_en": "Provider",
        "acronym": None,
        "category": "Attori e ruoli",
        "definition_it": "Persona fisica o giuridica, autorità pubblica, agenzia o altro organismo che sviluppa un sistema di IA o un modello di IA per finalità generali o che fa sviluppare un sistema di IA o un modello di IA per finalità generali e lo immette sul mercato o lo mette in servizio con il proprio nome o marchio, a titolo oneroso o gratuito.",
        "definition_en": "A natural or legal person, public authority, agency or other body that develops an AI system or a general-purpose AI model or that has an AI system or a general-purpose AI model developed and places it on the market or puts the AI system into service under its own name or trademark, whether for payment or free of charge.",
        "scope_note_it": "Ruolo centrale nell'AI Act con responsabilità primarie di conformità. Il fornitore ha obblighi specifici per sistemi ad alto rischio (Titolo III, Capo 2).",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 3"
    },
    {
        "term_it": "Deployer",
        "term_en": "Deployer",
        "acronym": None,
        "category": "Attori e ruoli",
        "definition_it": "Persona fisica o giuridica, autorità pubblica, agenzia o altro organismo che utilizza un sistema di IA sotto la propria autorità, ad eccezione dei casi in cui il sistema di IA è utilizzato nel corso di un'attività personale non professionale.",
        "definition_en": "A natural or legal person, public authority, agency or other body using an AI system under its authority except where the AI system is used in the course of a personal non-professional activity.",
        "scope_note_it": "Utilizzatore finale del sistema IA. Ha obblighi specifici per sistemi ad alto rischio (Art. 26 AI Act), tra cui supervisione umana e monitoraggio dell'uso.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 4"
    },
    {
        "term_it": "Sistema di IA ad alto rischio",
        "term_en": "High-Risk AI System",
        "acronym": None,
        "category": "Classificazione del rischio",
        "definition_it": "Sistema di IA elencato nell'Allegato III o che costituisce un elemento di sicurezza di un prodotto disciplinato dalla legislazione di armonizzazione dell'Unione elencata nell'Allegato I.",
        "definition_en": "AI system listed in Annex III or which constitutes a safety component of a product covered by the Union harmonisation legislation listed in Annex I.",
        "scope_note_it": "Categoria soggetta ai requisiti più stringenti dell'AI Act. Include sistemi usati in infrastrutture critiche, istruzione, occupazione, gestione migrazione, giustizia, e forze dell'ordine.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 6"
    },
    {
        "term_it": "Rischio sistemico",
        "term_en": "Systemic Risk",
        "acronym": None,
        "category": "Classificazione del rischio",
        "definition_it": "Rischio specifico per modelli di IA per finalità generali con capacità ad alto impatto, valutato principalmente sulla base di capacità tecniche e potenziale di impatto su scala dell'Unione.",
        "definition_en": "Specific risk for general-purpose AI models with high-impact capabilities, assessed primarily based on technical capabilities and potential for Union-wide impact.",
        "scope_note_it": "I modelli GPAI con rischio sistemico sono soggetti a obblighi rafforzati (Art. 55). Valutazione basata su FLOP o altri criteri (Allegato XIII).",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 51, Art. 55"
    },
    {
        "term_it": "Pratiche di IA vietate",
        "term_en": "Prohibited AI Practices",
        "acronym": None,
        "category": "Requisiti normativi",
        "definition_it": "Sistemi di IA e usi considerati inaccettabili perché violano diritti fondamentali o valori dell'Unione, quindi vietati tout court dall'AI Act.",
        "definition_en": "AI systems and uses considered unacceptable because they violate fundamental rights or Union values, thus prohibited outright by the AI Act.",
        "scope_note_it": "Include manipolazione subliminale, sfruttamento vulnerabilità, punteggio sociale, identificazione biometrica in tempo reale da parte delle forze dell'ordine (con eccezioni limitate).",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 5"
    },
    {
        "term_it": "Supervisione umana",
        "term_en": "Human Oversight",
        "acronym": None,
        "category": "Requisiti normativi",
        "definition_it": "Misure che consentono a persone fisiche cui è affidato il funzionamento del sistema di IA di comprenderne le capacità e i limiti, monitorarne il funzionamento e intervenire, anche mediante disattivazione.",
        "definition_en": "Measures enabling natural persons to whom the operation of the AI system is entrusted to understand its capabilities and limitations, monitor its operation, and intervene, including by deactivation.",
        "scope_note_it": "Requisito obbligatorio per sistemi ad alto rischio (Art. 14). Include human-in-the-loop, human-on-the-loop, e human-in-command a seconda del contesto.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 14"
    },
    {
        "term_it": "Trasparenza",
        "term_en": "Transparency",
        "acronym": None,
        "category": "Requisiti normativi",
        "definition_it": "Obbligo di garantire che gli utenti finali siano informati quando interagiscono con un sistema di IA o quando contenuti sono stati generati o manipolati da IA.",
        "definition_en": "Obligation to ensure that end users are informed when interacting with an AI system or when content has been generated or manipulated by AI.",
        "scope_note_it": "Obblighi specifici per sistemi generativi (Art. 52): disclosure di contenuti sintetici, watermarking, e documentazione tecnica. Principio trasversale a tutto l'AI Act.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 13, Art. 52"
    },
    {
        "term_it": "Valutazione di conformità",
        "term_en": "Conformity Assessment",
        "acronym": None,
        "category": "Processi di governance",
        "definition_it": "Processo di dimostrazione dell'adempimento dei requisiti di cui al Capo III, Sezione 2, relativi a un sistema di IA ad alto rischio.",
        "definition_en": "Process of demonstrating whether the requirements set out in Chapter III, Section 2 relating to a high-risk AI system have been fulfilled.",
        "scope_note_it": "Può essere effettuata tramite controllo interno (Allegato VI) o valutazione da parte di organismi notificati (Allegato VII). Richiesta prima dell'immissione sul mercato.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 21; Art. 43"
    },
    {
        "term_it": "Sandbox normativo per l'IA",
        "term_en": "AI Regulatory Sandbox",
        "acronym": None,
        "category": "Processi di governance",
        "definition_it": "Contesto controllato istituito da un'autorità competente che offre ai fornitori o ai potenziali fornitori di sistemi di IA la possibilità di sviluppare, addestrare, validare e testare, se del caso in condizioni reali, un sistema di IA innovativo.",
        "definition_en": "Controlled framework set up by a competent authority which offers providers or prospective providers of AI systems the possibility to develop, train, validate and test, where appropriate in real-world conditions, an innovative AI system.",
        "scope_note_it": "Strumento per favorire l'innovazione responsabile (Art. 57-60). Permette testing sotto supervisione normativa con salvaguardie specifiche. Limitato nel tempo e soggetto a piano concordato.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 47; Art. 57"
    },
    {
        "term_it": "Alfabetizzazione in materia di IA",
        "term_en": "AI Literacy",
        "acronym": None,
        "category": "Capacità e competenze",
        "definition_it": "Competenze, conoscenze e comprensione che permettono a fornitori, deployer e persone interessate, tenuto conto dei rispettivi diritti e obblighi nel contesto del Regolamento, di effettuare un uso informato dei sistemi di IA e di acquisire consapevolezza delle opportunità e dei rischi dell'IA e dei possibili danni che può causare.",
        "definition_en": "Skills, knowledge and understanding that allow providers, deployers and affected persons, taking into account their respective rights and obligations in the context of this Regulation, to make an informed deployment of AI systems, as well as to gain awareness about the opportunities and risks of AI and possible harm it can cause.",
        "scope_note_it": "Obbligo per fornitori e deployer di garantire un livello sufficiente di alfabetizzazione IA al proprio personale (Art. 4). Elemento chiave per governance efficace.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 56; Art. 4"
    },
    {
        "term_it": "AI Office",
        "term_en": "AI Office",
        "acronym": None,
        "category": "Attori e ruoli",
        "definition_it": "Funzione della Commissione europea che contribuisce all'attuazione, al monitoraggio e alla vigilanza dei sistemi di IA, dei modelli di IA per finalità generali e della governance dell'IA.",
        "definition_en": "The Commission's function of contributing to the implementation, monitoring and supervision of AI systems and general-purpose AI models, and AI governance.",
        "scope_note_it": "Istituito con Decisione della Commissione del 24 gennaio 2024. Coordina l'applicazione dell'AI Act a livello UE, in particolare per GPAI e rischio sistemico.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 47; Art. 64"
    },
    {
        "term_it": "Comitato europeo per l'intelligenza artificiale",
        "term_en": "European Artificial Intelligence Board",
        "acronym": "AI Board",
        "category": "Attori e ruoli",
        "definition_it": "Organo istituito per facilitare l'applicazione armonizzata del Regolamento AI, composto da rappresentanti degli Stati membri e della Commissione.",
        "definition_en": "Body established to facilitate the smooth, effective and harmonised implementation of this Regulation, composed of representatives of Member States and the Commission.",
        "scope_note_it": "Fornisce consulenza e assistenza tecnica alla Commissione e agli Stati membri (Art. 66). Contribuisce all'uniformità di interpretazione ed esecuzione.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 65, Art. 66"
    },
    {
        "term_it": "Gestione del rischio",
        "term_en": "Risk Management",
        "acronym": None,
        "category": "Processi di governance",
        "definition_it": "Processo continuo e iterativo pianificato e attuato durante l'intero ciclo di vita del sistema di IA ad alto rischio, comprendente identificazione e analisi dei rischi noti e ragionevolmente prevedibili, stima e valutazione dei rischi, e misure di gestione del rischio.",
        "definition_en": "Continuous iterative process planned and run throughout the entire lifecycle of a high-risk AI system, comprising the identification and analysis of known and reasonably foreseeable risks, estimation and evaluation of risks, and risk management measures.",
        "scope_note_it": "Sistema di gestione del rischio è requisito obbligatorio per sistemi ad alto rischio (Art. 9). Deve essere documentato e aggiornato regolarmente.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 9"
    },
    {
        "term_it": "Downstream provider",
        "term_en": "Downstream Provider",
        "acronym": None,
        "category": "Attori e ruoli",
        "definition_it": "Fornitore di un sistema di IA, incluso un sistema di IA per finalità generali, che integra un modello di IA, indipendentemente dal fatto che il modello di IA sia fornito da loro stessi (integrazione verticale) o da altra entità sulla base di relazioni contrattuali.",
        "definition_en": "Provider of an AI system, including a general-purpose AI system, which integrates an AI model, regardless of whether the AI model is provided by themselves and vertically integrated or provided by another entity based on contractual relations.",
        "scope_note_it": "Concetto rilevante nella catena del valore dell'IA. Il downstream provider ha obblighi specifici verso gli utilizzatori finali e può avere responsabilità condivise con fornitori di modelli upstream.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 68"
    },
    {
        "term_it": "Documentazione tecnica",
        "term_en": "Technical Documentation",
        "acronym": None,
        "category": "Requisiti normativi",
        "definition_it": "Documentazione completa che dimostra che il sistema di IA ad alto rischio è conforme ai requisiti del Regolamento, contenente informazioni dettagliate su progettazione, sviluppo, addestramento, testing e prestazioni del sistema.",
        "definition_en": "Comprehensive documentation demonstrating that the high-risk AI system is in conformity with the requirements of this Regulation, containing detailed information on design, development, training, testing and performance of the system.",
        "scope_note_it": "Obbligatoria per sistemi ad alto rischio (Art. 11, Allegato IV). Deve essere conservata per 10 anni e messa a disposizione delle autorità su richiesta.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 11; Allegato IV"
    },
    {
        "term_it": "Monitoraggio post-commercializzazione",
        "term_en": "Post-Market Monitoring",
        "acronym": "PMM",
        "category": "Processi di governance",
        "definition_it": "Attività svolte dai fornitori di sistemi di IA per raccogliere e riesaminare l'esperienza acquisita dall'uso dei sistemi di IA che immettono sul mercato o mettono in servizio, al fine di identificare la necessità di applicare immediatamente eventuali azioni correttive o preventive necessarie.",
        "definition_en": "All activities carried out by providers of AI systems to collect and review experience gained from the use of AI systems they place on the market or put into service for the purpose of identifying any need to immediately apply any necessary corrective or preventive actions.",
        "scope_note_it": "Obbligatorio per sistemi ad alto rischio (Art. 72). Deve essere pianificato e documentato. Include raccolta dati sull'uso reale e analisi degli incidenti.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 25; Art. 72"
    },
    {
        "term_it": "Incidente grave",
        "term_en": "Serious Incident",
        "acronym": None,
        "category": "Gestione dei rischi",
        "definition_it": "Incidente o malfunzionamento di un sistema di IA che conduce direttamente o indirettamente alla morte di una persona o a gravi danni alla salute di una persona, oppure a una grave e irreversibile perturbazione della gestione o del funzionamento di infrastrutture critiche.",
        "definition_en": "Incident or malfunctioning of an AI system that directly or indirectly leads to the death of a person or serious harm to a person's health, or a serious and irreversible disruption of the management or operation of critical infrastructure.",
        "scope_note_it": "Deve essere notificato alle autorità di vigilanza del mercato entro 15 giorni (Art. 73). Trigger per azioni correttive obbligatorie da parte del fornitore.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 49; Art. 73"
    },
    {
        "term_it": "Marcatura CE",
        "term_en": "CE Marking",
        "acronym": "CE",
        "category": "Conformità",
        "definition_it": "Marcatura mediante la quale un fornitore indica che un sistema di IA è conforme ai requisiti di cui al Titolo III, Capo 2 e ad altri atti legislativi dell'Unione applicabili che ne prevedono l'apposizione.",
        "definition_en": "Marking by which a provider indicates that an AI system is in conformity with the requirements set out in Title III, Chapter 2 and other applicable Union legislation harmonising the conditions for the marketing of products providing for its affixing.",
        "scope_note_it": "Obbligatoria per sistemi ad alto rischio (Art. 48). Precede l'immissione sul mercato. Basata su valutazione di conformità completata.",
        "source_jurisdiction": "EU",
        "source_reference": "Regolamento UE 2024/1689 (AI Act)",
        "source_article": "Art. 3, par. 24; Art. 48"
    }
]

# Salva in formato JSON per import facile
with open('/home/claude/ai-governance-thesaurus/core_terms.json', 'w', encoding='utf-8') as f:
    json.dump(CORE_TERMS, f, ensure_ascii=False, indent=2)

print(f"✅ Creati {len(CORE_TERMS)} termini core")
print("📁 Salvati in: /home/claude/ai-governance-thesaurus/core_terms.json")
print("\nTermini creati:")
for i, term in enumerate(CORE_TERMS, 1):
    print(f"{i}. {term['term_it']} ({term['term_en']})")
