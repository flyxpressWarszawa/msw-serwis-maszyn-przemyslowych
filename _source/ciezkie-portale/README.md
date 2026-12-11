# Trzy portale ciężkich maszyn MSW

Źródło 90 stron HTML (3 × 30), 72 poradników (3 × 24) i sześciu autorskich wizualizacji. Hosting: GitHub Pages w repozytorium `flyxpressWarszawa/msw-serwis-maszyn-przemyslowych`, katalogi `palownice-kafary`, `otaczarki-asfaltowe`, `kruszarki-mobilne`.

Każda strona ma widoczny telefon 570 933 114, formularz otwierający przygotowaną wiadomość WhatsApp, stopkę i powiązania wewnętrzne. Tekst poradników ma co najmniej 1500 słów w części artykułowej; wizualizacje są oznaczone jako poglądowe. Grafiki źródłowe wygenerowano na potrzeby projektu i przekształcono do WebP z wariantem mobilnym.

Generowanie: `node generate.mjs` z katalogu roboczego projektu. Kontrola: `python check.py`. Nie podmieniać dokumentacji producenta poradnikiem; wartości graniczne i procedury są zależne od modelu.
