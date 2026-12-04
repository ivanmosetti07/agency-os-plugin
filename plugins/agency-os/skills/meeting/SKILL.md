---
name: meeting
description: Crea, consulta o modifica meeting Agency OS con partecipanti, cliente, progetto, data, agenda, note, transcript e follow-up precompilati. Usala per preparare, registrare o chiudere una riunione e le azioni conseguenti.
---

# Meeting

Leggi [campi e mutazioni](../agency-os-operations/references/campi-e-mutazioni.md) e [controlli di sicurezza](../agency-os-operations/references/controlli-di-sicurezza.md). Scopri gli schemi correnti di `meetings`, `calendar`, `clients`, `projects`, `team`, `tasks` e `assets`.

## Creare un meeting

Risolvi agenzia, cliente/progetto e partecipanti; controlla duplicati e conflitti su tutti i calendari accessibili. Precompila titolo, tipo, data, orario, durata, fuso, luogo/link, partecipanti, agenda, obiettivi, materiali e promemoria. Non inventare disponibilità, invitati o link di videoconferenza.

Se manca un dato obbligatorio, mostra tutto ciò che è già pronto e chiedi insieme i soli campi scoperti. La creazione in Agency OS non prova la sincronizzazione esterna: verifica l'ID calendario e rileggi l'evento nel calendario corretto. Se la prova manca, dichiara la sincronizzazione non confermata e verifica il collegamento; non creare un duplicato manuale su Google Calendar come rimedio. Agency OS resta la fonte del meeting cliente.

## Modificare un meeting

Leggi meeting, note, transcript, allegati, partecipanti e follow-up. Conserva i campi esistenti non citati. Dalle note estrai decisioni, owner e scadenze, ma prepara le task conseguenti come lotto separato e chiedi i dati non ricavabili; per le proposte dell'AI segui la sezione qui sotto.

Dopo la modifica verifica il meeting e ogni follow-up. Non dichiarare consegnata una notifica o un invito senza prova nel sistema destinatario.

## Riepilogo, azioni e opportunità dopo il meeting

Sono due comandi distinti e nessuno dei due crea o modifica task da solo:

- `generate_meeting_summary` scrive riepilogo, decisioni, sentiment e bozza dell'email di follow-up del meeting;
- `generate_meeting_follow_ups` propone azioni e opportunità leggendo il contesto (task aperte del progetto o del cliente, progetti, opportunità, preventivi, membri, voci già gestite). Ogni proposta è `create` (una cosa nuova) oppure `update` di una task, un progetto, un'opportunità o un preventivo che esiste già, con `target_kind`, `target_id`, la modifica proposta e il motivo.

`trigger_meeting_insights` resta come alias che fa entrambe le cose e non crea più task.

Mostra le proposte all'utente e applica solo quelle che approva, una per una, con `convert_meeting_follow_up_item`: `update` applica l'aggiornamento al record esistente; `task`, `project`, `quote` o `lead` lo creano come nuovo («Crea come nuova» su una proposta di aggiornamento). «Lead» su un meeting già collegato a un cliente apre un'opportunità su quel cliente invece di creare un nuovo lead. Le scritture commerciali (preventivi, lead, aggiornamenti di opportunità e preventivi) sono riservate agli admin. Dopo ogni conversione rileggi il record con `get_meeting` e con lo strumento del dominio.
