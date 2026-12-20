import { ContentId, RankedPair } from '../../models/content.model';
import { isValidSmile } from '../../utils/smile-score';
import type { ReactionHistory } from './reaction-history';
import type { ReactionNetwork } from './reaction-network';

// Evaluate the full grid of learned IDs, without retaining the whole catalog product.
const batchSize = 1024;
const limit = 10;

export async function rankPairs(history: ReactionHistory, trainedThrough: string,
  network: Pick<ReactionNetwork, 'predict'>, signal: AbortSignal): Promise<RankedPair[]> {
  const { images, sounds } = history.trainedInputs(trainedThrough);
  const audible = [...sounds].filter(id => id !== null);
  const best: RankedPair[] = [];
  const batch: { imageId: ContentId; soundId: ContentId }[] = [];

  function scoreBatch() {
    const scores = network.predict(batch);
    batch.forEach((pair, i) => {
      const predictedSmile = scores[i];
      if (!isValidSmile(predictedSmile)) throw new Error('Invalid network output');
      if (best.length === limit && predictedSmile <= best[limit - 1].predictedSmile) return;
      best.push({ ...pair, predictedSmile, seen: history.hasSeen(pair) });
      best.sort((a, b) => b.predictedSmile - a.predictedSmile);
      if (best.length > limit) best.pop();
    });
    batch.length = 0;
  }

  let lastYield = performance.now();
  for (const imageId of images) {
    for (const soundId of audible) {
      batch.push({ imageId, soundId });
      if (batch.length < batchSize) continue;
      scoreBatch();
      // Let the user return to Scroll even on a large profile and a CPU-only backend.
      if (performance.now() - lastYield >= 16) {
        await new Promise(resolve => setTimeout(resolve, 0));
        if (signal.aborted) return [];
        lastYield = performance.now();
      }
    }
  }
  if (batch.length) scoreBatch();
  return best;
}
