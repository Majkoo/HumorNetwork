import {
  RouterLink
} from "./chunk-2K2KGLE4.js";
import "./chunk-VNUJVXTI.js";
import {
  fadeInOut
} from "./chunk-LELVTY45.js";
import "./chunk-FGLXPFBH.js";
import {
  TranslateModule,
  TranslatePipe
} from "./chunk-X7RD3SCR.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-WVYY4ATU.js";
import "./chunk-WDMUDEB6.js";

// src/app/components/not-found/not-found.component.ts
var NotFoundComponent = class _NotFoundComponent {
  static \u0275fac = function NotFoundComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotFoundComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotFoundComponent, selectors: [["app-not-found"]], decls: 19, vars: 13, consts: [[1, "pageHeader"], ["aria-hidden", "true", 1, "fa", "fa-exclamation-circle", "fa-lg", "page-caption"], [1, "d-flex", "h-75"], [1, "m-auto"], [1, "icon-container"], [1, "fa", "fa-exclamation-circle"], [1, "text-muted", "error-description"], ["routerLink", "/", 1, "btn", "btn-primary"], [1, "fa", "fa-home"]], template: function NotFoundComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "h3");
      \u0275\u0275element(2, "i", 1);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 2)(6, "div", 3)(7, "div", 4);
      \u0275\u0275element(8, "i", 5);
      \u0275\u0275text(9);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 6);
      \u0275\u0275text(12);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div")(15, "a", 7);
      \u0275\u0275element(16, "i", 8);
      \u0275\u0275text(17);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 5, "pageHeader.NotFound"));
      \u0275\u0275advance(2);
      \u0275\u0275property("@fadeInOut", void 0);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 7, "notFound.404"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 9, "notFound.pageNotFound"));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 11, "notFound.backToHome"));
    }
  }, dependencies: [RouterLink, TranslateModule, TranslatePipe], styles: ["\n\n.icon-container[_ngcontent-%COMP%] {\n  font-size: 5rem;\n}\n.error-description[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  padding-bottom: 10px;\n}\n/*# sourceMappingURL=not-found.component.css.map */"], data: { animation: [fadeInOut] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotFoundComponent, [{
    type: Component,
    args: [{ selector: "app-not-found", animations: [fadeInOut], imports: [RouterLink, TranslateModule], template: `<header class="pageHeader">\r
    <h3><i class="fa fa-exclamation-circle fa-lg page-caption" aria-hidden="true"></i> {{'pageHeader.NotFound' | translate}}</h3>\r
</header>\r
\r
<div [@fadeInOut] class="d-flex h-75">\r
    <div class="m-auto">\r
        <div class="icon-container"><i class='fa fa-exclamation-circle'></i> {{'notFound.404' | translate}}</div>\r
        <div class="text-muted error-description">{{'notFound.pageNotFound' | translate}}</div>\r
        <div><a class="btn btn-primary" routerLink="/"><i class='fa fa-home'></i> {{'notFound.backToHome' | translate}}</a></div>\r
    </div>\r
</div>\r
`, styles: ["/* src/app/components/not-found/not-found.component.scss */\n.icon-container {\n  font-size: 5rem;\n}\n.error-description {\n  font-size: 1.5rem;\n  padding-bottom: 10px;\n}\n/*# sourceMappingURL=not-found.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotFoundComponent, { className: "NotFoundComponent", filePath: "src/app/components/not-found/not-found.component.ts", lineNumber: 20 });
})();
export {
  NotFoundComponent
};
//# sourceMappingURL=chunk-I6H2RVIQ.js.map
