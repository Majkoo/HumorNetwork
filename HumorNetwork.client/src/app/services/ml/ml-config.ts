import type { RecommendationSettings } from '../../models/content.model';

/**
 * Punkt startowy eksperymentu, nie wyniki strojenia. Zmieniaj jeden parametr naraz.
 * Porównuj MAE predykcji sprzed pomiaru z MAE baseline'u na tych samych ekspozycjach.
 * MSE zwracane przez fit() mierzy dopasowanie do danych treningowych.
 * Zysk z personalizacji oceniamy na przyszłych reakcjach.
 */
export const ML_CONFIG = {
  // Podnieś po zmianie architektury, kodowania ID lub znaczenia etykiety.
  // Wymusza trening od nowa z logów, bez usuwania historii reakcji.
  modelVersion: 1,

  // Więcej wymiarów pozwala uczyć się wielu rodzajów interakcji. Koszt pamięci
  // i ryzyko zapamiętania pojedynczych reakcji rosną z rozmiarem embeddingów.
  embeddingSize: 4,
  // Początkowe współrzędne z rozkładu jednostajnego [-r, r]. Większy promień
  // wzmacnia iloczyny współrzędnych, ale daje większy rozrzut przed treningiem.
  embeddingRadius: 0.05,
  // Adam. Wyższy krok szybciej reaguje na nowy gust, ale może rozchwiać predykcje.
  learningRate: 0.01,
  // Pamięć średniej gradientu i jego kwadratu. Wartości bliższe 1 silniej
  // wygładzają szum i wolniej dostosowują krok do zmiany preferencji.
  beta1: 0.9,
  beta2: 0.999,
  // Więcej epok wzmacnia wpływ małego zbioru. Mniejszy batch daje więcej
  // aktualizacji w epoce, większy uśrednia szum pomiaru z kamery.
  epochs: 3,
  batchSize: 16,
  // Tylko ekspozycje z pomiarem. Dłuższy start losowy zwiększa różnorodność danych.
  warmup: 20,
  // Rzadszy trening mniej obciąża przeglądarkę, ale opóźnia personalizację.
  updateEvery: 5,
  // Do nowych próbek losujemy też starsze. Większy bufor ogranicza zapominanie,
  // mniejszy daje większą wagę ostatnim reakcjom.
  replaySize: 64,

  // Szansa na wybór niewidzianego obrazu po rozgrzewce. Pozostałe losowania
  // pozwalają sieci wracać do znanych obrazów, najlepiej w nowych parach.
  explorationRate: 0.45,
  // Liczba ocenianych par zamiast całego iloczynu katalogów. Więcej = droższa inferencja.
  candidateCount: 48,
  // Odstęp w pokazach, także bez pomiaru uśmiechu i między sesjami.
  imageCooldown: 30,
  soundCooldown: 5,
  // Limit dla obrazu niezależnie od dźwięku. Po wyczerpaniu dostępnej puli
  // wracamy do obrazów najrzadziej pokazywanych w tej sesji.
  maxImageViewsPerSession: 2,
  // Waga średniej użytkownika w modelu bazowym. Większa wartość zmniejsza
  // znaczenie pojedynczych ocen obrazu lub dźwięku.
  priorCount: 4
} as const;

// Kontrakt detektora. Zmiana skali wymaga również zmiany etykiet i wersji modelu.
export const MAX_SMILE = 5;

// „Wszystko” nie preferuje żadnej prognozy. Zero pozostaje osobnym celem.
export const DEFAULT_RECOMMENDATIONS: RecommendationSettings = {
  explorationRate: ML_CONFIG.explorationRate,
  targetSmile: null
};
