# Succulent & Cactus Collector — Version 2.0

## New in v2.0
**Better photos (from Stapeliad Collector v1.6.8–1.6.9, using this app's own photo types)**
- **Photo enhance:** brightness, colour and sharpness are improved after each shot. It runs in the background, so the camera doesn't freeze. Tap a photo to compare Enhanced and Original, then keep or delete it.
- **Steady shot:** the camera waits until the phone is still. **Macro burst** takes 4 shots and keeps the sharpest. There is also a **2-second timer** and slightly darker exposure, so pale flowers and white spines don't burn out.
- **Phone camera app** button (light blue) for phones where the built-in camera is poor, with a short tip.
- **Faster with big collections:** small 320 px thumbnails are used on the cards, and the plant groups open as you scroll. 500 plants open in under half a second. Thumbnails are left out of backups, so backups stay small.

**Easier for beginners**
- **Common names:** about 150 English and Afrikaans names (jade plant / plakkie, spekboom, kokerboom, turksvy, string of pearls, living stones…). They show under the scientific name on each card and work in the search box.
- **Quick find** when adding a plant: type any name ("spekboom", "jade", "bunny ears") and tap the match. Genus, species and family are filled in for you.
- **Growing season:** summer and winter growers are filled in automatically from the genus. Each potted plant shows "💧 Growing — water when dry" or "💤 Resting — keep almost dry" for the current month (southern hemisphere; set `hemisphere: 'north'` in config.js to swap).
- **Watering and feeding reminders:** the reminder list now has 💧 Watering and 🌱 Feeding as well as pests and fungus. No product is needed.

**For serious collectors**
- **Sort** the collection by Name, Newest first or Recently flowered. The choice is remembered.

Same as before: the separate database (the Stapeliad app's plants are never touched), the unlock codes (codes from v1.0/v1.1 still work), English/Afrikaans, and all v1.1 features.

## New in v1.1 (features from Stapeliad Collector v1.6–v1.6.7)
- **Install help:** an install bar with steps for Android, iPhone, PC and Mac, and a "Put the app on my phone or computer" button if someone tapped "Not now". Inside Facebook/Instagram the red "open in your browser" bar shows instead.
- **Show me an example:** adds one sample plant (golden barrel cactus) that can be removed again.
- **Where it grows in the wild:** a pick-list of SA provinces, African countries and islands, and the cactus countries of the Americas. Optional GPS with "Use where I am", and "Hide the exact place" for rare or endangered plants (blurred on screen and left out of the Excel table and shared lists).
- **How many plants of this one?** and **Colour variation / form** (variegated, crested, monstrose, flower and spine colours).
- **Import my Excel list:** Excel (.xlsx) or CSV, including pictures placed in the cells. Imported photos are made smaller (900 pixels) to save space.
- **Quick help:** the same plant in different colours, more than one pot, moving plants between phone and PC.
- **WhatsApp backups:** "Send backup to WhatsApp", with step-by-step help. Restore accepts the file whatever its ending.
- **For sale:** a For sale button on each plant card, a Word list of plants for sale, and "Send sale list to WhatsApp" with the heading "Succulents & cacti – [your name]'s plants for sale".
- **Resources:** websites, societies and books for succulent and cactus collectors, in a list that opens and closes.

The v1.0 features below are all kept, including the free Frandsen book card, the Facebook/Instagram warning bar and the Welcome guide button.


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

- **Demo copy and R149 licence.** The app is fully working but shows a DEMO COPY bar and a demo note on printed labels and the Word plant list. After an R149 EFT you make an unlock code with the private Code Maker (not part of this folder) and send the buyer a link or code. Once unlocked, the bar disappears and the app shows "Licensed to [name]" in the footer and on the Word list. The licence is saved in backups, so restoring on a new phone keeps it. **Fill in your EFT details and contact in `config.js` → `licence`.**

- **Free reference book:** a card under the growing guide links to the free book page and PDF of *Succulents of Southern Africa* by Robin Frandsen (hosted by Cactuspro), with a note that it is a very large file best downloaded on a PC or laptop.
- **One licence, all your devices:** buyers open the app on their laptop or PC and enter the same code, or restore a backup (the licence travels with it). This is stated in the terms and on the licence screen.

## Bringing plants over from Stapeliad Collector
In Stapeliad Collector tap **Back up now**, then in this app tap **Restore from a backup** and choose that file. Plants, photos, flowering logs and treatments come across; the old app is not changed.

## Hosting
Upload the folder to its own web address (or its own folder on the same site) and open `index.html`. It works offline after the first visit.

© 2026 Henry van der Schyff. Independent project.
