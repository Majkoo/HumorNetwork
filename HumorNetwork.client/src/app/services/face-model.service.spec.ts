import { FaceModelService } from './face-model.service';

describe('FaceModelService', () => {
  it('shares one download between setup, detection and subsequent sessions', async () => {
    const fetchModel = spyOn(window, 'fetch').and.resolveTo(new Response(new Uint8Array([1, 2])));
    const service = new FaceModelService();
    const preload = service.load();
    expect(service.load()).toBe(preload);
    expect(await preload).toEqual(new Uint8Array([1, 2]));
    expect(service.load()).toBe(preload);
    expect(fetchModel).toHaveBeenCalledTimes(1);
  });

  it('retries a failed preload when detection requests the model', async () => {
    const fetchModel = spyOn(window, 'fetch').and.resolveTo(new Response(null, { status: 503 }));
    const service = new FaceModelService();
    await expectAsync(service.load()).toBeRejected();
    fetchModel.and.resolveTo(new Response(new Uint8Array([1])));
    expect(await service.load()).toEqual(new Uint8Array([1]));
    expect(fetchModel).toHaveBeenCalledTimes(2);
  });
});
