---
name: economics
description: Legge e gestisce i conti dell'agenzia in Agency OS, cioè entrate, uscite, fatture, spese, movimenti del conto, carte, guadagno per cliente, tasse e obiettivi dell'anno. Usala per «come vanno i conti», «chi non ha pagato», «collega questo bonifico», «quanto guadagno da questo cliente», «quanto devo mettere da parte per le tasse», «registra una spesa», «riconosci sempre questo fornitore», «dividi le spese in comune».
---

# Economics

Scopri sempre tool e schema correnti nel toolset `finance`. Prima di iniziare chiama `get_working_profile` con `skill: "economics"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`.

È tutto riservato agli admin. Se il tool dice di no, dillo così, senza cercare altre strade.

## Cosa si può fare

| Richiesta | Tool |
|---|---|
| Come vanno i conti, guadagno per cliente, dove recuperare, tasse, fine anno | `get_economics_summary` con `view` |
| Movimenti da sistemare | `list_bank_movements` |
| Collegare, scollegare, segnare un movimento | `link_bank_movement`, `unlink_bank_movement`, `mark_bank_movement` |
| Conti, carte, incassi da controllare, spese in comune | `get_money_accounts`, `set_card_name`, `set_shared_costs_rule` |
| Fatture | `list_invoices`, `get_invoice`, `create_invoice`, `update_invoice`, `mark_invoice_paid`, `note_invoice_reminder`, `delete_invoice` |
| Pagamenti di una fattura | `list_payments`, `record_payment`, `delete_payment` |
| Spese | `list_expenses`, `create_expense`, `update_expense`, `set_expenses_recurrence`, `delete_expense` |
| Nomi di software e collaboratori | `list_expense_names`, `set_expense_names` |
| Riconoscere sempre un cliente o un fornitore | `list_qonto_client_rules`, `create_qonto_client_rule`, `list_qonto_expense_rules`, `save_qonto_expense_rule` |
| Tasse pagate | `list_tax_payments`, `record_tax_payments`, `remove_tax_payment` |
| Obiettivi e regime dell'anno, margine | `get_annual_plan`, `upsert_annual_plan`, `set_profit_settings` |

## Come procedere

1. Per una domanda sui numeri parti da `get_economics_summary`: usa le stesse regole della pagina. Non rifare i conti a mano. Di' sempre il periodo.
2. Prima di creare una fattura o una spesa cerca se c'è già. Se nasce da un movimento, creala collegata.
3. Per collegare confronta importo, data e nome. Se l'importo è diverso, dillo e chiedi: può essere un acconto.
4. Prima di creare una regola leggi quelle che ci sono e scegli un testo che trovi solo quel cliente o fornitore. Poi riporta quanti movimenti ha collegato.
5. Le fatture arrivate dal conto tengono numero, importo e date: si cambiano solo cliente, stato, note e file.
6. Per una scadenza fiscale prendi la chiave dalla vista `taxes`.

Il sollecito si manda dall'app: qui prepari il testo e, dopo l'invio, usi `note_invoice_reminder`.

## Conferme

Chiedi un sì, dicendo la conseguenza, prima di:
- eliminare fatture, spese, pagamenti, regole o tasse segnate;
- creare una regola che crea anche le fatture, o applicarla a molti movimenti;
- collegare importi diversi;
- cambiare obiettivi, regime, margine o la divisione delle spese in comune: valgono per tutta l'agenzia.

Le tasse sono una stima e non sostituiscono il commercialista: dillo quando dai un numero. Non dare consigli su investimenti. Importi e compensi sono riservati: non riportarli in task, commenti, documenti o messaggi ad altre persone.
