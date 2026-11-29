# Succulent & Cactus Collector — Version 1.0

An offline collection manager for succulents and cacti, focused on southern Africa. Based on Stapeliad Collector v1.5 by Henry van der Schyff, with the same tools: plant records, photos and macro camera, flowering log, pests and treatments, lost plants, wishlist, backups, Word plant list, labels with QR codes, and simple / advanced mode.

## What's new
- **New name and its own storage.** It runs as a separate app next to Stapeliad Collector: its own database, its own offline cache and its own home-screen icon. The two apps never touch each other's plants, even on the same phone.
- **Afrikaans.** The home page shows its own Afrikaans cover (cover-af.jpg). Tap **English / Afrikaans** at the top. The choice is remembered on the device. Plant names, your notes and saved data stay as they are. Translations are in `i18n.js` if anything needs changing.
- **New built-in plant list (about 1,290 names in 163 genera)**, grouped by plant group in the genus list:
  Cacti · Aloes & relatives · Haworthias · Mesembs (vygies) & living stones · Crassula family · Euphorbias · Stapeliads & Ceropegia (trimmed to the commonly grown species) · Caudiciforms, bulbs & shrubby succulents · Other succulents.
  Any other name can still be typed in. Edit `checklist.js` to add species.
- **Family filled in automatically** from the genus (Cactaceae, Aizoaceae, Asphodelaceae…).
- **Plant group filter** on the home screen.
- **Legal reminders:** the CITES field is suggested for cacti, aloes, succulent euphorbias, Hoodia, Pachypodium, Anacampseros and Welwitschia (with Appendix I species marked), and plants on South Africa's NEMBA Alien & Invasive Species Lists (e.g. many Opuntia, Cylindropuntia, Harrisia, Cereus jamacaru, Agave americana, Kalanchoe delagoensis) show a red warning and an "⚠ Invasive (NEMBA)" tag. These are reminders only: always check the current lists.
- **Name updates:** synonyms such as *Aloe dichotoma → Aloidendron dichotomum*, *Haworthia fasciata → Haworthiopsis fasciata*, *Echinocactus grusonii → Kroenleinia grusonii* and *Sansevieria → Dracaena* are suggested in "Accepted name".
- **New growing guide** for succulents and cacti (summer vs winter growers, Highveld frost and hail, mixes per plant group).
- **Photo types** are now Flower, Macro close-up, Whole plant and Side view. Loss causes include Hail damage.

- **Terms & conditions** (English and Afrikaans), linked from the footer and the welcome card. Add your e-mail address as `contactEmail` in `config.js` to show a contact line under the terms.

- **Demo copy and R50 licence.** The app is fully working but shows a DEMO COPY bar and a demo note on printed labels and the Word plant list. After an R50 EFT you make an unlock code with the private Code Maker (not part of this folder) and send the buyer a link or code. Once unlocked, the bar disappears and the app shows "Licensed to [name]" in the footer and on the Word list. The licence is saved in backups, so restoring on a new phone keeps it. **Fill in your EFT details and contact in `config.js` → `licence`.**

- **Free reference book:** a card under the growing guide links to the free book page and PDF of *Succulents of Southern Africa* by Robin Frandsen (hosted by Cactuspro), with a note that it is a very large file best downloaded on a PC or laptop.
- **One licence, all your devices:** buyers open the app on their laptop or PC and enter the same code, or restore a backup (the licence travels with it). This is stated in the terms and on the licence screen.

## Bringing plants over from Stapeliad Collector
In Stapeliad Collector tap **Back up now**, then in this app tap **Restore from a backup** and choose that file. Plants, photos, flowering logs and treatments come across; the old app is not changed.

## Hosting
Upload the folder to its own web address (or its own folder on the same site) and open `index.html`. It works offline after the first visit.

© 2026 Henry van der Schyff. Independent project.
