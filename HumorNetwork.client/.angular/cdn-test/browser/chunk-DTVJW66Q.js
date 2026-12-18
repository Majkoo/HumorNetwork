import {
  RouterLink
} from "./chunk-2K2KGLE4.js";
import "./chunk-VNUJVXTI.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-WVYY4ATU.js";
import "./chunk-WDMUDEB6.js";

// src/app/components/home/home.component.ts
var HomeComponent = class _HomeComponent {
  static \u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 7, vars: 0, consts: [["routerLink", "/scroll/setup", 1, "btn", "btn-primary"]], template: function HomeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div")(1, "h1");
      \u0275\u0275text(2, "Homepage");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4, "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur culpa est magni neque non pariatur quibusdam quo, repellendus sint voluptatem.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "a", 0);
      \u0275\u0275text(6, "Check it out");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [RouterLink], styles: ["\n\n.widget-container[_ngcontent-%COMP%] {\n  position: relative;\n  border-radius: 0.375rem;\n  transition: box-shadow 200ms cubic-bezier(0, 0, 0.2, 1);\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.18);\n  cursor: move;\n}\n.widget-container[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.55rem;\n  right: 1.3rem;\n  font-size: 0.7rem;\n  z-index: 2;\n}\n.widget-container[_ngcontent-%COMP%]   .btn-close.extra-down[_ngcontent-%COMP%] {\n  top: 3rem;\n}\n.widget-container.no-shadow[_ngcontent-%COMP%]:not(:active):not(.cdk-drag-preview) {\n  border: none;\n  box-shadow: none;\n}\n.widget-container[_ngcontent-%COMP%]:active {\n  box-shadow:\n    0 3px 1px -2px rgba(0, 0, 0, 0.2),\n    0 2px 2px 0 rgba(0, 0, 0, 0.14),\n    0 1px 5px 0 rgba(0, 0, 0, 0.12);\n}\n.widget-container[_ngcontent-%COMP%]:active.no-shadow {\n  border: solid 1px transparent;\n}\n.widget-container-placeholder[_ngcontent-%COMP%] {\n  background: rgba(204, 204, 204, 0.4784313725);\n  border: dashed 1px #999;\n  min-height: 200px;\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.cdk-drag-preview[_ngcontent-%COMP%] {\n  background: var(--bs-body-bg);\n  box-sizing: border-box;\n  border-radius: 0.375rem;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-animating[_ngcontent-%COMP%] {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.cdk-drop-list-dragging[_ngcontent-%COMP%]   .widget-container[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n@media (max-width: 991.98px) {\n  .widget-container[_ngcontent-%COMP%]   .btn-close.extra-down[_ngcontent-%COMP%] {\n    top: 4.9rem;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", imports: [RouterLink], template: '<div>\r\n  <h1>Homepage</h1>\r\n  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur culpa est magni neque non pariatur quibusdam quo, repellendus sint voluptatem.</p>\r\n  <a class="btn btn-primary" routerLink="/scroll/setup">Check it out</a>\r\n</div>\r\n', styles: ["/* src/app/components/home/home.component.scss */\n.widget-container {\n  position: relative;\n  border-radius: 0.375rem;\n  transition: box-shadow 200ms cubic-bezier(0, 0, 0.2, 1);\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.18);\n  cursor: move;\n}\n.widget-container .btn-close {\n  position: absolute;\n  top: 0.55rem;\n  right: 1.3rem;\n  font-size: 0.7rem;\n  z-index: 2;\n}\n.widget-container .btn-close.extra-down {\n  top: 3rem;\n}\n.widget-container.no-shadow:not(:active):not(.cdk-drag-preview) {\n  border: none;\n  box-shadow: none;\n}\n.widget-container:active {\n  box-shadow:\n    0 3px 1px -2px rgba(0, 0, 0, 0.2),\n    0 2px 2px 0 rgba(0, 0, 0, 0.14),\n    0 1px 5px 0 rgba(0, 0, 0, 0.12);\n}\n.widget-container:active.no-shadow {\n  border: solid 1px transparent;\n}\n.widget-container-placeholder {\n  background: rgba(204, 204, 204, 0.4784313725);\n  border: dashed 1px #999;\n  min-height: 200px;\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.cdk-drag-preview {\n  background: var(--bs-body-bg);\n  box-sizing: border-box;\n  border-radius: 0.375rem;\n  box-shadow:\n    0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n}\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n.cdk-drop-list-dragging .widget-container:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n@media (max-width: 991.98px) {\n  .widget-container .btn-close.extra-down {\n    top: 4.9rem;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/components/home/home.component.ts", lineNumber: 10 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-DTVJW66Q.js.map
