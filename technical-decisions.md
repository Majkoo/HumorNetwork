# HumorNetwork technical decisions

This record covers the implemented Feed, Statistics and pair playback features. See the [UI guide](docs.md) for user-facing behavior. The [original ML assumptions](HumorNetwork.client/ZALOZENIA.md) and [Statistics UX plan](HumorNetwork.client/mockups/stats-ux-plan.md) describe the design work that preceded the implementation.

D-001 through D-010 retain the identifiers of the original camera and reaction log decisions. D-009 and D-010 describe how routing and storage have changed since that first implementation.

## Architecture at a glance

The [Angular 21 client](HumorNetwork.client/package.json) runs two models with different jobs. A pretrained **MediaPipe Face Landmarker** reads facial movement. A personal **TensorFlow.js network** learns to predict peak smile from catalog IDs. The only camera-derived training label is a number from 0 to 5. The [ASP.NET Core host](HumorNetwork.Cdn/HumorNetwork.Cdn.csproj) serves static content. Personalization needs no account or server-side training service.

```mermaid
flowchart TD
    CDN["Static media host"] -->|Catalogs| API[ContentApiService]
    API --> Serving[ContentServingService]
    ML[MlService] -->|One suggestion| Serving
    Serving -->|Image and optional sound| Run[ScrollRunComponent]
    Camera["Camera and MediaPipe"] -->|Fresh scores| Smile[SmileStateService]
    Smile --> Reaction[RunReactionService]
    Run -->|Image loaded, audio started, Next| Reaction
    Reaction -->|Completed exposure| Logs[LogsService]
    Logs -->|Measured samples and exposure history| ML
    Logs <--> DB[("Dexie / IndexedDB")]
    ML <-->|Checkpoint| DB
    Logs -->|Measured results| Stats[Statistics]
    Serving -->|Catalog and predictions| Stats
```

