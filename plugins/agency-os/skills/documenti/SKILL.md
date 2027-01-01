---
name: documenti
description: Cerca, legge, scrive e ordina i documenti di Agency OS che dicono come lavora l'agenzia (guide e processi), gli allegati, il percorso «Per iniziare», cosa segue l'AI e la copia su Drive. Usala per "come facciamo", "scrivi una procedura", "aggiorna la guida", "cosa deve leggere chi inizia", "l'AI deve sempre seguire".
---

# Documenti

Scopri sempre tool e schema correnti nel toolset `knowledge`. Prima di iniziare chiama `get_working_profile` con `skill: "documenti"`, se lo schema la accetta, altrimenti senza `skill`: porta anche i documenti da seguire sempre. Con più agenzie chiedi quale e passa sempre `agency_id`.

I documenti che un admin ha tolto all'AI non compaiono e non si aprono: se la persona ne cita uno, dille che qui non lo puoi leggere e che la scelta è di un admin.

## Prima di scrivere
1. Cerca con `list_knowledge`: se il documento c'è già si aggiorna, non se ne crea un altro.
2. Leggilo con `get_knowledge` e tieni `content_updated_at`.
3. Mostra alla persona cosa cambia, poi `update_knowledge` con tutto il testo e `expected_updated_at`. Se risponde che l'ha cambiato un altro, rileggi e riproponi: mai sovrascrivere.

## Cosa usare
| Richiesta | Tool |
|---|---|
| Come facciamo una cosa | `list_knowledge`, `get_knowledge` |
| Nuova guida o processo | `create_knowledge` con `text` in Markdown; un testo già pronto con `import_knowledge_document` |
| Copia da cui partire | `duplicate_knowledge` |
| Categorie e ordine | `list_knowledge_categories`; `rename_knowledge_category` e `reorder_knowledge` (admin) |
| Cosa legge l'AI | `list_knowledge_ai_settings`, `set_knowledge_ai_mode` (admin); per un solo agente `update_ai_agent` |
| Da leggere appena si entra | `get_knowledge_path`; `set_knowledge_path` (admin) |
| «L'ho letto» | `mark_knowledge_read`, solo se lo dice la persona |
| Allegati | `create_knowledge_attachment_upload` e `finalize_knowledge_attachment_upload`; `rename_`, `reorder_`, `delete_`, `get_knowledge_attachment_download_url` |
| Copia su Drive | `get_knowledge_drive`, `sync_knowledge_drive` |
| Report, strategie, brandbook, corsi | `list_app_documents`: sono collegamenti, si modificano con i tool della loro app |

## Regole
- Guida = regole ed esempi. Processo = passi in ordine. Titolo che dice a cosa serve, frasi corte.
- Un documento con immagini o riquadri si modifica partendo da `html`: in Markdown si perdono.
- `set_knowledge_path` sostituisce tutto il percorso: passa anche quelli che devono restare.
- «Sempre» pesa su ogni richiesta: consiglialo solo per regole brevi che valgono ovunque.
- Niente password, dati di clienti o dati personali nei documenti: li legge tutta l'agenzia.
- Archiviare si annulla; l'allegato eliminato si recupera solo se era su Drive. Chiedi conferma.
- Se un tool nega un'azione, riporta il motivo: non cercare un'altra strada.
