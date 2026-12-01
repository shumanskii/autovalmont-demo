# Autovalmont – web

Statický web (HTML/CSS/JS), bez build kroku. Funguje na GitHub Pages.

## Nasazení na GitHub Pages
1. Vytvořte repozitář a nahrajte obsah této složky do kořene (soubor `index.html` musí být v kořeni).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Web poběží na `https://<uživatel>.github.io/<repozitář>/`.

## Formulář žádosti
GitHub Pages nemá server. Formulář je ve dvou režimech:
- **Bez nastavení** otevře e-mail pro `dilna@autovalmont.cz` s vyplněnými údaji (funguje hned).
- **Odesílání na pozadí:** zaregistrujte formulář na https://formspree.io, zkopírujte jeho ID a v `index.html` nahraďte `YOUR_FORM_ID` (2×: atributy `action` a `data-endpoint`).

## K dokončení
- `gdpr.html` – vložte původní text „Informace o zpracování osobních údajů“.
- Mapa Google je vložená přes adresu „Před skalkami I/142, Praha 10“. Zkontrolujte, že špendlík stojí na správném místě; případně vložte vlastní odkaz „Sdílet → Vložit mapu“ z Google Maps.
- Fotky jsou z původního webu (malé rozlišení, cca 300 px). Pro ostřejší vzhled nahraďte vlastními v `images/`.

## Ukázkový režim (pro prezentaci majiteli)
- Černý text = původní text z autovalmont.cz. Modrý kurzivní text = doplněný návrh.
- Tlačítko v rámečku vpravo dole („Skrýt doplněný text“) schová všechen modrý text.
- Před ostrým spuštěním: smažte blok `<div class="legend-box">` v patičce a v `css/style.css` změňte pravidlo `.add` na `color:inherit;font-style:normal`.
- Řádky `[doplnit cenu]` v `cenik.html` doplní servis.
- Stránky a fotky služeb se generují ručně v HTML; fotky u služeb jsou zástupné (z původního webu).
