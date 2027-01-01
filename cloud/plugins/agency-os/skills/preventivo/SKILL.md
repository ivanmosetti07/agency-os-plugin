---
name: preventivo
description: Crea, consulta o modifica preventivi Agency OS con cliente, voci, importi, validità, presentazione e stato precompilati quando verificabili. Usala anche per invio, link pubblico, accettazione e controllo delle anomalie di un preventivo.
---

# Preventivo

Prima di iniziare chiama `get_working_profile` con `skill: "preventivo"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`.

I preventivi appartengono alla superficie amministrativa. Leggi [campi e mutazioni](../agency-os-operations/references/campi-e-mutazioni.md) e [controlli di sicurezza](../agency-os-operations/references/controlli-di-sicurezza.md), poi scopri schemi e impatto dei toolset `quotes`, `clients`, `leads`, `finance` e `assets`.

## Creare un preventivo

Risolvi agenzia, cliente o lead e cerca bozze equivalenti. Precompila intestazione, oggetto, voci, quantità, prezzi, ricorrenza, sconti, imposte, valuta, validità, modalità di presentazione, note e allegati soltanto da fonti verificate. Non inventare mai importi, aliquote, condizioni, scadenze o destinatari.

Calcola i totali soltanto secondo lo schema corrente e segnala qualsiasi divergenza fra campi economici. Mostra un riepilogo completo; chiedi insieme i soli obbligatori mancanti. La creazione della bozza non autorizza invio, pubblicazione o rigenerazione del link.

## Modificare un preventivo

Leggi record, voci, link e date di stato. Applica il delta minimo e ricalcola in modo verificabile. Invio, pubblicazione, accettazione manuale e rigenerazione del link sono azioni separate da confermare sul risultato esatto.

`accepted` non prova l'accordo se la data coincide con la prima visualizzazione. `sent` non prova l'invio senza data di invio e link attivo. Dopo ogni azione verifica la superficie pubblica o il timestamp pertinente senza esporre il link nel report se non richiesto.

## Fase dell'opportunità

Un preventivo collegato a un'opportunità (`opportunity_id`) la porta da sola nella fase `quote` (Preventivo); un meeting fissato dopo il primo preventivo la porta in `quote_presentation` (Presentazione preventivo). Non serve spostarla con `update_sales_opportunity`, e la fase non torna mai indietro da sola. `won` arriva soltanto dall'accettazione del preventivo (`accept_quote`), che converte anche il lead in cliente. Dopo, il contratto collegato porta l'opportunità in `contract` (Contratto) e la richiesta di onboarding in `onboarding` (Onboarding), da sole.

## Regole della 2.0
- Solo gli admin. Un «non trovato» può voler dire che la persona non lo può vedere: dillo.
- Un preventivo accettato non si modifica, non si riapre e non si elimina: per cambiarlo se ne fa uno nuovo (`duplicate_quote`). Accettare passa solo da `accept_quote`; se ci sono più piani serve `accepted_option_id`.
- Prezzi e descrizioni si prendono dal listino (`list_services`), se ci sono. Un servizio tolto si archivia e si ripristina.
- `disable_public_link` chiude il link; riaccenderlo ne crea uno nuovo, quindi va rimandato.
- Scaduto: il cliente lo legge ma non lo accetta. Per riaprirlo `update_quote` con una scadenza nuova e lo stato di prima, dopo un sì.
- L'email al cliente si prepara, la invia la persona dall'app.
- Accettato? Il passo dopo è il contratto: skill `contratto`.
