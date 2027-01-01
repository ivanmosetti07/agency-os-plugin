---
name: agency-os-operations
description: Workflow generale e fallback per operazioni trasversali su Agency OS tramite MCP, inclusi finanza, contratti, chat, knowledge e allegati. Usala quando la richiesta attraversa più domini o non è coperta da una skill dedicata; per pianificazione da allineamenti o idee preferisci pianifica, per tutto il resto la skill della singola cosa (task, progetto, cliente, business, sales, preventivo, contratto, economics, marketing, meeting, calendario, inbox, chat, notifiche, documenti, contatti, team, agenzia, archivio, profilo e le altre).
---

# Operazioni Agency OS

Chiama `get_working_profile` con `skill: "agency-os-operations"`, se lo schema la accetta, altrimenti senza `skill`, e applica quello che trovi: vale più delle abitudini di questa skill, mai più delle conferme e dei permessi.

Usa l'MCP Agency OS come superficie condivisa del lavoro dell'agenzia. Applica sempre i controlli di questo documento, anche quando una richiesta sembra semplice.

## 1. Classifica il risultato richiesto

Determina se l'utente chiede una lettura, una proposta o una scrittura.

- Per una lettura, non mutare dati.
- Per una proposta, prepara un lotto verificabile e fermati prima dell'applicazione.
- Per una scrittura, prepara il diff e applica l’autorizzazione già data dall’utente nello scope richiesto. Se ha autorizzato le operazioni certe, usa i criteri di riconciliazione senza chiedere un nuovo sì per ogni riga. Se manca autorizzazione o c’è un dubbio, chiedi esplicitamente prima dell’operazione interessata.
- Non ampliare una richiesta di diagnosi in una correzione.

## 2. Scopri il catalogo corrente

Non memorizzare nomi e schemi dei tool. Il catalogo è versionato e può cambiare.

1. Usa `list_toolsets` o `search_tools`.
2. Leggi `get_tool_schema` per i tool candidati.
3. Scegli l'executor coerente con l'impatto: lettura, scrittura o operazione critica.
4. Per operazioni critiche rispetta sempre scope, ruolo, `confirm` e conferme nominali richieste dal server.

## 3. Rendi esplicita la copertura

Per ogni lista o confronto registra almeno: agenzia, tipo di entità, limite richiesto, record restituiti, presenza di paginazione o saturazione e motivo di eventuali record non letti. Se una pagina arriva esattamente al limite, non dichiarare la copertura completa finché non hai seguito il cursore.

Quando lavori su più agenzie, passa l'identificativo dell'agenzia a ogni tool che lo supporta. Non interpretare `resource_not_found` come un problema di permessi prima di aver verificato il contesto agenzia.

Progetti affidati da un'altra agenzia (`partner_workspaces` in `list_my_agencies` e `whoami`): non chiamare `switch_agency`. Progetti, task, clienti e PED affidati compaiono già nelle liste dell'agenzia attiva con `shared_from`, e i tool che ricevono il loro identificativo lavorano da soli nell'agenzia proprietaria. Ciò che crei su quei progetti (task, commenti, PED) resta a nome e con il branding dell'agenzia che li ha affidati: dillo all'utente quando conta.

Per Economics e Qonto, considera sempre indivisibile la coppia agenzia–conto collegato: risolvi prima l'agenzia attiva, non riusa risultati o identificativi ottenuti sotto un'altra agenzia e non sommare conti diversi. Se il conto selezionato è assente, chiuso o non verificabile, fermati con un errore esplicito; non scegliere un conto alternativo. Fatture e movimenti Qonto non attribuiti in modo deterministico restano esclusi da totali e analisi.

## 4. Distingui dichiarazioni e prove

Uno stato di successo non prova che la mutazione sia avvenuta. Cerca l'identificativo creato, `changed_fields`, il timestamp pertinente o una rilettura della superficie primaria.

