# Pizzeria Fiamma — Torneus Studios exempelsajt (Växa)

Statisk pizzeriasajt. Visar Växa-paketet (**29&nbsp;900&nbsp;kr**).

- **Lokal:** `~/Projects/exempel-pizzeria-fiamma`
- **Produktion (mål):** https://pizzeria.torneusstudios.se
- **Parent brand:** [Torneus Studios](https://torneusstudios.se)

## Växa-extras

- Meny + dagens lunch från `data/menu.json` (står in för adminpanel)
- Filter: pizza, sallad, vegetariskt, glutenfritt
- Foodora/Wolt-länkar, bordsbokning, öppettider, karta

## DNS (pizzeria.torneusstudios.se)

Domänen är tillagd i Vercel (`verified`) men DNS hos One.com saknar pekning (`misconfigured`).

| Typ   | Namn       | Värde                                   |
|-------|------------|-----------------------------------------|
| CNAME | `pizzeria` | `2a766aca9b8d404a.vercel-dns-017.com`   |

Fallback: `cname.vercel-dns.com`.

Live redan nu: https://exempel-pizzeria-fiamma.vercel.app
