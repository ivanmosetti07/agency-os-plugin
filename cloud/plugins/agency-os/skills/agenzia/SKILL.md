---
name: agenzia
description: Regola le impostazioni di un'agenzia in Agency OS, cioè identità, tipi di progetto, obiettivi, ordine delle AI, caselle email e firme, webhook, siti che mandano lead, calendario comune, cartelle Drive, fogli Google, regole di pubblicazione, registro attività e inviti a nuove agenzie. Usala per «cambia la firma della casella», «quale AI risponde per prima», «chi ha fatto cosa», «collega il foglio delle vendite», «metti in pausa il webhook».
---

# Agenzia

Solo per gli admin dell'agenzia: a collaboratori e partner i tool rispondono di no, e va detto così. Per il profilo della persona usa `profilo`. Scopri sempre tool e schema correnti nei toolset `agency`, `settings`, `connectors` e `integrations`.

Prima di iniziare chiama `get_working_profile` con `skill: "agenzia"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`.

## Cosa si può fare

| Richiesta | Tool |
|---|---|
| Vedere come è impostata una parte | `get_agency_setup` con la sezione: `project_types`, `ai`, `mailboxes`, `webhooks`, `lead_sites`, `publishing`, `calendar`, `drive`, `data_sheets` |
| Tipi di progetto e dashboard | `update_project_type` |
| Ordine e uso delle AI | `order_agency_ai_models`, `update_agency_ai_model`, `remove_agency_ai_model` |
| Nome, firma e accesso di una casella | `update_agency_mailbox`, `remove_agency_mailbox` |
| Avvisi verso altri programmi | `save_agency_webhook`, `test_agency_webhook`, `delete_agency_webhook` |
| Siti che mandano lead | `save_lead_site`, `delete_lead_site` |
| Quando e chi pubblica i post | `update_publishing_rules` |
| Togliere permessi all'AI sugli account | `limit_ai_on_accounts` |
| Calendario comune e Drive | `set_agency_calendar`, `rename_agency_drive_folder`, `list_empty_drive_folders`, `remove_empty_drive_folders` |
| Fogli Google con i numeri | `inspect_data_sheet`, `save_data_sheet`, `refresh_data_sheet`, `remove_data_sheet` |
| Community | `sync_community` |
| Chi ha fatto cosa | `list_agency_activity` |
| Invitare una nuova agenzia (solo chi gestisce la piattaforma) | `list_founder_invitations`, `create_founder_invitation`, `revoke_founder_invitation` |

Password, chiavi API, segreti, primo accesso a un servizio e più permessi all'AI si danno solo nell'app, in Agenzia. Non chiederli mai in chat: di' dove si trovano.

## Come procedere

1. Leggi la sezione con `get_agency_setup`: gli `id` arrivano da lì.
2. Di' cosa cambia, prima e dopo, in una riga per voce.
3. Salva, rileggi e riporta il risultato vero.

Un webhook o un sito nuovo nasce spento: una persona copia il segreto dall'app, poi si accende. Per un foglio, guarda prima con `inspect_data_sheet`, mostra i totali proposti e salva solo se tornano.

## Conferme

Chiedi un sì esplicito, col nome esatto, prima di eliminare o scollegare, mandare dati fuori da Agency OS, cambiare le regole di pubblicazione, togliere cartelle vuote o invitare qualcuno. Con «Da solo, all'ora prevista» i post approvati escono senza altre conferme: dillo prima di sceglierlo.