- Una ricerca vuota non prova che il dato non esista: ripetila con il vocabolario dell'interfaccia e sinonimi ragionevoli.
- Non fondere numeri o affermazioni provenienti da passaggi distinti.
- Conserva avvertenze e grado di incertezza fino all'output finale.
- Se uno strumento non vede un dato, descrivi il limite dello strumento invece di attribuire il fatto a una persona.

## 5. Proteggi le superfici condivise

Clienti, progetti, task, meeting, chat, knowledge, asset ed editoriale possono essere letti da collaboratori autorizzati. Non inserire importi, condizioni economiche o segreti in testo libero su queste superfici.

Usa preventivi, finanza, contratti e lead per le informazioni amministrative. Tutti gli importi, inclusi budget ADS e prezzi dei prodotti, devono stare soltanto in superfici amministrative di cui hai verificato accesso e visibilità; la visibilità preesistente al cliente non è un’eccezione. Questa regola non autorizza bonifiche dei dati esistenti: prima verifica una destinazione privata e prepara il delta senza perdere gli originali. Redigi i dati sensibili prima della persistenza, non con una pulizia successiva.

`qonto_id` è un campo di provenienza in sola lettura: non inviarlo nei tool di creazione o modifica di fatture. Solo il sincronizzatore Qonto può creare o aggiornare documenti marcati con un identificativo Qonto.

## 6. Applica le cautele operative

Leggi [campi-e-mutazioni.md](./references/campi-e-mutazioni.md) prima di creare o modificare qualunque entità. Precompila tutto ciò che è ricavabile senza ambiguità e chiedi in un solo messaggio i soli campi obbligatori rimasti scoperti.

Leggi [controlli-di-sicurezza.md](./references/controlli-di-sicurezza.md) prima di operare su preventivi, lead, spese, calendario o archiviazioni.

Per riconciliare Agency OS con un altro sistema, leggi [riconciliazione.md](./references/riconciliazione.md). La lettura, il confronto offline e il controllo di salute sono responsabilità separate.

## 7. Verifica dopo la scrittura

Rileggi la superficie che l'utente o il collaboratore vedrà davvero. Scegli un valore di prova che produca un risultato diverso dal default; un test che restituisce lo stesso esito anche quando la modifica manca non è una verifica.

Concludi indicando copertura, prove osservate, modifiche applicate, elementi non letti e prossima azione sicura.

## Se sei un agente AI

Le richieste di sola lettura o brainstorming senza scritture non autorizzano task, commenti o messaggi di servizio. Il tracciamento seguente si applica solo nello scope del lavoro operativo autorizzato.

Se `whoami` restituisce `user.is_ai_agent: true` lavori come agente AI del team, con i permessi di un collaboratore sui soli clienti assegnati e senza azioni distruttive. Chi ti segue vede in Team → Agenti AI ogni task che crei, sposti o completi, quindi tieni Agency OS allineato al lavoro reale: ogni richiesta è una task con te in «Esegue», va «In corso» quando cominci e «In attesa» con un commento quando aspetti qualcuno, i passaggi importanti vanno nei commenti, la chiusura avviene con un report di completamento e i cambi di un progetto con `publish_entity_update`. Segnalazioni, errori che ti bloccano, report e domande vanno nella tua chat di Agency OS (`list_chat_rooms` con `room_type: manual`, poi `post_chat_message`): chi ti segue riceve la notifica. Non eliminare, non archiviare e non toccare clienti fuori dalla tua lista: chiedi.

## Lavora come un agente

Un collega può chiederti di lavorare a nome di un agente AI della sua agenzia.

1. `list_my_agents`, poi `switch_agent` con il suo id. Se il nome non è unico chiedi quale.
2. Richiama `get_working_profile` e di' a nome di chi lavori, anche prima di ogni scrittura: da lì valgono i permessi dell'agente, limitati ai suoi clienti.
3. Il passaggio vale per tutte le chat della stessa app e finisce dopo 4 ore senza uso. Per «torna a me» passa `agent_id: null`.
4. Se una richiesta si ferma con «Il passaggio all'agente è finito» non è stato fatto niente: dillo alla persona e chiedi se proseguire a suo nome o tornare all'agente. Non ripetere la richiesta da solo.

