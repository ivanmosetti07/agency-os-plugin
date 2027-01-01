---
name: ped-social
description: Crea, importa o modifica piani editoriali social e relativi contenuti in Agency OS, precompilando canali, date, copy, formati, media, stato e approvazioni. Usala per PED social, calendario editoriale e contenuti collegati.
---

# Ped Social

Prima di iniziare chiama `get_working_profile` con `skill: "ped-social"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`.

PED significa piano editoriale. Leggi [campi e mutazioni](../agency-os-operations/references/campi-e-mutazioni.md) e [controlli di sicurezza](../agency-os-operations/references/controlli-di-sicurezza.md). Scopri gli schemi correnti di `editorial`, `clients`, `projects`, `team` e `assets`.

## Creare un PED

Risolvi agenzia, cliente, progetto, periodo e canali. `editorial_plan` e `editorial_content` sono entità diverse: crea o risolvi prima il piano, poi collega i contenuti al suo ID. Precompila strategia, rubriche, frequenza, date, piattaforme, formati, copy, CTA, owner, stato, media e note dai materiali disponibili.

Non inventare date di pubblicazione, canali, destinatari, approvazioni o asset. Se il server non offre creazione multipla, prepara l'intero lotto ma importa un contenuto alla volta con chiave idempotente, verificando ogni ID. Se l'autorizzazione scade durante il lotto, fermati e chiedi di ri-autorizzare; non ripartire duplicando gli elementi già creati.

I post del PED sono schede `editorial_plan_item` (`create_editorial_plan_item`, `update_editorial_plan_item`), non contenuti social `editorial_content`: usa `create_editorial_content` solo se l'utente chiede il calendario social del progetto.

## Caricare i media dei post

Per un file locale: `create_asset_upload` con `scope_type=editorial_plan` e `scope_id` uguale all'ID del PED, carica il file con PUT sull'`upload_url` restituito, chiama `finalize_asset_upload` e infine `attach_editorial_plan_asset` con `asset_id` e `item_id` della scheda. Per un file già su Google Drive o Canva usa `add_editorial_plan_media_link`. Verifica con `get_editorial_plan` che ogni scheda abbia i suoi media.

## Stato del PED

`set_editorial_plan_review_status` imposta `draft`, `in_review`, `changes_requested` o `approved`. L'approvazione viene registrata a nome dell'utente collegato: chiedi conferma prima di approvare a nome del cliente.

## Modificare un PED

Leggi piano, contenuti, feedback, allegati e stato di revisione. Mantieni gli ID e applica delta puntuali. Pubblicazione, invio in revisione, rigenerazione di link e upload verso canali esterni sono azioni distinte che richiedono approvazione sul lotto esatto.

Non cancellare mai i media. Verifica il piano nella stessa vista usata dall'utente: un conteggio dell'entità sbagliata non prova che i contenuti siano comparsi.

## Approvazioni e link pubblico

Distingui approvazione del piano, feedback del cliente e stato di ogni scheda. Un «ok» ambiguo non approva automaticamente tutto il mese: risolvi contenuti, versione e identità di chi approva. Una conferma esplicita dell'intero piano resta valida nel suo scope. Non attribuire al cliente un'approvazione registrata dall'utente collegato.

Quando cambia copy, caption o media di un contenuto approvato, non trattare la vecchia approvazione come prova per la nuova versione. Rileggi stato e feedback dopo la modifica e verifica le capability correnti: `update_editorial_plan` riporta un piano approvato in revisione, ma questo non prova un reset per ogni modifica a scheda o media. Non dichiarare una revoca automatica non osservata; proponi il ritorno in revisione con l'operazione supportata e applicalo solo nello scope autorizzato. Se il server non espone approvazioni per scheda, dichiara il limite senza inventare campi. L'approvazione cade da sola quando cambiano titolo, canale, formato, giorno, testi o immagini; non per note interne, orario, ordine o responsabile.

Prima di attivare o condividere il link rileggi sezioni, note di calendario, schede e media effettivamente esposti: escludi informazioni interne, richieste al team, dati di partner e importi. Se serve una modifica non autorizzata, prepara il delta e sospendi la sola condivisione; non pubblicare per poi ripulire.

`enable_editorial_plan_public_link` abilita il link in modo idempotente, conservando lo stesso URL. `regenerate_editorial_plan_public_link` cambia l'URL e revoca quello precedente: è un'operazione distruttiva, non un refresh. Non rigenerarlo per un semplice aggiornamento del PED. Verifica schema, autorizzazione e conferme richieste, poi rileggi lo stato e l'URL; non inventare un link pubblico.

## Regole della 2.0
- Un contenuto pubblicato è bloccato: per correggerlo si riporta prima indietro lo stato.
- `duplicate_editorial_plan` copia il piano con stati e date da rifare; `duplicate_editorial_plan_item` un solo contenuto.
- Link spento e riacceso: l'indirizzo cambia.
- Il testo di un commento del cliente non si riscrive: si risponde, si chiude, si riapre.
- Contenuti fuori dai piani: `create_editorial_content` per i post, `create_email_editorial_content` per le email. Li modifica chi li ha creati o un admin.
- Strategia del progetto: leggi `get_editorial_strategy` (o `get_email_editorial_strategy`) prima di proporre contenuti. In un progetto ricorrente è una sola per tutti i cicli (`shared: true`): cambiarla vale anche per gli altri, dillo prima.
- `publish_editorial_content` segna solo lo stato. Per far uscire davvero un post di un piano c'è `publish_editorial_item`, con conferma.
