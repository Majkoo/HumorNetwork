import {
  lc
} from "./chunk-QNFSIY74.js";
import {
  DecimalPipe,
  NavigationEnd,
  NavigationStart,
  Router,
  RouterLink,
  RouterOutlet
} from "./chunk-2K2KGLE4.js";
import {
  takeUntilDestroyed
} from "./chunk-MI4HVMJE.js";
import "./chunk-VNUJVXTI.js";
import {
  Component,
  DestroyRef,
  Injectable,
  Input,
  NgZone,
  Pipe,
  ViewChild,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  setClassMetadata,
  signal,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-WVYY4ATU.js";
import {
  __async
} from "./chunk-WDMUDEB6.js";

// src/app/components/controls/face-contours-overlay/face-contours-overlay.component.ts
var _c0 = ["overlay"];
var FaceContoursOverlayComponent = class _FaceContoursOverlayComponent {
  visible = input(true, ...ngDevMode ? [{ debugName: "visible" }] : []);
  landmarks = input(null, ...ngDevMode ? [{ debugName: "landmarks" }] : []);
  videoWidth = input(0, ...ngDevMode ? [{ debugName: "videoWidth" }] : []);
  videoHeight = input(0, ...ngDevMode ? [{ debugName: "videoHeight" }] : []);
  mirrored = input(true, ...ngDevMode ? [{ debugName: "mirrored" }] : []);
  canvas = viewChild("overlay", ...ngDevMode ? [{ debugName: "canvas" }] : []);
  resizeObserver;
  constructor() {
    effect(() => {
      this.visible();
      this.landmarks();
      this.videoWidth();
      this.videoHeight();
      this.mirrored();
      this.draw();
    });
  }
  ngAfterViewInit() {
    this.resizeObserver = new ResizeObserver(() => this.draw());
    this.resizeObserver.observe(this.canvas().nativeElement);
    this.draw();
  }
  ngOnDestroy() {
    this.resizeObserver?.disconnect();
  }
  draw() {
    const canvas = this.canvas()?.nativeElement;
    if (!canvas)
      return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height)
      return;
    const pixelRatio = window.devicePixelRatio || 1;
    const backingWidth = Math.round(width * pixelRatio);
    const backingHeight = Math.round(height * pixelRatio);
    if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
      canvas.width = backingWidth;
      canvas.height = backingHeight;
    }
    const context = canvas.getContext("2d");
    if (!context)
      return;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    const points = this.landmarks();
    const videoWidth = this.videoWidth();
    const videoHeight = this.videoHeight();
    if (!this.visible() || !points?.length || !videoWidth || !videoHeight)
      return;
    const scale = Math.max(width / videoWidth, height / videoHeight);
    const offsetX = (width - videoWidth * scale) / 2;
    const offsetY = (height - videoHeight * scale) / 2;
    const position = (point) => ({
      x: offsetX + point.x * videoWidth * scale,
      y: offsetY + point.y * videoHeight * scale
    });
    const xValues = points.map((point) => position(point).x);
    const yValues = points.map((point) => position(point).y);
    const minX = Math.min(...xValues);
    const maxX = Math.max(...xValues);
    const minY = Math.min(...yValues);
    const maxY = Math.max(...yValues);
    context.save();
    if (this.mirrored()) {
      context.translate(width, 0);
      context.scale(-1, 1);
    }
    context.strokeStyle = "#53e3ff";
    context.lineWidth = 2;
    context.strokeRect(minX, minY, maxX - minX, maxY - minY);
    context.strokeStyle = "#ff6b95";
    context.lineWidth = 2.5;
    for (const connection of lc.FACE_LANDMARKS_LIPS) {
      const start = points[connection.start];
      const end = points[connection.end];
      if (!start || !end)
        continue;
      const from = position(start);
      const to = position(end);
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
    }
    context.restore();
  }
  static \u0275fac = function FaceContoursOverlayComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FaceContoursOverlayComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FaceContoursOverlayComponent, selectors: [["app-face-contours-overlay"]], viewQuery: function FaceContoursOverlayComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.canvas, _c0, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { visible: [1, "visible"], landmarks: [1, "landmarks"], videoWidth: [1, "videoWidth"], videoHeight: [1, "videoHeight"], mirrored: [1, "mirrored"] }, decls: 2, vars: 0, consts: [["overlay", ""], ["aria-hidden", "true"]], template: function FaceContoursOverlayComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElement(0, "canvas", 1, 0);
    }
  }, styles: ["\n\n[_nghost-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n}\ncanvas[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=face-contours-overlay.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FaceContoursOverlayComponent, [{
    type: Component,
    args: [{ selector: "app-face-contours-overlay", template: '<canvas #overlay aria-hidden="true"></canvas>', styles: ["/* src/app/components/controls/face-contours-overlay/face-contours-overlay.component.scss */\n:host {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n}\ncanvas {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=face-contours-overlay.component.css.map */\n"] }]
  }], () => [], { visible: [{ type: Input, args: [{ isSignal: true, alias: "visible", required: false }] }], landmarks: [{ type: Input, args: [{ isSignal: true, alias: "landmarks", required: false }] }], videoWidth: [{ type: Input, args: [{ isSignal: true, alias: "videoWidth", required: false }] }], videoHeight: [{ type: Input, args: [{ isSignal: true, alias: "videoHeight", required: false }] }], mirrored: [{ type: Input, args: [{ isSignal: true, alias: "mirrored", required: false }] }], canvas: [{ type: ViewChild, args: ["overlay", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FaceContoursOverlayComponent, { className: "FaceContoursOverlayComponent", filePath: "src/app/components/controls/face-contours-overlay/face-contours-overlay.component.ts", lineNumber: 9 });
})();

// src/app/utils/smile-score.ts
function calculateSmileScore(left, right) {
  if (left === null || right === null || !Number.isFinite(left) || !Number.isFinite(right)) {
    return null;
  }
  const score = (left + right) / 2 * 5;
  return Math.round(Math.max(0, Math.min(5, score)) * 100) / 100;
}

// src/app/pipes/smile-score.pipe.ts
var SmileScorePipe = class _SmileScorePipe {
  transform(left, right) {
    return calculateSmileScore(left, right);
  }
  static \u0275fac = function SmileScorePipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SmileScorePipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "smileScore", type: _SmileScorePipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmileScorePipe, [{
    type: Pipe,
    args: [{
      name: "smileScore",
      standalone: true
    }]
  }], null, null);
})();

