# Aplikacja ucząca się poczucia humoru użytkownika — założenia ML

Dokument koncepcyjny • 18 grudnia 2026  
Stan: ustalenia z rozmowy, przed eksperymentami i wyborem docelowej architektury modelu.

## 1. Cel produktu

Użytkownik ogląda losowe lub dobierane przez AI kombinacje zabawnych obrazów i dźwięków. Kamera i lokalny detektor uśmiechu dostarczają informacji zwrotnej. Model stopniowo uczy się przewidywać intensywność reakcji konkretnego użytkownika i proponuje nowe kombinacje.

Najważniejszą wartością produktu jest doświadczenie uczenia własnego AI i obserwowania tego procesu. Aplikacja ma w interesujący sposób odpowiadać na pytanie „co mnie śmieszy?”, a nie jedynie rekomendować treści.

## 2. Dane i ograniczenia

- Początkowa kolekcja: ok. 1500 obrazów i 250 dźwięków, czyli 375 000 możliwych par.
- Obraz i dźwięk nie muszą być semantycznie powiązane; absurd wynikający z zestawienia może być źródłem humoru.
- Użytkownik nie będzie musiał obejrzeć całego zbioru przed rozpoczęciem personalizacji.
- Reakcja użytkownika: wynik uśmiechu 0–5, traktowany jako przybliżony sygnał rozbawienia, nie jako obiektywna miara poczucia humoru.
- Na początku nie zakładamy analizy semantycznej obrazów lub dźwięków przez dodatkowy, wcześniej wytrenowany model. Tę możliwość pozostawiamy otwartą na przyszłość.
- Proste tagi kategorii (np. Animals, Absurd, Gaming, Nostalgia) są opcją do rozważenia, nie ustalonym wymaganiem. Mogłyby ułatwić generalizację na nieobejrzane obrazy.
- Model jest personalizowany per użytkownik/profil przeglądarki.

## 3. Co powinien odkrywać model

Trzy aspekty:
1. Preferencje wobec konkretnych obrazów.
2. Preferencje wobec konkretnych dźwięków.
3. Efekt interakcji obrazu i dźwięku — kombinacje, które bawią bardziej lub mniej, niż sugerują ich indywidualne oceny.

Robocza koncepcja predykcji:

```text
przewidywana reakcja = preferencja obrazu
                      + preferencja dźwięku
                      + efekt interakcji
                      + ewentualny poziom bazowy
```

Jest to opis pożądanego zachowania, nie zatwierdzona formuła modelu. Wynik końcowy powinien odpowiadać skali 0–5. Do regresji można użyć celu znormalizowanego do 0–1 (smileScore / 5).

## 4. Reprezentacja danych i model — decyzje otwarte

Punkt wyjścia to identyfikatory konkretnych obrazów i dźwięków. Nie należy traktować ID jako liczb porządkowych (np. obraz 101 nie jest z definicji podobniejszy do 100 niż do 500).

Kandydaci do empirycznego porównania:
- Prosty baseline: indywidualne oceny obrazów i dźwięków, ostrożnie aktualizowane po reakcjach; dla nowych elementów stosowana jest ocena bazowa.
- Mała sieć neuronowa z reprezentacją identyfikatorów, opcjonalnie uczonymi lokalnie embeddingami. Nie są to embeddingi semantyczne; model uczy reprezentacji na podstawie interakcji.
- Model z trzema komponentami/gałęziami: image, audio, interaction; połączenie ich wyników w predykcję końcową. Samo rozgałęzienie nie gwarantuje prawidłowego rozdzielenia efektów.
- Opcjonalne tagi lub proste cechy techniczne obrazów/dźwięków, jeśli okażą się przydatne w rozwiązaniu problemu cold start.

Nie ustaliliśmy konkretnej liczby warstw, neuronów, wymiaru embeddingów, optymalizatora ani learning rate. Architektura i hiperparametry mają zostać dobrane na podstawie eksperymentów. Warto porównać jakość małej sieci z prostym baseline'em, zanim zwiększymy złożoność.

