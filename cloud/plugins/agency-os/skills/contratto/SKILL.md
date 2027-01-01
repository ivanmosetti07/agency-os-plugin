---
name: contratto
description: Prepara, corregge, fa rivedere e segue fino alla firma i contratti di Agency OS partendo da cliente e preventivo, oppure registra un contratto fatto altrove. Usala per "prepara il contratto", "manda in revisione il contratto", "a che punto è la firma", "contratti da rinnovare", "copia il link del contratto".
---

# Contratto

Prima di iniziare chiama `get_working_profile` con `skill: "contratto"`, se lo schema la accetta, altrimenti senza `skill`. Con più agenzie chiedi quale e passa sempre `agency_id`. Scopri sempre tool e schema correnti.

I contratti li vedono e li cambiano solo gli admin.

## Sequenza
1. Cerca con `list_contracts` se per quel cliente o preventivo ce n'è già uno.
2. `prepare_contract` con `client_id` e, di solito, il preventivo accettato: l'app scrive parti, servizi, importi, tempi e condizioni.
3. `get_contract` dice cosa manca. Completa i dati con `save_contract_details`. Un dato che non hai si chiede, non si inventa.
4. Correggi solo gli articoli che servono con `update_contract_text`. Dopo una modifica rileggi il testo.
5. `review_contract` con `open_link` dà il link per il professionista che rivede. I suoi commenti si risolvono uno per uno.
6. Firma e invio: prima firma l'agenzia, nell'app. Dai alla persona `app_url`. Non puoi firmare al suo posto.
7. `contract_client_link` con `get` restituisce il link del cliente già aperto.

## Regole
- Il testo generato va sempre fatto rivedere a un professionista: dillo ogni volta.
- Mentre il cliente deve firmare il testo è bloccato. `manage_contract_signature` con `cancel` annulla la richiesta: chiedi conferma, il link smette di funzionare.
- Un contratto firmato nell'app non si riapre e non si elimina. Per cambiarlo serve un nuovo accordo.
- Firmato su carta: `mark_signed`, con la data e, se c'è, il link del file.
- Un contratto già esistente, senza testo da scrivere, si registra con `create_contract`.
- L'email al cliente si prepara, la invia la persona dall'app.
