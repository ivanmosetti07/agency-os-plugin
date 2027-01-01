---
name: archivio
description: Cerca, archivia, ripristina, riapre ed elimina lavori conclusi o archiviati in Agency OS, cioè clienti, progetti, task, documenti, file, piani editoriali, report, strategie, brandbook, lezioni e contatti. Usala per «dov'è finito quel progetto», «archivia i lavori finiti», «rimetti in uso il cliente», «perché è archiviato», «riapri la task», «pulisci i progetti conclusi».
---

# Archivio

Scopri sempre tool e schema correnti nel toolset `archive`. Prima di iniziare chiama `get_working_profile` con `skill: "archivio"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`.

## Cosa si può fare

| Richiesta | Tool |
|---|---|
| Trovare qualcosa | `search_archive`: nome, cliente, progetto o motivo in `query`; filtri per tipo, stato e periodo |
| Quanto c'è e di chi | `get_archive_overview` |
| Archiviare | `archive_items`, col motivo se la persona l'ha detto |
| Rimettere in uso | `restore_items` |
| Riaprire una task o un progetto concluso | `reopen_item` |
| Dire o cambiare il motivo | `set_archive_reason` |
| Progetti conclusi da tempo | `list_archive_suggestions`, poi `archive_items` o `keep_concluded_projects` |
| Eliminare per sempre | `delete_archived_item` |

Concluso e archiviato sono due cose diverse: un lavoro concluso si **riapre**, uno archiviato si **ripristina**. Preventivi e trattative arrivano in Archivio da soli quando si chiudono.

## Come procedere

1. Cerca e mostra cosa hai trovato: nome, cliente, data, motivo. Con più risultati simili chiedi quale.
2. Prima di archiviare un cliente di' che i suoi progetti aperti vanno in archivio con lui, e quanti sono.
3. Archivia o ripristina, poi leggi `failed` e riporta anche quello che non è andato.

Clienti, progetti e task li archivia e ripristina solo un admin. Se il tool dice di no, dillo così, senza cercare altre strade. Se la risposta ha `hidden_types`, il collegamento non può leggere quei tipi: dillo invece di concludere che non esistono.

## Conferme

Archiviare si annulla: per pochi elementi nominati dalla persona non serve altro. Chiedi un sì, con l'elenco, per un cliente intero o per più di dieci elementi.

Eliminare è per sempre: di' cosa se ne va insieme, chiedi il nome esatto e un sì esplicito, un elemento alla volta. Non proporlo tu: di solito basta l'Archivio. Un cliente non si elimina da qui.
