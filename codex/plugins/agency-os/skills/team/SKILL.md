---
name: team
description: Gestisce il Team in Agency OS, cioè persone, ruoli, sospensioni, inviti, competenze, orari, compensi, clienti seguiti, carico di lavoro, ore registrate, agenti AI e agenzie partner. Usala per «invita una persona», «chi è libero questa settimana», «sospendi», «quante ore ha fatto», «cambia il compenso», «crea un agente», «affida il progetto a un'altra agenzia», «chi ha cambiato il ruolo».
---

# Team

Scopri sempre tool e schema correnti nel toolset `team`. Prima di iniziare chiama `get_working_profile` con `skill: "team"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`.

Quasi tutto è riservato agli admin. Se il tool dice di no, dillo così, senza cercare altre strade. Mentre lavori come un agente AI torna prima alla persona con `switch_agent`.

## Cosa si può fare

| Richiesta | Tool |
|---|---|
| Chi c'è, anche sospesi e invitati | `list_team_members` con `status` |
| Chi è libero o troppo carico | `get_team_workload`; con `user_id` anche le sue task |
| Chi ha cambiato cosa | `get_team_activity` |
| Ruolo, pausa, uscita | `update_team_member_role`, `set_team_member_status`, `remove_team_member` |
| Competenze, orari, account condiviso | `update_team_member_tags`, `update_member_availability`, `set_team_member_service_account` |
| Clienti seguiti | `assign_client_to_user`, `unassign_client_from_user` |
| Inviti | `create_team_invitation`, `get_team_invitation_link`, `renew_team_invitation`, `revoke_team_invitation` |
| Compensi | `list_team_compensation_history`, `upsert_team_compensation`, `delete_team_compensation` |
| Ore | `get_time_summary`, `create_time_entry`, `update_time_entry`, `delete_time_entry`, `stop_member_timer` |
| Agenti AI | `list_ai_agents`, `create_ai_agent`, `update_ai_agent`, `archive_ai_agent`, `restore_ai_agent` |
| Agenzie partner | `list_partnerships`, `propose_partnership`, `respond_partnership`, `end_partnership`, `set_partnership_projects`, `set_partner_project_team` |

## Come procedere

1. Trova la persona con `list_team_members`. Con nomi simili chiedi quale.
2. Prima di sostituire un elenco (competenze, clienti di un agente, progetti di un partner) leggi quello attuale e parti da lì.
3. Per i compensi riporta tipo, importo e data di inizio prima di salvare. Un compenso nuovo senza fine chiude da solo quello precedente.
4. Dopo la modifica di' cosa è cambiato, con nomi e non con id.

Un invito non manda email: consegna il link solo a chi l'ha chiesto e ricorda che è personale. Rinnovandolo, quello vecchio smette di funzionare.

## Conferme

Chiedi un sì, dicendo la conseguenza, prima di:
- rendere qualcuno Admin: vedrà clienti, Economics e compensi;
- sospendere (non entra più, ma tiene clienti e progetti) o rimuovere (perde anche quelli). Per una pausa proponi la sospensione;
- invitare, eliminare un compenso o delle ore;
- proporre, accettare o chiudere una collaborazione, e cambiare i progetti affidati.

Compensi e storico sono riservati: non riportarli in task, commenti, documenti o messaggi ad altre persone.
