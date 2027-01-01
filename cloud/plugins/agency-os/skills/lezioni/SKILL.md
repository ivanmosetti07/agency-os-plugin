---
name: lezioni
description: Crea, aggiorna e condivide lezioni e corsi di Agency OS con slide in HTML, moduli, video, copione del docente, versioni e link per il cliente. Usala per "carica la lezione", "crea il corso", "aggiungi il video alla lezione", "dammi il link del corso", "correggi un testo nelle slide".
---

# Lezioni e corsi

Prima di iniziare chiama `get_working_profile` con `skill: "lezioni"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`. Scopri sempre tool e schema correnti.

Nei tool una lezione singola è `kind: "workshop"`, un corso è `kind: "course"`. Il progetto è facoltativo, il cliente no.

## Sequenza
1. Cerca con `list_presentations` prima di creare.
2. `create_presentation`. Per un corso aggiungi moduli e lezioni con `create_presentation_module` e `create_presentation_lesson`, poi l'ordine con `reorder_presentation_items`.
3. Slide: `upload_presentation_html` fino a 3 MB; oltre, o con file collegati, `create_presentation_upload` e `finalize_presentation_upload`. Ogni caricamento è una versione nuova.
4. Copione del docente: stesso caricamento con `role: "script"`. Lo vede solo il team.
5. Video: `set_presentation_lesson_video`. Se risponde `verified: false`, chiedi alla persona di controllare che il file sia condiviso con chi ha il link.
6. Correzioni: `get_presentation_texts` e `update_presentation_texts`, senza ricaricare tutto. Per tornare indietro `restore_presentation_version`.
7. Condivisione: `set_presentation_sharing`, solo dopo un sì.

## Regole
- Accendere il link pubblica anche una bozza: dillo prima.
- Spento e riacceso, l'indirizzo cambia. `regenerate_presentation_link` spegne quello di prima.
- `show_notes` mostra le note del docente a chi ha il link: lascialo spento se non è richiesto.
- `delete_presentation` e l'eliminazione di moduli e lezioni sono per sempre: solo su richiesta esplicita. Per togliere dall'elenco si archivia.
