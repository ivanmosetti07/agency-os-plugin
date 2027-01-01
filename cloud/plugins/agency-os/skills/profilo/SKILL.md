---
name: profilo
description: Gestisce il proprio profilo in Agency OS, cioè nome, metodo di lavoro, notifiche, assistente, calendario, account collegati, accessi aperti, agenzie e inviti, e fa lavorare l'AI a nome di un agente. Usala per «cambia le mie notifiche», «chi è collegato al mio account», «lavora come» un agente, «torna a me», «esci dall'agenzia».
---

# Profilo

Riguarda solo la persona collegata. Per le persone del team e le impostazioni dell'agenzia usa agency-os-operations. Scopri sempre tool e schema correnti nei toolset `identity`, `account`, `settings` e `calendar`.

Prima di iniziare chiama `get_working_profile` con `skill: "profilo"`, se lo schema la accetta, altrimenti senza `skill`. Il metodo che trovi vale più delle abitudini di questa skill, mai più delle conferme e dei permessi.

## Cosa si può fare

| Richiesta | Tool |
|---|---|
| Nome, email per il Drive | `get_my_profile`, `update_my_profile` |
| Come lavoro io, come lavora l'agenzia | `get_working_profile`, `update_working_profile` (quello dell'agenzia solo un admin) |
| Notifiche | `get_notification_settings`, `update_notification_settings` |
| Chat di Agency OS con il proprio ChatGPT | `get_assistant_settings`, `update_assistant_settings` |
| Dove ho l'accesso aperto, quali app AI sono collegate | `list_my_access` |
| Far uscire un dispositivo, scollegare un'app | `close_my_browser_sessions`, `revoke_my_connection` |
| Inviti, uscire da un'agenzia | `list_my_invitations`, `respond_to_agency_invitation`, `leave_agency` |
| Calendario e account collegati | `sync_my_calendar`, `list_connected_accounts` e i tool collegati |

Password, chiavi, permesso delle notifiche sul telefono e primo accesso a Google o ChatGPT si fanno solo nell'app, in Profilo. Non chiedere mai una password in chat.

## Notifiche

1. Leggi le scelte attuali. Ogni evento vale `now` (subito), `digest` (nel riepilogo), `app` (solo nell'app) o `off` (mai).
2. Per «troppe notifiche» proponi prima una scelta pronta (`preset`: `essential`, `suggested`, `everything`), poi le singole eccezioni.
3. Mostra cosa cambia, salva e rileggi.

## Lavora come un agente

1. `list_my_agents`, poi `switch_agent` con il suo id. Se il nome non è unico chiedi quale.
2. Chiama `get_working_profile` e di' chiaramente a nome di chi lavori, anche prima di ogni scrittura.
3. Il passaggio vale per tutte le chat della stessa app e finisce dopo 4 ore senza uso. Per «torna a me» passa `agent_id: null`.
4. Da agente il profilo della persona non si tocca: prima torna a lei.

## Conferme

Prima di far uscire un dispositivo, scollegare un'app o un account, rispondere a un invito o uscire da un'agenzia: di' cosa si perde, ripeti il nome esatto e aspetta un sì. Dopo, rileggi e riporta il risultato vero.

Se scolleghi l'app che stai usando, il collegamento finisce lì: fallo per ultimo e avvisa prima.
