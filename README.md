# Rechenkoch – food cost și cheltuieli pentru restaurante

Aplicație web (PWA) în germană, engleză și română: https://roadaos.github.io/foodcost

## Ce face
- **Analiză lunară**: food cost, băuturi, personal, energie, chirie, risipă, comparate cu reperele din branșă; arată câți bani se pierd pe lună.
- **Rețete**: cost pe porție, food cost %, marjă, preț recomandat, analiza meniului (vedete / de scos).
- **Alergeni**: cele 14 grupe (literele A–R folosite în Austria) pe fiecare rețetă, propuse după numele ingredientelor și confirmate de om; dacă se schimbă ingredientele, rețeta trebuie verificată din nou; listă de printat.
- **Mai multe localuri**: fiecare restaurant cu datele lui; țară și monedă pe local (EUR / RON, TVA implicit).
- **Raport PDF** pentru patron (butonul din Analiză → „Salvează ca PDF”).
- **Inventar**: stoc pe produs, împărțit pe Bucătărie și Bar, cu − / +, stoc minim cu listă „de comandat”, marfă primită pe rânduri (nume; cantitate; unitate) sau citită de AI din poză (Lieferschein, factură, listă scrisă de mână), istoric și listă de inventar de printat; vânzările din casa de marcat (CSV sau poză cu Z-Bericht) se scad din stoc după ce legi o dată fiecare articol; prețuri pe furnizor din facturi, cu cel mai ieftin furnizor pe lista de cumpărături și alertă la scumpiri; stocul trece direct în „meniul zilei”.
- **Control consum**: consum calculat (porții vândute × rețetă) față de cel real (scos − rămas − aruncat), cu marjă aleasă; alarmă pe ecran, istoric, vânzări de mână sau din CSV.
- **Meteo și terasă**: prognoză din 3 modele (Open-Meteo), verdict pe terasă pentru orele de program și ce să pregătești. Gratuit doar necomercial: înainte de primul client plătitor, abonament Open-Meteo și cheia în `WX_KEY`.
- **Asistent AI**: rețetă din text sau din poză (farfurie sau rețetă scrisă, cu mod de preparare), factură citită din poză/PDF, meniul zilei din stoc.
- **Backup** ca fișier (toate localurile) și restaurare.
- **Reminder de backup**: dacă n-ai făcut backup de 7 zile, apare un banner sus („Fă backup acum” / „Mai târziu”, amânare 3 zile).
- **Export Excel (.xlsx)**: rețete, ingrediente, inventar și analiză, în foi separate (tab-ul Date → Backup). Merge și offline.
- Datele stau doar pe dispozitiv; fără cont, fără tracking.

## Fișiere
| Fișier | Rol |
|---|---|
| `index.html` | Toată aplicația |
| `sw.js` | Funcționare offline (la fiecare versiune nouă crește `CACHE`) |
| `manifest.webmanifest` + iconițe | Instalare pe telefon |
| `meteo/` | Aplicația personală „Vremea mea”: https://roadaos.github.io/foodcost/meteo/ |
| `start/` | Site-ul; vizitatorii noi ajung aici de pe adresa principală, aplicația directă e la `?app`: https://roadaos.github.io/foodcost/start/ |
| `worker/margo-ai.js` | Serverul AI (Cloudflare Worker) pentru codurile de acces ale clienților |

## AI: două moduri
1. **Cheie proprie** (`sk-ant-…`) de pe console.anthropic.com – pentru tine și teste.
2. **Cod de acces Rechenkoch** (ex. `RK-LUGER`) – pentru clienți, fără cheie proprie. Cere serverul de mai jos.

### Pornirea serverului AI (gratuit, ~20 min)
1. Cont pe https://dash.cloudflare.com → Workers & Pages → Create → Worker → numele `margo-ai`.
2. Edit code → lipești tot conținutul din `worker/margo-ai.js` → Deploy.
3. Settings → Variables and Secrets:
   - `ANTHROPIC_KEY` (Secret) = cheia ta `sk-ant-…`
   - `CODES` (Text) = `RK-TEST,RK-LUGER` (un cod pe client, separate prin virgulă)
   - `ORIGIN` (Text) = `https://roadaos.github.io`
   - opțional: KV namespace legat ca `USAGE` + `DAILY_LIMIT` = `50` (limită pe zi și cod)
4. Copiezi adresa worker-ului (ex. `https://margo-ai.<nume>.workers.dev`) în `index.html` la `const MARGO_AI_URL=''`.
5. Clientul scrie codul lui în căsuța „Cheie API Claude sau cod de acces Rechenkoch”. Când nu mai plătește, îi scoți codul din `CODES`.

## Pașii următori
### Acum (decembrie)
- [ ] Completează datele din `[paranteze]` în pagina Impressum și confidențialitate (în `index.html`, căutare după `LG=`).
- [x] Copiile duble șterse din repo (15.12.2026).
- [ ] Test cu facturi reale (Metro, Transgourmet) și 10 rețete proprii.
- [ ] Primii 2–3 testeri gratuiți (flyer + vizite).

### Ianuarie–februarie
- [ ] Gewerbe (WKO OÖ), verificare dacă e voie pe lângă job.
- [ ] Pornire server AI (mai sus) → coduri de acces pentru clienți.
- [ ] Primul client plătitor; contract de prelucrare a datelor (AVV).
- [ ] Verificare nume/marcă „Rechenkoch” și, opțional, domeniu propriu. (Fost „Margo”; cheile interne `margo-…` rămân, ca să nu se piardă datele de pe telefoane.)

### Primăvara (cu PC)
- [ ] Conturi și sincronizare în cloud (ex. Supabase) – date pe server, acces de pe orice dispozitiv.
- [ ] Plăți și abonamente (Stripe; Google Play Billing).
- [ ] Publicare pe Google Play (PWABuilder/Bubblewrap → .aab, cont dezvoltator 25 $).
- [ ] Repere de cost separate pentru România; marketing în grupuri HoReCa și diaspora.
