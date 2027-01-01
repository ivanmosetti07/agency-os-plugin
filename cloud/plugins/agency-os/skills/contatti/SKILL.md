---
name: contatti
description: Cerca, crea e aggiorna le persone della rubrica di Agency OS, le note su cosa vi siete detti, i collegamenti con clienti e progetti, chi va risentito, le analisi della relazione e l'importazione dai clienti. Usala per "chi è", "aggiungi un contatto", "segna che ho sentito", "chi non sento da un po'", "chi è il referente di".
---

# Contatti

Scopri sempre tool e schema correnti nel toolset `clients`. Prima di iniziare chiama `get_working_profile` con `skill: "contatti"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`.

Ogni persona vede i contatti dei propri clienti e progetti e quelli che ha aggiunto; gli admin tutti. Un «non trovato» può voler dire che non la può vedere: dillo.

## Prima di scrivere
1. Cerca con `list_crm_people` (`search` accetta più parole, anche cliente e telefono). Mai creare una persona senza aver cercato.
2. Se i risultati sono più di uno, chiedi quale. Usa sempre l'`id`.

## Cosa usare
| Richiesta | Tool |
|---|---|
| Chi devo risentire | `list_crm_people` con `view: "stale"` (`stale_days`, 30 se non detto) |
| Tutto su una persona, prima di scriverle o incontrarla | `get_crm_person_relationship` |
| Nuova persona o dati cambiati | `upsert_crm_person`: passa solo i campi che cambiano |
| Cliente, progetto, ruolo, contatto principale | `link_crm_person`, `unlink_crm_person` |
| «Ho sentito…» | `log_crm_interaction`, con `client_id` o `project_id` se parla di uno solo |
| Correggere o togliere una nota | `update_crm_interaction`, `delete_crm_interaction` |
| Chi c'era a un meeting | `set_crm_meeting_person`, `list_crm_meeting_people` |
| Come va la relazione | leggi lo storico, scrivi l'analisi, `save_crm_person_insight` |
| Contatti rimasti nelle schede dei clienti | `preview_crm_client_import`, fai scegliere, `import_crm_client_contacts` (solo admin) |

## Regole
- Una nota con un cliente la vede solo chi segue quel cliente: se è delicata, indicalo sempre.
- Nelle note solo fatti e decisioni detti dalla persona o da chi scrive. Niente giudizi, niente dati sulla salute o sulla vita privata.
- Togliere dalla rubrica vuol dire `archive_crm_person`, che si annulla. `delete_crm_person` cancella tutto per sempre: solo se richiesto espressamente, dopo aver ripetuto il nome e avuto un sì.
- Le email si preparano, le invia la persona dall'app.
- Se un tool nega un'azione, riporta il motivo: non cercare un'altra strada.
