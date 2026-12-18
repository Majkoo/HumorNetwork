import {
  environment
} from "./chunk-AJNCFBRB.js";
import {
  takeUntilDestroyed
} from "./chunk-MI4HVMJE.js";
import {
  HttpClient
} from "./chunk-VNUJVXTI.js";
import {
  Component,
  DestroyRef,
  HostListener,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-WVYY4ATU.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// src/app/components/scroll/scroll-run.component.ts
function ScrollRunComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 2);
    \u0275\u0275text(1, "\u0141adowanie listy obraz\xF3w\u2026");
    \u0275\u0275domElementEnd();
  }
}
function ScrollRunComponent_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 2);
    \u0275\u0275text(1, "\u0141adowanie obrazu\u2026");
    \u0275\u0275domElementEnd();
  }
}
function ScrollRunComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, ScrollRunComponent_Conditional_3_Conditional_0_Template, 2, 0, "p", 2);
    \u0275\u0275domElementStart(1, "img", 5);
    \u0275\u0275domListener("load", function ScrollRunComponent_Conditional_3_Template_img_load_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageLoad());
    })("error", function ScrollRunComponent_Conditional_3_Template_img_error_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onImageError());
    });
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const image_r3 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.imageLoading() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", image_r3["img-url"], \u0275\u0275sanitizeUrl)("alt", "Obraz z Pinterest, ID " + image_r3.id);
  }
}
function ScrollRunComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
var ScrollRunComponent = class _ScrollRunComponent {
  http = inject(HttpClient);
  destroyRef = inject(DestroyRef);
  images = [];
  remainingImages = [];
  currentImage = signal(null, ...ngDevMode ? [{ debugName: "currentImage" }] : []);
  loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : []);
  imageLoading = signal(false, ...ngDevMode ? [{ debugName: "imageLoading" }] : []);
  error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : []);
  ngOnInit() {
    this.http.get(`${environment.cdnUrl}/images.json`).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (images) => {
        this.images = images.map((image) => __spreadProps(__spreadValues({}, image), {
          "img-url": new URL(image["img-url"], environment.cdnUrl).href
        }));
        this.loading.set(false);
        if (this.images.length === 0) {
          this.error.set("Brak obraz\xF3w do wy\u015Bwietlenia.");
          return;
        }
        this.next();
      },
      error: () => {
        this.loading.set(false);
        this.error.set("Nie uda\u0142o si\u0119 wczyta\u0107 listy obraz\xF3w.");
      }
    });
  }
  next() {
    if (this.images.length === 0)
      return;
    if (this.remainingImages.length === 0) {
      this.remainingImages = [...this.images];
      for (let index = this.remainingImages.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [this.remainingImages[index], this.remainingImages[randomIndex]] = [this.remainingImages[randomIndex], this.remainingImages[index]];
      }
    }
    this.currentImage.set(this.remainingImages.pop() ?? null);
    this.imageLoading.set(true);
    this.error.set(null);
  }
  onKeyDown(event) {
    if (event.code !== "Space" || event.repeat || !this.currentImage() || event.altKey || event.ctrlKey || event.metaKey)
      return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('button, input, textarea, select, a, [contenteditable], [role="button"]'))
      return;
    event.preventDefault();
    this.next();
  }
  onImageLoad() {
    this.imageLoading.set(false);
  }
  onImageError() {
    this.imageLoading.set(false);
    this.error.set("Nie uda\u0142o si\u0119 za\u0142adowa\u0107 obrazu. Spr\xF3buj nast\u0119pnego.");
  }
  static \u0275fac = function ScrollRunComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ScrollRunComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScrollRunComponent, selectors: [["app-scroll-run"]], hostBindings: function ScrollRunComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown", function ScrollRunComponent_keydown_HostBindingHandler($event) {
        return ctx.onKeyDown($event);
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 7, vars: 4, consts: [["aria-label", "Losowe obrazki z Pinterest", 1, "image-browser"], [1, "image-host"], ["role", "status", 1, "load-status"], ["role", "alert", 1, "text-danger"], ["type", "button", 1, "btn", "btn-primary", "next-button", 3, "click", "disabled"], [3, "load", "error", "src", "alt"]], template: function ScrollRunComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0)(1, "div", 1);
      \u0275\u0275conditionalCreate(2, ScrollRunComponent_Conditional_2_Template, 2, 0, "p", 2);
      \u0275\u0275conditionalCreate(3, ScrollRunComponent_Conditional_3_Template, 2, 3);
      \u0275\u0275conditionalCreate(4, ScrollRunComponent_Conditional_4_Template, 2, 1, "p", 3);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "button", 4);
      \u0275\u0275domListener("click", function ScrollRunComponent_Template_button_click_5_listener() {
        return ctx.next();
      });
      \u0275\u0275text(6, "Next");
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((tmp_1_0 = ctx.currentImage()) ? 3 : -1, tmp_1_0);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.error() ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275domProperty("disabled", ctx.loading() || !ctx.currentImage());
    }
  }, styles: ["\n\n.image-browser[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: min(100% - 2rem, 760px);\n  height: calc(100dvh - 60px);\n  margin: 0 auto;\n}\n.image-host[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  min-height: 0;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  overflow: hidden;\n}\n.image-host[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 100%;\n  max-height: 100%;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.load-status[_ngcontent-%COMP%] {\n  color: var(--bs-secondary-color);\n}\n.next-button[_ngcontent-%COMP%] {\n  align-self: center;\n  flex: none;\n  margin: 0.75rem 0 1rem;\n}\n/*# sourceMappingURL=scroll-run.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScrollRunComponent, [{
    type: Component,
    args: [{ selector: "app-scroll-run", template: `<section class="image-browser" aria-label="Losowe obrazki z Pinterest">
  <div class="image-host">
    @if (loading()) {
      <p class="load-status" role="status">\u0141adowanie listy obraz\xF3w\u2026</p>
    }

    @if (currentImage(); as image) {
      @if (imageLoading()) {
        <p class="load-status" role="status">\u0141adowanie obrazu\u2026</p>
      }
      <img [src]="image['img-url']" [alt]="'Obraz z Pinterest, ID ' + image.id"
           (load)="onImageLoad()" (error)="onImageError()" />
    }

    @if (error()) {
      <p class="text-danger" role="alert">{{ error() }}</p>
    }
  </div>

  <button type="button" class="btn btn-primary next-button" (click)="next()"
          [disabled]="loading() || !currentImage()">Next</button>
</section>
`, styles: ["/* src/app/components/scroll/scroll-run.component.scss */\n.image-browser {\n  display: flex;\n  flex-direction: column;\n  width: min(100% - 2rem, 760px);\n  height: calc(100dvh - 60px);\n  margin: 0 auto;\n}\n.image-host {\n  display: flex;\n  flex: 1;\n  min-height: 0;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  overflow: hidden;\n}\n.image-host img {\n  display: block;\n  max-width: 100%;\n  max-height: 100%;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.load-status {\n  color: var(--bs-secondary-color);\n}\n.next-button {\n  align-self: center;\n  flex: none;\n  margin: 0.75rem 0 1rem;\n}\n/*# sourceMappingURL=scroll-run.component.css.map */\n"] }]
  }], null, { onKeyDown: [{
    type: HostListener,
    args: ["document:keydown", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScrollRunComponent, { className: "ScrollRunComponent", filePath: "src/app/components/scroll/scroll-run.component.ts", lineNumber: 17 });
})();
export {
  ScrollRunComponent
};
//# sourceMappingURL=chunk-YDBW5GAN.js.map
