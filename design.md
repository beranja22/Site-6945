# U Mikeše — design systém

Rustikální pizzerie s pecí na dřevo. Vizuál: teplý, kouřový, řemeslný. Ne "startupový".

## Barvy

| Token | Hex | Použití |
|---|---|---|
| `--umk-char` | `#1A120D` | hlavní tmavé pozadí (hero, footer, menu) |
| `--umk-char-2` | `#241811` | sekundární tmavý panel |
| `--umk-cream` | `#F4E9D8` | světlé pozadí sekcí, text na tmavém |
| `--umk-cream-2` | `#EADCC4` | jemné odlišení světlých ploch |
| `--umk-brick` | `#C0442B` | primární akcent (CTA, čísla, podtrhy) |
| `--umk-ember` | `#E8842A` | žhavý sekundární akcent, glow za pecí |
| `--umk-olive` | `#6C7A4B` | doplňkový akcent (bazalka, tagy) |
| `--umk-sand` | `#A98D6B` | tlumený text, popisky, linky |

Pravidlo: tmavé a světlé sekce se střídají. Cihlová jen na akcenty, nikdy jako velká plocha.

## Typografie

- Display: **Fraunces** (variable, opsz/soft/wonk) — nadpisy, ceny, číslice. Váhy 500–800.
- Body: **Poppins** — 400/500/600.
- Nadpisy: `tracking-tight`, velké skoky ve velikosti (clamp).
- Popisky/eyebrow: Poppins 500, `uppercase`, `tracking-[0.28em]`, 11–12 px, barva sand.
- Line-height těla 1.7.

## Layout

- Max šířka obsahu 1200 px, gutter 24 px (mobil) / 48 px (desktop).
- Vertikální rytmus sekcí: 96 px mobil / 160 px desktop.
- Asymetrie: menu jako dvousloupcový "účet" s tečkovaným vodičem k ceně, ne kartičky.
- Galerie: nepravidelný grid (span 2 na vybraných dlaždicích), ne uniformní mřížka.
- Rohy: převážně ostré (0–2 px). Kulaté jen u pilulek/tlačítek (`rounded-full`).

## Textury a pozadí

- Jemný filmový šum přes tmavé sekce (SVG feTurbulence data URI, opacity ~0.05).
- Radiální "ember" záře v hero a v pruhu s pecí.
- Fotky s tmavým gradientem shora i zdola pro čitelnost textu.

## Komponenty

- **Tlačítko primární**: cihlová plocha, krémový text, `rounded-full`, hover posun `-translate-y-0.5` + hlubší stín.
- **Tlačítko sekundární**: 1px krémový/uhlový obrys, průhledné pozadí.
- **Eyebrow**: malý cihlový čtvereček + uppercase popisek.
- **Řádek menu**: název (Fraunces 600) + složení (Poppins 400, sand) vlevo, tečkovaná linka, cena vpravo.
- **Tag**: pilulka s 1px obrysem, uppercase 10 px (např. VEGE, PIKANTNÍ, NOVINKA).

## Pohyb

- Jedna orchestrovaná animace při načtení hero: postupné odkrytí (opacity + y 24px, stagger 90 ms), Motion (`motion/react`).
- Sekce níže: `whileInView` fade-up, jednou, `amount: 0.25`.
- Hero fotka: pomalý ken-burns zoom (18 s), respektuje `prefers-reduced-motion`.

## Jazyk

Čeština, tykání zákazníkovi nepoužíváme — neutrální, stručné, řemeslné formulace. Ceny v Kč bez desetinných míst.