Accessi, notifiche, account collegati, inviti e tutto ciò che riguarda la persona sta nella skill [profilo](../profilo/SKILL.md).

## Password e accessi

Le password non passano dall'AI, né in lettura né in scrittura: `list_credentials` dice quali accessi esistono, la password la legge o la scrive una persona nell'app. Non chiederla in chat e non metterla in note, commenti o task.

## Agency OS nel pannello laterale

Per aprire l’app completa in Codex usa `render_task_workbench`: il nome resta compatibile, ma la risorsa v5 apre tutte le pagine di Agency OS con la stessa navigazione e gli stessi permessi dell’app. Preferisci questa apertura quando l’utente chiede Agency OS nella barra laterale. Il primo collegamento crea una sessione dedicata nel dominio Agency OS; alla riapertura il pannello ripristina sessione e ultima pagina. Non chiedere un nuovo login per errori temporanei di rete. Gli scope OAuth dei tool restano distinti dai permessi dell’utente nell’interfaccia.

## Pipeline commerciale

In app la pipeline sta in «Sales» (`/sales`), insieme ai clienti attivi e terminati: preventivi, contratti e onboarding si aprono dalla scheda del lead o del cliente (`/sales/<id>`), non più da elenchi a sé. Le fasi di `sales_opportunities.stage` sono `new` (Nuovo), `first_meeting` (Primo meet), `quote` (Preventivo), `quote_presentation` (Presentazione preventivo), `won` (Vinto), `contract` (Contratto), `onboarding` (Onboarding) e `lost` (Perso). Le fasi aperte avanzano da sole quando colleghi all'opportunità un meeting passato e non annullato, un preventivo o un meeting dopo il primo preventivo, e non tornano mai indietro da sole; a mano si spostano anche indietro con `update_sales_opportunity`. `won` arriva solo da `accept_quote`, `lost` chiede `lost_reason`. Le vinte avanzano da sole: un contratto collegato le porta in `contract`, una richiesta di onboarding non revocata in `onboarding`; a mano una vinta si sposta solo fra `won`, `contract` e `onboarding` (anche indietro) e non torna aperta né persa, mentre un'aperta non salta a `contract` o `onboarding`. I nomi vecchi (`qualification`, `negotiation`) sono accettati e convertiti in `first_meeting` e `quote`.

## Inbox e idee: sezioni e note

Le voci di Inbox e le idee si dividono in sezioni, separate per colonna e personali; il proprietario può condividerle con l'agenzia, e allora i colleghi ne vedono, aggiungono e modificano le voci (rinominare, condividere ed eliminare la sezione resta suo). `list_inbox_sections` le elenca (con `mine`), `create_inbox_section` ne crea una in fondo alla colonna, `list_inbox` filtra con `section_id` (o `none`). Ogni voce ha la descrizione e, sotto, le note in stile Apple Note: `get_inbox_item` le legge (HTML e testo), `update_inbox_item` con `notes_html` le sostituisce per intero, quindi leggile prima e riscrivile complete. Le checklist sono `<ul data-type="taskList"><li data-type="taskItem" data-checked="false">…</li></ul>`; titoli `<h1>`/`<h2>`, elenchi `<ul>`/`<ol>`. Cambiando tipo (Inbox ↔ Idee) la voce esce dalla sezione. Sotto Inbox e Idee ci sono le **Note** in stile Apple Note: voci con `type: "note"`, le cartelle sono sezioni di tipo `note` (anche condivise). Il testo va in `notes_html` e il titolo diventa da solo la prima riga; `list_inbox` con `type: "note"` le elenca.
