import { NetworkSnapshot } from '../../../models/content.model';
import { ML_CONFIG } from '../../../services/ml/ml-config';

interface Node {
  y: number;
  targetY?: number;
  value: number | undefined;
  intensity: number;
  label: string;
}

interface Link {
  path: string;
  weight: number | undefined;
  strength: number;
}

// Wartości bezwzględne skalujemy osobno dla wejść, iloczynów i wag.
// Brak snapshotu oznacza schemat architektury bez aktywacji i bez wag.
export function networkDiagram(snapshot?: NetworkSnapshot) {
  const size = ML_CONFIG.embeddingSize;
  const nodes: Node[] = [];
  const links: Link[] = [];
  const products = snapshot?.image.map((v, i) => v * snapshot.sound[i]);
  const inputMax = snapshot ? Math.max(...snapshot.image.map(Math.abs), ...snapshot.sound.map(Math.abs)) : 0;
  const productMax = products ? Math.max(...products.map(Math.abs)) : 0;
  const weightMax = snapshot ? Math.max(...snapshot.outputWeights.map(Math.abs)) : 0;
  const intensity = (value: number | undefined, max: number) => max && value != null ? Math.abs(value) / max : 0;

  function connect(path: string, index: number) {
    const weight = snapshot?.outputWeights[index];
    links.push({ path, weight, strength: intensity(weight, weightMax) });
  }

  for (let i = 0; i < size; i++) {
    const t = (i + 0.5) / size;
    const imageY = 4 + t * 88;
    const soundY = 108 + t * 88;
    const productY = 28 + t * 144;
    const image = snapshot?.image[i];
    const sound = snapshot?.sound[i];
    const product = products?.[i];
    nodes.push(
      { y: imageY, targetY: productY, value: image, intensity: intensity(image, inputMax), label: `Obraz ${i + 1}` },
      { y: soundY, targetY: productY, value: sound, intensity: intensity(sound, inputMax), label: `Dźwięk ${i + 1}` },
      { y: productY, value: product, intensity: intensity(product, productMax), label: `Iloczyn ${i + 1}` }
    );

    // Kolejność kernela Dense odpowiada concatenate([image, sound, image × sound]).
    connect(`M38 ${imageY} Q195 ${imageY * 0.25 - 22} 294 100`, i);
    connect(`M38 ${soundY} Q195 ${222 - (200 - soundY) * 0.25} 294 100`, size + i);
    connect(`M166 ${productY} L294 100`, 2 * size + i);
  }
  return { nodes, links, radius: Math.min(10, 36 / size) };
}
