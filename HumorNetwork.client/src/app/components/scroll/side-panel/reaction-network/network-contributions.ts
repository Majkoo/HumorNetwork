import { NetworkSnapshot } from '../../../../models/content.model';
import { MAX_SMILE, ML_CONFIG } from '../../../../services/ml/ml-config';

const groups = [
  { id: 'image', label: 'Obraz', icon: 'fa-picture-o' },
  { id: 'sound', label: 'Dźwięk', icon: 'fa-music' },
  { id: 'pair', label: 'Interakcja', icon: 'fa-times' }
] as const;

export interface Feature {
  activation: number;
  weight: number;
  change?: number;
}

const smile = (logit: number) => MAX_SMILE / (1 + Math.exp(-logit));

// Dense otrzymuje kolejno obraz, dźwięk i ich iloczyny. Wyłączamy tylko
// jeden składnik sumy, pozostawiając bias i dwa pozostałe bez zmian.
// Po sigmoidzie różnice są w punktach uśmiechu i nie sumują się do wyniku.
export function networkContributions(snapshot?: NetworkSnapshot) {
  const size = snapshot?.image.length ?? ML_CONFIG.embeddingSize;
  const activations = snapshot && [
    ...snapshot.image,
    ...snapshot.sound,
    ...snapshot.image.map((value, i) => value * snapshot.sound[i])
  ];
  const parts = groups.map((group, index) => {
    const features = Array.from({ length: size }, (_, i): Feature | null => {
      if (!snapshot || !activations) return null;
      const offset = index * size + i;
      return {
        activation: activations[offset],
        weight: snapshot.outputWeights[offset],
        change: snapshot.weightChanges?.[offset]
      };
    });
    const sum = features.reduce((acc, f) => f ? acc + f.activation * f.weight : acc, 0);
    const peak = Math.max(...features.map(f => Math.abs(f?.activation ?? 0)));
    return { ...group, features, sum, peak };
  });
  const logit = parts.reduce((value, part) => value + part.sum, snapshot?.bias ?? 0);
  const impacts = parts.map(part => smile(logit) - smile(logit - part.sum));
  const largest = Math.max(...impacts.map(Math.abs));
  return parts.map((part, i) => ({
    ...part,
    impact: snapshot ? impacts[i] : null,
    strength: largest ? Math.abs(impacts[i]) / largest : 0
  }));
}
