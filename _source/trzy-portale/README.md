# Trzy portale przemysłowe MSW

Źródła portali: transport pneumatyczny, piece rozpływowe oraz kontrola wizyjna.
Każdy portal ma 18 dokumentów HTML, arkusz stylów, skrypt formularza i własną mapę witryny.

Przebudowa z katalogu głównego repozytorium:

```sh
node _source/trzy-portale/generate.mjs
cp -R _source/trzy-portale/site/* ./
```

Przed publikacją sprawdź licencje i adresy fotografii Wikimedia Commons,
odnośniki techniczne, treść usług, numer kontaktowy oraz działanie formularza.
Formularz przygotowuje wiadomość WhatsApp w przeglądarce; nie zapisuje danych na serwerze.
Nie używaj zdjęć ilustracyjnych jako dokumentacji realizacji MSW.