Ograniczenie fundamentalne: bez cech treści/tagów model oparty na ID nie ma informacji pozwalających odróżniać całkowicie nowe, nieobejrzane elementy. Może natomiast uczyć się przewidywania nowych kombinacji znanych elementów, o ile zebrane interakcje dostarczają wystarczających danych. Nie gwarantujemy trafności po określonej liczbie scrolli.

## 5. Strategia prezentowania treści (UX i zbieranie danych)

Użytkownik po prostu scrolluje. Aplikacja prowadzi pod spodem przeplatające się eksperymenty:

### Discovery
Na początku kilka lub kilkanaście losowych kombinacji. Pierwsze reakcje inicjują wiedzę modelu; ich liczba jest parametrem eksperymentalnym, a nie sztywnym progiem.

### Experimentation
Aplikacja powtarza jeden element, zmieniając drugi, aby uzyskać informację o ich indywidualnym wpływie:
- Obraz A + dźwięk 1.
- Obraz A + dźwięk 2.
- Obraz B + dźwięk 1.

Jeśli to zgodne z UX, od czasu do czasu można pokazywać sam obraz lub odtwarzać sam dźwięk, aby zebrać dodatkowy sygnał o indywidualnych preferencjach (nullable imageId/soundId). To opcja, nie wymóg.

Nie wyciągamy pewnych wniosków z pojedynczej reakcji; potrzebne są wielokrotne obserwacje i różne konteksty.

### Exploitation
Model wybiera obiecujące, wcześniej nieprzetestowane kombinacje poznanych elementów.

### Exploration
Cały czas część prezentacji obejmuje nieznane treści i eksperymentalne zestawienia. Nie rezygnujemy z eksploracji po pierwszej fazie; inaczej model mógłby utknąć w niewielkiej części kolekcji. Podejście exploration/exploitation może być inspirowane algorytmami bandytowymi, ale konkretny algorytm wyboru pozostaje otwarty.

Należy uwzględnić przyzwyczajenie użytkownika: wielokrotne pokazywanie tego samego mema w krótkim czasie może zmniejszać reakcję. Warto ograniczyć częstotliwość powtórek i zachować historię ekspozycji.

## 6. Uczenie przyrostowe podczas sesji

Zakładamy online/incremental learning, a nie konieczność zebrania kompletnego datasetu przed treningiem.

Cykl:
1. Wybierz obraz i dźwięk zgodnie ze strategią eksploracji/eksploatacji.
2. Oblicz i zapisz predykcję aktualnego modelu przed poznaniem reakcji.
3. Zaprezentuj treść.
4. Zmierz reakcję użytkownika w odpowiednim oknie czasowym.
5. Zapisz próbkę i błąd predykcji.
6. Co pewną liczbę nowych reakcji kontynuuj trening istniejącej instancji modelu.
7. Zapisz aktualny model lokalnie.

Roboczy punkt startowy: aktualizacja co 5 nowych próbek, niewielka liczba epok na aktualizację. Dokładne wartości dobierzemy empirycznie; nie są ustalone.

Replay buffer: aktualizacje powinny uwzględniać zarówno nowe, jak i wcześniej zebrane reakcje. Ma to ograniczać nadmierne dopasowanie do ostatniej obserwacji i zapominanie wcześniejszych preferencji.

Trening wielokrotnie przetwarza już zebrane dane — użytkownik nie musi ponownie oglądać treści dla każdej epoki. Nie należy jednak mylić wielokrotnego treningu na tych samych danych z pozyskiwaniem nowych informacji.

Do ustalenia: sposób agregacji wyniku uśmiechu w jedną reakcję, długość okna pomiarowego, obsługa braku twarzy, reakcji opóźnionych, bazowego uśmiechu i nietypowych obserwacji. Brak pomiaru nie jest automatycznie zerową reakcją.

## 7. Walidacja działającego na żywo modelu