// src/app/components/controls/smile-score-overlay/smile-score-overlay.component.ts
function SmileScoreOverlayComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "\u0141adowanie MediaPipe\u2026");
    \u0275\u0275domElementEnd();
  }
}
function SmileScoreOverlayComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
function SmileScoreOverlayComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1, "Nie wykryto twarzy");
    \u0275\u0275domElementEnd();
  }
}
function SmileScoreOverlayComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "smileScore");
    \u0275\u0275pipe(3, "number");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("U\u015Bmiech: ", \u0275\u0275pipeBind2(3, 4, \u0275\u0275pipeBind2(2, 1, ctx_r0.smileLeft(), ctx_r0.smileRight()), "1.2-2"), " / 5");
  }
}
function SmileScoreOverlayComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275conditionalCreate(1, SmileScoreOverlayComponent_Conditional_0_Conditional_1_Template, 2, 0, "span")(2, SmileScoreOverlayComponent_Conditional_0_Conditional_2_Template, 2, 1, "span")(3, SmileScoreOverlayComponent_Conditional_0_Conditional_3_Template, 2, 0, "span")(4, SmileScoreOverlayComponent_Conditional_0_Conditional_4_Template, 4, 7, "span");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loading() ? 1 : ctx_r0.error() ? 2 : ctx_r0.smileLeft() === null || ctx_r0.smileRight() === null ? 3 : 4);
  }
}
var SmileScoreOverlayComponent = class _SmileScoreOverlayComponent {
  visible = input(true, ...ngDevMode ? [{ debugName: "visible" }] : []);
  active = input(false, ...ngDevMode ? [{ debugName: "active" }] : []);
  loading = input(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  error = input("", ...ngDevMode ? [{ debugName: "error" }] : []);
  smileLeft = input(null, ...ngDevMode ? [{ debugName: "smileLeft" }] : []);
  smileRight = input(null, ...ngDevMode ? [{ debugName: "smileRight" }] : []);
  static \u0275fac = function SmileScoreOverlayComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SmileScoreOverlayComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmileScoreOverlayComponent, selectors: [["app-smile-score-overlay"]], inputs: { visible: [1, "visible"], active: [1, "active"], loading: [1, "loading"], error: [1, "error"], smileLeft: [1, "smileLeft"], smileRight: [1, "smileRight"] }, decls: 1, vars: 1, consts: [["aria-live", "off", 1, "smile-overlay"]], template: function SmileScoreOverlayComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SmileScoreOverlayComponent_Conditional_0_Template, 5, 1, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.visible() && ctx.active() ? 0 : -1);
    }
  }, dependencies: [DecimalPipe, SmileScorePipe], styles: ["\n\n[_nghost-%COMP%] {\n  position: absolute;\n  right: 0.75rem;\n  bottom: 0.75rem;\n  left: 0.75rem;\n  z-index: 2;\n  pointer-events: none;\n}\n.smile-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.25rem 1rem;\n  width: fit-content;\n  max-width: 100%;\n  padding: 0.5rem 0.75rem;\n  border-radius: 0.5rem;\n  color: #fff;\n  background: rgba(0, 0, 0, 0.8);\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=smile-score-overlay.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmileScoreOverlayComponent, [{
    type: Component,
    args: [{ selector: "app-smile-score-overlay", imports: [DecimalPipe, SmileScorePipe], template: `@if (visible() && active()) {
  <div class="smile-overlay" aria-live="off">
    @if (loading()) {
      <span>\u0141adowanie MediaPipe\u2026</span>
    } @else if (error()) {
      <span>{{ error() }}</span>
    } @else if (smileLeft() === null || smileRight() === null) {
      <span>Nie wykryto twarzy</span>
    } @else {
      <span>U\u015Bmiech: {{ smileLeft() | smileScore:smileRight() | number:'1.2-2' }} / 5</span>
    }
  </div>
}
`, styles: ["/* src/app/components/controls/smile-score-overlay/smile-score-overlay.component.scss */\n:host {\n  position: absolute;\n  right: 0.75rem;\n  bottom: 0.75rem;\n  left: 0.75rem;\n  z-index: 2;\n  pointer-events: none;\n}\n.smile-overlay {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.25rem 1rem;\n  width: fit-content;\n  max-width: 100%;\n  padding: 0.5rem 0.75rem;\n  border-radius: 0.5rem;\n  color: #fff;\n  background: rgba(0, 0, 0, 0.8);\n  font-variant-numeric: tabular-nums;\n}\n/*# sourceMappingURL=smile-score-overlay.component.css.map */\n"] }]
  }], null, { visible: [{ type: Input, args: [{ isSignal: true, alias: "visible", required: false }] }], active: [{ type: Input, args: [{ isSignal: true, alias: "active", required: false }] }], loading: [{ type: Input, args: [{ isSignal: true, alias: "loading", required: false }] }], error: [{ type: Input, args: [{ isSignal: true, alias: "error", required: false }] }], smileLeft: [{ type: Input, args: [{ isSignal: true, alias: "smileLeft", required: false }] }], smileRight: [{ type: Input, args: [{ isSignal: true, alias: "smileRight", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmileScoreOverlayComponent, { className: "SmileScoreOverlayComponent", filePath: "src/app/components/controls/smile-score-overlay/smile-score-overlay.component.ts", lineNumber: 11 });
})();

// src/app/services/smile-state.service.ts
var SmileStateService = class _SmileStateService {
  rawScores = signal(null, ...ngDevMode ? [{ debugName: "rawScores" }] : []);
  /** Current score in the range 0–5, or null when no face is detected. */
  smile = computed(() => {
    const scores = this.rawScores();
    return scores ? calculateSmileScore(scores.left, scores.right) : null;
  }, ...ngDevMode ? [{ debugName: "smile" }] : []);
  update(left, right) {
    this.rawScores.set(left === null || right === null ? null : { left, right });
  }
  clear() {
    this.rawScores.set(null);
  }
  static \u0275fac = function SmileStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SmileStateService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SmileStateService, factory: _SmileStateService.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmileStateService, [{
    type: Injectable
  }], null, null);
})();

