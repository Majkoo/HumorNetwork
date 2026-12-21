import type { RecommendationSettings } from '../../models/content.model';

/**
 * These are starting values for experiments. Change one parameter at a time.
 * Compare the model's pre-view predictions with the baseline using MAE on the same views.
 * The MSE from fit() measures how closely the network fits the training data.
 * Evaluate personalization on future reactions.
 */
export const ML_CONFIG = {
  // Bump this version when the architecture, ID encoding or label meaning changes.
  // The next training run rebuilds the network from the existing reaction history.
  modelVersion: 1,

  // More dimensions let the model learn different kinds of interactions.
  // Larger embeddings use more memory and can overfit individual reactions.
  embeddingSize: 4,
  // Initial coordinates are sampled uniformly from [-r, r]. A larger radius increases
  // the magnitude of interaction terms and the spread of untrained predictions.
  embeddingRadius: 0.05,
  // A higher Adam learning rate adapts faster to changes in taste but can destabilize predictions.
  learningRate: 0.01,
  // Adam's decay rates for the first and second moments of the gradient.
  // Values closer to 1 smooth noise more and adapt more slowly to changes in preference.
  beta1: 0.9,
  beta2: 0.999,
  // More epochs give a small dataset more influence. Smaller batches allow more updates
  // per epoch, while larger batches average out noise from camera measurements.
  epochs: 3,
  batchSize: 16,
  // Only measured reactions count. A longer random warm-up can diversify the samples.
  warmup: 20,
  // Less frequent training reduces browser load but delays personalization.
  updateEvery: 5,
  // Mix older samples with new ones. A larger replay buffer limits forgetting.
  // A smaller buffer gives more weight to recent reactions.
  replaySize: 64,

  // Probability of choosing an unseen image after warm-up. Other draws can
  // revisit familiar images, preferably in new combinations.
  explorationRate: 0.45,
  // Score a sample of possible pairs. Evaluating more candidates increases inference cost.
  candidateCount: 48,
  // Minimum gap in views, including unmeasured views and views from previous sessions.
  imageCooldown: 30,
  soundCooldown: 5,
  // Cap views of each image across all sounds. When every candidate reaches the cap,
  // prefer the images shown least often in this session.
  maxImageViewsPerSession: 2,
  // Weight of the user's overall average in the baseline. Higher values reduce
  // the influence of individual image or sound ratings.
  priorCount: 4
} as const;

// The detector defines this scale. Changing it also requires new labels and a model version bump.
export const MAX_SMILE = 5;

// "All" accepts any predicted score. Zero is a separate target.
export const DEFAULT_RECOMMENDATIONS: RecommendationSettings = {
  explorationRate: ML_CONFIG.explorationRate,
  targetSmile: null
};
