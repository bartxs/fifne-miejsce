# Website Brief: Fifne Miejsce — beauty salon (manicure / pedicure / lashes & brows), Poznań

<!-- Phase 1 discovery (from-scratch). Interview complete; remaining gaps in §8. -->

## 1. Business & audience
- **Trade:** Beauty salon — paznokcie (manicure/pedicure), rzęsy & brwi (lashes & brows), makijaż permanentny.
- **Owner / stylist:** Magdalena Sołtysik — **solo** operator (no team). The site should carry a personal, first-person voice, not a corporate "zespół" tone.
- **Location:** ul. Nowina 12, 60-589 Poznań, Poland.
- **Site language:** Polish primary. Possible English switch later (build copy so a second locale can be added; don't block launch on it).
- **Audience:** Women, ~20–50 years old. Mix of new and returning clients; price positioning is **mid-to-premium** (e.g. przedłużanie żelowe 230 zł, makijaż permanentny 800 zł).
- **Primary conversion action:** **Phone call / SMS to book** — tel. 793 476 702. This is THE action; every page funnels to it. No online-booking system to integrate.

### Contact (confirmed except where noted)
- **Address:** ul. Nowina 12, 60-589 Poznań ✅
- **Phone:** +48 793 476 702 ✅ (primary CTA)
- **Instagram:** @fifnemiejsce ✅
- **Facebook:** facebook.com/fifnemiejsce ✅
- **Email:** none — phone/SMS only for now.
- **Opening hours:** Pon–Sob **10:00–19:00**, **Niedziela nieczynne** (hours flexible, may change later).
- **Booking:** call **or** SMS — both fine.
- **Products / partner:** uses **Indigo** professional products; storefront carries an **Indigo Nailsalon** badge. Salon open **since 2018**. Holds multiple certificates (mostly Indigo) — specifics TBD.

## 2. Site map
Single-page or lightweight multi-page; the business is small and phone-driven, so a **long one-page site** with anchor nav is the natural fit:
1. **Hero** — name, what/where, one-line promise, click-to-call button.
2. **Usługi / Cennik** — full price list, grouped (Paznokcie · Rzęsy & Brwi · Makijaż permanentny).
3. **O mnie** — Magdalena's personal story / approach (solo stylist).
4. **Galeria** — portfolio of work (from Instagram).
5. **Opinie** — client reviews / social proof _(pending real quotes)_.
6. **Kontakt** — address, map, phone, hours, Instagram. Repeated call-to-book CTA.
(Optional later: separate `/cennik` and `/galeria` pages if the one-pager gets long; an EN locale.)

## 3. Page anatomy
**Hero** — logo (script "Fifne Miejsce" + heart), tagline, location line ("Poznań · Nowina 12"), big **Zadzwoń / Umów wizytę** button (tel: link). Background: salon/work photo with blush overlay.
**Usługi / Cennik** — three grouped cards (see §4 for full list). Each row = service + price. Add-ons ("+10 zł") shown as modifiers under the relevant group. CTA at the bottom: call to book.
**O mnie** — portrait of Magdalena, short warm first-person bio, what makes the salon "fifne" (a nice place): atmosphere, attention, quality products.
**Galeria** — grid of nail/lash/brow close-ups + interior. Lazy-loaded.
**Opinie** — 2–4 quoted reviews with first name; star rating; link to Google/FB. _(needs content)_
**Kontakt** — embedded Google Map, address, click-to-call, opening hours, Instagram link, simple "how to book" note (zadzwoń lub napisz SMS).

## 4. Content inventory

### Cennik (full — source: salon's official price card)
**PAZNOKCIE / PEDICURE**
- Manicure hybrydowy — **150 zł**
- Przedłużanie żelowe — **230 zł**
- Uzupełnienie żelowe — **170 zł**
- Stylizacja babyboomer — **+10 zł**
- Stylizacja french manicure — **+20 zł**
- Efekty: syrenka, glammer itd. — **+10 zł**
- Cyrkonie Swarovskiego — **+0,50 gr/szt.**
- Zdobienia ręcznie malowane — **od 10 do 20 zł**
- Rekonstrukcja paznokcia złamanego — **+30 zł**
- Pedicure — **120 zł**
- Pedicure z hybrydą — **190 zł**

**RZĘSY / BRWI**
- Przedłużanie rzęs 1:1 — **200 zł**
- Uzupełnienie rzęs 1:1 — **170 zł**
- Przedłużanie rzęs 2D, 3D — **230 zł**
- Uzupełnienie rzęs 2–3D — **190 zł**
- Przedłużanie rzęs 4–5D — **250 zł**
- Uzupełnienie rzęs 4–5D — **210 zł**
- Laminacja rzęs — **170 zł**
- Ściągnięcie rzęs — **60 zł**
- Laminacja brwi — **130 zł**
- Architektura brwi — **120 zł**
- Permanent make up – metoda pudrowa — **800 zł**
- Dopigmentowanie permanent make up (do 8 tygodni) — **180 zł**
- Dopigmentowanie permanent make up (po 12 miesiącach) — **400 zł**

### Reviews (real client quotes — usable as social proof)
- "Chyba tylko Pani Magda potrafi zrozumieć moje fanaberie w sprawie paznokci! Polecam serdecznie! 😊"
- "Najlepsza stylizacja rzęs, piękny efekt, fachowo doradzone i założone!"
- "Bardzo dobra lokalizacja, wszystko sterylne a usługa pięknie i profesjonalnie wykonana. Polecam."
- "Elegancki, sterylny salon. Usługa wykonana bardzo profesjonalnie. Jestem mega zadowolona. Polecam."
- "Super pełen serwis. W jednym salonie robię wszystkie usługi i to na najwyższym poziomie! Pełen profesjonalizm, a do tego świetna atmosfera."
- **Source:** Google reviews. OK to display with first name + star rating.
- _Recurring themes worth pulling into headlines:_ sterylność/profesjonalizm, "wszystko w jednym salonie", świetna atmosfera, Magda understands what the client wants.

### "O mnie" facts
- Solo stylist **Magdalena Sołtysik**. Salon operating **since 2018**.
- Works on **Indigo** professional systems; multiple **certyfikaty** (mostly Indigo) — exact list TBD/skip for now.
- Personal, warm service ("Pani Magda") is a real differentiator per reviews.

### "O mnie" — draft copy (PL, Claude — client to approve/tweak)
> **Cześć, jestem Magda.**
> Fifne Miejsce tworzę od 2018 roku — to mój mały, przytulny salon w Poznaniu,
> w którym zadbasz o paznokcie, rzęsy i brwi w jednym miejscu. Pracuję na
> profesjonalnych produktach Indigo i nieustannie się szkolę, bo zależy mi,
> żeby każdy efekt był dopracowany w najmniejszym szczególe — i żebyś wyszła
> stąd w pełni zadowolona.
> Najbardziej cenię sobie spokojną, miłą atmosferę i czystość na każdym etapie.
> Chcę, żeby Fifne Miejsce było dokładnie tym, co nazwa obiecuje — fajnym
> miejscem, do którego chętnie wracasz.
> **Zadzwoń lub napisz — umówimy termin, który Ci pasuje.**

### Assets (in `./reference/`)
- **Logo:** `logo.png` — clean **pink heart + charcoal "Fifne Miejsce" script** on transparent background. Usable as-is; recreate/vectorize only if a larger asset is needed.
- **Storefront / signage:** light **blue-grey** sign panel, charcoal script, plus **Indigo Nailsalon** branding on the window. (Note: signage is cool-toned, while the price card is blush — see §5 for palette reconciliation.)
- **Photos (17 supplied):**
  - `magdainfrontofsalon.jpg` — Magda outside the salon with balloons/flowers; good **hero + About** candidate, shows the branded storefront.
  - `magdaworking.jpg` — Magda performing lash extensions with GLAMCOR lamp & Indigo kit; ideal **process / O mnie** shot.
  - `1.jpg`–`15.jpg` — editorial nail macros (e.g. burgundy + gold snowflake art with gold ring on linen; pearl French tips with glitter on blue fur). High quality, on-brand "glam". Some carry the Fifne Miejsce watermark; a couple show a faint Instagram/Indigo overlay to crop.

## 5. Design language
- **Three adjectives (client):** profesjonalny, glam, ciepły.
- **Palette — reconciled from price card + signage:** the brand uses both a **blush** world (price card) and a **dusty blue-grey** world (signage). Recommend leading with **blush as primary**, **blue-grey as a cool secondary/neutral**, and the **pink heart** as the signature accent — this honours the existing logo while keeping the warm/glam brief.
  - Blush pink (primary): approx **#ECC9CF**
  - Dusty blue-grey (secondary/neutral): approx **#AEB8BE** (from signage panel)
  - Heart / accent pink: approx **#E0739B → #C98A95**
  - Charcoal text: approx **#33302F**
  - Soft gold / champagne (glam micro-detail, from the jewellery & art in photos): approx **#C9A66B**
  - White: **#FFFFFF**
- **Logo:** existing hand-script "Fifne Miejsce" + two-tone heart. Reuse if a clean file exists; otherwise recreate the script + heart faithfully.
- **Type:** heading = heavy condensed sans (matches the "CENNIK" lettering); accents/name = handwritten script echoing the logo; body = clean modern sans. 
- **Imagery:** the real portfolio is editorial macro on textured neutrals (linen, fur) with gold detailing — lean into that. Warm, feminine, generous whitespace.
- **Direction (Claude — client gave free creative rein):** Elegant editorial-glam **one-pager**. Blush negative space, oversized script accents, fine **gold** detailing for the "glam" note, the strong macro photography doing the heavy lifting, and a **sticky Zadzwoń** button. Warm and boutique, not clinical — "fifne miejsce" = a nice place; inviting and personal (solo artist), with sterility/professionalism (a repeated review theme) signalled subtly.

## 6. UX patterns
- **Nav:** sticky top bar with anchor links (Usługi · O mnie · Galeria · Opinie · Kontakt) + persistent phone CTA.
- **Mobile:** sticky bottom **click-to-call** bar (tel:+48793476702) — the whole site is a funnel to the phone.
- **Forms:** none required at launch (booking is by phone/SMS). Optional later: simple contact form.
- **Animation:** subtle fade/slide on scroll; restrained, premium.
- **Map:** embedded Google Map for Nowina 12.
- **Language switch:** PL default; design a clear PL/EN toggle slot in the nav for later.

## 7. Critique & direction
From-scratch, so emulate/avoid notes:
- **Emulate:** boutique nail/lash studios that lead with strong macro photography, a single bold accent colour, and a clear price list (clients in this space want prices upfront — keep the cennik prominent and complete).
- **Avoid:** generic template "spa" sites with stock photos and buried contact info; multi-step booking funnels (wrong for a phone-first solo salon); cluttered service grids. Avoid cold/clinical greys — the brand is warm blush.
- **Strategic emphasis:** trust + ease of booking. A solo stylist sells herself — the "O mnie" + real photos + reviews do the converting; price transparency removes friction; the call button must be unmissable everywhere.

## 8. Open questions & missing content
**All resolved:** hours (Pon–Sob 10–19, Niedz. nieczynne) · phone/SMS only, both OK · 5 real **Google** reviews, OK with first name + stars · O mnie facts (Indigo, since 2018) + approved draft copy above · `logo.png` clean & usable · 17 photos incl. portrait · Google **map embed OK** at Nowina 12 · English = post-launch (copy kept locale-ready) · no domain yet (early stage, exploring look & feel).

**Deferred (non-blocking):**
1. **Certificate details** — specific Indigo trainings to name — _skip for now; can add later for credibility._
2. **"O mnie" copy** — draft written (see §4); awaiting Magda's final sign-off/personal tweaks.
