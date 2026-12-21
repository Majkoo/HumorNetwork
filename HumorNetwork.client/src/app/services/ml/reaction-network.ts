import '@tensorflow/tfjs-backend-cpu';
import * as tf from '@tensorflow/tfjs-core';
import { initializers, input, layers, LayersModel, model, SymbolicTensor } from '@tensorflow/tfjs-layers';
import { CatalogIds, ContentId, ContentPair, NetworkSnapshot } from '../../models/content.model';
import { MAX_SMILE, ML_CONFIG as config } from './ml-config';

export interface Sample extends ContentPair {
  readonly id: string;
  readonly peakSmile: number;
}

// IDs are categories. Numeric proximity says nothing about content similarity.
// Separate image and sound embedding tables learn preferences for this browser profile.
function embedding(input: SymbolicTensor, size: number, name: string) {
  const vector = layers.embedding({
    name,
    inputDim: size,
    outputDim: config.embeddingSize,
    embeddingsInitializer: initializers.randomUniform({
      minval: -config.embeddingRadius, maxval: config.embeddingRadius
    })
  }).apply(input) as SymbolicTensor;
  return layers.flatten().apply(vector) as SymbolicTensor;
}

export class ReactionNetwork {
  private readonly images = new Map<ContentId, number>();
  private readonly sounds = new Map<ContentId | null, number>([[null, 0]]);
  private readonly model: LayersModel;
  private readonly optimizer = tf.train.adam(config.learningRate, config.beta1, config.beta2);

  constructor(ids: CatalogIds) {
    ids.images.forEach((id, i) => this.images.set(id, i));
    // Silence has its own vector, distinct from the sound with ID 0.
    ids.sounds.forEach((id, i) => this.sounds.set(id, i + 1));
    const imageId = input({ shape: [1], dtype: 'int32', name: 'imageId' });
    const soundId = input({ shape: [1], dtype: 'int32', name: 'soundId' });
    const image = embedding(imageId, this.images.size, 'imageEmbedding');
    const sound = embedding(soundId, this.sounds.size, 'soundEmbedding');

    // The features [image, sound, image ⊙ sound] separate individual effects from interactions.
    // Remove the element-wise product to test the model without interactions.
    const interaction = layers.multiply().apply([image, sound]) as SymbolicTensor;
    const features = layers.concatenate().apply([image, sound, interaction]) as SymbolicTensor;

    // A linear layer with a bias sets the baseline and a sigmoid maps the result to [0, 1].
    // With more samples, try a small ReLU layer before the output and L2 regularization.
    // Compare errors on future reactions the model has yet to see.
    const output = layers.dense({ units: 1, activation: 'sigmoid', name: 'smile' })
      .apply(features) as SymbolicTensor;
    this.model = model({ inputs: [imageId, soundId], outputs: output });
    // MSE penalizes large errors heavily. Try Huber loss if peak scores contain outliers.
    this.model.compile({ optimizer: this.optimizer, loss: 'meanSquaredError' });
  }

  private inputs(pairs: readonly ContentPair[]): tf.Tensor2D[] {
    return [
      tf.tensor2d(pairs.map(p => this.images.get(p.imageId)!), [pairs.length, 1], 'int32'),
      tf.tensor2d(pairs.map(p => this.sounds.get(p.soundId)!), [pairs.length, 1], 'int32')
    ];
  }

  async train(samples: readonly Sample[]): Promise<number[]> {
    const before = this.outputWeights();
    const inputs = this.inputs(samples);
    const targets = tf.tensor2d(samples.map(s => s.peakSmile / MAX_SMILE), [samples.length, 1]);
    try {
      // Shuffle replay and fresh samples together to avoid always training on the newest ones last.
      await this.model.fit(inputs, targets, {
        epochs: config.epochs, batchSize: config.batchSize, shuffle: true, verbose: 0
      });
      return this.outputWeights().map((weight, i) => weight - before[i]);
    } finally {
      tf.dispose([...inputs, targets]);
    }
  }

  predict(pairs: readonly ContentPair[]): number[] {
    return tf.tidy(() => {
      const output = this.model.predict(this.inputs(pairs), { batchSize: pairs.length }) as tf.Tensor;
      return Array.from(output.dataSync(), value => value * MAX_SMILE);
    });
  }

  private outputWeights(): number[] {
    return Array.from(this.model.getLayer('smile').getWeights()[0].dataSync());
  }

  // Each embedding lookup reads one row. Capture the selected pair's activations
  // and weights before the next fit() without calling predict() again.
  snapshot(pair: ContentPair, weightChanges?: readonly number[]): NetworkSnapshot {
    const row = (layer: string, index: number) => {
      const start = index * config.embeddingSize;
      const values = this.model.getLayer(layer).getWeights()[0].dataSync();
      return Array.from(values.subarray(start, start + config.embeddingSize));
    };
    const [kernel, bias] = this.model.getLayer('smile').getWeights();
    return {
      image: row('imageEmbedding', this.images.get(pair.imageId)!),
      sound: row('soundEmbedding', this.sounds.get(pair.soundId)!),
      outputWeights: Array.from(kernel.dataSync()),
      weightChanges,
      bias: bias.dataSync()[0]
    };
  }

  // Save the weights only. After a reload, Adam starts with fresh moment estimates
  // while the restored weights preserve the previous predictions.
  weights(): Float32Array[] {
    return this.model.getWeights().map(weight => new Float32Array(weight.dataSync()));
  }

  restore(weights: Float32Array[]): void {
    tf.tidy(() => {
      this.model.setWeights(weights.map((values, i) =>
        tf.tensor(values, this.model.weights[i].shape as number[])));
    });
  }

  dispose(): void {
    this.model.dispose();
    this.optimizer.dispose();
  }
}