Stosujemy prequential evaluation: najpierw predykcja i pomiar błędu na nowej próbce, następnie możliwość użycia tej próbki do treningu.

Przechowujemy rzeczywistą reakcję i predykcję wykonaną przed aktualizacją modelu. Możemy śledzić rolling MAE (średni błąd bezwzględny ostatnich predykcji) i liczbę obserwacji. Loss treningowy, np. MSE, jest osobną metryką — niski training loss sam w sobie nie świadczy o dobrej generalizacji.

Porównujemy wyniki z prostym baseline'em, a przy eksperymentach architektonicznych dbamy, aby dane służące do oceny nie były wcześniej użyte do treningu ocenianego modelu. Nie przedstawiamy małej liczby obserwacji jako wiarygodnego dowodu na preferencje użytkownika.

## 8. Architektura techniczna — local-first

- Frontend Angular/TypeScript.
- TensorFlow.js do lokalnego treningu i inferencji (planowane narzędzie).
- IndexedDB do przechowywania próbek, historii predykcji, opcjonalnych tagów i modelu; biblioteka Dexie.js do rozważenia.
- LocalStorage wyłącznie do lekkich ustawień (kamera, głośność, UI itp.).
- CDN dostarcza zasoby multimedialne i ewentualnie pliki modeli; brak wymaganego backendu aplikacyjnego/API do ML.
- Surowy obraz z kamery, reakcje i model użytkownika pozostają na jego urządzeniu. Wart rozważenia jest eksport/import danych i modelu, ponieważ lokalne dane nie synchronizują się automatycznie i mogą zostać usunięte.

Minimalny roboczy rekord ekspozycji:
```ts
interface ReactionSample {
  id: string;
  imageId: string | null;
  soundId: string | null;
  smileScore: number;
  predictedSmile: number | null;
  timestamp: number;
}
```

Dane pomiarowe nie muszą zawierać nagrania z kamery. Model można zapisać osobno wraz z wersją schematu oraz odwzorowaniem identyfikatorów na indeksy.

## 9. Zakładka Data — doświadczenie użytkownika

Panel powinien pokazywać rzeczywisty proces uczenia, nie symulację fikcyjnych danych:
- Uproszczony graf architektury neuronowej; kolor/grubość połączeń zależne od rzeczywistych lub jawnie zagregowanych wag, jasność węzłów od aktywacji.
- Przewidywana i zmierzona reakcja na aktualną treść.
- Liczba pozyskanych próbek, przebieg treningu i historia błędu predykcji.
- Najbardziej obiecujące obrazy/dźwięki oraz kombinacje.
- Hipotezy eksperymentów (np. sprawdzanie wpływu obrazu przy zmianie dźwięku).
- Liczba obserwacji i informacja o niepewności, szczególnie przy cold starcie.

Graf nie zawiera osobnego neuronu dla każdej próbki treningowej. Wielkość sieci i liczba obserwacji to odrębne pojęcia.

Jeśli prosty baseline jest aktywnym predyktorem, UI powinien to jasno odzwierciedlać; graf sieci nie powinien udawać działania modelu, który jeszcze nie przewiduje.

## 10. Najbliższe kroki

1. Zaimplementować wiarygodne zapisywanie ekspozycji i zagregowanych reakcji.
2. Zbudować minimalny baseline i mechanizm wyboru kombinacji (z zachowaniem eksploracji).
3. Zrealizować mały eksperymentalny model TensorFlow.js i porównać jego wyniki z baseline'em.
4. Uruchomić przyrostowe treningi z replay bufferem i mierzyć predykcje przed aktualizacjami.
5. Zrobić wizualizację realnych danych modelu oraz eksperymentów.
6. Na podstawie wyników zdecydować, czy tagi, embeddingi lub bardziej złożona architektura są potrzebne.

Nie rozstrzygamy na tym etapie finalnej architektury ML. Najważniejsze jest zbudowanie działającej pętli: ekspozycja → reakcja → zapis → predykcja/ocena → aktualizacja modelu → kolejny eksperyment.
