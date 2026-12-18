# Decision log: kamera i analiza uśmiechu

Stan na 2026-12-18. Dokument opisuje obecną implementację w `HumorNetwork.client`; służy jako punkt odniesienia przy kolejnych zmianach.

## D-001 — Kamera działa w przeglądarce

**Kontekst:** Demo do portfolio ma ograniczać pracę i koszty serwera oraz nie wymagać przesyłania obrazu do API.

**Decyzja:** `CameraPreviewComponent` pobiera obraz przez `navigator.mediaDevices.getUserMedia({ video: true, audio: false })` i przypisuje strumień do elementu `<video>`. Mikrofon nie jest włączany. Kod aplikacji nie wysyła klatek do serwera.

**Konsekwencje:** Użytkownik musi zezwolić na dostęp do kamery. Poza `localhost` strona wymaga HTTPS. Kamera jest domyślnie włączona i uruchamia się po wejściu na `/scroll/run`. Przełącznik „Włącz kamerę” w sekcji Video zatrzymuje lub ponownie uruchamia strumień i analizę. Opuszczenie `/scroll` również zwalnia zasoby.

## D-002 — Kamera należy do widoku `/scroll`

**Kontekst:** Osobne komponenty stron niszczyły kamerę przy przejściu z ustawień do właściwego widoku, co powodowało ponowny start strumienia i modelu. Osobny etap konfiguracji nie jest już potrzebny.

**Decyzja:** `ScrollComponent` renderuje jedną instancję `CameraPreviewComponent` obok widoku `/scroll/run`. Trasa `/scroll` przekierowuje do `/scroll/run`. Trasy `/setup` i `/scroll/setup` zostały usunięte.

**Konsekwencje:** Włączona kamera jest małym panelem w prawym dolnym rogu widoku uruchomionego. Po wyłączeniu znika cały pływający element. Ustawienia są dostępne w panelu bocznym; nie ma już przejścia między etapami ani animacji zmiany położenia kamery.

## D-003 — Wnioskowanie MediaPipe odbywa się lokalnie

**Kontekst:** Wykrywanie uśmiechu ma działać na bieżąco bez usługi inferencji po stronie serwera.

**Decyzja:** Po uruchomieniu wideo komponent ładuje `@mediapipe/tasks-vision` oraz model Face Landmarker. Dla kolejnych klatek wywołuje `detectForVideo` z `runningMode: 'VIDEO'`, `numFaces: 1` i `outputFaceBlendshapes: true`. Pętla używa `requestAnimationFrame`, lecz analiza jest ograniczona do najwyżej jednej klatki na 100 ms. Praca pętli odbywa się poza strefą Angulara; tylko wynik wraca do widoku.