| If you are changing… | Start with… |
| --- | --- |
| Camera capture, the smile scale or preview | [Camera and measurement](#camera-and-measurement) |
| Route lifetime, settings or saved reactions | [Session and storage](#session-and-storage) |
| Catalog access, sound playback or repeat frequency | [Content delivery](#content-delivery) |
| The predictor, training schedule or graph | [Local learning](#local-learning) |
| Rankings, the preference matrix or shared links | [Statistics and playback](#statistics-and-playback) |

## Camera and measurement

### D-001 — Capture video in the browser

[CameraPreviewComponent](HumorNetwork.client/src/app/components/controls/camera-preview/camera-preview.component.ts) requests `getUserMedia({ video: true, audio: false })` and attaches the stream to a video element. Capturing only video avoids requesting microphone access. The application neither uploads camera frames nor saves recordings.

Camera access depends on browser permission and a secure context such as HTTPS or localhost. A camera failure returns the user to `/feed/setup` with a retry option. A request identifier lets the component discard and stop a stream that arrives after the user has left or disabled the camera.

### D-002 — Tie camera lifetime to the visible run

The [Feed template](HumorNetwork.client/src/app/components/scroll/scroll.component.html) owns one preview across setup and the active feed. Camera settings live beside the content, so changing a panel tab needs no setup route or second stream.

Opening Statistics or a pair removes the preview, stops the media tracks and releases the detector. Returning checks permission again before restarting capture. A direct visit to Statistics or a shared link can therefore work without asking for camera permission.

### D-003 — Run one face detector locally at a bounded rate

The camera loads `@mediapipe/tasks-vision` on demand. Face Landmarker runs in video mode for one face and returns landmarks and blendshapes. The animation loop runs outside Angular, checks for a new video frame and waits at least 100 ms between inferences. Results re-enter Angular for display and measurement. This limits computation and UI updates on the user's device.

The WebAssembly runtime comes from jsDelivr and the face model from Google Storage. The [feed guard](HumorNetwork.client/src/app/feed.guard.ts) starts downloading the model on entry to either feed route, before asking the browser for permission status. [FaceModelService](HumorNetwork.client/src/app/services/face-model.service.ts) shares the pending download and keeps the model bytes in memory for subsequent detector instances. A failed request can be retried. Both must be reachable on a fresh load. Local inference still involves network requests for these assets. See the [MediaPipe package privacy notice](https://www.npmjs.com/package/@mediapipe/tasks-vision) for the SDK's own usage and performance metrics.

### D-004 — Separate preview visibility from capture

`video.showPreview` controls presentation. Minimizing keeps the video element attached so detection can continue and replaces the preview with a restore button. Its red indicator reflects an active stream. Leaving the feed stops capture. This distinction lets users hide their own image while continuing to provide feedback.

### D-005 — Keep each overlay independent

[FaceContoursOverlayComponent](HumorNetwork.client/src/app/components/controls/face-contours-overlay/face-contours-overlay.component.ts) draws a bounding box and lip connections on a canvas, accounting for cropping, device pixel ratio and mirroring. [SmileScoreOverlayComponent](HumorNetwork.client/src/app/components/controls/smile-score-overlay/smile-score-overlay.component.html) renders the numeric reading, a five-segment meter and detector status. Toggling either overlay affects drawing only. The detector keeps running.

### D-006 — Use one bounded smile scale and preserve missing values

[calculateSmileScore](HumorNetwork.client/src/app/utils/smile-score.ts) averages `mouthSmileLeft` and `mouthSmileRight`, multiplies by five, clamps to 0–5 and rounds to two decimal places. The display pipe and the measurement service use the same conversion. This scale is a proxy for smile intensity and carries no calibrated probability or emotion classification.

Missing or non-finite inputs produce `null`. A valid zero contributes to training, averages and prediction error. A missing measurement contributes only to exposure history. Changing the scale requires revisiting the detector conversion, model targets, stored labels, charts and model version together.

### D-007 — Expose both current state and fresh measurements

[SmileStateService](HumorNetwork.client/src/app/services/smile-state.service.ts) belongs to the Feed component tree. A read-only computed signal exposes the latest score. An RxJS stream emits every valid new reading, including consecutive equal values.

The distinction matters when the image changes. A new measurement window must wait for a fresh frame, even when its value matches the previous frame. Reading the last signal value on image load would assign a reaction to the wrong image.

## Session and storage

### D-008 — Persist small preferences separately from learning data

[ScrollSettingsService](HumorNetwork.client/src/app/services/scroll-settings.service.ts) exposes signals for recommendations, audio and video. It validates saved values field by field and writes `humorNetwork.scrollSettings` to localStorage. Defaults include 20% volume, volume leveling, all video switches enabled, 45% exploration and no target. The last audible level makes unmuting reversible.

[ScrollPanelService](HumorNetwork.client/src/app/services/scroll-panel.service.ts) tracks the desktop sidebar and mobile drawer separately. At widths up to 1000 CSS pixels the same controls open in Bootstrap Offcanvas. Bootstrap manages the backdrop, focus trap and scroll lock. The panel service synchronizes the toggle with dismissal and waits for transitions before disposing the drawer. Navigation and breakpoint changes close the drawer. An upward one-finger swipe on the image uses the same `next()` path as the button and Space, so it finishes the same reaction window exactly once.

After the third displayed image, ScrollPanelService offers a one-time Data tip unless the user already opened Data. The browser stores this choice under `humorNetwork.dataHintSeen`. [DataHintToastComponent](HumorNetwork.client/src/app/components/scroll/data-hint-toast.component.ts) imports the Bootstrap Toast module for dismissal and an eight-second timeout that pauses on hover or keyboard focus. Angular disposes the instance when the tip leaves the view.

The first successful training can offer a Statistics hint. `humorNetwork.statisticsHintSeen` is set on display so that navigating away consumes the hint too. A blocked localStorage write leaves controls usable in memory.

### D-009 — Preserve the run across Statistics and replay

The guard admits visitors to `/feed` when the browser reports granted camera access. Otherwise it redirects to `/feed/setup`, where camera access starts with a button press. A fresh detection, including a score of zero, enables the start button. A transient navigation marker lets this working preview continue even in browsers without camera permission queries. Starting the feed replaces the setup history entry and retains the stream and detector. The feed waits for detection to be ready before starting or resuming an exposure.

The English-only interface has three entry points, Home, Feed and About. Statistics and pair playback belong to Feed. The client needs no account, sign-in or translation service.

The [Angular routes](HumorNetwork.client/src/app/app.routes.ts) use a shared, lazy-loaded [ScrollComponent](HumorNetwork.client/src/app/components/scroll/scroll.component.ts) for `/feed/setup`, `/feed`, the Statistics routes and `/pair/:imageId/:soundId`. It provides the session's settings, audio, smile, reaction, log, catalog, serving and ML services. Angular defers creation of the run and its side panel until the run is first requested.

| Transition | Lifetime decision |
| --- | --- |
| Feed → Statistics | Keep the loaded run and panel mounted. Pause audio and ignore measurements. Release the camera. |
| Statistics → pair | Keep Statistics mounted and inert behind the player. Preserve the active view, list expansion, scroll position and selection. |
| Pair → Statistics | Restore focus to the selected link or matrix cell without scrolling the page. |
| Statistics → Feed | Resume the same exposure and any paused audio. Start a deferred image measurement only when the image is ready and the run is visible. |
| Leave the shared route tree | Finish the active exposure, stop audio and dispose of the network after queued work completes. |

Each Statistics view has its own route, so reloading and browser history restore the requested view. Route data identifies the view at `/stats/predictions`, `/stats/historical` or `/stats/preferences`. The routes `/stats`, `/feed/stats` and the legacy `/scroll/stats` redirect to predictions. Old bookmarks for `/scroll` and `/scroll/run` redirect to `/feed`. The historical view reads local measurements without requesting a model ranking.

[ScrollPanelService](HumorNetwork.client/src/app/services/scroll-panel.service.ts) retains the originating view during pair navigation. The header uses it for the return link, and the player uses the corresponding ranking for **Next pair**. This context lives in memory. A fresh visit to a shared pair defaults to predictions and keeps the URL independent of the sender's view.

Standalone Angular components use signals for local state, computed values for derived views and resources for asynchronous reads. The [development server](HumorNetwork.client/angular.json) enables hot module replacement so supported template and style changes can be previewed during a run.

### D-010 — Store completed exposures in IndexedDB through Dexie

[RunReactionService](HumorNetwork.client/src/app/components/scroll/run-reaction.service.ts) opens a measurement window when the current image loads successfully. It retains the maximum fresh reading until **Next** or run destruction. An image that never loads creates no exposure. A detour through Statistics or the player does not finish the window.

The [reaction record](HumorNetwork.client/src/app/models/reaction-log-entry.model.ts) contains a UUID, media IDs and URLs, available source and sound metadata, start and end times, peak smile and recommendation strategy. When comparable, it also records the predictor, baseline, prediction and absolute error. If a selected sound never starts, the entry describes the image alone and omits the mismatched pair prediction. Intentionally silent suggestions can have a valid image-only prediction.

The original localStorage log was replaced by the [Dexie database](HumorNetwork.client/src/app/repositories/local-database.ts) named `humorNetwork`. No legacy log migration runs.

| Store | Access and lifetime |
| --- | --- |
| `logs` (schema v1) | [LogsRepository](HumorNetwork.client/src/app/repositories/logs.repository.ts) uses `insert()` to add by ID and `read()` to return all entries by descending `endedAt`. |
| `models` (added in schema v2) | [ModelRepository](HumorNetwork.client/src/app/repositories/model.repository.ts) uses `save()` and `read()` for a single replaceable checkpoint under the key `reaction`. |

[LogsService](HumorNetwork.client/src/app/services/logs.service.ts) updates memory before awaiting the database write. This makes the finished item available to the next suggestion immediately. Initial reads merge by ID with any entries added while loading. Storage errors are logged, and an unsaved entry may be lost on reload. History currently loads in full, so memory use grows with the profile. Storage is scoped to the site origin and browser profile, with no account synchronization.

[Danger zone](HumorNetwork.client/src/app/components/scroll/statistics/danger-zone.component.ts) loads separately at `/stats/danger-zone` so it can show local counts without ranking the catalog. Bootstrap Modal asks for confirmation and blocks dismissal while the reset is in progress. Canceling returns focus to the trigger. A confirmed reset waits for queued ML work and pending log writes. One Dexie transaction clears `logs` and deletes the `reaction` checkpoint. Keeping the logs would let the next training run rebuild the old preferences.

Only after the transaction commits does the app clear in-memory history, dispose of the network and discard the paused exposure. The next visit to Feed creates a fresh run with the existing camera, audio and recommendation settings. If the transaction fails, the user can retry or resume the paused run.

## Content delivery

### D-011 — Resolve both assets from one recommendation

The [.NET static host](HumorNetwork.Cdn/Program.cs) serves two JSON catalogs and the image and audio files. [ContentApiService](HumorNetwork.client/src/app/services/content-api.service.ts) fetches `images.json` and `sounds.json` in parallel and normalizes relative URLs into maps keyed by catalog ID. Media requests reveal which assets a browser fetches. The host needs neither reaction logs nor personal model weights.

[ContentServingService](HumorNetwork.client/src/app/services/content-serving.service.ts) is the facade between the UI, the catalog and [MlService](HumorNetwork.client/src/app/services/ml.service.ts). It shares one catalog request and ordered ID mapping across the session. A failed request can be retried. [ScrollRunComponent](HumorNetwork.client/src/app/components/scroll/scroll-run.component.ts) requests one `suggest(withSound)` result, then passes that same result to `getImg()` and `getSound()`. Independent draws would invalidate the prediction before measurement even began.

The current [development](HumorNetwork.client/src/environments/environment.ts) and [production](HumorNetwork.client/src/environments/environment.prod.ts) settings both point to `http://localhost:5055`. The host allows cross-origin GET and HEAD requests from loopback origins and caches static files for one day. A public deployment still needs an appropriate asset address and origin policy.

### D-012 — Track successful playback separately from sound selection

[AudioPlaybackService](HumorNetwork.client/src/app/components/scroll/audio-settings/audio-playback.service.ts) starts sound after the image loads. It checks playback success, effective volume and whether the audio context is suspended. Browser autoplay restrictions can therefore change which media the reaction belongs to. Playback success is the best available signal that sound started, without measuring what the user actually heard.

Optional leveling uses Web Audio compression, an analyser, bounded gain adjustment and a limiter. The audio element uses anonymous cross-origin access so the media host must permit the request. Replay has a separate audio service instance and can use the last audible level for an explicit play action without altering the paused run's mute setting.

### D-013 — Separate candidate selection from score targeting

[ReactionHistory](HumorNetwork.client/src/app/services/ml/reaction-history.ts) counts every completed exposure for repetition control. Only valid measurements whose IDs remain in the catalog become training samples. The distinction prevents a hidden face or blocked camera from causing immediate repeats.

1. Exclude recently shown images and sounds where possible. Defaults cover the last 30 exposures for images and 5 for sounds, including earlier sessions. Prefer images shown fewer than twice in this session. Small or exhausted pools relax these constraints and favor least-shown images.
2. During the first 20 measured samples, seek unseen images and sounds. After warm-up, the default chance of exploration is 45%. Discovery and exploration produce one candidate, preferring a new sound or an unused pairing.
3. On the familiar-content branch, sample up to 48 distinct combinations of eligible measured items without building the full catalog product. Prefer untried pairs within the sample. Fall back to exploration when the familiar pool is empty.
4. Use candidates with learned inputs when the network can score them. Otherwise use the baseline. With `targetSmile = null`, choose randomly within the resulting pool. With a numeric target, minimize `abs(prediction - target)`. A target of zero remains valid.

These are [tunable defaults](HumorNetwork.client/src/app/services/ml/ml-config.ts). The target affects selection only. It never replaces the prediction or the measured label. Statistics evaluates a different pool so it can surface high-scoring pairs that Feed currently avoids repeating.

## Local learning

### D-014 — Use a baseline until both inputs are learned

The baseline combines the profile mean with prior measurements for the image and, when audible, the sound. Four observations' worth of prior weight dampens isolated reactions. With no measurements the profile mean starts at 2.5.

```text
baseline = (4 × profileMean + imageSum + soundSum)
           / (4 + imageCount + soundCount)
```

A network prediction requires both inputs to appear in samples covered by the last successful training. They need not have appeared together. This avoids assigning a personal score from a random embedding row. Feed can use the baseline during warm-up, for unfamiliar inputs or after a network failure. Statistics leaves an unsupported neural prediction blank.

### D-015 — Learn categorical IDs and their interaction

[ReactionNetwork](HumorNetwork.client/src/app/services/ml/reaction-network.ts) uses TensorFlow.js Layers with the CPU backend. IDs select rows in two independent embedding tables. Their numeric distance has no meaning. The sound table reserves row zero for silence, separate from a real sound whose catalog ID is zero.

```text
image ID → image vector i (4 values)
sound ID → sound vector s (4 values)
features = concatenate(i, s, i ⊙ s)          12 values
estimate = 5 × sigmoid(weights · features + bias)
```

The element-wise product lets a particular combination change the estimate beyond the individual contributions. The model can recombine learned inputs but cannot infer the meaning of an unseen picture or clip from its contents. Keeping the final layer small also makes the displayed contributions directly computable.

[ML_CONFIG](HumorNetwork.client/src/app/services/ml/ml-config.ts) holds the experimental parameters. Embeddings start uniformly in `[-0.05, 0.05]`. Training minimizes mean squared error on `peakSmile / 5` with Adam (learning rate 0.01, β₁ 0.9, β₂ 0.999), three shuffled epochs and a batch size of 16. These values are starting points for comparison.

### D-016 — Predict before measurement and update incrementally

The ordering keeps a reaction out of the model that predicts it. Feed finishes the previous exposure, requests the next suggestion and stores that prediction with the eventual reaction. The [Data panel](HumorNetwork.client/src/app/components/scroll/side-panel/panel-data-view.component.ts) reports mean absolute error on up to 20 recent comparable predictions, including the baseline. Training loss measures fit on reused samples. To evaluate personalization, compare the saved prediction and baseline against the same future reactions.

[MlService](HumorNetwork.client/src/app/services/ml.service.ts) loads TensorFlow.js on demand after warm-up. The first fit uses all eligible history. Subsequent fits run when a suggestion is requested with at least five new samples. Each update includes all fresh samples plus up to 64 older samples drawn without replacement to limit forgetting. Reusing an observation for training never increments the measured reaction count.

A promise queue serializes fitting, prediction and Statistics reads so they cannot race over changing weights. Training tensors are released after use. A failed network update switches Feed to the baseline for the rest of the session.

### D-017 — Validate the checkpoint against the catalog and history

The [checkpoint](HumorNetwork.client/src/app/models/model-checkpoint.model.ts) saves weight arrays, the model version, both ordered catalog ID lists and `trainedThrough`, the ID of the newest sample included in training. Restoration requires a matching version, identical ID order and a training marker still present among eligible samples. A reordered catalog could otherwise silently associate weights with the wrong media.

When restoration fails, the next eligible Feed suggestion can rebuild from logs. A failed save leaves the trained network usable in memory. Adam's optimizer state is omitted, so restored predictions retain the weights while the next fit starts with fresh moment estimates. Bump `modelVersion` when changing the architecture, ID encoding or label semantics. This is separate from Dexie's database schema version.

### D-018 — Render a snapshot of the actual prediction

[ReactionNetworkComponent](HumorNetwork.client/src/app/components/scroll/side-panel/reaction-network/reaction-network.component.ts) uses Foblex Flow to render a snapshot of the selected inputs, output weights, bias and any output weight changes from the latest fit. This keeps the displayed prediction consistent with the decision that served the item. Baseline mode has no fabricated activations.

[networkContributions](HumorNetwork.client/src/app/components/scroll/side-panel/reaction-network/network-contributions.ts) computes the score with all groups and then removes each group's weighted term in turn, keeping the other terms and bias fixed. Each difference is expressed in smile points. The sigmoid makes those differences non-additive. The graph explains the model's calculation without claiming that a feature caused a smile.

## Statistics and playback

### D-019 — Keep model rankings and measured history separate

[StatisticsComponent](HumorNetwork.client/src/app/components/scroll/statistics/statistics.component.ts) reads the same local history as Feed. Model reads may restore a checkpoint but never train, generate a suggestion or advance the session. This lets users inspect their profile without changing it.

| View | Rule and consequence |
| --- | --- |
| [Best predictions](HumorNetwork.client/src/app/services/ml/rank-pairs.ts) | Score every combination of learned images and audible sounds, including unseen pairings. Process batches of 1,024 and retain the ten highest estimates. Yield periodically and honor cancellation to keep navigation responsive. |
| [Best historical matches](HumorNetwork.client/src/app/components/scroll/statistics/preferences.ts) | Group measured, audible exposures by exact image and sound IDs. Rank up to ten pairs from logs, even without a checkpoint. |
| Top images and Top sounds | Aggregate valid measurements by each ID independently. Silent exposures count toward images only. The sidebar shows up to three of each. |

Historical pairs, individual favorites and matrix axis ordering use `average × n / (n + 1)`, where `n` is the number of measurements. More observations break ties. One 5.0 ranks at 2.5, while four reactions averaging 4.0 rank at 3.2. The UI displays the raw averages and counts. Neural predictions receive no frequency adjustment.

The first fit at 20 measurements can produce precise-looking scores from very little evidence. Statistics uses the profile's measured reaction count to show a caution below 50 measurements, with separate wording for predictions and historical rankings. This display threshold is a heuristic. It has no effect on training, ranking or error estimates.

### D-020 — Compare a bounded matrix in one prediction request

The [preference matrix](HumorNetwork.client/src/app/components/scroll/statistics/preference-matrix.component.ts) takes the first nine currently available items on each ranked axis and fills gaps from the catalog. At most 81 pairs go through one ordered request. Unknown inputs retain their positions as missing values. This allows comparison and playback even before a score exists.

The legend and [same-image comparison](HumorNetwork.client/src/app/components/scroll/statistics/matrix-selection.component.ts) use scores rounded to two decimals. The color range spans the visible predictions, falling back to 0–5 when there is no spread. A single tab stop and arrow keys keep the grid traversable. A click selects a cell. A double-click uses the same playback route and navigation flag as **Play pair**.

### D-021 — Share media identifiers and isolate replays

[Copy pair link](HumorNetwork.client/src/app/components/scroll/statistics/copy-pair-link.component.ts) builds `/pair/:imageId/:soundId` from the two IDs. The [player](HumorNetwork.client/src/app/components/scroll/statistics/pair-player.component.ts) resolves both from the current catalog. The recipient's own profile supplies any prediction or measured averages. Playback also works with no model. Missing media produce a recoverable error.

[PairPlaybackComponent](HumorNetwork.client/src/app/components/scroll/statistics/pair-playback.component.ts) checks the transient Angular navigation value `info: 'play-pair'` after image load. Only an explicit in-app playback request with sound enabled can start audio automatically. Refreshes and shared URLs wait for a gesture. **Next pair** follows the active ranking when possible and replaces the current history entry so Back can return to Statistics.

Replay never opens a reaction window. Its separate audio instance protects the paused Feed sound. The comparison panel excludes the exact pair when computing how its image and sound performed in other combinations.

## UI theme

[Global styles](HumorNetwork.client/src/styles.scss) configure Bootstrap and define shared extensions for Statistics, playback controls and the Feed panel. Use Bootstrap utilities for layout, spacing and typography whenever they fit. The [theme](HumorNetwork.client/src/_theme.scss) exposes the Bootstrap spacer scale as CSS variables and defines additional values for fluid type, colors, measurements and motion.

Component styles handle responsive grids, sticky cells, camera overlays and diagram geometry. Import the theme module for Sass media queries. Angular reads the drawer breakpoint from the same theme, and Foblex reads the node dimensions in pixels so the connections follow the rendered boxes.

## Verification references

- [Feed exposure tests](HumorNetwork.client/src/app/components/scroll/scroll-run.component.spec.ts) cover failed loads, blocked audio, late events and pausing.
- [Navigation tests](HumorNetwork.client/src/app/components/scroll/scroll.component.spec.ts) cover direct links, double-click playback, focus restoration and unchanged reaction history.
- [ML tests](HumorNetwork.client/src/app/services/ml.service.spec.ts) cover training, checkpoint restoration, candidate selection, ranking and tensor disposal.
- [Preference tests](HumorNetwork.client/src/app/components/scroll/statistics/preferences.spec.ts) and [matrix tests](HumorNetwork.client/src/app/components/scroll/statistics/preference-matrix.component.spec.ts) cover weighted ordering and grid behavior.
