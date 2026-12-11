export const phone = '570 933 114';
export const phoneDigits = '48570933114';
export const root = 'https://flyxpresswarszawa.github.io/msw-serwis-maszyn-przemyslowych/';

const split = s => s.trim().split('\n').map(line => {
  const [title, symptom, signal, cause, action] = line.split('|').map(v => v.trim());
  return { title, symptom, signal, cause, action };
});

export const portals = [
  {
    slug: 'palownice-kafary', name: 'MSW Palownice & Kafary', short: 'Palownice i kafary', genitive: 'palownic i kafarów',
    eyebrow: 'GEOTECHNIKA / SERWIS MOBILNY', accent: '#e64535',
    subtitle: 'Diagnostyka układów sterowania, elektryki i hydrauliki maszyn fundamentowych',
    intro: 'Przestój palownicy zatrzymuje kolejny etap budowy. Przyjmujemy zgłoszenia dotyczące usterek układu elektrycznego, automatyki, czujników, napędów i hydrauliki maszyn do fundamentowania. Ocenę zakresu i możliwości dojazdu ustalamy po identyfikacji modelu, wyposażenia oraz warunków na placu budowy.',
    machine: 'palownicy lub kafara', place: 'plac budowy', region: 'Warszawa, Mazowsze i projekty na terenie Polski po uzgodnieniu',
    picture: 'hero-palownice.webp', detail: 'diagnostyka-palownice.webp',
    sources: [
      ['BAUER – części i serwis', 'https://equipment.bauer.de/en/parts-and-service'],
      ['BAUER – wiertnice serii BG', 'https://equipment.bauer.de/en/drilling-rigs'],
      ['Liebherr – systemy wspomagania', 'https://www.liebherr.com/en-int/deep-foundation/technology/assistent-systems-5389722']
    ],
    systems: ['Napęd obrotowy i posuw','Maszt, prowadzenie i pochylenie','Wciągarki i liny','Hydraulika siłowa','Sterowanie PLC i HMI','Czujniki ciśnienia, położenia i obrotów'],
    services: [
      ['diagnostyka-elektryczna', 'Diagnostyka elektryczna palownic', 'Obwody zasilania, wiązki, złącza, zabezpieczenia i moduły wykonawcze', 'Zanik zasilania sterownika, niestabilna komunikacja, przegrzane złącza, przerywany sygnał po ruchu masztu', 'Dokumentacja schematu, pomiary w bezpiecznym stanie, oględziny punktów narażonych na drgania i wilgoć', 'Lokalizacja uszkodzonego odcinka, naprawa lub wymiana elementu po uzgodnieniu i kontrola działania'],
      ['automatyka-plc', 'Automatyka i sterowniki PLC palownic', 'Diagnostyka sekwencji, blokad, komunikacji i panelu operatora', 'Komunikat bez jednoznacznego wyłączenia, brak zgody na ruch, rozbieżność wskazań HMI i sygnału polowego', 'Odczyt historii zdarzeń i stanów wejść, sprawdzenie uprawnień, schematu oraz wersji oprogramowania', 'Ustalenie przyczyny w obwodzie wejścia, komunikacji albo logice; test po naprawie według dokumentacji'],
      ['hydraulika-naped', 'Hydraulika i napędy robocze', 'Ciśnienie, przepływ, zawory, rozdzielacze i układy napędu', 'Słaby posuw, skoki ciśnienia, nierówny obrót, spadek wydajności po rozgrzaniu', 'Porównanie objawu z trybem pracy, oględziny przecieków, filtracji i danych pomiarowych', 'Dobór kolejności badań, wskazanie podzespołu do naprawy, weryfikacja parametrów po przywróceniu'],
      ['czujniki-kalibracja', 'Czujniki, pozycjonowanie i kalibracja', 'Pomiary kąta, głębokości, obrotów, temperatury i bezpieczeństwa', 'Niespójny odczyt masztu, utrata referencji, alarm pozycji przy prawidłowym ustawieniu mechanicznym', 'Sprawdzenie zasilania i toru sygnałowego, porównanie wskazania z rzeczywistym położeniem', 'Wymiana lub ustawienie elementu zgodnie z instrukcją producenta; kontrola blokad i zapis wyników']
    ],
    guides: split(`
Maszt nie osiąga zadanej pozycji|Ruch masztu zatrzymuje się przed pozycją roboczą|Kąt, krańcówka, ciśnienie i stan blokady|Czujnik położenia, ograniczenie hydrauliczne lub warunek sterowania|Zebrać wartości z HMI i ustalić, który warunek odcina ruch
Napęd obrotowy pracuje nierówno|Obrót głowicy pulsuje pod obciążeniem|Prąd, ciśnienie, temperatura i prędkość obrotowa|Zasilanie napędu, zawór sterujący lub mechaniczny opór|Porównać przebieg na biegu jałowym i roboczym bez przeciążania
Brak posuwu podczas wiercenia|Wciągarka lub siłownik nie realizuje polecenia|Ciśnienie, pozycja dźwigni i zezwolenie ruchu|Blokada sekwencji, zawór, czujnik lub napęd|Zapisać moment pojawienia się alarmu oraz aktualny tryb
Alarm czujnika głębokości|Wskazanie głębokości skacze albo znika|Sygnał enkodera, przewód i referencja|Przerwany przewód, zabrudzony element lub utrata kalibracji|Porównać wskazanie z położeniem mechanicznym i historią
Palownica gaśnie przy ruchu masztu|Zasilanie sterowania zanika przy przemieszczeniu|Napięcie zasilania, wiązka ruchoma i złącza|Uszkodzenie przewodu w prowadniku lub luźne połączenie|Zabezpieczyć maszynę i opisać ruch wywołujący objaw
Słaby moment obrotowy|Głowica nie utrzymuje parametrów w gruncie|Ciśnienie robocze, temperatura oleju i ograniczenia|Pompa, zawór, filtr lub aktywna redukcja mocy|Porównać z danymi producenta dla właściwego osprzętu
Komunikat błędu PLC|Panel pokazuje kod bez widocznej awarii mechanicznej|Kod, stan wejść i historia alarmów|Sygnał polowy, komunikacja albo warunek sekwencji|Zachować zdjęcie ekranu i konfigurację maszyny
HMI nie reaguje|Panel operatorski zawiesza się lub uruchamia ponownie|Zasilanie, masa, komunikacja i temperatura szafy|Spadek napięcia, złącze, panel albo sterownik|Nie resetować wielokrotnie przed zapisaniem komunikatów
Przegrzewanie oleju hydraulicznego|Temperatura rośnie po dłuższej pracy|Chłodnica, wentylator, przepływ i obciążenie|Niedrożność, brak chłodzenia lub przeciążenie|Zanotować czas i warunki, w których temperatura rośnie
Utrata komunikacji CAN|Moduły przestają wymieniać dane w trakcie pracy|Zasilanie modułów, magistrala i terminacja|Złącze, wiązka albo zakłócenia instalacji|Wskazać moduły niedostępne i okoliczności awarii
Wciągarka nie podnosi osprzętu|Zanik ruchu mimo polecenia operatora|Blokady, hamulec, zawór i ciśnienie|Warunek bezpieczeństwa, hamulec lub układ napędowy|Sprawdzić dostępne zapisy bez obchodzenia blokad
Drgania podczas wiercenia|Maszyna przenosi nadmierne wibracje|Parametry osprzętu, obrót i sygnały obciążenia|Niewyważenie, zużycie narzędzia lub usterka napędu|Opisać rodzaj gruntu i konfigurację narzędzia
Nieszczelność na rozdzielaczu|Pojawia się wyciek przy bloku hydraulicznym|Miejsce, ciśnienie i rodzaj przewodu|Uszczelnienie, złącze albo pęknięcie korpusu|Wyłączyć i odizolować, oznaczyć miejsce bez dotykania strumienia
Czujnik nachylenia pokazuje błąd|Poziomowanie nie zgadza się z obserwacją|Kąt, referencja, mocowanie i przewód|Rozkalibrowanie, uszkodzony czujnik albo zasilanie|Porównać wartości z instrukcją dla konkretnego modelu
Maszyna nie uruchamia cyklu|Start sekwencji kończy się bez ruchu|Warunki gotowości, zatrzymanie awaryjne i wejścia|Niespełniony warunek albo uszkodzone wejście|Spisać kolejność czynności i pierwszy brakujący sygnał
Filtr hydrauliczny zgłasza alarm|Wskaźnik restrykcji wraca po wymianie|Różnica ciśnień, temperatura i historia serwisu|Zanieczyszczenie, niewłaściwy wkład lub czujnik|Zweryfikować typ wkładu oraz warunki odczytu
Zanik sygnału krańcówki|Ruch kończy się poza spodziewanym punktem|Stan wejścia, pozycja i prowadzenie przewodu|Uszkodzony wyłącznik, mocowanie lub wiązka|Nie omijać zabezpieczenia; odtworzyć położenie zdarzenia
Napęd gąsienic przerywa|Przejazd maszyny jest nierówny|Ciśnienie jazdy, zasilanie i tryb terenowy|Hydraulika jazdy, sterowanie lub mechaniczne obciążenie|Zanotować stronę, teren i czas wystąpienia
Sterownik traci konfigurację|Po uruchomieniu wracają stare nastawy|Zasilanie pamięci, wersja programu i zapis|Niestabilne zasilanie albo błąd pamięci|Zabezpieczyć kopię parametrów przed zmianami
Przewody w prowadniku masztu|Usterka pojawia się na określonej wysokości|Promień gięcia, izolacja i ciągłość obwodu|Zmęczenie wiązki na ruchomym odcinku|Wskazać przedział położenia powtarzający objaw
Ciśnienie spada po rozgrzaniu|Wydajność maleje wraz z temperaturą|Ciśnienie, temperatura, przepływ i wycieki|Zużycie pompy lub nieszczelność wewnętrzna|Porównać pomiary zimnej i ciepłej maszyny
Serwis po zalaniu szafy|Po deszczu pojawiają się losowe alarmy|Wilgoć, uszczelnienie, ślady korozji i izolacja|Woda w złączach albo modułach elektronicznych|Odłączyć zasilanie i nie uruchamiać do oceny elektrycznej
Przygotowanie zgłoszenia palownicy|Serwis nie ma danych o modelu i osprzęcie|Tabliczka, kod, przebieg, zdjęcia i lokalizacja|Brak informacji wydłuża dobór diagnostyki|Przesłać model, objaw, alarm i bezpieczne zdjęcia
Odbiór po naprawie palownicy|Maszyna wraca do pracy po usunięciu usterki|Test funkcji, zapis alarmów i parametry|Niepełna weryfikacja może ujawnić wtórny problem|Zebrać wyniki testu i potwierdzić działanie blokad
`)
  },
  {
    slug: 'otaczarki-asfaltowe', name: 'MSW Otaczarki & Automatyka', short: 'Otaczarki asfaltowe', genitive: 'otaczarek asfaltowych',
    eyebrow: 'WYTWÓRNIE MAS / SERWIS MOBILNY', accent: '#eb5338',
    subtitle: 'Sterowanie wytwórnią, dozowanie, palniki, czujniki i instalacje elektryczne',
    intro: 'Awaria otaczarki oznacza utratę ciągłości produkcji. Przyjmujemy zgłoszenia diagnostyki i naprawy automatyki, elektryki, napędów, czujników oraz układów dozowania wytwórni mieszanek. Zakres pracy i dostępność specjalisty potwierdzamy po danych obiektu, sterownika oraz zasadach dostępu do instalacji.',
    machine: 'otaczarki lub wytwórni mas', place: 'zakład produkcyjny', region: 'Warszawa, Mazowsze i projekty na terenie Polski po uzgodnieniu',
    picture: 'hero-otaczarki.webp', detail: 'diagnostyka-otaczarki.webp',
    sources: [
      ['Ammann – system as1', 'https://www.ammann.com/technology/plants-technology/automation-software/asphalt-automation-software/'],
      ['Ammann – utrzymanie wytwórni', 'https://www.ammann.com/cs-CZ/plants/asphalt-plants/articles/maintenance-best-practices/']
    ],
    systems: ['Palnik i bęben suszący','Dozowniki kruszywa i asfaltu','Przenośniki i kubełki','Filtracja oraz odpylanie','Sterowniki PLC, receptury i HMI','Wagi, sondy temperatury i napędy'],
    services: [
      ['sterowniki-plc', 'Serwis PLC i automatyki otaczarek', 'Sekwencje produkcji, receptury, wejścia i wyjścia, komunikacja oraz HMI', 'Brak startu cyklu, utrata receptury, alarm modułu, rozbieżność odczytów', 'Zrzut alarmów, stan sygnałów, przegląd schematu i konfiguracji zgodnie z uprawnieniami', 'Usunięcie usterki w torze sterowania i test z operatorem po uzgodnieniu'],
      ['elektryka-napedy', 'Elektryka, falowniki i napędy', 'Szafy, zasilanie, styczniki, falowniki, silniki i instalacja polowa', 'Wyłączenia po nagrzaniu, zanik napędu, komunikat przeciążenia, niestabilne zasilanie', 'Pomiary, ocena połączeń, obciążenia i historii błędów', 'Naprawa złącza lub podzespołu, ponowna kontrola zabezpieczeń'],
      ['palnik-suszarnia', 'Palnik, suszarnia i pomiary temperatury', 'Sterowanie palnikiem, czujniki i ciąg technologiczny suszenia', 'Niestabilna temperatura, odmowa startu, alarm płomienia lub przepływu', 'Porównanie trendów, stanu blokad i sygnałów czujników z dokumentacją palnika', 'Plan naprawy po identyfikacji przyczyny, test przez uprawniony personel'],
      ['dozowanie-wagi', 'Dozowanie, wagi i transport materiału', 'Dozowniki, tensometry, podajniki, przenośniki i zawory', 'Odchyłka dawki, niezgodność masy, przerwy podawania, błąd krańcówki', 'Ocena toru ważenia, kalibracji i napędów przy konkretnym materiale', 'Wskazanie korekty, wymiany części i kontroli jakości po uruchomieniu']
    ],
    guides: split(`
Palnik nie osiąga temperatury|Temperatura kruszywa nie dochodzi do zadanej|Trend temperatury, sygnał płomienia i stan paliwa|Regulacja palnika, czujnik lub ograniczenie procesu|Zebrać trendy i kod alarmu bez ingerencji w zabezpieczenia
Odpylanie zgłasza wysoką różnicę ciśnień|Filtr workowy traci przepływ|Ciśnienie różnicowe, stan impulsów i wydajność wentylatora|Zabrudzenie, nieszczelność albo wadliwy pomiar|Zanotować warunki pracy i etap cyklu odpylania
Waga kruszywa pokazuje odchyłkę|Wsad nie odpowiada recepturze|Odczyt tensometrów, tara i podawanie|Rozkalibrowanie, tarcie mechaniczne lub błąd podajnika|Porównać surowe sygnały z kontrolną masą
Dozowanie asfaltu jest niestabilne|Porcje bitumu różnią się między cyklami|Temperatura, pompa, zawór i przepływ|Lepkość, nieszczelność lub układ sterowania|Zebrać dane receptury i warunki podgrzewania
Przenośnik taśmowy staje|Zatrzymuje się podawanie do suszarni|Prąd napędu, poślizg, krańcówki i falownik|Przeciążenie, rozciągnięcie taśmy lub czujnik|Odnotować miejsce oraz czas od startu do postoju
Suszarnia ma nierówną temperaturę|Odczyty wahają się mimo stałej receptury|Czujniki, przepływ i trend palnika|Pomiar, paliwo, materiał albo strumień powietrza|Zestawić temperaturę z wilgotnością wsadu
PLC nie rozpoczyna receptury|Operator wybiera mieszankę, lecz cykl nie startuje|Zezwolenia, statusy silosów i wejścia|Blokada technologiczna albo sygnał polowy|Zapisać pierwszy niespełniony warunek sekwencji
Utrata łączności z modułem wejść|HMI pokazuje brak części sygnałów|Zasilanie, komunikacja i diody diagnostyczne|Przewód, moduł lub zakłócenie|Zabezpieczyć konfigurację i listę alarmów
Falownik wentylatora przechodzi w alarm|Odpylanie wyłącza się w obciążeniu|Kod falownika, prąd, temperatura i łożyska|Napęd, obciążenie mechaniczne albo chłodzenie|Porównać parametry przed i po wzroście obciążenia
Niewłaściwa temperatura bitumu|Zbiornik nie utrzymuje wartości zadanej|Grzanie, obieg i czujnik temperatury|Usterka grzałki, izolacji lub pomiaru|Spisać typ ogrzewania i zakres wahań
Zawór silosu nie otwiera się|Materiał nie przechodzi do kolejnego etapu|Pozycja, pneumatyka i zezwolenie PLC|Siłownik, czujnik końcowy lub blokada|Ustalić rzeczywiste położenie i odczyt HMI
Przerwy w komunikacji HMI|Wizualizacja traci dane procesu|Sieć, zasilanie i obciążenie terminala|Złącze, switch lub urządzenie|Zapisać częstotliwość i zakres utraconych danych
Receptura znika po restarcie|Zapisane nastawy wracają do poprzedniego stanu|Pamięć, uprawnienia i kopia programu|Błąd zapisu, baterii lub synchronizacji|Zabezpieczyć eksport receptur przed zmianą
Tensometr pokazuje skokowe pomiary|Waga reaguje niestabilnie|Wiązka, ekranowanie i mechaniczne podparcie|Uszkodzony przewód lub zakleszczony zasyp|Porównać pomiar przy pustej i obciążonej wadze
Alarm płomienia palnika|Cykl wyłącza się po próbie zapłonu|Detekcja płomienia i historia sterownika palnika|Czujnik, paliwo lub układ zapłonowy|Przekazać kod bez obchodzenia automatyki bezpieczeństwa
Zator na podajniku kubełkowym|Transport gorącego materiału staje|Prąd silnika, czujnik obrotów i zasyp|Zanieczyszczenie, mechanika lub blokada|Ustalić etap zatrzymania i stan temperatury
Błąd sondy temperatury mieszanki|Wskazanie jest nieprawdopodobne|Typ sondy, przewód i porównanie pomiarów|Przerwa, zwarcie lub złe osadzenie|Zachować wartości w chwili alarmu
Wentylator odpylania wibruje|Drgania nasilają się po rozruchu|Łożyska, obroty i osady na wirniku|Niewyważenie albo uszkodzony napęd|Przerwać pracę w razie nadmiernych drgań
Zanik zasilania szafy sterowniczej|Sterownik resetuje się przy starcie silnika|Napięcia pomocnicze, masa i kolejność rozruchu|Spadek napięcia lub uszkodzone zasilanie|Zanotować, który napęd wyzwala objaw
Przegląd przed sezonem|Po przestoju trzeba sprawdzić wytwórnię|Lista silników, czujników, zabezpieczeń i filtrów|Starzenie instalacji oraz utrata kalibracji|Zaplanować kontrolę funkcjonalną z operatorem
Szafa po zapyleniu i wilgoci|Występują losowe alarmy elektroniki|Filtry, uszczelnienie, styki i temperatura|Pył przewodzący lub kondensacja|Odłączyć zasilanie i wykonać bezpieczną ocenę
Przygotowanie zgłoszenia otaczarki|Brakuje danych do ustalenia części i dojazdu|Model, schemat, kod błędu, zdjęcia i lokalizacja|Niepełny opis opóźnia diagnozę|Przesłać typ wytwórni, objaw i historię alarmów
Próba po wymianie czujnika|Po montażu trzeba ocenić działanie procesu|Sygnał surowy, HMI, blokady i próba produkcyjna|Błędna kalibracja może zafałszować recepturę|Zweryfikować tor pomiaru z uprawnionym operatorem
Kontrola po naprawie automatyki|Wytwórnia wraca do cyklu produkcyjnego|Alarmy, receptura, sekcja i zapis trendów|Naprawa jednego sygnału nie kończy odbioru|Potwierdzić kryteria odbioru i zapisać wyniki
`)
  },
  {
    slug: 'kruszarki-mobilne', name: 'MSW Kruszarki Mobilne', short: 'Kruszarki mobilne', genitive: 'kruszarek mobilnych',
    eyebrow: 'KRUSZYWO / SERWIS MOBILNY', accent: '#e84c3c',
    subtitle: 'Diagnostyka napędów, sterowników, hydrauliki i linii przesiewania',
    intro: 'Kruszarka mobilna pracuje w pyle, wibracjach i wysokim obciążeniu. Przyjmujemy zgłoszenia awarii sterowania, elektryki, czujników, hydrauliki oraz napędów przenośników i podajników. Po rozpoznaniu modelu, objawów oraz warunków na terenie zakładu potwierdzamy sposób diagnostyki i dostępność.',
    machine: 'kruszarki mobilnej', place: 'kamieniołom lub plac recyklingu', region: 'Warszawa, Mazowsze i projekty na terenie Polski po uzgodnieniu',
    picture: 'hero-kruszarki.webp', detail: 'diagnostyka-kruszarki.webp',
    sources: [
      ['Kleemann – sterowanie SPECTIVE', 'https://www.wirtgen-group.com/en-de/products/kleemann/technologies/control-technology/'],
      ['Kleemann – SPECTIVE CONNECT', 'https://www.wirtgen-group.com/en-us/products/kleemann/technologies/spective-connect/']
    ],
    systems: ['Komora szczękowa lub udarowa','Podajnik wibracyjny i przesiewacz','Przenośniki taśmowe','Hydraulika gąsienic i ustawiania','PLC, HMI, blokady i komunikacja','Czujniki obrotu, metalu i obciążenia'],
    services: [
      ['sterowanie-plc', 'Sterowniki i automatyka kruszarek', 'HMI, PLC, sekwencje startu, komunikacja i zabezpieczenia', 'Alarm bez rozruchu, fałszywy stop, brak sygnału modułu, utrata komunikacji', 'Historia alarmów, stan wejść, zasilania i zgodność z dokumentacją', 'Lokalizacja usterki, naprawa obwodu oraz test bez obchodzenia blokad'],
      ['elektryka-czujniki', 'Elektryka, czujniki i okablowanie', 'Wiązki, czujniki obrotu, detektor metalu, szafy i zabezpieczenia', 'Przerywany sygnał na wibracji, odłączenie podajnika, komunikat przeciążenia', 'Oględziny i pomiary w stanie bezpiecznym, analiza zabrudzenia i połączeń', 'Naprawa lub wymiana elementu i weryfikacja toru pomiarowego'],
      ['hydraulika-jazda', 'Hydraulika, napędy i jazda gąsienicowa', 'Pompy, zawory, układ jazdy, napinanie i siłowniki', 'Zanik ruchu, słaba jazda, spadek ciśnienia po nagrzaniu, przeciek', 'Weryfikacja przebiegu, temperatury, ciśnień i warunków pracy', 'Wskazanie przyczyny, dobór naprawy i sprawdzenie po uruchomieniu'],
      ['podajniki-przenosniki', 'Podajniki, przesiewacze i przenośniki', 'Napędy taśm, czujniki poślizgu, wibratory i blokady przepływu', 'Zator, nierówne podawanie, postój przy obciążeniu, alarm prędkości', 'Porównanie sekwencji z warunkami materiału i stanu mechanicznego', 'Usunięcie usterki po kwalifikacji oraz kontrola współpracy sekcji']
    ],
    guides: split(`
Kruszarka nie uruchamia się|Po rozruchu zasilania brak startu komory|Sekwencja, zatrzymanie awaryjne i zgody|Blokada, czujnik lub zasilanie napędu|Zanotować pierwszy niespełniony warunek
Podajnik wibracyjny pracuje nierówno|Materiał dopływa skokowo do komory|Częstotliwość, obciążenie i nastawy|Napęd, mocowanie albo zmienny materiał|Zestawić objaw z wilgotnością i frakcją
Taśma zatrzymuje się pod obciążeniem|Przenośnik wyłącza się przy większej wydajności|Prąd, poślizg i prędkość taśmy|Przeciążenie, napięcie taśmy lub czujnik|Zmierzyć trend obciążenia i zapisać alarm
Alarm czujnika prędkości|Sterowanie nie widzi ruchu wału|Sygnał czujnika, szczelina i zasilanie|Uszkodzony czujnik lub przewód|Porównać sygnał z rzeczywistym ruchem
Wysoka temperatura hydrauliki|Temperatura rośnie podczas jazdy lub pracy|Chłodnica, wentylator, przepływ i ciśnienie|Brak chłodzenia albo przeciążenie|Zanotować, przy której funkcji następuje wzrost
Kruszarka dławi się materiałem|Wydajność spada, komora się przepełnia|Podawanie, nastawa szczeliny i obciążenie|Nieodpowiednia frakcja lub układ regulacji|Opisać materiał oraz ustawienia przed awarią
Detektor metalu zatrzymuje linię|Podajnik staje bez widocznego ciała metalowego|Sygnał detektora, wiązka i warunki instalacji|Zakłócenie albo rzeczywisty przedmiot|Zabezpieczyć zapis zdarzeń i obejrzeć strumień
Panel SPECTIVE pokazuje alarm|HMI wyświetla kod i komunikat sekcji|Kod, stan maszyny i historia|Wykryta usterka w obwodzie albo blokadzie|Zachować pełny ekran i wersję modelu
Komunikacja z modułem znika|Część czujników przestaje odpowiadać|Zasilanie, magistrala, złącza i wilgoć|Wiązka, moduł lub zakłócenia|Wskazać grupę sygnałów znikających razem
Nierówny ruch gąsienic|Jedna strona jazdy słabnie|Ciśnienie, teren, temperatura i nastawa|Silnik jazdy, zawór albo opór podłoża|Porównać obie strony bez nadmiernego obciążenia
Przesiewacz traci wydajność|Frakcja nie przechodzi zgodnie z nastawą|Sito, wibracja i natężenie podawania|Zabrudzenie, napęd lub materiał|Zanotować frakcje i stan pokładu
Napęd komory wibruje|Drgania przekraczają zwykły poziom|Łożyska, narzędzia i obciążenie|Zużycie elementu albo nierównomierny wsad|Przerwać pracę przy podejrzeniu uszkodzenia
Alarm ciśnienia hydrauliki|Ciśnienie spada podczas cyklu|Pompa, filtr, zawór i temperatura|Zanieczyszczenie albo przeciek wewnętrzny|Zestawić ciśnienie w różnych trybach
Falownik przenośnika ma błąd|Taśma nie przyspiesza po starcie|Kod, prąd, chłodzenie i silnik|Przeciążenie lub zasilanie|Nie kasować kodu przed zapisaniem historii
Pył w szafie elektrycznej|Pojawiają się losowe usterki elektroniki|Filtry, szczelność i stan złączy|Zapylenie, wilgoć lub przegrzewanie|Odłączyć zasilanie przed inspekcją
Blokada awaryjna nie wraca|Po zwolnieniu stopu maszyna nadal nie startuje|Łańcuch bezpieczeństwa i potwierdzenie|Uszkodzenie styku, reset lub inna blokada|Nie mostkować obwodu; ustalić wszystkie stany
Utrata kalibracji czujnika obciążenia|HMI pokazuje niewiarygodny procent|Sygnał, parametry i punkt odniesienia|Czujnik, przewód lub konfiguracja|Porównać z dokumentacją dla modelu
Zator przy wysypie|Materiał blokuje przejście na taśmę|Poziom, poślizg i obciążenie|Niedrożność albo słaba wydajność taśmy|Zabezpieczyć linię przed usuwaniem materiału
Nie działa regulacja szczeliny|Komora nie zmienia ustawienia|Pozycja, hydraulika i zgoda sterownika|Czujnik, zawór lub mechaniczny opór|Zanotować wskazanie i rzeczywisty ruch
Przegląd po sezonie|Maszyna ma wrócić po długim postoju|Wiązki, filtry, napędy i blokady|Korozja, starzenie i brak kalibracji|Zaplanować kontrolę sekcji przed produkcją
Sterownik resetuje się na wibracji|HMI gaśnie podczas obciążenia|Zasilanie, masa i mocowanie modułów|Luźne połączenie lub uszkodzona wiązka|Powiązać chwilę resetu z ruchem maszyny
Przygotowanie zgłoszenia kruszarki|Brakuje danych do diagnozy przed przyjazdem|Model, numer, kod, zdjęcia i materiał|Brak danych wydłuża dobór części|Przekazać model, objaw i warunki pracy
Odbiór po naprawie czujnika|Po wymianie trzeba sprawdzić reakcję linii|Sygnał, HMI, alarm i sekwencja|Błędne osadzenie lub inna usterka|Potwierdzić odczyt przy bezpiecznej próbie
Powrót do pracy po awarii|Linia wymaga testu po naprawie|Sekwencja, blokady, trend i wydajność|Wtórny problem może ukryć się przy małym obciążeniu|Ustalić kryteria odbioru z obsługą
`)
  }
];