**Konsekwencje:** CPU użytkownika wykonuje analizę, a serwer aplikacji nie wykonuje inferencji. Pliki WASM są pobierane z jsDelivr, a plik modelu z Google Storage, więc pierwsze uruchomienie wymaga dostępu do tych adresów. Są to żądania o pliki modelu, nie o obraz z kamery. [Informacja o prywatności pakietu MediaPipe](https://www.npmjs.com/package/@mediapipe/tasks-vision) wspomina również o metrykach użycia i wydajności SDK; twierdzenie o lokalnej analizie nie oznacza braku wszystkich połączeń zewnętrznych.

## D-004 — Podgląd i analiza mają osobne stany

**Kontekst:** Użytkownik może chcieć ukryć obraz, pozostawiając odczyt uśmiechu aktywny.

**Decyzja:** Opcja „Pokaż podgląd kamery” w sekcji Video panelu bocznego zmienia `video.showPreview` w `ScrollSettingsService`, ale nie wywołuje `stopCamera()`. Element `<video>` pozostaje podłączony do strumienia i nadal jest źródłem klatek dla MediaPipe. Na `/scroll/run` panel zwija się do przycisku kamery; czerwona kropka jest widoczna tylko przy aktywnej kamerze.

**Konsekwencje:** Ukrycie podglądu nie zwalnia kamery ani nie zatrzymuje obliczeń. Kropka oznacza aktywny odczyt z kamery, a nie zapis nagrania. Kliknięcie małego przycisku przywraca podgląd. Opuszczenie `/scroll` zatrzymuje strumień.

## D-005 — Nakładki są niezależnymi komponentami

**Kontekst:** Widoczność konturów i wyniku uśmiechu ma dać się zmieniać bez zatrzymywania analizy.

**Decyzja:** `FaceContoursOverlayComponent` rysuje na `<canvas>` ramkę z punktów `faceLandmarks` oraz kontur ust z `FaceLandmarker.FACE_LANDMARKS_LIPS`. Uwzględnia rozmiar wideo, `object-fit: cover` i odbicie lustrzane. `SmileScoreOverlayComponent` wyświetla pięciosegmentowy pasek w kolorze miętowym oraz wynik liczbowy. Oba przyjmują parametr `visible`, sterowany przez dwa przełączniki w sekcji Video panelu bocznego.

**Konsekwencje:** Wyłączenie nakładki zmienia tylko rysowanie. Dane twarzy i uśmiechu nadal są obliczane. Gdy nie wykryto twarzy, kontur znika, a nakładka wyniku pokazuje komunikat.

## D-006 — Wynik uśmiechu jest umowną skalą

**Kontekst:** MediaPipe zwraca osobne współczynniki `mouthSmileLeft` i `mouthSmileRight` w zakresie 0–1, a interfejs potrzebuje jednej liczby.

**Decyzja:** Funkcja `calculateSmileScore` liczy `(left + right) / 2 * 5`, ogranicza wynik do 0–5 i zaokrągla do dwóch miejsc. `SmileScoreOverlayComponent` używa wyniku do wypełnienia pięciu segmentów i pokazuje go z dwoma miejscami po przecinku. `SmileScorePipe` udostępnia to samo przeliczenie innym widokom.

**Konsekwencje:** Wynik jest prostą miarą do demo, nie skalibrowanym prawdopodobieństwem uśmiechu ani oceną emocji. Brak danych lub wartości niebędące liczbami dają `null` zamiast wyniku.

## D-007 — Wynik uśmiechu jest dostępny dla sąsiednich komponentów

**Kontekst:** Kolejne elementy widoku `/scroll` potrzebują bieżącego wyniku bez odczytywania pól komponentu kamery.

**Decyzja:** `SmileStateService` jest wpisany w `providers` wspólnego `ScrollComponent`. `CameraPreviewComponent` aktualizuje go po każdej analizowanej klatce. Serwis udostępnia tylko do odczytu sygnał `smile` z liczbą 0–5 lub `null`, gdy brak twarzy albo analiza została zatrzymana. Obliczenie korzysta z tej samej funkcji co pipe.

**Konsekwencje:** Serwis i kamera żyją przez cały pobyt w `/scroll`. Komponenty renderowane pod `ScrollComponent` mogą użyć `inject(SmileStateService).smile` i odczytać wynik przez `smile()`. Serwis nie jest globalnym singletonem. Jeśli kamera zostanie kiedyś osadzona poza `/scroll`, jej nowy wspólny rodzic musi również dostarczyć ten serwis.

## D-008 — Ustawienia Audio i Video mają wspólny stan

**Kontekst:** Opcje kamery były lokalnymi polami jej komponentu, a ustawienia dźwięku należały do odtwarzacza. Panel boczny potrzebuje dostępu do obu grup ustawień bez odczytywania stanu komponentów.

**Decyzja:** `ScrollSettingsService` jest dostarczany przez `ScrollComponent` i przechowuje jeden obiekt `settings` z sekcjami `audio` i `video`. Udostępnia sygnał tylko do odczytu oraz metody aktualizacji. Kamera odczytuje sekcję Video, a odtwarzacz sekcję Audio. Panel boczny należy do `/scroll` i renderuje obie grupy kontrolek; z podglądu kamery usunięto zębatkę i jej menu.

**Konsekwencje:** Cały obiekt jest zapisywany w `localStorage` i odtwarzany po ponownym wejściu na stronę. Przy braku poprawnego zapisu domyślnie wszystkie opcje są włączone, a głośność wynosi 20%. Przełącznik „Włącz kamerę” steruje strumieniem i analizą; pozostałe przełączniki Video sterują tylko podglądem i nakładkami.

## D-009 — Układ `/scroll` należy do trasy rodzica

**Kontekst:** Przed widokiem obrazków może pojawić się kolejny krok. Kamera i panel ustawień powinny być dostępne w obu widokach bez tworzenia ich na nowo.

**Decyzja:** `ScrollComponent` renderuje kamerę, panel boczny i `router-outlet`. Dostarcza również `AudioPlaybackService`, aby panel i podstrony korzystały z jednej instancji. `/scroll/run` odpowiada za listy obrazków i dźwięków, losowanie, przycisk Next oraz skrót spacji.

**Konsekwencje:** Zmiana podstrony nie niszczy kamery ani panelu. Po opuszczeniu `/scroll/run` bieżący dźwięk jest zatrzymywany; opuszczenie `/scroll` zwalnia usługę audio i kamerę.

## D-010 — Historia kombinacji i reakcji jest lokalna

**Kontekst:** Demo potrzebuje danych o tym, które połączenia obrazka i dźwięku wywołały najsilniejszą reakcję użytkownika, bez wysyłania wyników na serwer.

**Decyzja:** `RunReactionService` działa tylko podczas `/scroll/run`. Dla każdej wyświetlonej kombinacji zbiera najwyższy odczyt `SmileStateService.smile` do chwili pokazania następnej kombinacji lub opuszczenia widoku. Wtedy przekazuje wpis z identyfikatorami, adresami zasobów, czasem początku i końca oraz szczytowym wynikiem do `LogsService`. `LogsService` udostępnia listę przez sygnał i zapisuje ją jako JSON w `localStorage`; zakładka Logs w panelu bocznym pokazuje listę od najnowszego wpisu.

**Konsekwencje:** Wpis bieżącej kombinacji pojawia się po naciśnięciu Next lub opuszczeniu `/run`. Przy braku odczytu twarzy `peakSmile` ma wartość `null`. Historia pozostaje w danej przeglądarce i nie jest synchronizowana z serwerem.

## Przepływ działania

`/scroll` → `/scroll/run` → zgoda na kamerę → `<video>` → MediaPipe `detectForVideo` → punkty twarzy i dwa współczynniki uśmiechu → niezależne nakładki. Wyłączenie kamery lub opuszczenie `/scroll` zwalnia zasoby.

Główne pliki: `HumorNetwork.client/src/app/components/controls/camera-preview/`, `HumorNetwork.client/src/app/components/controls/face-contours-overlay/`, `HumorNetwork.client/src/app/components/controls/smile-score-overlay/`, `HumorNetwork.client/src/app/pipes/smile-score.pipe.ts`, `HumorNetwork.client/src/app/utils/smile-score.ts`, `HumorNetwork.client/src/app/services/smile-state.service.ts`, `HumorNetwork.client/src/app/services/scroll-settings.service.ts` oraz `HumorNetwork.client/src/app/components/scroll/`.