// src/app/components/controls/camera-preview/camera-preview.component.ts
var _c02 = ["cameraVideo"];
function CameraPreviewComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1, "Kamera jest wy\u0142\u0105czona");
    \u0275\u0275elementEnd();
  }
}
function CameraPreviewComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275text(1, "Podgl\u0105d wy\u0142\u0105czony");
    \u0275\u0275elementEnd();
  }
}
function CameraPreviewComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "label", 10)(2, "input", 11);
    \u0275\u0275listener("change", function CameraPreviewComponent_Conditional_9_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.togglePreview());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Prze\u0142\u0105cz podgl\u0105d ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 10)(5, "input", 11);
    \u0275\u0275listener("change", function CameraPreviewComponent_Conditional_9_Template_input_change_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.mirrorPreview = !ctx_r2.mirrorPreview);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Odbicie lustrzane ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 10)(8, "input", 11);
    \u0275\u0275listener("change", function CameraPreviewComponent_Conditional_9_Template_input_change_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showFaceContours = !ctx_r2.showFaceContours);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " Rysuj kontury wykrytej twarzy ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "label", 10)(11, "input", 11);
    \u0275\u0275listener("change", function CameraPreviewComponent_Conditional_9_Template_input_change_11_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.showSmileScore = !ctx_r2.showSmileScore);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " Poka\u017C wynik u\u015Bmiechu ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.showPreview);
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r2.mirrorPreview);
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r2.showFaceContours);
    \u0275\u0275advance(3);
    \u0275\u0275property("checked", ctx_r2.showSmileScore);
  }
}
var wasmUrl = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm";
var modelUrl = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
var CameraPreviewComponent = class _CameraPreviewComponent {
  zone = inject(NgZone);
  smileState = inject(SmileStateService);
  video = viewChild.required("cameraVideo");
  stream = null;
  requestId = 0;
  landmarker = null;
  animationFrameId = null;
  lastVideoTime = -1;
  lastInferenceTime = 0;
  isStarting = false;
  isActive = false;
  errorMessage = "";
  settingsOpen = false;
  mirrorPreview = true;
  showPreview = true;
  showFaceContours = true;
  showSmileScore = true;
  isLoadingModel = false;
  analysisError = "";
  smileLeft = null;
  smileRight = null;
  faceLandmarks = null;
  videoWidth = 0;
  videoHeight = 0;
  togglePreview() {
    this.showPreview = !this.showPreview;
    if (!this.showPreview)
      this.settingsOpen = false;
  }
  startCamera() {
    return __async(this, null, function* () {
      if (this.isStarting || this.isActive)
        return;
      if (!navigator.mediaDevices?.getUserMedia) {
        this.errorMessage = "Kamera wymaga obs\u0142ugiwanej przegl\u0105darki i po\u0142\u0105czenia HTTPS.";
        return;
      }
      const requestId = ++this.requestId;
      this.isStarting = true;
      this.errorMessage = "";
      try {
        const stream = yield navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (requestId !== this.requestId) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        this.stream = stream;
        const video = this.video().nativeElement;
        video.srcObject = stream;
        yield video.play();
        if (requestId === this.requestId) {
          this.isActive = true;
          void this.initializeDetection(requestId);
        }
      } catch (error) {
        if (requestId !== this.requestId)
          return;
        this.releaseCamera();
        const name = error instanceof DOMException ? error.name : "";
        this.errorMessage = name === "NotAllowedError" ? "Dost\u0119p do kamery zosta\u0142 zablokowany. Zezw\xF3l na dost\u0119p w ustawieniach przegl\u0105darki." : name === "NotFoundError" ? "Nie znaleziono kamery na tym urz\u0105dzeniu." : "Nie uda\u0142o si\u0119 uruchomi\u0107 kamery. Sprawd\u017A, czy nie u\u017Cywa jej inna aplikacja.";
      } finally {
        if (requestId === this.requestId)
          this.isStarting = false;
      }
    });
  }
  stopCamera() {
    this.requestId++;
    this.stopDetection();
    this.releaseCamera();
    this.isStarting = false;
    this.isActive = false;
  }
  ngOnDestroy() {
    this.stopCamera();
  }
  releaseCamera() {
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
    this.video().nativeElement.srcObject = null;
  }
  initializeDetection(requestId) {
    return __async(this, null, function* () {
      this.isLoadingModel = true;
      this.analysisError = "";
      try {
        const { FaceLandmarker, FilesetResolver } = yield import("./chunk-HKNRAG3V.js");
        if (requestId !== this.requestId)
          return;
        const vision = yield FilesetResolver.forVisionTasks(wasmUrl);
        if (requestId !== this.requestId)
          return;
        const landmarker = yield FaceLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: modelUrl },
          runningMode: "VIDEO",
          numFaces: 1,
          outputFaceBlendshapes: true
        });
        if (requestId !== this.requestId) {
          landmarker.close();
          return;
        }
        this.landmarker = landmarker;
        this.zone.runOutsideAngular(() => this.detectFrame());
      } catch {
        if (requestId === this.requestId) {
          this.analysisError = "Nie uda\u0142o si\u0119 za\u0142adowa\u0107 modelu MediaPipe.";
        }
      } finally {
        if (requestId === this.requestId)
          this.isLoadingModel = false;
      }
    });
  }
  detectFrame = () => {
    if (!this.isActive || !this.landmarker)
      return;
    const video = this.video().nativeElement;
    const now = performance.now();
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && video.currentTime !== this.lastVideoTime && now - this.lastInferenceTime >= 100) {
      this.lastVideoTime = video.currentTime;
      this.lastInferenceTime = now;
      try {
        const result = this.landmarker.detectForVideo(video, now);
        const categories = result.faceBlendshapes[0]?.categories;
        this.zone.run(() => {
          this.faceLandmarks = result.faceLandmarks[0] ?? null;
          this.videoWidth = video.videoWidth;
          this.videoHeight = video.videoHeight;
          this.smileLeft = categories?.find((category) => category.categoryName === "mouthSmileLeft")?.score ?? null;
          this.smileRight = categories?.find((category) => category.categoryName === "mouthSmileRight")?.score ?? null;
          this.smileState.update(this.smileLeft, this.smileRight);
        });
      } catch {
        this.zone.run(() => {
          this.stopDetection();
          this.analysisError = "Nie uda\u0142o si\u0119 analizowa\u0107 obrazu z kamery.";
        });
        return;
      }
    }
    this.animationFrameId = requestAnimationFrame(this.detectFrame);
  };
  stopDetection() {
    if (this.animationFrameId !== null)
      cancelAnimationFrame(this.animationFrameId);
    this.animationFrameId = null;
    this.landmarker?.close();
    this.landmarker = null;
    this.lastVideoTime = -1;
    this.lastInferenceTime = 0;
    this.smileLeft = null;
    this.smileRight = null;
    this.smileState.clear();
    this.faceLandmarks = null;
    this.videoWidth = 0;
    this.videoHeight = 0;
    this.isLoadingModel = false;
    this.analysisError = "";
  }
  static \u0275fac = function CameraPreviewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CameraPreviewComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CameraPreviewComponent, selectors: [["app-camera-preview"]], viewQuery: function CameraPreviewComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.video, _c02, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, decls: 11, vars: 18, consts: [["cameraVideo", ""], [1, "camera-frame", 3, "mouseleave"], ["autoplay", "", "muted", "", "playsinline", "", "aria-label", "Podgl\u0105d z kamery"], ["aria-hidden", "true", 1, "camera-placeholder"], [3, "visible", "landmarks", "videoWidth", "videoHeight", "mirrored"], [1, "camera-controls"], ["type", "button", "aria-label", "Ustawienia kamery", 1, "settings-button", 3, "click"], ["aria-hidden", "true", 1, "fa", "fa-cog"], [1, "settings-panel"], [3, "visible", "active", "loading", "error", "smileLeft", "smileRight"], [1, "d-flex", "align-items-center", "gap-2"], ["type", "checkbox", 3, "change", "checked"]], template: function CameraPreviewComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275listener("mouseleave", function CameraPreviewComponent_Template_div_mouseleave_0_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.settingsOpen = false);
      });
      \u0275\u0275element(1, "video", 2, 0);
      \u0275\u0275conditionalCreate(3, CameraPreviewComponent_Conditional_3_Template, 2, 0, "div", 3)(4, CameraPreviewComponent_Conditional_4_Template, 2, 0, "div", 3);
      \u0275\u0275element(5, "app-face-contours-overlay", 4);
      \u0275\u0275elementStart(6, "div", 5)(7, "button", 6);
      \u0275\u0275listener("click", function CameraPreviewComponent_Template_button_click_7_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.settingsOpen = !ctx.settingsOpen);
      });
      \u0275\u0275element(8, "i", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(9, CameraPreviewComponent_Conditional_9_Template, 13, 4, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "app-smile-score-overlay", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classProp("mirrored", ctx.mirrorPreview)("preview-hidden", !ctx.showPreview);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.isActive ? 3 : !ctx.showPreview ? 4 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("visible", ctx.showFaceContours && ctx.showPreview)("landmarks", ctx.faceLandmarks)("videoWidth", ctx.videoWidth)("videoHeight", ctx.videoHeight)("mirrored", ctx.mirrorPreview);
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-expanded", ctx.settingsOpen);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.settingsOpen ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("visible", ctx.showSmileScore)("active", ctx.isActive)("loading", ctx.isLoadingModel)("error", ctx.analysisError)("smileLeft", ctx.smileLeft)("smileRight", ctx.smileRight);
    }
  }, dependencies: [FaceContoursOverlayComponent, SmileScoreOverlayComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: min(100%, 720px);\n}\n.camera-frame[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 4/3;\n  overflow: hidden;\n  border-radius: 0.75rem;\n  background: #171a1f;\n}\nvideo[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\nvideo.mirrored[_ngcontent-%COMP%] {\n  transform: scaleX(-1);\n}\nvideo.preview-hidden[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n.camera-placeholder[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  color: #fff;\n  background: #171a1f;\n}\n.camera-controls[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.75rem;\n  right: 0.75rem;\n  z-index: 1;\n  display: grid;\n  justify-items: end;\n  gap: 0.5rem;\n}\n.settings-button[_ngcontent-%COMP%] {\n  width: 2.5rem;\n  height: 2.5rem;\n  border: 0;\n  border-radius: 50%;\n  color: #fff;\n  background: rgba(0, 0, 0, 0.65);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 150ms ease;\n}\n.camera-frame[_ngcontent-%COMP%]:hover   .settings-button[_ngcontent-%COMP%], \n.camera-frame[_ngcontent-%COMP%]:has(:focus-visible)   .settings-button[_ngcontent-%COMP%] {\n  opacity: 1;\n  pointer-events: auto;\n}\n.settings-button[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #fff;\n  outline-offset: 2px;\n}\n.settings-panel[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.5rem;\n  max-width: min(18rem, 100vw - 3rem);\n  padding: 0.75rem;\n  border-radius: 0.5rem;\n  color: #fff;\n  background: rgba(0, 0, 0, 0.8);\n}\n@media (hover: none) {\n  .settings-button[_ngcontent-%COMP%] {\n    opacity: 1;\n    pointer-events: auto;\n  }\n}\n/*# sourceMappingURL=camera-preview.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CameraPreviewComponent, [{
    type: Component,
    args: [{ selector: "app-camera-preview", imports: [FaceContoursOverlayComponent, SmileScoreOverlayComponent], template: '<div class="camera-frame" (mouseleave)="settingsOpen = false">\n  <video #cameraVideo autoplay muted playsinline aria-label="Podgl\u0105d z kamery"\n         [class.mirrored]="mirrorPreview" [class.preview-hidden]="!showPreview"></video>\n  @if (!isActive) {\n    <div class="camera-placeholder" aria-hidden="true">Kamera jest wy\u0142\u0105czona</div>\n  } @else if (!showPreview) {\n    <div class="camera-placeholder" aria-hidden="true">Podgl\u0105d wy\u0142\u0105czony</div>\n  }\n  <app-face-contours-overlay [visible]="showFaceContours && showPreview" [landmarks]="faceLandmarks"\n                             [videoWidth]="videoWidth" [videoHeight]="videoHeight"\n                             [mirrored]="mirrorPreview" />\n  <div class="camera-controls">\n    <button type="button" class="settings-button" aria-label="Ustawienia kamery"\n            [attr.aria-expanded]="settingsOpen" (click)="settingsOpen = !settingsOpen">\n      <i class="fa fa-cog" aria-hidden="true"></i>\n    </button>\n    @if (settingsOpen) {\n      <div class="settings-panel">\n        <label class="d-flex align-items-center gap-2">\n          <input type="checkbox" [checked]="showPreview" (change)="togglePreview()" />\n          Prze\u0142\u0105cz podgl\u0105d\n        </label>\n        <label class="d-flex align-items-center gap-2">\n          <input type="checkbox" [checked]="mirrorPreview" (change)="mirrorPreview = !mirrorPreview" />\n          Odbicie lustrzane\n        </label>\n        <label class="d-flex align-items-center gap-2">\n          <input type="checkbox" [checked]="showFaceContours" (change)="showFaceContours = !showFaceContours" />\n          Rysuj kontury wykrytej twarzy\n        </label>\n        <label class="d-flex align-items-center gap-2">\n          <input type="checkbox" [checked]="showSmileScore" (change)="showSmileScore = !showSmileScore" />\n          Poka\u017C wynik u\u015Bmiechu\n        </label>\n      </div>\n    }\n  </div>\n  <app-smile-score-overlay [visible]="showSmileScore" [active]="isActive" [loading]="isLoadingModel"\n                           [error]="analysisError" [smileLeft]="smileLeft" [smileRight]="smileRight" />\n</div>\n', styles: ["/* src/app/components/controls/camera-preview/camera-preview.component.scss */\n:host {\n  display: block;\n  width: min(100%, 720px);\n}\n.camera-frame {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 4/3;\n  overflow: hidden;\n  border-radius: 0.75rem;\n  background: #171a1f;\n}\nvideo {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\nvideo.mirrored {\n  transform: scaleX(-1);\n}\nvideo.preview-hidden {\n  opacity: 0;\n}\n.camera-placeholder {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  color: #fff;\n  background: #171a1f;\n}\n.camera-controls {\n  position: absolute;\n  top: 0.75rem;\n  right: 0.75rem;\n  z-index: 1;\n  display: grid;\n  justify-items: end;\n  gap: 0.5rem;\n}\n.settings-button {\n  width: 2.5rem;\n  height: 2.5rem;\n  border: 0;\n  border-radius: 50%;\n  color: #fff;\n  background: rgba(0, 0, 0, 0.65);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 150ms ease;\n}\n.camera-frame:hover .settings-button,\n.camera-frame:has(:focus-visible) .settings-button {\n  opacity: 1;\n  pointer-events: auto;\n}\n.settings-button:focus-visible {\n  outline: 2px solid #fff;\n  outline-offset: 2px;\n}\n.settings-panel {\n  display: grid;\n  gap: 0.5rem;\n  max-width: min(18rem, 100vw - 3rem);\n  padding: 0.75rem;\n  border-radius: 0.5rem;\n  color: #fff;\n  background: rgba(0, 0, 0, 0.8);\n}\n@media (hover: none) {\n  .settings-button {\n    opacity: 1;\n    pointer-events: auto;\n  }\n}\n/*# sourceMappingURL=camera-preview.component.css.map */\n"] }]
  }], null, { video: [{ type: ViewChild, args: ["cameraVideo", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CameraPreviewComponent, { className: "CameraPreviewComponent", filePath: "src/app/components/controls/camera-preview/camera-preview.component.ts", lineNumber: 16 });
})();

// src/app/components/scroll/scroll.component.ts
var _c03 = ["cameraShell"];
function ScrollComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1");
    \u0275\u0275text(1, "Podgl\u0105d kamery");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "W\u0142\u0105cz kamer\u0119, aby zobaczy\u0107 obraz na \u017Cywo. Obraz pozostaje w przegl\u0105darce.");
    \u0275\u0275elementEnd();
  }
}
function ScrollComponent_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 9);
  }
}
function ScrollComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function ScrollComponent_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      \u0275\u0275nextContext();
      const camera_r2 = \u0275\u0275reference(5);
      return \u0275\u0275resetView(camera_r2.showPreview = true);
    });
    \u0275\u0275element(1, "i", 8);
    \u0275\u0275conditionalCreate(2, ScrollComponent_Conditional_6_Conditional_2_Template, 1, 0, "span", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const camera_r2 = \u0275\u0275reference(5);
    \u0275\u0275attribute("aria-label", camera_r2.isActive ? "Poka\u017C podgl\u0105d aktywnej kamery" : "Poka\u017C podgl\u0105d kamery");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(camera_r2.isActive ? 2 : -1);
  }
}
function ScrollComponent_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function ScrollComponent_Conditional_7_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      \u0275\u0275nextContext(2);
      const camera_r2 = \u0275\u0275reference(5);
      return \u0275\u0275resetView(camera_r2.startCamera());
    });
    \u0275\u0275text(1, "W\u0142\u0105cz kamer\u0119");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("btn-sm", !ctx_r3.isSetup);
  }
}
function ScrollComponent_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275text(1, "Wr\xF3\u0107 na stron\u0119 g\u0142\xF3wn\u0105");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 15);
    \u0275\u0275text(3, "I'm ready");
    \u0275\u0275elementEnd();
  }
}
function ScrollComponent_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const camera_r2 = \u0275\u0275reference(5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(camera_r2.errorMessage);
  }
}
function ScrollComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275conditionalCreate(1, ScrollComponent_Conditional_7_Conditional_1_Template, 2, 2, "button", 11);
    \u0275\u0275conditionalCreate(2, ScrollComponent_Conditional_7_Conditional_2_Template, 4, 0);
    \u0275\u0275conditionalCreate(3, ScrollComponent_Conditional_7_Conditional_3_Template, 2, 1, "small", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    const camera_r2 = \u0275\u0275reference(5);
    \u0275\u0275classProp("setup-actions", ctx_r3.isSetup);
    \u0275\u0275advance();
    \u0275\u0275conditional(!camera_r2.isActive && !camera_r2.isStarting ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.isSetup ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(camera_r2.errorMessage ? 3 : -1);
  }
}
function ScrollComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "Uruchamianie kamery\u2026");
    \u0275\u0275elementEnd();
  }
}
var ScrollComponent = class _ScrollComponent {
  router = inject(Router);
  destroyRef = inject(DestroyRef);
  camera = viewChild(CameraPreviewComponent, ...ngDevMode ? [{ debugName: "camera" }] : []);
  cameraShell = viewChild("cameraShell", ...ngDevMode ? [{ debugName: "cameraShell" }] : []);
  previousCameraRect = null;
  cameraAnimation = null;
  get isSetup() {
    return this.router.url.split("?")[0] === "/scroll/setup";
  }
  get previewCollapsed() {
    return !this.isSetup && this.camera()?.showPreview === false;
  }
  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        const from = this.router.url.split("?")[0];
        const to = event.url.split("?")[0];
        const stageChange = from === "/scroll/setup" && to === "/scroll/run" || from === "/scroll/run" && to === "/scroll/setup";
        this.previousCameraRect = stageChange ? this.cameraShell()?.nativeElement.getBoundingClientRect() ?? null : null;
        this.cameraAnimation?.cancel();
      }
      if (!(event instanceof NavigationEnd))
        return;
      requestAnimationFrame(() => {
        if (this.destroyRef.destroyed)
          return;
        this.animateCamera();
        if (event.urlAfterRedirects.split("?")[0] !== "/scroll/run")
          return;
        const camera = this.camera();
        if (camera && !camera.isActive && !camera.isStarting)
          void camera.startCamera();
      });
    });
  }
  animateCamera() {
    const before = this.previousCameraRect;
    this.previousCameraRect = null;
    const element = this.cameraShell()?.nativeElement;
    if (!before || !element || !this.camera()?.showPreview || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const after = element.getBoundingClientRect();
    if (!after.width || !after.height)
      return;
    const moveX = before.left - after.left;
    const moveY = before.top - after.top;
    const scaleX = before.width / after.width;
    const scaleY = before.height / after.height;
    this.cameraAnimation = element.animate([
      { transform: `translate(${moveX}px, ${moveY}px) scale(${scaleX}, ${scaleY})` },
      { transform: "none" }
    ], { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  }
  static \u0275fac = function ScrollComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ScrollComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScrollComponent, selectors: [["app-scroll"]], viewQuery: function ScrollComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.camera, CameraPreviewComponent, 5)(ctx.cameraShell, _c03, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(2);
    }
  }, features: [\u0275\u0275ProvidersFeature([SmileStateService])], decls: 10, vars: 11, consts: [["cameraShell", ""], ["camera", ""], [1, "scroll-page"], [1, "camera-shell"], ["type", "button", 1, "restore-preview"], [1, "camera-actions", 3, "setup-actions"], ["role", "status", 1, "mt-3"], ["type", "button", 1, "restore-preview", 3, "click"], ["aria-hidden", "true", 1, "fa", "fa-video-camera"], ["aria-hidden", "true", 1, "rec-indicator"], [1, "camera-actions"], ["type", "button", 1, "btn", "btn-primary", 3, "btn-sm"], ["role", "alert"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], ["routerLink", "/", 1, "btn", "btn-link"], ["routerLink", "/scroll/run", 1, "btn", "btn-success"]], template: function ScrollComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 2);
      \u0275\u0275conditionalCreate(1, ScrollComponent_Conditional_1_Template, 4, 0);
      \u0275\u0275elementStart(2, "div", 3, 0);
      \u0275\u0275element(4, "app-camera-preview", null, 1);
      \u0275\u0275conditionalCreate(6, ScrollComponent_Conditional_6_Template, 3, 2, "button", 4)(7, ScrollComponent_Conditional_7_Template, 4, 5, "div", 5);
      \u0275\u0275conditionalCreate(8, ScrollComponent_Conditional_8_Template, 2, 0, "p", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275element(9, "router-outlet");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const camera_r2 = \u0275\u0275reference(5);
      \u0275\u0275classProp("setup-page", ctx.isSetup);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isSetup ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275classProp("floating-camera", !ctx.isSetup)("preview-collapsed", ctx.previewCollapsed);
      \u0275\u0275advance(2);
      \u0275\u0275attribute("inert", ctx.previewCollapsed ? "" : null)("aria-hidden", ctx.previewCollapsed);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.previewCollapsed ? 6 : ctx.isSetup || !camera_r2.isActive && !camera_r2.isStarting || camera_r2.errorMessage ? 7 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.isSetup && camera_r2.isStarting ? 8 : -1);
    }
  }, dependencies: [CameraPreviewComponent, RouterLink, RouterOutlet], styles: ["\n\n.scroll-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n.setup-page[_ngcontent-%COMP%] {\n  max-width: 760px;\n  margin: 0 auto;\n  padding: 1.5rem 1rem;\n}\n.camera-shell[_ngcontent-%COMP%] {\n  width: min(100%, 720px);\n  transform-origin: top left;\n}\n.floating-camera[_ngcontent-%COMP%] {\n  position: fixed;\n  right: 1rem;\n  bottom: 1rem;\n  z-index: 1000;\n  width: min(320px, 100vw - 2rem);\n  overflow: hidden;\n  border-radius: 0.75rem;\n  background: var(--bs-body-bg);\n  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.25);\n}\n.floating-camera.preview-collapsed[_ngcontent-%COMP%] {\n  width: 3.25rem;\n  height: 3.25rem;\n  background: transparent;\n  box-shadow: none;\n}\n.preview-collapsed[_ngcontent-%COMP%]   app-camera-preview[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 320px;\n  pointer-events: none;\n}\n.restore-preview[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  z-index: 2;\n  width: 100%;\n  height: 100%;\n  border: 0;\n  border-radius: 50%;\n  color: #fff;\n  background: #222;\n  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.3);\n  font-size: 1.25rem;\n}\n.restore-preview[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--bs-primary);\n  outline-offset: 2px;\n}\n.rec-indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.4rem;\n  right: 0.45rem;\n  width: 0.55rem;\n  height: 0.55rem;\n  border-radius: 50%;\n  background: #f22;\n  box-shadow: 0 0 0 2px #222;\n}\n.camera-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding: 0.5rem;\n}\n.setup-actions[_ngcontent-%COMP%] {\n  padding: 0.75rem 0;\n}\n.camera-actions[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--bs-danger);\n}\n/*# sourceMappingURL=scroll.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScrollComponent, [{
    type: Component,
    args: [{ selector: "app-scroll", imports: [CameraPreviewComponent, RouterLink, RouterOutlet], providers: [SmileStateService], template: `<main class="scroll-page" [class.setup-page]="isSetup">
  @if (isSetup) {
    <h1>Podgl\u0105d kamery</h1>
    <p>W\u0142\u0105cz kamer\u0119, aby zobaczy\u0107 obraz na \u017Cywo. Obraz pozostaje w przegl\u0105darce.</p>
  }

  <div #cameraShell class="camera-shell" [class.floating-camera]="!isSetup"
       [class.preview-collapsed]="previewCollapsed">
    <app-camera-preview #camera [attr.inert]="previewCollapsed ? '' : null"
                        [attr.aria-hidden]="previewCollapsed" />
    @if (previewCollapsed) {
      <button type="button" class="restore-preview" (click)="camera.showPreview = true"
              [attr.aria-label]="camera.isActive ? 'Poka\u017C podgl\u0105d aktywnej kamery' : 'Poka\u017C podgl\u0105d kamery'">
        <i class="fa fa-video-camera" aria-hidden="true"></i>
        @if (camera.isActive) {
          <span class="rec-indicator" aria-hidden="true"></span>
        }
      </button>
    } @else if (isSetup || (!camera.isActive && !camera.isStarting) || camera.errorMessage) {
      <div class="camera-actions" [class.setup-actions]="isSetup">
        @if (!camera.isActive && !camera.isStarting) {
          <button type="button" class="btn btn-primary" [class.btn-sm]="!isSetup"
                  (click)="camera.startCamera()">W\u0142\u0105cz kamer\u0119</button>
        }
        @if (isSetup) {
          <a class="btn btn-link" routerLink="/">Wr\xF3\u0107 na stron\u0119 g\u0142\xF3wn\u0105</a>
          <a class="btn btn-success" routerLink="/scroll/run">I'm ready</a>
        }
        @if (camera.errorMessage) {
          <small role="alert">{{ camera.errorMessage }}</small>
        }
      </div>
    }
    @if (isSetup && camera.isStarting) {
      <p class="mt-3" role="status">Uruchamianie kamery\u2026</p>
    }
  </div>

  <router-outlet />
</main>
`, styles: ["/* src/app/components/scroll/scroll.component.scss */\n.scroll-page {\n  min-height: 100vh;\n}\n.setup-page {\n  max-width: 760px;\n  margin: 0 auto;\n  padding: 1.5rem 1rem;\n}\n.camera-shell {\n  width: min(100%, 720px);\n  transform-origin: top left;\n}\n.floating-camera {\n  position: fixed;\n  right: 1rem;\n  bottom: 1rem;\n  z-index: 1000;\n  width: min(320px, 100vw - 2rem);\n  overflow: hidden;\n  border-radius: 0.75rem;\n  background: var(--bs-body-bg);\n  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.25);\n}\n.floating-camera.preview-collapsed {\n  width: 3.25rem;\n  height: 3.25rem;\n  background: transparent;\n  box-shadow: none;\n}\n.preview-collapsed app-camera-preview {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 320px;\n  pointer-events: none;\n}\n.restore-preview {\n  position: absolute;\n  inset: 0;\n  z-index: 2;\n  width: 100%;\n  height: 100%;\n  border: 0;\n  border-radius: 50%;\n  color: #fff;\n  background: #222;\n  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.3);\n  font-size: 1.25rem;\n}\n.restore-preview:focus-visible {\n  outline: 2px solid var(--bs-primary);\n  outline-offset: 2px;\n}\n.rec-indicator {\n  position: absolute;\n  top: 0.4rem;\n  right: 0.45rem;\n  width: 0.55rem;\n  height: 0.55rem;\n  border-radius: 50%;\n  background: #f22;\n  box-shadow: 0 0 0 2px #222;\n}\n.camera-actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n  padding: 0.5rem;\n}\n.setup-actions {\n  padding: 0.75rem 0;\n}\n.camera-actions small {\n  color: var(--bs-danger);\n}\n/*# sourceMappingURL=scroll.component.css.map */\n"] }]
  }], () => [], { camera: [{ type: ViewChild, args: [forwardRef(() => CameraPreviewComponent), { isSignal: true }] }], cameraShell: [{ type: ViewChild, args: ["cameraShell", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScrollComponent, { className: "ScrollComponent", filePath: "src/app/components/scroll/scroll.component.ts", lineNumber: 14 });
})();
var ScrollStageComponent = class _ScrollStageComponent {
  static \u0275fac = function ScrollStageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ScrollStageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScrollStageComponent, selectors: [["ng-component"]], decls: 0, vars: 0, template: function ScrollStageComponent_Template(rf, ctx) {
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScrollStageComponent, [{
    type: Component,
    args: [{ template: "" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScrollStageComponent, { className: "ScrollStageComponent", filePath: "src/app/components/scroll/scroll.component.ts", lineNumber: 84 });
})();
export {
  ScrollComponent,
  ScrollStageComponent
};
//# sourceMappingURL=chunk-ZEVEQHIX.js.map
