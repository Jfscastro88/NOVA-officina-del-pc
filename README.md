# NOVA Officina del PC

Sito web interattivo per **NOVA Officina del PC**, un laboratorio per piccoli apprendisti informatici. I partecipanti scoprono come funziona un computer — un componente alla volta — smontando, esplorando e ricostruendo un PC, fino a capire l'intelligenza artificiale di tutti i giorni. Nessuna esperienza pregressa è richiesta.

## Cosa include

- **Landing page** con presentazione del laboratorio, attività, calendario degli incontri e esplorazione dei componenti hardware
- **Presentazioni per studenti** (`/workshop/:data`) — slide interattive da seguire durante ogni incontro
- **Vista docenti** (`/docenti/:data`) — materiali e note per chi conduce il laboratorio
- **Giornata sull'intelligenza artificiale** — 16 slide, laboratorio con prompt e quiz finale

### Calendario workshop (autunno 2026)

Cinque sabati, dalle 10:00 alle 12:00. Le date in tabella sono quelle mostrate sul sito. I percorsi usano ancora gli identificativi interni.

| Data | Titolo | Argomento | Studenti | Docenti |
|------|--------|-----------|----------|---------|
| 17 ottobre | Dentro il PC | Componenti e funzioni | [/workshop/2026-06-27](https://officina-del-pc.vercel.app/workshop/2026-06-27) | [/docenti/2026-06-27](https://officina-del-pc.vercel.app/docenti/2026-06-27) |
| 31 ottobre | Assemblaggio | Montaggio e manutenzione | [/workshop/2026-07-04](https://officina-del-pc.vercel.app/workshop/2026-07-04) | [/docenti/2026-07-04](https://officina-del-pc.vercel.app/docenti/2026-07-04) |
| 14 novembre | Sistema Operativo | Installazione e esplorazione | [/workshop/2026-07-11](https://officina-del-pc.vercel.app/workshop/2026-07-11) | [/docenti/2026-07-11](https://officina-del-pc.vercel.app/docenti/2026-07-11) |
| 28 novembre | Il PC prende vita | Ripasso, assemblaggio e uso del PC | [/workshop/2026-07-18](https://officina-del-pc.vercel.app/workshop/2026-07-18) | [/docenti/2026-07-18](https://officina-del-pc.vercel.app/docenti/2026-07-18) |
| 12 dicembre | Intelligenza Artificiale | Come funziona l'AI di ogni giorno | [/workshop/2026-12-12](https://officina-del-pc.vercel.app/workshop/2026-12-12) | [/docenti/2026-12-12](https://officina-del-pc.vercel.app/docenti/2026-12-12) |

La giornata del 12 dicembre copre AI, Machine Learning e Deep Learning, addestramento, reti neurali, modelli linguistici, prompt, cloud e AI locale, hardware, limiti e un laboratorio pratico. Le illustrazioni stanno in `public/images/intelligenza-artificiale/`.

## Stack tecnologico

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Mantine](https://mantine.dev/) — componenti UI
- [Framer Motion](https://www.framer.com/motion/) — animazioni
- [React Router](https://reactrouter.com/) — routing

## Avvio in locale

```bash
npm install
npm run dev
```

L'app sarà disponibile su `http://localhost:5173`.

## Script disponibili

| Comando | Descrizione |
|---------|-------------|
| `npm run dev` | Avvia il server di sviluppo |
| `npm run build` | Build di produzione |
| `npm run preview` | Anteprima della build |
| `npm run lint` | Controllo ESLint |

## Struttura del progetto

```
src/
├── components/          # Componenti UI della landing page
│   └── workshop/        # Slide, quiz e componenti dei workshop
│       └── workshop3/   # Workshop interattivi (sistema operativo, PC, AI)
├── data/
│   └── workshops/       # Contenuti e calendario degli incontri
│       ├── content/     # Dati condivisi per ogni data (YYYY-MM-DD.js)
│       ├── students/    # Vista studente (formato legacy)
│       └── teachers/    # Vista docente (formato legacy)
└── pages/
    ├── WorkshopDay.jsx  # Pagina presentazione studenti
    └── TeacherDay.jsx   # Pagina presentazione docenti
```

### Aggiungere un nuovo incontro

1. Aggiungere l'entry in `src/data/workshops/index.js` (`workshopDays`)
2. Creare `src/data/workshops/content/YYYY-MM-DD.js` con i contenuti condivisi
3. Registrare il modulo in `workshopContent` (o `interactiveWorkshops` per workshop con UI dedicata)
4. Aggiornare il calendario in `src/components/Program.jsx`

## Licenza

Progetto privato — NOVA Officina del PC.
