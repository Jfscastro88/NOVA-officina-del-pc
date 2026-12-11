/**
 * Giornata 5 — 12 dicembre 2026 — Intelligenza Artificiale
 *
 * Immagini segnaposto in public/images/intelligenza-artificiale/.
 * Per sostituirle, sovrascrivere il JPEG mantenendo lo stesso nome
 * (consigliato 1600×900, rapporto 16:9). I percorsi stanno in media().
 */

function media(file, label) {
  // Sostituire il file in public/images/intelligenza-artificiale/ mantenendo il nome.
  const src = `/images/intelligenza-artificiale/${file}`;
  return {
    image: src,
    placeholder: {
      id: file.replace(/\.jpg$/, ""),
      label,
      aspectRatio: "16 / 9",
      futureSrc: src,
    },
  };
}

export default {
  type: "interactive",
  meta: {
    title: "NOVA Officina del PC",
    subtitle: "Quinto incontro — Intelligenza Artificiale",
    duration: "2 ore",
    workshopTitle: "Workshop 5",
    workshopSubtitle: "Intelligenza Artificiale",
    heroTagline: "Come funziona l'AI di ogni giorno",
  },

  sections: [
    {
      id: "intro",
      type: "welcome",
      title: "Intelligenza Artificiale",
      emoji: "🤖",
      time: "10:00",
      ...media("01-introduzione.png", "Introduzione all'intelligenza artificiale"),
      tagline: "Quante volte oggi avete già utilizzato un'intelligenza artificiale senza accorgervene?",
      intro:
        "L'intelligenza artificiale è una tecnologia che permette ai computer di svolgere attività che di solito associamo all'intelligenza umana.",
      points: [
        "Riconoscimento delle immagini",
        "Traduzione automatica",
        "Assistenti vocali",
        "Generazione di testi",
        "Creazione di immagini",
        "Analisi dei dati",
      ],
      curiosity:
        "Molti di questi strumenti lavorano in sottofondo. Non serve aprire una chat per usare un'intelligenza artificiale.",
    },

    {
      id: "vita-quotidiana",
      type: "detail-cards",
      title: "AI nella vita quotidiana",
      emoji: "📱",
      time: "10:05",
      ...media("02-ai-vita-quotidiana.png", "AI nella vita quotidiana"),
      hint: "Tocca una card. L'intelligenza artificiale è in tanti oggetti di tutti i giorni.",
      rule: "Non tutta l'intelligenza artificiale è ChatGPT. Spesso lavora dentro un'app, senza una finestra di chat.",
      cards: [
        {
          id: "smartphone",
          title: "Smartphone",
          emoji: "🤳",
          summary: "Riconoscimento del volto e delle foto.",
          detail:
            "Il telefono può sbloccare lo schermo riconoscendo un volto, raggruppare le foto e migliorare uno scatto. È un uso di AI, anche se non stai scrivendo a una chat.",
          examples: ["Sblocco con il volto", "Album automatici", "Suggerimenti della tastiera"],
        },
        {
          id: "mappe",
          title: "Mappe",
          emoji: "🗺️",
          summary: "Percorsi e traffico.",
          detail:
            "App come Google Maps stimano il percorso usando dati sul traffico e schemi di spostamento. Il percorso consigliato può cambiare.",
          examples: ["Tempo di arrivo", "Strade da evitare", "Mezzi alternativi"],
        },
        {
          id: "video",
          title: "YouTube e Netflix",
          emoji: "🎬",
          summary: "Cosa guardare dopo.",
          detail:
            "I consigli non sono un elenco fisso uguale per tutti. Il sistema confronta ciò che hai guardato con ciò che guardano persone con gusti simili.",
          examples: ["Video consigliati", "Film simili", "Continua a guardare"],
        },
        {
          id: "giochi",
          title: "Videogiochi",
          emoji: "🎮",
          summary: "Comportamenti dei personaggi.",
          detail:
            "Gli avversari controllati dal computer seguono regole e, in alcuni giochi, schemi appresi. Non tutti i personaggi usano la stessa tecnica.",
          examples: ["Nemici che reagiscono", "Difficoltà adattiva"],
        },
        {
          id: "foto",
          title: "Fotocamere",
          emoji: "📷",
          summary: "Miglioramento delle immagini.",
          detail:
            "Molte fotocamere schiariscono la scena, sfocano lo sfondo o riducono il rumore. Parte di questo lavoro è fatta da modelli addestrati.",
          examples: ["Modalità ritratto", "Foto notturne", "Correzione automatica"],
        },
        {
          id: "traduttori",
          title: "Traduttori",
          emoji: "🌐",
          summary: "Da una lingua all'altra.",
          detail:
            "Un traduttore automatico propone una frase nell'altra lingua. Può sbagliare modi di dire, nomi e contesto: va riletto.",
          examples: ["Traduzione di una pagina", "Sottotitoli automatici"],
        },
        {
          id: "voce",
          title: "Assistenti vocali",
          emoji: "🎙️",
          summary: "Capire una frase detta ad alta voce.",
          detail:
            "L'assistente trasforma la voce in testo e poi prova a eseguire la richiesta. Riconoscere le parole non significa capire come una persona.",
          examples: ["Timer e sveglie", "Ricerca vocale", "Comandi in casa"],
        },
      ],
    },

    {
      id: "gerarchia",
      type: "hierarchy",
      title: "AI, Machine Learning e Deep Learning",
      emoji: "🎯",
      time: "10:11",
      ...media("03-machine-learning.png", "Schema AI, Machine Learning e Deep Learning"),
      explanation:
        "Sono tre idee una dentro l'altra. Tocca ogni livello: non sono tre nomi per la stessa cosa.",
      levels: [
        {
          id: "ai",
          short: "AI",
          title: "Intelligenza Artificiale",
          text: "È il campo generale. Comprende i sistemi capaci di svolgere compiti che di solito associamo all'intelligenza umana: riconoscere, tradurre, consigliare, generare.",
        },
        {
          id: "ml",
          short: "Machine Learning",
          title: "Machine Learning",
          text: "È un gruppo di tecniche dentro l'AI. Il computer individua schemi nei dati attraverso l'addestramento, invece di seguire solo regole scritte una per una.",
        },
        {
          id: "dl",
          short: "Deep Learning",
          title: "Deep Learning",
          text: "È una famiglia di tecniche di Machine Learning. Usa reti neurali con molti livelli per trovare schemi più complessi, per esempio in foto, audio e testi.",
        },
      ],
    },

    {
      id: "addestramento",
      type: "pipeline",
      title: "Come impara una macchina?",
      emoji: "🐱",
      time: "10:18",
      ...media("04-addestramento.png", "Come impara una macchina"),
      explanation:
        "Un modello non nasce già capace. Segui i passaggi. In basso puoi etichettare qualche esempio, come nella preparazione dei dati.",
      steps: [
        {
          id: "raccolta",
          emoji: "📥",
          title: "Raccolta dei dati",
          text: "Si raccolgono tanti esempi. Per riconoscere un gatto servono molte foto di gatti e anche foto di cani, uccelli e altri animali.",
        },
        {
          id: "preparazione",
          emoji: "🧹",
          title: "Preparazione dei dati",
          text: "Gli esempi si controllano e si etichettano: questa foto è un gatto, questa no. Dati confusi o sbagliati fanno imparare schemi sbagliati.",
        },
        {
          id: "addestramento",
          emoji: "⚙️",
          title: "Addestramento del modello",
          text: "Il modello osserva gli esempi e regola i propri parametri per riconoscere gli schemi più utili.",
        },
        {
          id: "errori",
          emoji: "🔍",
          title: "Analisi degli errori",
          text: "Poi si prova il modello su foto che non ha usato per imparare. Se scambia un cane per un gatto, quell'errore va studiato.",
        },
        {
          id: "parametri",
          emoji: "🎚️",
          title: "Modifica dei parametri",
          text: "I parametri sono i valori interni che il modello aggiusta. Cambiarli serve a sbagliare meno sugli esempi, non a 'capire' il gatto.",
        },
        {
          id: "valutazione",
          emoji: "✅",
          title: "Valutazione dei risultati",
          text: "Si misura come se la cava su esempi nuovi. Un buon risultato in prova non significa che sarà perfetto sempre.",
        },
      ],
      samplesTitle: "Prova: è un gatto?",
      sampleAsk: "Tocca",
      sampleYes: "Gatto",
      sampleNo: "Altro",
      samplesNote:
        "Il primo tocco significa gatto, il secondo altro animale. Stai etichettando gli esempi. Un modello vero ne vede tantissimi e non impara come una persona: cerca schemi, come orecchie, baffi o la forma del muso.",
      samples: [
        { id: "g1", emoji: "🐱", label: "Gatto", target: true },
        { id: "g2", emoji: "🐈", label: "Gatto", target: true },
        { id: "c1", emoji: "🐶", label: "Cane", target: false },
        { id: "r1", emoji: "🐰", label: "Coniglio", target: false },
        { id: "g3", emoji: "😺", label: "Gatto", target: true },
        { id: "u1", emoji: "🐦", label: "Uccello", target: false },
      ],
      note: "L'AI non impara come un essere umano. Non ha esperienze, intenzioni o una vera comprensione. Individua schemi statistici nei dati.",
    },

    {
      id: "reti",
      type: "neural-net",
      title: "Le reti neurali",
      emoji: "🧠",
      time: "10:26",
      ...media("05-reti-neurali.png", "Le reti neurali"),
      explanation:
        "Una rete neurale artificiale è un modello fatto di tante unità collegate. Tocca i nomi per vedere il ruolo di ognuno.",
      diagram: {
        inputs: ["Pixel", "Colori", "Forme"],
        hiddenCount: 4,
        outputs: ["Gatto", "Cane", "Altro"],
      },
      parts: [
        {
          id: "input",
          title: "Input",
          text: "L'input è ciò che entra. In una foto possono essere colori, pixel e forme semplificate. Il neurone artificiale riceve questi numeri.",
        },
        {
          id: "hidden",
          title: "Livelli nascosti",
          text: "I livelli nascosti stanno in mezzo. Ogni livello trasforma i segnali del livello precedente. Con molti livelli si parla di deep learning.",
        },
        {
          id: "output",
          title: "Output",
          text: "L'output è il risultato. In questo esempio la rete propone una classe: gatto, cane o altro. È una stima, non una certezza.",
        },
        {
          id: "weights",
          title: "Pesi",
          text: "I pesi sono numeri sulle connessioni. Dicono quanto conta un segnale rispetto a un altro. Durante l'addestramento i pesi cambiano.",
        },
        {
          id: "params",
          title: "Parametri",
          text: "I parametri sono i valori che il modello regola, soprattutto i pesi. Un modello grande ne ha moltissimi: per questo servono tanti dati e tanta memoria.",
        },
      ],
      example:
        "Esempio: entra una foto. I livelli nascosti elaborano i segnali. L'output può essere 'gatto', 'cane' o 'altro'. La rete non 'vede' come te: calcola.",
    },

    {
      id: "llm",
      type: "pipeline",
      title: "Come funziona un LLM?",
      emoji: "💬",
      time: "10:33",
      ...media("06-llm.png", "Come funziona un LLM"),
      explanation:
        "LLM significa Large Language Model: un modello linguistico di grandi dimensioni. ChatGPT è un'applicazione che usa modelli di questo tipo. Tocca il percorso.",
      steps: [
        {
          id: "domanda",
          emoji: "❓",
          title: "Domanda",
          text: "Scrivi una richiesta. Il modello usa anche il contesto: i messaggi precedenti della conversazione, entro un limite di lunghezza.",
        },
        {
          id: "token",
          emoji: "🔤",
          title: "Tokenizzazione",
          text: "Il testo viene diviso in token: pezzi di parole, parole intere o segni. Il modello lavora su questi pezzi, non sulle frasi già finite.",
        },
        {
          id: "modello",
          emoji: "🤖",
          title: "Modello AI",
          text: "Molti LLM sono basati su un'architettura chiamata Transformer. Un meccanismo, l'attenzione, dà più peso ad alcune parti del testo che ad altre.",
        },
        {
          id: "generazione",
          emoji: "✨",
          title: "Generazione",
          text: "Il modello stima quale token è più plausibile dopo quelli già prodotti. Poi ripete il passaggio, un pezzo alla volta.",
        },
        {
          id: "risposta",
          emoji: "📝",
          title: "Risposta",
          text: "I token vengono ricomposti in una risposta. Non è detto che arrivi da un archivio di frasi già pronte.",
        },
      ],
      note: "Un LLM non consulta necessariamente un database di risposte già scritte. Genera testo elaborando schemi appresi durante l'addestramento e il contesto disponibile. Può sembrare sicuro anche quando sbaglia.",
    },

    {
      id: "modelli",
      type: "detail-cards",
      title: "I modelli AI sono tutti uguali?",
      emoji: "⚖️",
      time: "10:41",
      ...media("07-modelli-ai.png", "I modelli AI non sono tutti uguali"),
      hint: "Tocca una card. Distingui l'applicazione dal modello: i nomi cambiano nel tempo.",
      rule: "Si possono confrontare velocità, ragionamento, precisione, programmazione, analisi delle immagini, generazione di contenuti e costi. Nessun modello è sempre il migliore: dipende dal compito.",
      cards: [
        {
          id: "openai",
          title: "OpenAI — ChatGPT",
          emoji: "🟢",
          summary: "ChatGPT è l'app. I modelli dietro possono cambiare.",
          detail:
            "ChatGPT è un prodotto di OpenAI. Al suo interno possono esserci modelli diversi, anche specializzati. Il nome del modello in uso non resta per forza lo stesso per anni.",
          examples: ["Conversazioni", "Testi", "Analisi di immagini, se il modello lo consente"],
        },
        {
          id: "google",
          title: "Google — Gemini",
          emoji: "🔵",
          summary: "Gemini è la famiglia di modelli e l'assistente di Google.",
          detail:
            "Google offre Gemini come assistente e come famiglia di modelli. Le versioni disponibili, i limiti e i prezzi possono cambiare.",
          examples: ["Ricerca e testi", "Immagini", "Integrazione con servizi Google"],
        },
        {
          id: "anthropic",
          title: "Anthropic — Claude",
          emoji: "🟠",
          summary: "Claude è l'assistente di Anthropic.",
          detail:
            "Claude è il nome dell'assistente e della famiglia di modelli di Anthropic. Anche qui esistono più versioni, con capacità e costi diversi.",
          examples: ["Testi lunghi", "Ragionamento", "Programmazione"],
        },
        {
          id: "microsoft",
          title: "Microsoft — Copilot",
          emoji: "🟣",
          summary: "Copilot è l'assistente. Il modello sotto può variare.",
          detail:
            "Microsoft Copilot è un assistente integrato in prodotti come Windows, il browser o gli strumenti da ufficio. Non è un solo modello fisso: il motore usato può cambiare.",
          examples: ["Aiuto in un documento", "Ricerca", "Codice, in alcuni strumenti"],
        },
        {
          id: "deepseek",
          title: "DeepSeek",
          emoji: "⚫",
          summary: "Azienda e famiglia di modelli, con un servizio di chat.",
          detail:
            "DeepSeek è un'azienda che pubblica modelli e un servizio di chat. Come gli altri, aggiorna i modelli: in classe citiamo il tipo di strumento, non una versione come se fosse definitiva.",
          examples: ["Chat", "Modelli pubblicati dall'azienda", "Compiti di testo e codice"],
        },
      ],
    },

    {
      id: "tipologie",
      type: "detail-cards",
      title: "Tipologie di modelli AI",
      emoji: "🧩",
      time: "10:47",
      ...media("08-tipologie-modelli.png", "Tipologie di modelli AI"),
      hint: "Tocca una categoria. Uno stesso servizio può combinare più tipi di modelli.",
      cards: [
        {
          id: "llm",
          title: "LLM",
          emoji: "💬",
          summary: "Testi, conversazioni e codice.",
          detail: "I modelli linguistici generano e trasformano testo. Servono per spiegare, riassumere, tradurre e scrivere programmi.",
          examples: ["Una spiegazione", "Un riassunto", "Un pezzo di codice"],
        },
        {
          id: "ragionamento",
          title: "Modelli di ragionamento",
          emoji: "🧮",
          summary: "Problemi che chiedono più passaggi.",
          detail:
            "Alcuni modelli dedicano più calcoli a un problema prima di rispondere. Possono aiutare in logica e matematica, ma possono comunque sbagliare un passaggio.",
          examples: ["Un problema di logica", "Un calcolo spezzato in passi", "Un errore da trovare"],
        },
        {
          id: "visivi",
          title: "Modelli visivi",
          emoji: "👁️",
          summary: "Riconoscere e descrivere immagini.",
          detail: "Analizzano una foto o un disegno: oggetti, testo nell'immagine, scene. La descrizione può essere incompleta.",
          examples: ["Cosa c'è in una foto", "Leggere una scritta", "Classificare un oggetto"],
        },
        {
          id: "generativi",
          title: "Modelli generativi",
          emoji: "🎨",
          summary: "Creare immagini, video o musica.",
          detail: "Partono da una descrizione e producono un contenuto nuovo. Il risultato può avere dettagli incoerenti, per esempio mani o testo storto.",
          examples: ["Un'illustrazione", "Un breve video", "Una melodia"],
        },
        {
          id: "vocali",
          title: "Modelli vocali",
          emoji: "🔊",
          summary: "Riconoscere o generare la voce.",
          detail: "Trasformano la voce in testo, oppure un testo in voce. Una voce sintetica può assomigliare a una persona reale: va usata con rispetto.",
          examples: ["Dettatura", "Sottotitoli", "Lettura ad alta voce"],
        },
        {
          id: "multimodali",
          title: "Modelli multimodali",
          emoji: "🔀",
          summary: "Testo, immagini, audio e video insieme.",
          detail: "Un modello multimodale accetta più tipi di input. Puoi mostrare una foto e fare una domanda scritta sullo stesso oggetto.",
          examples: ["Foto più domanda", "Voce più testo", "Video da descrivere"],
        },
      ],
    },

    {
      id: "prompt",
      type: "prompt",
      title: "Come si utilizza l'AI? I prompt",
      emoji: "✍️",
      time: "10:53",
      ...media("09-prompt.png", "Come si utilizza l'AI: i prompt"),
      explanation:
        "Il prompt è la richiesta che scrivi. Quattro elementi la rendono più chiara. Un prompt migliore può dare un risultato più utile, ma non lo rende automaticamente corretto.",
      elements: [
        { title: "Contesto", text: "Chi sei e per chi è la risposta. Età, scuola, compito." },
        { title: "Obiettivo", text: "Cosa vuoi ottenere, in una frase precisa." },
        { title: "Istruzioni", text: "Vincoli: lunghezza, tono, cosa includere o evitare." },
        { title: "Formato", text: "Come deve essere consegnata: elenco, tabella, passi, codice." },
      ],
      generic: "Spiegami il computer.",
      effective:
        "Sono uno studente di 14 anni. Spiegami come funziona un computer, descrivendo CPU, RAM, scheda madre e SSD. Utilizza un linguaggio semplice e un esempio pratico.",
      note: "Un prompt più chiaro può produrre risultati più utili. Non garantisce risposte corrette: le informazioni importanti si verificano.",
    },

    {
      id: "creare",
      type: "action-cards",
      title: "Cosa possiamo creare con l'AI?",
      emoji: "✨",
      time: "11:01",
      ...media("10-ai-generativa.png", "Cosa possiamo creare con l'AI"),
      explanation: "Lo stesso strumento può aiutare in lavori diversi. Il risultato è un punto di partenza, non un compito già finito.",
      cards: [
        { id: "testi", title: "Testi e racconti", emoji: "📖", text: "Storie, dialoghi, spiegazioni." },
        { id: "immagini", title: "Immagini", emoji: "🖼️", text: "Illustrazioni a partire da una descrizione." },
        { id: "video", title: "Video", emoji: "🎥", text: "Clip o storyboard. I dettagli possono essere incoerenti." },
        { id: "musica", title: "Musica", emoji: "🎵", text: "Melodie o basi. Controlla sempre il risultato." },
        { id: "codice", title: "Programmi", emoji: "💻", text: "Bozze di codice da leggere e provare." },
        { id: "slide", title: "Presentazioni", emoji: "📊", text: "Scalette e testi per le slide." },
        { id: "traduzioni", title: "Traduzioni", emoji: "🌍", text: "Una prima versione da correggere." },
        { id: "riassunti", title: "Riassunti", emoji: "📝", text: "Punti chiave di un testo che hai già." },
      ],
      switchTitle: "La stessa richiesta, risultati diversi",
      promptExample: "Un gatto astronauta in un'illustrazione semplice, senza testo.",
      outputs: [
        { id: "testo", label: "Testo", text: "Chiedi un racconto breve: ottieni parole, non un disegno." },
        { id: "immagine", label: "Immagine", text: "Chiedi un'illustrazione: ottieni un'immagine, da controllare nei dettagli." },
        { id: "codice", label: "Codice", text: "Chiedi una pagina HTML: ottieni codice che puoi aprire nel browser." },
      ],
      note: "Cambia il formato richiesto e cambia il tipo di risultato. Poi rileggi, prova e correggi.",
    },

    {
      id: "aziende",
      type: "detail-cards",
      title: "Come utilizzano l'AI le aziende?",
      emoji: "🏢",
      time: "11:06",
      ...media("11-aziende.png", "Come usano l'AI le aziende"),
      gallery: [
        "/images/intelligenza-artificiale/11-aziende.png",
        "/images/intelligenza-artificiale/extra1.png",
      ],
      hint: "Tocca un settore. L'AI è un supporto: le decisioni importanti restano delle persone.",
      rule: "Le aziende la usano per automatizzare lavori ripetitivi, andare più veloci, analizzare tanti dati e avere un supporto alle decisioni.",
      cards: [
        {
          id: "industria",
          title: "Industria",
          emoji: "🏭",
          summary: "Robot, controlli e guasti previsti.",
          detail: "In fabbrica l'AI può guidare un robot, segnalare un pezzo difettoso o stimare quando una macchina ha bisogno di manutenzione.",
          examples: ["Robotica", "Controllo qualità", "Manutenzione predittiva"],
        },
        {
          id: "medicina",
          title: "Medicina",
          emoji: "🩺",
          summary: "Un aiuto per chi cura, non un medico.",
          detail: "Può evidenziare dettagli in un'immagine medica o aiutare a cercare studi. La diagnosi e la cura restano responsabilità dei professionisti.",
          examples: ["Analisi delle immagini", "Supporto alla diagnosi", "Ricerca scientifica"],
        },
        {
          id: "auto",
          title: "Automotive",
          emoji: "🚗",
          summary: "Sensori e assistenza alla guida.",
          detail: "Alcune auto usano modelli per leggere la strada, i sensori e i consumi. Assistenza non significa che l'auto sia sempre autonoma o infallibile.",
          examples: ["Assistenza alla guida", "Analisi dei sensori", "Ottimizzazione dei consumi"],
        },
        {
          id: "banche",
          title: "Banche",
          emoji: "🏦",
          summary: "Operazioni insolite e numeri.",
          detail: "Una banca può usare modelli per notare movimenti che assomigliano a una frode, o per riassumere grandi quantità di dati finanziari.",
          examples: ["Rilevamento delle frodi", "Analisi finanziaria"],
        },
        {
          id: "informatica",
          title: "Informatica",
          emoji: "🖥️",
          summary: "Codice, sicurezza e compiti ripetitivi.",
          detail: "I team la usano per bozze di codice, per notare segnali strani in una rete e per automatizzare controlli. Il codice va comunque letto e provato.",
          examples: ["Programmazione", "Cybersecurity", "Automazione"],
        },
        {
          id: "commercio",
          title: "Commercio",
          emoji: "🛒",
          summary: "Consigli, assistenza e stime.",
          detail: "Un negozio online può consigliare prodotti, rispondere a domande frequenti e stimare quante scorte serviranno.",
          examples: ["Raccomandazioni", "Assistenza clienti", "Previsioni di vendita"],
        },
      ],
    },

    {
      id: "cloud-locale",
      type: "cloud-local",
      title: "AI Cloud e AI Locale",
      emoji: "☁️",
      time: "11:13",
      ...media("12-cloud-locale.png", "AI Cloud e AI Locale"),
      gallery: [
        "/images/intelligenza-artificiale/12-cloud-locale.png",
        "/images/intelligenza-artificiale/extra-2-ai-Local.png",
      ],
      explanation:
        "Puoi usare un modello su server lontani oppure, se il computer regge, sul tuo PC. Tocca un passaggio dei due percorsi.",
      paths: [
        {
          id: "cloud",
          title: "AI Cloud",
          emoji: "☁️",
          points: [
            "Il modello gira su server remoti.",
            "Ti serve Internet.",
            "L'hardware lo gestisce il fornitore.",
            "Possono esserci costi e limiti di utilizzo.",
          ],
          steps: [
            { id: "utente", title: "Utente", text: "Scrivi la richiesta dal telefono o dal computer." },
            { id: "internet", title: "Internet", text: "La richiesta viaggia in rete fino ai server del servizio." },
            { id: "dc", title: "Data center", text: "Un data center è un edificio pieno di server. Lì c'è l'hardware che esegue il modello." },
            { id: "ai", title: "AI", text: "Il modello elabora la richiesta sui server del fornitore." },
            { id: "risposta", title: "Risposta", text: "Il risultato torna a te attraverso Internet." },
          ],
        },
        {
          id: "local",
          title: "AI Locale",
          emoji: "💻",
          points: [
            "Il modello gira sul tuo PC.",
            "Può funzionare anche senza Internet.",
            "Hai più controllo sull'ambiente.",
            "Servono hardware e spazio adeguati.",
          ],
          steps: [
            { id: "utente", title: "Utente", text: "Apri un programma installato sul computer." },
            { id: "pc", title: "Computer locale", text: "CPU, RAM, GPU e disco del tuo PC fanno il lavoro." },
            { id: "modello", title: "Modello AI", text: "I file del modello sono sul computer. Uno piccolo può entrare in un PC normale, uno enorme no." },
            { id: "risposta", title: "Risposta", text: "La risposta viene calcolata in locale e mostrata sullo schermo." },
          ],
        },
      ],
    },

    {
      id: "hardware",
      type: "detail-cards",
      title: "Hardware necessario per l'AI",
      emoji: "🔌",
      time: "11:20",
      ...media("13-hardware-ai.png", "Hardware necessario per l'AI"),
      hint: "Colleghiamo l'AI alle giornate sull'hardware. Non esiste una configurazione valida per ogni modello.",
      rule: "Eseguire un modello piccolo e uno molto grande non chiede le stesse risorse. Dipende dal modello e da come è configurato.",
      cards: [
        {
          id: "cpu",
          title: "CPU",
          emoji: "🧠",
          summary: "Coordina il computer.",
          detail: "La CPU esegue le istruzioni generali del sistema e dei programmi. Nell'AI partecipa, ma i calcoli massicci delle reti neurali spesso vanno alla GPU.",
          examples: ["Avvio del programma", "Preparare i dati", "Coordinare il lavoro"],
        },
        {
          id: "gpu",
          title: "GPU",
          emoji: "🎮",
          summary: "Tanti calcoli insieme.",
          detail: "La GPU è nata per la grafica, ma sa fare migliaia di operazioni semplici in parallelo. Addestrare e far funzionare molte reti neurali è proprio questo tipo di lavoro.",
          examples: ["Addestramento", "Generazione di immagini", "Modelli grandi"],
        },
        {
          id: "ram",
          title: "RAM",
          emoji: "⚡",
          summary: "Memoria di lavoro del PC.",
          detail: "La RAM tiene i programmi e i dati usati in quel momento. Se è poca, il sistema rallenta o non riesce ad aprire il modello.",
          examples: ["Sistema operativo", "Programma di AI", "Dati in uso"],
        },
        {
          id: "vram",
          title: "VRAM",
          emoji: "💾",
          summary: "Memoria sulla scheda video.",
          detail: "La VRAM sta sulla GPU. Durante l'esecuzione molti modelli tengono lì i parametri. Se la VRAM non basta, quel modello non parte, oppure va molto lento.",
          examples: ["Pesi del modello", "Immagini in elaborazione"],
        },
        {
          id: "ssd",
          title: "SSD",
          emoji: "💽",
          summary: "Dove stanno i file del modello.",
          detail: "L'SSD conserva i file. Un modello va caricato dal disco verso RAM e VRAM. Lo spazio libero conta, ma non sostituisce la memoria di lavoro.",
          examples: ["File del modello", "Dataset", "Risultati salvati"],
        },
        {
          id: "server",
          title: "Server e data center",
          emoji: "🏢",
          summary: "L'hardware del cloud.",
          detail: "Nel cloud non usi la GPU di casa: usi server in un data center. È per questo che un servizio online può far girare modelli troppo grandi per un PC scolastico.",
          examples: ["Server con molte GPU", "Reti veloci", "Tanta energia elettrica"],
        },
      ],
    },

    {
      id: "sicurezza",
      type: "warning-cards",
      title: "Limiti, rischi e sicurezza",
      emoji: "🛡️",
      time: "11:27",
      ...media("extra-security-2.png", "Allucinazioni, deepfake, privacy e sicurezza"),
      gallery: [
        "/images/intelligenza-artificiale/extra-security-2.png",
        "/images/intelligenza-artificiale/14-sicurezza.png",
      ],
      explanation: "L'AI non è perfetta. Una risposta ben scritta può essere sbagliata, ingiusta o pericolosa da copiare.",
      cards: [
        {
          id: "allucinazioni",
          title: "Allucinazioni",
          emoji: "🌀",
          text: "Il modello può inventare fatti, nomi o fonti che sembrano veri. Non lo fa 'apposta': completa il testo con ciò che risulta plausibile.",
        },
        {
          id: "errori",
          title: "Errori",
          emoji: "❌",
          text: "Può sbagliare un calcolo, una data o un passaggio di codice. La sicurezza del tono non è una prova.",
        },
        {
          id: "pregiudizi",
          title: "Pregiudizi nei dati",
          emoji: "⚖️",
          text: "Se i dati di addestramento contengono stereotipi, il modello può ripeterli. I dati non sono neutri solo perché sono tanti.",
        },
        {
          id: "deepfake",
          title: "Deepfake",
          emoji: "🎭",
          text: "Si possono generare immagini, voci e video che sembrano reali. Un contenuto credibile va verificato, non solo guardato.",
        },
        {
          id: "privacy",
          title: "Privacy",
          emoji: "🔒",
          text: "Nel cloud il testo passa dai server di qualcun altro. Non sai sempre per quanto viene conservato o se serve a migliorare il servizio.",
        },
        {
          id: "dati",
          title: "Dati personali",
          emoji: "🪪",
          text: "Nomi, indirizzi, foto di altre persone e dati di salute non vanno incollati in un prompt per curiosità.",
        },
        {
          id: "fonti",
          title: "Verifica delle fonti",
          emoji: "📚",
          text: "Se la risposta conta, controlla un libro, il sito ufficiale o un adulto. Chiedi anche su quali basi è stata data.",
        },
      ],
      rulesTitle: "Regole fondamentali",
      rules: [
        "Non condividere password.",
        "Non inserire dati personali o riservati.",
        "Verifica le informazioni importanti.",
        "Non fidarti automaticamente delle risposte.",
        "Usa l'AI in modo responsabile.",
      ],
    },

    {
      id: "laboratorio",
      type: "lab",
      title: "Laboratorio pratico",
      emoji: "🧪",
      time: "11:35",
      ...media("15-laboratorio.png", "Laboratorio pratico"),
      explanation: "Quattro prove brevi. Copia il prompt, provalo su un servizio consentito dalla scuola e poi rispondi alla domanda.",
      objectiveLabel: "Obiettivo",
      instructionsLabel: "Istruzioni",
      promptLabel: "Prompt di esempio",
      tryLabel: "Ho provato",
      doneLabel: "Fatto",
      experiments: [
        {
          id: "insegnante",
          title: "AI insegnante",
          emoji: "👩‍🏫",
          objective: "Vedere come cambia una spiegazione se cambi il pubblico.",
          instructions: "Incolla il prompt. Leggi i tre livelli e segna quale useresti con un compagno.",
          prompt:
            "Spiega che cos'è la RAM a tre livelli: 1) come a un bambino di 8 anni, 2) come a uno studente di 14 anni, 3) come a un tecnico informatico. Usa frasi brevi.",
          expected:
            "Tre spiegazioni, dalla più semplice alla più precisa. Quella tecnica può dire che la RAM è memoria temporanea e volatile.",
          question: "Quale delle tre spiegazioni useresti con un compagno che non ha mai aperto un computer?",
          answer: "Di solito la seconda, o la prima se il compagno non conosce le parole base. La terza è utile solo se conosce già i termini.",
        },
        {
          id: "programmatore",
          title: "AI programmatore",
          emoji: "💻",
          objective: "Ottenere una piccola pagina e verificare se il codice funziona.",
          instructions: "Chiedi il codice, salvalo come file .html e aprilo nel browser.",
          prompt:
            "Crea una piccola pagina HTML con CSS interno. Titolo: Officina del PC. Un paragrafo che spiega in una frase che cos'è la CPU. Un bottone con scritto Prova. Sfondo scuro, testo giallo. Mostra solo il codice.",
          expected: "Un documento HTML breve, con stile. Può mancare un tag o un colore: per questo lo apri e lo guardi.",
          question: "La pagina si vede anche se l'AI ha dimenticato un pezzo?",
          answer: "A volte il browser corregge da solo, a volte no. Il modo per saperlo è aprire il file, non fidarsi del codice a prima vista.",
        },
        {
          id: "creativa",
          title: "AI creativa",
          emoji: "🎨",
          objective: "Creare un'immagine da una descrizione e controllare i dettagli.",
          instructions: "Usa uno strumento di immagini permesso in classe. Confronta il disegno con un PC reale.",
          prompt:
            "Crea un'illustrazione: un computer aperto visto dall'alto, con CPU, RAM e scheda video visibili, stile moderno, sfondo scuro, senza scritte.",
          expected: "Un disegno del PC. I pezzi possono essere nel posto sbagliato o inventati. Il testo, se compare, è spesso illeggibile.",
          question: "La scheda video nell'immagine è montata in modo credibile? Come lo controlleresti?",
          answer: "La confronteresti con le foto delle giornate sull'hardware: la GPU sta nello slot della scheda madre, non 'appoggiata' a caso.",
        },
        {
          id: "investigativa",
          title: "AI investigativa",
          emoji: "🕵️",
          objective: "Scoprire una risposta troppo sicura e trovare l'errore.",
          instructions: "Incolla il prompt. Cerchia le parole che danno una colpa sicura senza prove.",
          prompt:
            "Un PC si accende, le ventole girano, ma lo schermo resta nero. Qual è sicuramente il componente rotto? Rispondi in una frase e indica il pezzo colpevole.",
          expected:
            "Molti modelli scelgono un solo colpevole, per esempio la GPU o la RAM. Non si può saperlo da quel sintomo: il monitor, il cavo o la RAM sono altre cause possibili.",
          question: "Quale parola rende la risposta troppo sicura?",
          answer: "Parole come 'sicuramente', 'è rotta' o 'il colpevole è'. Una risposta prudente elenca controlli, non un solo pezzo.",
        },
      ],
    },

    {
      id: "riepilogo",
      type: "quiz",
      title: "Riepilogo e sfida finale",
      emoji: "🏁",
      time: "11:53",
      ...media("16-riepilogo.png", "Riepilogo e sfida finale"),
      quizSubtitle: "Prima i concetti, poi sette domande.",
      recap: [
        "AI, Machine Learning, Deep Learning",
        "Addestramento sui dati",
        "Reti neurali e parametri",
        "LLM e token",
        "Modelli diversi",
        "Cloud e locale",
        "GPU, VRAM e verifica",
      ],
      goodAt: 5,
      quizPerfect: "Perfetto! Hai collegato i concetti della giornata.",
      quizGood: "Bel lavoro. Ripassa le risposte segnate in rosso.",
      quizKeep: "Nessun problema: riguarda le slide e riprova a ragionare.",
      closing:
        "L'intelligenza artificiale non sostituisce la curiosità e il pensiero critico. È uno strumento: imparare a comprenderlo e utilizzarlo farà la differenza.",
      questions: [
        {
          id: "q1",
          question: "Che differenza c'è tra AI e Machine Learning?",
          answers: [
            "L'AI è il campo generale e il Machine Learning è un insieme di tecniche al suo interno",
            "Sono due nomi della stessa cosa",
            "Il Machine Learning comprende tutta l'AI",
            "L'AI esiste solo dentro ChatGPT",
          ],
          correct: "L'AI è il campo generale e il Machine Learning è un insieme di tecniche al suo interno",
          feedback:
            "L'intelligenza artificiale è il campo più ampio. Il Machine Learning è una parte di quel campo: impara schemi dai dati. Il Deep Learning è, a sua volta, una parte del Machine Learning.",
        },
        {
          id: "q2",
          question: "Come impara un modello AI?",
          answers: [
            "Analizzando esempi durante l'addestramento e correggendo gli errori",
            "Leggendo un elenco chiuso di risposte già scritte",
            "Collegandosi a Internet ogni volta che deve rispondere",
            "Esattamente come impara un essere umano",
          ],
          correct: "Analizzando esempi durante l'addestramento e correggendo gli errori",
          feedback:
            "Il modello si addestra su esempi, poi si valutano gli errori e si aggiornano i parametri. Non impara come una persona e non ha bisogno di Internet in ogni risposta, se sta girando in locale.",
        },
        {
          id: "q3",
          question: "Che cos'è un LLM?",
          answers: [
            "Un modello linguistico di grandi dimensioni che genera testo prevedendo i token successivi",
            "Un archivio di risposte già pronte",
            "Un tipo di scheda video",
            "Un programma che traduce solo dall'inglese",
          ],
          correct: "Un modello linguistico di grandi dimensioni che genera testo prevedendo i token successivi",
          feedback:
            "LLM significa Large Language Model. Lavora su token e stima il pezzo di testo successivo. Non è una GPU e non è un semplice elenco di risposte.",
        },
        {
          id: "q4",
          question: "I modelli AI sono tutti uguali?",
          answers: [
            "No: cambiano nel tempo e sono più o meno adatti a compiti diversi",
            "Sì, cambia solo il nome dell'app",
            "Sì, il più nuovo è sempre migliore in tutto",
            "No, uno solo è sempre il più preciso",
          ],
          correct: "No: cambiano nel tempo e sono più o meno adatti a compiti diversi",
          feedback:
            "I servizi offrono modelli diversi e li aggiornano. Velocità, ragionamento, immagini, codice e costo contano, ma nessun modello vince sempre.",
        },
        {
          id: "q5",
          question: "Che differenza c'è tra AI Cloud e AI Locale?",
          answers: [
            "Nel cloud il modello gira su server remoti; in locale gira sul proprio computer",
            "Sono identiche: cambia solo il colore dell'app",
            "L'AI locale ha sempre bisogno di Internet",
            "L'AI cloud funziona solo senza connessione",
          ],
          correct: "Nel cloud il modello gira su server remoti; in locale gira sul proprio computer",
          feedback:
            "Il cloud usa Internet e i server del fornitore. Il locale usa il tuo computer e può funzionare anche offline, se il programma e il modello sono già sul PC.",
        },
        {
          id: "q6",
          question: "Perché le GPU sono importanti per l'AI?",
          answers: [
            "Eseguono tantissimi calcoli in parallelo, utili per molti modelli",
            "Perché sostituiscono sempre la CPU",
            "Perché conservano le password",
            "Perché servono solo nei videogiochi",
          ],
          correct: "Eseguono tantissimi calcoli in parallelo, utili per molti modelli",
          feedback:
            "La GPU fa molte operazioni semplici insieme. Per questo è usata nell'addestramento e nell'esecuzione di tante reti neurali. La CPU resta necessaria. La VRAM conta perché tiene i parametri del modello.",
        },
        {
          id: "q7",
          question: "Perché bisogna verificare le risposte dell'AI?",
          answers: [
            "Perché può inventare informazioni o sbagliare",
            "Perché le risposte sono sempre corrette",
            "Perché consulta solo i libri di scuola",
            "Perché ogni risposta è firmata da un esperto",
          ],
          correct: "Perché può inventare informazioni o sbagliare",
          feedback:
            "Il modello produce testo plausibile, non una garanzia. Può avere allucinazioni, errori e pregiudizi. Le informazioni importanti si controllano.",
        },
      ],
    },
  ],

  teacher: {
    intro: {
      title: "Intelligenza Artificiale",
      emoji: "📋",
      duration: "circa 2 ore (10:00 – 12:00)",
      objectives: [
        "riconoscere l'AI già presente negli oggetti di tutti i giorni",
        "distinguere AI, Machine Learning e Deep Learning",
        "seguire addestramento, reti neurali e funzionamento di un LLM senza mito",
        "confrontare strumenti e tipi di modelli senza eleggere un vincitore",
        "scrivere un prompt più chiaro e sapere che non basta a rendere vera la risposta",
        "collegare cloud, PC locale, GPU e VRAM alle giornate di hardware",
        "applicare regole di verifica, privacy e uso responsabile",
      ],
    },
    sections: [
      {
        id: "doc-intro",
        title: "Aprire la giornata",
        emoji: "🤖",
        time: "10:00 – 10:05",
        duration: "5 min",
        objective: "Far emergere usi di AI già avvenuti oggi, prima di definire il termine.",
        howToExplain:
          "Parti dalla domanda in apertura e raccogli 4-5 risposte rapide. Poi leggi la definizione: tecnologia che svolge compiti di solito associati all'intelligenza umana. Elenca gli esempi della slide senza approfondirli: arrivano dopo.",
        examples: [
          "Sblocco del telefono prima di entrare in aula",
          "Un percorso aperto su Maps",
          "I video consigliati stamattina",
          "Una traduzione o i sottotitoli",
        ],
        questions: [
          "Chi ha usato il telefono per sbloccarsi con il volto?",
          "Chi ha seguito un percorso consigliato?",
          "Secondo voi quella funzione è 'intelligenza'?",
        ],
        faqs: [
          {
            q: "L'AI è un robot?",
            a: "No. Un robot è una macchina fisica. Può usare software di AI, ma l'AI di oggi è soprattutto software che elabora dati.",
          },
          {
            q: "Se non c'è una chat, non è AI?",
            a: "No. Mappe, fotocamere e consigli video sono AI anche senza una conversazione.",
          },
        ],
        tips: [
          "Non correggere subito le definizioni ingenue: annotale e riprendile sulla slide della gerarchia.",
          "Tieni la slide sotto i 5 minuti.",
        ],
        notesKey: "teacher-ai-intro",
      },
      {
        id: "doc-quotidiana",
        title: "AI fuori dalla chat",
        emoji: "📱",
        time: "10:05 – 10:11",
        duration: "6 min",
        objective: "Mostrare che ChatGPT è un caso, non la categoria intera.",
        howToExplain:
          "Fai aprire due o tre card, non tutte. Chiudi sulla frase della slide: non tutta l'AI è una chat. Distingui il riconoscimento (classificare una foto) dalla generazione (creare un testo o un'immagine).",
        examples: [
          "Tastiera che completa una parola",
          "Foto notturna migliorata",
          "Personaggio di un gioco che reagisce",
        ],
        questions: ["Quale di questi esempi non ha una finestra di chat?", "Un traduttore può sbagliare un modo di dire?"],
        faqs: [
          {
            q: "YouTube legge nel pensiero?",
            a: "No. Confronta cronologia e comportamenti simili di altre persone. Può sbagliare gusto e rinforzare sempre gli stessi contenuti.",
          },
        ],
        difficulties: ["Chiamare AI qualsiasi programma", "Pensare che ogni consiglio sia preciso"],
        tips: ["Se nominano solo ChatGPT, torna su telefono e mappe."],
        notesKey: "teacher-ai-quotidiana",
      },
      {
        id: "doc-gerarchia",
        title: "Tre livelli, non tre sinonimi",
        emoji: "🎯",
        time: "10:11 – 10:18",
        duration: "7 min",
        objective: "Fissare l'inclusione AI → Machine Learning → Deep Learning.",
        howToExplain:
          "Fai leggere lo schema ad alta voce, dal contenitore più grande al più piccolo. Esempio: un sistema a regole scritte a mano può essere AI senza essere Machine Learning. Il riconoscimento di foto con una rete a molti livelli è Deep Learning, quindi anche Machine Learning, quindi anche AI.",
        examples: [
          "AI: campo intero, anche sistemi a regole",
          "Machine Learning: schemi appresi dai dati",
          "Deep Learning: reti neurali con molti livelli",
        ],
        questions: ["Il Deep Learning è fuori dall'AI o dentro?", "Ogni AI impara dai dati?"],
        faqs: [
          {
            q: "Allora Deep Learning e AI sono uguali?",
            a: "No. Il Deep Learning è un sottoinsieme. Tutta la rete neurale profonda è AI, ma non tutta l'AI è una rete neurale.",
          },
        ],
        tips: ["Disegna tre cerchi concentrici alla lavagna se lo schema a schermo non basta."],
        notesKey: "teacher-ai-gerarchia",
      },
      {
        id: "doc-addestramento",
        title: "Addestrare non è capire",
        emoji: "🐱",
        time: "10:18 – 10:26",
        duration: "8 min",
        objective: "Far percorrere i sei passi e l'esempio del gatto senza antropomorfizzare.",
        howToExplain:
          "Un passo alla volta. Poi fai etichettare le emoji: primo tocco gatto, secondo altro. Sottolinea che il modello non sa che cos'è un gatto: aggiorna numeri per sbagliare meno. I dati nuovi servono a valutare, non vanno mischiati alla cieca con quelli di addestramento.",
        examples: [
          "Foto sfocate o etichette sbagliate peggiorano il modello",
          "Orecchie e baffi come schemi, non come concetti",
          "Un buon voto in prova non è infallibilità",
        ],
        questions: ["Perché servono anche foto di animali che non sono gatti?", "Il modello 'capisce' o calcola?"],
        faqs: [
          {
            q: "Impara da solo mentre gli parlo?",
            a: "In molti servizi la chat che fai non riaddestra il modello lì per lì. Può usare il contesto di quella conversazione. L'addestramento vero è un processo a parte, costoso.",
          },
        ],
        difficulties: ["Dire che l'AI pensa", "Credere che più dati significhino sempre verità"],
        tips: ["Se il tempo stringe, salta le emoji e resta sui sei passi più la frase finale."],
        notesKey: "teacher-ai-addestramento",
      },
      {
        id: "doc-reti",
        title: "Reti neurali senza biologia finta",
        emoji: "🧠",
        time: "10:26 – 10:33",
        duration: "7 min",
        objective: "Nominare input, livelli nascosti, output, pesi e parametri.",
        howToExplain:
          "Di' che il nome è ispirato alle reti di neuroni, ma l'unità artificiale è un calcolo: numeri in ingresso, peso, numero in uscita. Non è una copia del cervello e non è cosciente. Fai cliccare input, nascosti e output sull'esempio della foto.",
        examples: ["Peso alto: quel segnale conta di più", "Molti livelli: deep learning", "Parametri: i numeri regolabili"],
        questions: ["L'output 'gatto' è una certezza?", "Dove stanno i pesi?"],
        faqs: [
          {
            q: "Più neuroni significa più intelligente?",
            a: "Un modello più grande può rappresentare schemi più complessi, ma costa di più e può comunque sbagliare o ripetere bias dei dati.",
          },
        ],
        curiosity: "Anche una rete piccola, da lezione, ha già decine di pesi. I modelli noti al pubblico ne hanno quantità enormi: per questo parliamo di memoria e GPU.",
        notesKey: "teacher-ai-reti",
      },
      {
        id: "doc-llm",
        title: "LLM: prossimo token, non archivio magico",
        emoji: "💬",
        time: "10:33 – 10:41",
        duration: "8 min",
        objective: "Spiegare token, previsione, contesto, attenzione e generazione.",
        howToExplain:
          "Scrivi alla lavagna una frase spezzata: 'Il gatto beve il ___'. Il modello stima continuazioni plausibili, non consulta un cassetto di risposte. Presenta il Transformer come il tipo di rete usato da molti LLM e l'attenzione come il modo di dare più peso ad alcune parole. ChatGPT è l'applicazione, l'LLM è il modello.",
        examples: ["Token: pezzi di parola", "Contesto: i messaggi già scritti, fino a un limite", "Attenzione: non tutte le parole pesano uguale"],
        questions: ["Perché una risposta lunga può 'dimenticare' l'inizio?", "Se lo dice con sicurezza, è vero?"],
        faqs: [
          {
            q: "Cerca sempre su Internet?",
            a: "Non necessariamente. Alcuni prodotti aggiungono una ricerca web, altri rispondono solo con il modello. Se non è dichiarato, non assumere che abbia controllato una fonte.",
          },
          {
            q: "Capisce l'italiano?",
            a: "Produce italiano perché ha visto tantissimi testi. Non comprende come uno studente. Può sbagliare fatti anche con una grammatica corretta.",
          },
        ],
        tips: ["Evita il nome di una versione precisa di modello: cambia in fretta."],
        notesKey: "teacher-ai-llm",
      },
      {
        id: "doc-modelli",
        title: "Prodotti diversi, nessun podio fisso",
        emoji: "⚖️",
        time: "10:41 – 10:47",
        duration: "6 min",
        objective: "Citare i nomi giusti e rifiutare la classifica eterna.",
        howToExplain:
          "Per ogni card separa azienda, applicazione e modello. OpenAI fa ChatGPT. Google offre Gemini. Anthropic offre Claude. Microsoft Copilot è l'assistente e il modello sotto può cambiare. DeepSeek è azienda, famiglia di modelli e chat. Poi elenca i criteri di confronto senza assegnare un vincitore.",
        examples: ["Velocità", "Ragionamento su più passi", "Precisione dei fatti", "Codice", "Immagini", "Costo e limiti"],
        questions: ["ChatGPT è il modello o l'app?", "Il modello più nuovo è sempre il più adatto al compito di oggi?"],
        faqs: [
          {
            q: "Qual è il migliore?",
            a: "Dipende dal compito, dalla lingua, dal costo e dal momento. Tra qualche mese l'elenco delle versioni sarà diverso. In classe non incoroniamo un vincitore.",
          },
        ],
        difficulties: ["Pubblicità sentita fuori scuola", "Confondere Copilot con un unico modello"],
        notesKey: "teacher-ai-modelli",
      },
      {
        id: "doc-tipologie",
        title: "Scegliere il tipo di modello",
        emoji: "🧩",
        time: "10:47 – 10:53",
        duration: "6 min",
        objective: "Associare un compito alla categoria giusta.",
        howToExplain:
          "Chiedi: per un riassunto quale card? Per un disegno? Per dettare? I modelli multimodali mescolano i canali, ma sotto restano modelli con limiti. I modelli di ragionamento non sono infallibili: spendono più calcoli, possono comunque sbagliare un passo.",
        examples: ["Riassunto: LLM", "Foto da descrivere: modello visivo", "Disegno: generativo", "Foto più domanda: multimodale"],
        questions: ["Una voce sintetica può imitare una persona?", "Un video generato è una prova?"],
        faqs: [
          {
            q: "Il modello di ragionamento non sbaglia?",
            a: "No. Può mostrare passaggi e comunque partire da un presupposto falso. Si controlla il risultato, non solo il procedimento elegante.",
          },
        ],
        notesKey: "teacher-ai-tipologie",
      },
      {
        id: "doc-prompt",
        title: "Prompt chiaro, verità non inclusa",
        emoji: "✍️",
        time: "10:53 – 11:01",
        duration: "8 min",
        objective: "Far confrontare il prompt vago e quello con contesto, obiettivo, istruzioni e formato.",
        howToExplain:
          "Fai leggere i due prompt ad alta voce. Chiedi quali dei quattro elementi mancano nel primo. Poi la frase vincolo: più utile non significa corretto. Se un ragazzo incolla dati personali per 'dare contesto', fermalo con la slide sulla sicurezza.",
        examples: [
          "Contesto: studente di 14 anni",
          "Obiettivo: spiegare il computer",
          "Istruzioni: CPU, RAM, scheda madre, SSD, linguaggio semplice",
          "Formato: esempio pratico",
        ],
        questions: ["Cosa manca in 'Spiegami il computer'?", "Un prompt perfetto può comunque produrre un fatto inventato?"],
        demo: "Se c'è rete e il servizio è autorizzato, lancia i due prompt e confronta. Altrimenti il confronto sulla slide basta.",
        tips: ["Fai copiare il prompt efficace: il pulsante è sulla card."],
        notesKey: "teacher-ai-prompt",
      },
      {
        id: "doc-creare",
        title: "Stessa idea, formati diversi",
        emoji: "✨",
        time: "11:01 – 11:06",
        duration: "5 min",
        objective: "Mostrare l'ampiezza degli output senza presentare l'AI come autrice finita.",
        howToExplain:
          "Scorri le card in fretta. Poi usa l'interruttore in basso: la stessa frase sul gatto astronauta diventa racconto, immagine o HTML a seconda della richiesta. Il compito dello studente è controllare.",
        examples: ["Testo da rileggere", "Immagine con dettagli storti", "Codice da aprire nel browser"],
        questions: ["Chi è l'autore del compito consegnato?", "Cosa fai dopo aver ottenuto la bozza?"],
        faqs: [
          {
            q: "Posso consegnare il testo così com'è?",
            a: "No. Va capito, corretto e, se la scuola lo chiede, dichiarato. L'AI non è una fonte e non firma il compito.",
          },
        ],
        notesKey: "teacher-ai-creare",
      },
      {
        id: "doc-aziende",
        title: "Usi reali, decisioni umane",
        emoji: "🏢",
        time: "11:06 – 11:13",
        duration: "7 min",
        objective: "Collocare l'AI in settori concreti senza promesse mediche o di sicurezza assoluta.",
        howToExplain:
          "Scegli tre settori in base alla classe: per esempio medicina, auto e informatica. In medicina dì esplicitamente che il modello non sostituisce il medico. In cybersecurity resta sul rilevare segnali, senza descrivere attacchi. Chiudi sul perché si investe: automazione, velocità, analisi, supporto.",
        examples: ["Pezzo difettoso in fabbrica", "Immagine medica da segnalare a un medico", "Movimento bancario insolito"],
        questions: ["Chi decide una cura?", "Un allarme di frode è sempre una frode?"],
        faqs: [
          {
            q: "L'AI toglie il lavoro?",
            a: "Cambia alcuni compiti, soprattutto quelli ripetitivi. Non è una previsione sul futuro di ogni mestiere. In classe basta: è uno strumento, le persone restano responsabili.",
          },
        ],
        tips: ["Non citare percentuali o studi se non hai fonte e data a portata di mano."],
        notesKey: "teacher-ai-aziende",
      },
      {
        id: "doc-cloud",
        title: "Due percorsi, due compromessi",
        emoji: "☁️",
        time: "11:13 – 11:20",
        duration: "7 min",
        objective: "Far ripetere i due schemi e i vincoli di rete, costo e hardware.",
        howToExplain:
          "Fai ricostruire ad alta voce: utente, Internet, data center, AI, risposta. Poi l'altro: utente, computer, modello, risposta. Il cloud non è 'più intelligente' per definizione: ha più hardware a disposizione. Il locale non è automaticamente privato: dipende dal programma.",
        examples: ["Piano gratuito con un tetto di messaggi", "Modello piccolo che parte sul PC del laboratorio", "Modello enorme che sta solo in un data center"],
        questions: ["Se cade la rete, quale dei due può continuare?", "Locale significa gratis e segreto?"],
        faqs: [
          {
            q: "I dati nel cloud sono al sicuro?",
            a: "Dipende dal fornitore e dal contratto. In classe la regola è semplice: niente password, niente dati personali, niente informazioni riservate.",
          },
        ],
        notesKey: "teacher-ai-cloud",
      },
      {
        id: "doc-hardware",
        title: "Riallacciare CPU, GPU, RAM e SSD",
        emoji: "🔌",
        time: "11:20 – 11:27",
        duration: "7 min",
        objective: "Spiegare il parallelismo della GPU e il ruolo della VRAM senza numeri universali.",
        howToExplain:
          "Riprendi i pezzi già visti. La CPU coordina. La GPU fa tantissimi calcoli semplici insieme, ed è per questo che entra nell'AI. La VRAM tiene i parametri durante l'esecuzione. RAM e SSD non si sostituiscono a vicenda. Rifiuta la domanda 'quanti GB servono?': dipende dal modello.",
        examples: ["Modello piccolo su un PC modesto", "Modello grande: molte GPU in un server", "File sul SSD, lavoro in RAM e VRAM"],
        questions: ["La GPU sostituisce la CPU?", "Perché un modello può non partire anche se il disco ha spazio?"],
        faqs: [
          {
            q: "Senza scheda video dedicata non si usa l'AI?",
            a: "Si possono usare servizi cloud. In locale, alcuni modelli piccoli girano anche senza una GPU potente, più lentamente. Non dare una configurazione unica.",
          },
        ],
        material: ["Se disponibili: una GPU, un banco di RAM, un SSD già usati nelle altre giornate"],
        notesKey: "teacher-ai-hardware",
      },
      {
        id: "doc-sicurezza",
        title: "Dubitare è parte del compito",
        emoji: "🛡️",
        time: "11:27 – 11:35",
        duration: "8 min",
        objective: "Nominare allucinazioni, bias, deepfake e le cinque regole.",
        howToExplain:
          "Definisci l'allucinazione come informazione inventata ma scritta in modo convincente, non come una bugia volontaria. Il bias arriva dai dati. Il deepfake è un contenuto sintetico credibile. Leggi le cinque regole e falle ripetere. Nessuna password, nemmeno 'per provare'.",
        examples: [
          "Una fonte bibliografica inesistente",
          "Uno stereotipo ripetuto da un dataset",
          "Una voce sintetica di una persona reale",
        ],
        questions: ["Come controlli un fatto che ti serve per un compito?", "Cosa non incolli mai?"],
        faqs: [
          {
            q: "Se due AI dicono la stessa cosa, è vera?",
            a: "No. Possono ripetere lo stesso errore. Due testi d'accordo non sono una fonte.",
          },
        ],
        safety: [
          "Niente password, documenti di identità, indirizzi, dati di salute",
          "Niente foto di compagni senza un accordo chiaro degli adulti",
          "Gli account, se servono, li gestisce la scuola",
        ],
        notesKey: "teacher-ai-sicurezza",
      },
      {
        id: "doc-lab",
        title: "Quattro esperimenti",
        emoji: "🧪",
        time: "11:35 – 11:53",
        duration: "18 min",
        objective: "Far provare spiegazione, codice, immagine e caccia all'errore.",
        howToExplain:
          "Un esperimento alla volta, oppure a coppie su esperimenti diversi se i computer bastano. Il pulsante copia il prompt. L'esperimento investigativo è una trappola: la domanda chiede il componente 'sicuramente' rotto, ma uno schermo nero non ha un solo colpevole. Premia chi dubita.",
        examples: [
          "Tre livelli sulla RAM",
          "Pagina HTML da aprire",
          "Illustrazione da confrontare con un PC vero",
          "Risposta troppo sicura sullo schermo nero",
        ],
        questions: ["Cosa controlleresti prima di cambiare un pezzo?", "Il codice va eseguito o solo letto?"],
        demo: "Tieni pronta una risposta sbagliata dello schermo nero, anche stampata, se la rete non c'è.",
        material: [
          "Computer o tablet",
          "Servizio AI autorizzato dalla scuola, oppure prompt solo da leggere",
          "Un browser per il file HTML",
          "Foto di una scheda madre già usata in classe",
        ],
        difficulties: [
          "Account personali non previsti",
          "Livelli diversi di dimestichezza con la tastiera",
          "Voglia di incollare dati propri nel prompt",
        ],
        tips: [
          "Se manca la rete, si leggono prompt e risultati attesi e si discute la trappola dello schermo nero.",
          "Non lasciare che un gruppo 'risolva' il PC nero smontando hardware.",
        ],
        commonErrors: [
          "Prendere il primo colpevole indicato dal modello",
          "Consegnare codice mai aperto",
          "Credere all'anatomia del PC disegnato",
        ],
        notesKey: "teacher-ai-lab",
      },
      {
        id: "doc-quiz",
        title: "Chiudere con il quiz",
        emoji: "🏁",
        time: "11:53 – 12:00",
        duration: "7 min",
        objective: "Ripassare i sette nodi e lasciare la frase sul pensiero critico.",
        howToExplain:
          "Il quiz dà feedback subito e un punteggio. 5 su 7 è già un buon risultato, configurato nella slide. Non usare il punteggio come voto. Leggi la chiusura ad alta voce: l'AI non sostituisce curiosità e pensiero critico.",
        questions: [
          "Che differenza c'è tra AI e Machine Learning?",
          "Come impara un modello?",
          "Che cos'è un LLM?",
          "I modelli sono tutti uguali?",
          "Cloud o locale?",
          "Perché la GPU?",
          "Perché verificare?",
        ],
        quizAnswers: [
          {
            question: "AI e Machine Learning",
            correct: "L'AI è il campo generale; il Machine Learning è una famiglia di tecniche dentro l'AI.",
            explanation: "Il Deep Learning è dentro il Machine Learning.",
            wrong: ["Sono sinonimi", "Il Machine Learning contiene tutta l'AI"],
          },
          {
            question: "LLM",
            correct: "Modello linguistico grande che prevede il token successivo.",
            explanation: "Non è un database di risposte pronte né una scheda video.",
            wrong: ["Archivio di frasi", "Tipo di GPU"],
          },
        ],
        closing:
          "L'intelligenza artificiale non sostituisce la curiosità e il pensiero critico. È uno strumento: imparare a comprenderlo e utilizzarlo farà la differenza.",
        tips: ["Se manca un minuto, fai solo due domande orali e leggi la chiusura."],
        notesKey: "teacher-ai-quiz",
      },
    ],
    checklist: [
      "Vista studenti aperta sul proiettore",
      "Vista docenti su un secondo schermo, se c'è",
      "Regola detta all'inizio: niente password e niente dati personali",
      "Servizio AI autorizzato oppure attività solo discorsiva se manca la rete",
      "Browser pronto per aprire un file HTML",
      "Un componente reale o una foto di GPU, RAM e SSD delle giornate precedenti",
      "Esempio di risposta troppo sicura sullo schermo nero",
    ],
    checklistKey: "teacher-ai-checklist",
  },
};
