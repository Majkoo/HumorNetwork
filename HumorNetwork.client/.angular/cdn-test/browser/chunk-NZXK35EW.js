import {
  AccountService,
  DatatableComponent,
  NgbConfig,
  NgbModal,
  NgbTooltip,
  NgxDatatableModule,
  Permissions,
  isDefined,
  ngbRunTransition,
  reflow
} from "./chunk-IQGYZMRT.js";
import {
  AlertService,
  AppTranslationService,
  CheckboxControlValueAccessor,
  ConfigurationService,
  DefaultValueAccessor,
  DialogType,
  FormsModule,
  MaxLengthValidator,
  MessageSeverity,
  MinLengthValidator,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  PatternValidator,
  RequiredValidator,
  ThemeManager,
  User,
  Utilities,
  ɵNgNoValidate
} from "./chunk-X7XS6XI7.js";
import {
  ActivatedRoute,
  NgClass,
  NgTemplateOutlet,
  Router,
  RouterLink
} from "./chunk-2K2KGLE4.js";
import "./chunk-AJNCFBRB.js";
import {
  takeUntilDestroyed
} from "./chunk-MI4HVMJE.js";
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
  Attribute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  EventEmitter,
  HostAttributeToken,
  HostListener,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  Pipe,
  Renderer2,
  Subject,
  TemplateRef,
  ViewChild,
  ViewChildren,
  ViewEncapsulation,
  afterEveryRender,
  animationFrameScheduler,
  asapScheduler,
  auditTime,
  booleanAttribute,
  computed,
  contentChild,
  contentChildren,
  debounceTime,
  distinctUntilChanged,
  effect,
  filter,
  forwardRef,
  fromEvent,
  inject,
  input,
  map,
  model,
  numberAttribute,
  output,
  setClassMetadata,
  signal,
  skip,
  startWith,
  tap,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵcomponentInstance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵcontentQuerySignal,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefinePipe,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵinjectAttribute,
  ɵɵinterpolate,
  ɵɵinterpolate1,
  ɵɵinterpolate2,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵqueryAdvance,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery,
  ɵɵviewQuerySignal
} from "./chunk-WVYY4ATU.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-WDMUDEB6.js";

// node_modules/@ng-bootstrap/ng-bootstrap/fesm2022/ng-bootstrap-ng-bootstrap-nav.mjs
var _c0 = ["ngbNavOutlet", ""];
var _c1 = (a0) => ({
  $implicit: a0
});
function NgbNavOutlet_For_1_Conditional_0_ng_template_1_Template(rf, ctx) {
}
function NgbNavOutlet_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275template(1, NgbNavOutlet_For_1_Conditional_0_ng_template_1_Template, 0, 0, "ng-template", 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("item", item_r1)("nav", ctx_r1.nav)("role", ctx_r1.paneRole);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", (item_r1.contentTpl == null ? null : item_r1.contentTpl.templateRef) || null)("ngTemplateOutletContext", \u0275\u0275pureFunction1(5, _c1, item_r1.active || ctx_r1.isPanelTransitioning(item_r1)));
  }
}
function NgbNavOutlet_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, NgbNavOutlet_For_1_Conditional_0_Template, 2, 7, "div", 0);
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(item_r1.isPanelInDom() || ctx_r1.isPanelTransitioning(item_r1) ? 0 : -1);
  }
}
var NgbNavConfig = class _NgbNavConfig {
  constructor() {
    this._ngbConfig = inject(NgbConfig);
    this.destroyOnHide = true;
    this.orientation = "horizontal";
    this.roles = "tablist";
    this.keyboard = true;
  }
  get animation() {
    return this._animation ?? this._ngbConfig.animation;
  }
  set animation(animation) {
    this._animation = animation;
  }
  static {
    this.\u0275fac = function NgbNavConfig_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavConfig)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgbNavConfig,
      factory: _NgbNavConfig.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavConfig, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var isValidNavId = (id) => isDefined(id) && id !== "";
var navCounter = 0;
var NgbNavContent = class _NgbNavContent {
  constructor() {
    this.templateRef = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgbNavContent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavContent)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNavContent,
      selectors: [["ng-template", "ngbNavContent", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[ngbNavContent]"
    }]
  }], null, null);
})();
var NgbNavItemRole = class _NgbNavItemRole {
  constructor(role) {
    this.role = role;
    this.nav = inject(NgbNav);
  }
  static {
    this.\u0275fac = function NgbNavItemRole_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavItemRole)(\u0275\u0275injectAttribute("role"));
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNavItemRole,
      selectors: [["", "ngbNavItem", "", 5, "ng-container"]],
      hostVars: 1,
      hostBindings: function NgbNavItemRole_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275attribute("role", ctx.role ? ctx.role : ctx.nav.roles ? "presentation" : void 0);
        }
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavItemRole, [{
    type: Directive,
    args: [{
      selector: "[ngbNavItem]:not(ng-container)",
      host: {
        "[attr.role]": `role ? role : nav.roles ? 'presentation' : undefined`
      }
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Attribute,
      args: ["role"]
    }]
  }], null);
})();
var NgbNavItem = class _NgbNavItem {
  constructor() {
    this._nav = inject(NgbNav);
    this._nativeElement = inject(ElementRef).nativeElement;
    this.disabled = false;
    this.shown = new EventEmitter();
    this.hidden = new EventEmitter();
  }
  ngOnInit() {
    if (!isDefined(this.domId)) {
      this.domId = `ngb-nav-${navCounter++}`;
    }
  }
  get active() {
    return this._nav.activeId === this.id;
  }
  get id() {
    return isValidNavId(this._id) ? this._id : this.domId;
  }
  get panelDomId() {
    return `${this.domId}-panel`;
  }
  isPanelInDom() {
    return (isDefined(this.destroyOnHide) ? !this.destroyOnHide : !this._nav.destroyOnHide) || this.active;
  }
  /**
   * @internal
   */
  isNgContainer() {
    return this._nativeElement.nodeType === Node.COMMENT_NODE;
  }
  static {
    this.\u0275fac = function NgbNavItem_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavItem)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNavItem,
      selectors: [["", "ngbNavItem", ""]],
      contentQueries: function NgbNavItem_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, NgbNavContent, 4);
        }
        if (rf & 2) {
          let _t;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.contentTpl = _t.first);
        }
      },
      hostAttrs: [1, "nav-item"],
      inputs: {
        destroyOnHide: "destroyOnHide",
        disabled: "disabled",
        domId: "domId",
        _id: [0, "ngbNavItem", "_id"]
      },
      outputs: {
        shown: "shown",
        hidden: "hidden"
      },
      exportAs: ["ngbNavItem"]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavItem, [{
    type: Directive,
    args: [{
      selector: "[ngbNavItem]",
      exportAs: "ngbNavItem",
      host: {
        class: "nav-item"
      }
    }]
  }], null, {
    destroyOnHide: [{
      type: Input
    }],
    disabled: [{
      type: Input
    }],
    domId: [{
      type: Input
    }],
    _id: [{
      type: Input,
      args: ["ngbNavItem"]
    }],
    shown: [{
      type: Output
    }],
    hidden: [{
      type: Output
    }],
    contentTpl: [{
      type: ContentChild,
      args: [NgbNavContent, {
        descendants: false
      }]
    }]
  });
})();
var NgbNav = class _NgbNav {
  constructor(role) {
    this.role = role;
    this._config = inject(NgbNavConfig);
    this._cd = inject(ChangeDetectorRef);
    this._document = inject(DOCUMENT);
    this._nativeElement = inject(ElementRef).nativeElement;
    this.destroyRef = inject(DestroyRef);
    this._navigatingWithKeyboard = false;
    this.activeIdChange = new EventEmitter();
    this.animation = this._config.animation;
    this.destroyOnHide = this._config.destroyOnHide;
    this.orientation = this._config.orientation;
    this.roles = this._config.roles;
    this.keyboard = this._config.keyboard;
    this.shown = new EventEmitter();
    this.hidden = new EventEmitter();
    this.navItemChange$ = new Subject();
    this.navChange = new EventEmitter();
  }
  click(item) {
    if (!item.disabled) {
      this._updateActiveId(item.id);
    }
  }
  onFocusout({
    relatedTarget
  }) {
    if (!this._nativeElement.contains(relatedTarget)) {
      this._navigatingWithKeyboard = false;
    }
  }
  onKeyDown(event) {
    if (this.roles !== "tablist" || !this.keyboard) {
      return;
    }
    const enabledLinks = this.links.filter((link) => !link.navItem.disabled);
    const {
      length
    } = enabledLinks;
    let position = -1;
    enabledLinks.forEach((link, index) => {
      if (link.nativeElement === this._document.activeElement) {
        position = index;
      }
    });
    if (length) {
      switch (event.key) {
        case "ArrowUp":
        case "ArrowLeft":
          position = (position - 1 + length) % length;
          break;
        case "ArrowRight":
        case "ArrowDown":
          position = (position + 1) % length;
          break;
        case "Home":
          position = 0;
          break;
        case "End":
          position = length - 1;
          break;
      }
      if (this.keyboard === "changeWithArrows") {
        this.select(enabledLinks[position].navItem.id);
      }
      enabledLinks[position].nativeElement.focus();
      this._navigatingWithKeyboard = true;
      event.preventDefault();
    }
  }
  /**
   * Selects the nav with the given id and shows its associated pane.
   * Any other nav that was previously selected becomes unselected and its associated pane is hidden.
   */
  select(id) {
    this._updateActiveId(id, false);
  }
  ngAfterContentInit() {
    if (!isDefined(this.activeId)) {
      const nextId = this.items.first ? this.items.first.id : null;
      if (isValidNavId(nextId)) {
        this._updateActiveId(nextId, false);
        this._cd.detectChanges();
      }
    }
    this.items.changes.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this._notifyItemChanged(this.activeId));
  }
  ngOnChanges({
    activeId
  }) {
    if (activeId && !activeId.firstChange) {
      this._notifyItemChanged(activeId.currentValue);
    }
  }
  _updateActiveId(nextId, emitNavChange = true) {
    if (this.activeId !== nextId) {
      let defaultPrevented = false;
      if (emitNavChange) {
        this.navChange.emit({
          activeId: this.activeId,
          nextId,
          preventDefault: () => {
            defaultPrevented = true;
          }
        });
      }
      if (!defaultPrevented) {
        this.activeId = nextId;
        this.activeIdChange.emit(nextId);
        this._notifyItemChanged(nextId);
      }
    }
  }
  _notifyItemChanged(nextItemId) {
    this.navItemChange$.next(this._getItemById(nextItemId));
  }
  _getItemById(itemId) {
    return this.items && this.items.find((item) => item.id === itemId) || null;
  }
  static {
    this.\u0275fac = function NgbNav_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNav)(\u0275\u0275injectAttribute("role"));
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNav,
      selectors: [["", "ngbNav", ""]],
      contentQueries: function NgbNav_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, NgbNavItem, 4)(dirIndex, NgbNavLinkBase, 5);
        }
        if (rf & 2) {
          let _t;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.items = _t);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.links = _t);
        }
      },
      hostAttrs: [1, "nav"],
      hostVars: 4,
      hostBindings: function NgbNav_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("keydown.arrowLeft", function NgbNav_keydown_arrowLeft_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          })("keydown.arrowRight", function NgbNav_keydown_arrowRight_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          })("keydown.arrowDown", function NgbNav_keydown_arrowDown_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          })("keydown.arrowUp", function NgbNav_keydown_arrowUp_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          })("keydown.Home", function NgbNav_keydown_Home_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          })("keydown.End", function NgbNav_keydown_End_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          })("focusout", function NgbNav_focusout_HostBindingHandler($event) {
            return ctx.onFocusout($event);
          });
        }
        if (rf & 2) {
          \u0275\u0275attribute("aria-orientation", ctx.orientation === "vertical" && ctx.roles === "tablist" ? "vertical" : void 0)("role", ctx.role ? ctx.role : ctx.roles ? "tablist" : void 0);
          \u0275\u0275classProp("flex-column", ctx.orientation === "vertical");
        }
      },
      inputs: {
        activeId: "activeId",
        animation: "animation",
        destroyOnHide: "destroyOnHide",
        orientation: "orientation",
        roles: "roles",
        keyboard: "keyboard"
      },
      outputs: {
        activeIdChange: "activeIdChange",
        shown: "shown",
        hidden: "hidden",
        navChange: "navChange"
      },
      exportAs: ["ngbNav"],
      features: [\u0275\u0275NgOnChangesFeature]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNav, [{
    type: Directive,
    args: [{
      selector: "[ngbNav]",
      exportAs: "ngbNav",
      host: {
        class: "nav",
        "[class.flex-column]": `orientation === 'vertical'`,
        "[attr.aria-orientation]": `orientation === 'vertical' && roles === 'tablist' ? 'vertical' : undefined`,
        "[attr.role]": `role ? role : roles ? 'tablist' : undefined`,
        "(keydown.arrowLeft)": "onKeyDown($any($event))",
        "(keydown.arrowRight)": "onKeyDown($any($event))",
        "(keydown.arrowDown)": "onKeyDown($any($event))",
        "(keydown.arrowUp)": "onKeyDown($any($event))",
        "(keydown.Home)": "onKeyDown($any($event))",
        "(keydown.End)": "onKeyDown($any($event))",
        "(focusout)": "onFocusout($any($event))"
      }
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Attribute,
      args: ["role"]
    }]
  }], {
    activeId: [{
      type: Input
    }],
    activeIdChange: [{
      type: Output
    }],
    animation: [{
      type: Input
    }],
    destroyOnHide: [{
      type: Input
    }],
    orientation: [{
      type: Input
    }],
    roles: [{
      type: Input
    }],
    keyboard: [{
      type: Input
    }],
    shown: [{
      type: Output
    }],
    hidden: [{
      type: Output
    }],
    items: [{
      type: ContentChildren,
      args: [NgbNavItem]
    }],
    links: [{
      type: ContentChildren,
      args: [forwardRef(() => NgbNavLinkBase), {
        descendants: true
      }]
    }],
    navChange: [{
      type: Output
    }]
  });
})();
var NgbNavLinkBase = class _NgbNavLinkBase {
  constructor(role) {
    this.role = role;
    this.navItem = inject(NgbNavItem);
    this.nav = inject(NgbNav);
    this.nativeElement = inject(ElementRef).nativeElement;
  }
  get tabindex() {
    if (this.nav.keyboard === false) {
      return this.navItem.disabled ? -1 : void 0;
    }
    if (this.nav._navigatingWithKeyboard) {
      return -1;
    }
    return this.navItem.disabled || !this.navItem.active ? -1 : void 0;
  }
  static {
    this.\u0275fac = function NgbNavLinkBase_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavLinkBase)(\u0275\u0275injectAttribute("role"));
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNavLinkBase,
      selectors: [["", "ngbNavLink", ""]],
      hostAttrs: [1, "nav-link"],
      hostVars: 12,
      hostBindings: function NgbNavLinkBase_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275domProperty("id", ctx.navItem.domId);
          \u0275\u0275attribute("role", ctx.role ? ctx.role : ctx.nav.roles ? "tab" : void 0)("tabindex", ctx.tabindex)("aria-controls", ctx.navItem.isPanelInDom() ? ctx.navItem.panelDomId : null)("aria-selected", ctx.navItem.active)("aria-disabled", ctx.navItem.disabled);
          \u0275\u0275classProp("nav-item", ctx.navItem.isNgContainer())("active", ctx.navItem.active)("disabled", ctx.navItem.disabled);
        }
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavLinkBase, [{
    type: Directive,
    args: [{
      selector: "[ngbNavLink]",
      host: {
        "[id]": "navItem.domId",
        class: "nav-link",
        "[class.nav-item]": "navItem.isNgContainer()",
        "[attr.role]": `role ? role : nav.roles ? 'tab' : undefined`,
        "[class.active]": "navItem.active",
        "[class.disabled]": "navItem.disabled",
        "[attr.tabindex]": "tabindex",
        "[attr.aria-controls]": "navItem.isPanelInDom() ? navItem.panelDomId : null",
        "[attr.aria-selected]": "navItem.active",
        "[attr.aria-disabled]": "navItem.disabled"
      }
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Attribute,
      args: ["role"]
    }]
  }], null);
})();
var NgbNavLinkButton = class _NgbNavLinkButton extends NgbNavLinkBase {
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275NgbNavLinkButton_BaseFactory;
      return function NgbNavLinkButton_Factory(__ngFactoryType__) {
        return (\u0275NgbNavLinkButton_BaseFactory || (\u0275NgbNavLinkButton_BaseFactory = \u0275\u0275getInheritedFactory(_NgbNavLinkButton)))(__ngFactoryType__ || _NgbNavLinkButton);
      };
    })();
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNavLinkButton,
      selectors: [["button", "ngbNavLink", ""]],
      hostAttrs: ["type", "button"],
      hostVars: 1,
      hostBindings: function NgbNavLinkButton_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("click", function NgbNavLinkButton_click_HostBindingHandler() {
            return ctx.nav.click(ctx.navItem);
          });
        }
        if (rf & 2) {
          \u0275\u0275domProperty("disabled", ctx.navItem.disabled);
        }
      },
      features: [\u0275\u0275InheritDefinitionFeature]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavLinkButton, [{
    type: Directive,
    args: [{
      selector: "button[ngbNavLink]",
      host: {
        type: "button",
        "[disabled]": "navItem.disabled",
        "(click)": "nav.click(navItem)"
      }
    }]
  }], null, null);
})();
var NgbNavLink = class _NgbNavLink extends NgbNavLinkBase {
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275NgbNavLink_BaseFactory;
      return function NgbNavLink_Factory(__ngFactoryType__) {
        return (\u0275NgbNavLink_BaseFactory || (\u0275NgbNavLink_BaseFactory = \u0275\u0275getInheritedFactory(_NgbNavLink)))(__ngFactoryType__ || _NgbNavLink);
      };
    })();
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNavLink,
      selectors: [["a", "ngbNavLink", ""]],
      hostAttrs: ["href", ""],
      hostBindings: function NgbNavLink_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("click", function NgbNavLink_click_HostBindingHandler($event) {
            ctx.nav.click(ctx.navItem);
            return $event.preventDefault();
          });
        }
      },
      features: [\u0275\u0275InheritDefinitionFeature]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavLink, [{
    type: Directive,
    args: [{
      selector: "a[ngbNavLink]",
      host: {
        href: "",
        "(click)": "nav.click(navItem); $event.preventDefault()"
      }
    }]
  }], null, null);
})();
var ngbNavFadeOutTransition = ({
  classList
}) => {
  classList.remove("show");
  return () => classList.remove("active");
};
var ngbNavFadeInTransition = (element, animation) => {
  if (animation) {
    reflow(element);
  }
  element.classList.add("show");
};
var NgbNavPane = class _NgbNavPane {
  constructor() {
    this.nativeElement = inject(ElementRef).nativeElement;
  }
  static {
    this.\u0275fac = function NgbNavPane_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavPane)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbNavPane,
      selectors: [["", "ngbNavPane", ""]],
      hostAttrs: [1, "tab-pane"],
      hostVars: 5,
      hostBindings: function NgbNavPane_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275domProperty("id", ctx.item.panelDomId);
          \u0275\u0275attribute("role", ctx.role ? ctx.role : ctx.nav.roles ? "tabpanel" : void 0)("aria-labelledby", ctx.item.domId);
          \u0275\u0275classProp("fade", ctx.nav.animation);
        }
      },
      inputs: {
        item: "item",
        nav: "nav",
        role: "role"
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavPane, [{
    type: Directive,
    args: [{
      selector: "[ngbNavPane]",
      host: {
        "[id]": "item.panelDomId",
        class: "tab-pane",
        "[class.fade]": "nav.animation",
        "[attr.role]": 'role ? role : nav.roles ? "tabpanel" : undefined',
        "[attr.aria-labelledby]": "item.domId"
      }
    }]
  }], null, {
    item: [{
      type: Input
    }],
    nav: [{
      type: Input
    }],
    role: [{
      type: Input
    }]
  });
})();
var NgbNavOutlet = class _NgbNavOutlet {
  constructor() {
    this._cd = inject(ChangeDetectorRef);
    this._ngZone = inject(NgZone);
    this._activePane = null;
  }
  isPanelTransitioning(item) {
    return this._activePane?.item === item;
  }
  ngAfterViewInit() {
    this._updateActivePane();
    this.nav.navItemChange$.pipe(takeUntilDestroyed(this.nav.destroyRef), startWith(this._activePane?.item || null), distinctUntilChanged(), skip(1)).subscribe((nextItem) => {
      const options = {
        animation: this.nav.animation,
        runningTransition: "stop"
      };
      this._cd.detectChanges();
      if (this._activePane) {
        ngbRunTransition(this._ngZone, this._activePane.nativeElement, ngbNavFadeOutTransition, options).subscribe(() => {
          const activeItem = this._activePane?.item;
          this._activePane = this._getPaneForItem(nextItem);
          this._cd.markForCheck();
          if (this._activePane) {
            this._activePane.nativeElement.classList.add("active");
            ngbRunTransition(this._ngZone, this._activePane.nativeElement, ngbNavFadeInTransition, options).subscribe(() => {
              if (nextItem) {
                nextItem.shown.emit();
                this.nav.shown.emit(nextItem.id);
              }
            });
          }
          if (activeItem) {
            activeItem.hidden.emit();
            this.nav.hidden.emit(activeItem.id);
          }
        });
      } else {
        this._updateActivePane();
      }
    });
  }
  _updateActivePane() {
    this._activePane = this._getActivePane();
    this._activePane?.nativeElement.classList.add("show", "active");
  }
  _getPaneForItem(item) {
    return this._panes && this._panes.find((pane) => pane.item === item) || null;
  }
  _getActivePane() {
    return this._panes && this._panes.find((pane) => pane.item.active) || null;
  }
  static {
    this.\u0275fac = function NgbNavOutlet_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavOutlet)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NgbNavOutlet,
      selectors: [["", "ngbNavOutlet", ""]],
      viewQuery: function NgbNavOutlet_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(NgbNavPane, 5);
        }
        if (rf & 2) {
          let _t;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._panes = _t);
        }
      },
      hostAttrs: [1, "tab-content"],
      inputs: {
        paneRole: "paneRole",
        nav: [0, "ngbNavOutlet", "nav"]
      },
      attrs: _c0,
      decls: 2,
      vars: 0,
      consts: [["ngbNavPane", "", 3, "item", "nav", "role"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"]],
      template: function NgbNavOutlet_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275repeaterCreate(0, NgbNavOutlet_For_1_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
        }
        if (rf & 2) {
          \u0275\u0275repeater(ctx.nav.items);
        }
      },
      dependencies: [NgbNavPane, NgTemplateOutlet],
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavOutlet, [{
    type: Component,
    args: [{
      selector: "[ngbNavOutlet]",
      imports: [NgbNavPane, NgTemplateOutlet],
      host: {
        class: "tab-content"
      },
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
		@for (item of nav.items; track item) {
			@if (item.isPanelInDom() || isPanelTransitioning(item)) {
				<div ngbNavPane [item]="item" [nav]="nav" [role]="paneRole">
					<ng-template
						[ngTemplateOutlet]="item.contentTpl?.templateRef || null"
						[ngTemplateOutletContext]="{ $implicit: item.active || isPanelTransitioning(item) }"
					/>
				</div>
			}
		}
	`
    }]
  }], null, {
    _panes: [{
      type: ViewChildren,
      args: [NgbNavPane]
    }],
    paneRole: [{
      type: Input
    }],
    nav: [{
      type: Input,
      args: ["ngbNavOutlet"]
    }]
  });
})();
var NGB_NAV_DIRECTIVES = [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkButton, NgbNavLinkBase, NgbNavOutlet, NgbNavPane];
var NgbNavModule = class _NgbNavModule {
  static {
    this.\u0275fac = function NgbNavModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbNavModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
      type: _NgbNavModule,
      imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkButton, NgbNavLinkBase, NgbNavOutlet, NgbNavPane],
      exports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkButton, NgbNavLinkBase, NgbNavOutlet, NgbNavPane]
    });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbNavModule, [{
    type: NgModule,
    args: [{
      imports: NGB_NAV_DIRECTIVES,
      exports: NGB_NAV_DIRECTIVES
    }]
  }], null, null);
})();

// node_modules/@ng-select/ng-select/fesm2022/ng-select-ng-select.mjs
var _c02 = ["content"];
var _c12 = ["scroll"];
var _c2 = ["padding"];
var _c3 = ["*"];
var _c4 = (a0) => ({
  searchTerm: a0
});
function NgDropdownPanelComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275elementContainer(1, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.headerTemplate())("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c4, ctx_r0.filterValue()));
  }
}
function NgDropdownPanelComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275elementContainer(1, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.footerTemplate())("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c4, ctx_r0.filterValue()));
  }
}
var _c5 = ["searchInput"];
var _c6 = ["clearButton"];
var _c7 = (a0, a1, a2) => ({
  item: a0,
  clear: a1,
  label: a2
});
var _c8 = (a0, a1) => ({
  items: a0,
  clear: a1
});
var _c9 = (a0, a1, a2, a3) => ({
  item: a0,
  item$: a1,
  index: a2,
  searchTerm: a3
});
function NgSelectComponent_Conditional_2_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.placeholder() ?? ctx_r1.config.placeholder);
  }
}
function NgSelectComponent_Conditional_2_ng_template_2_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, NgSelectComponent_Conditional_2_ng_template_0_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(2, NgSelectComponent_Conditional_2_ng_template_2_Template, 0, 0, "ng-template", 19);
  }
  if (rf & 2) {
    const defaultPlaceholderTemplate_r3 = \u0275\u0275reference(1);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.placeholderTemplate() || defaultPlaceholderTemplate_r3);
  }
}
function NgSelectComponent_Conditional_3_For_1_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275listener("click", function NgSelectComponent_Conditional_3_For_1_ng_template_1_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const item_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.unselect(item_r5));
    });
    \u0275\u0275text(1, "\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "span", 24);
  }
  if (rf & 2) {
    const item_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngItemLabel", item_r5.label)("escape", ctx_r1.escapeHTML);
  }
}
function NgSelectComponent_Conditional_3_For_1_ng_template_3_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275template(1, NgSelectComponent_Conditional_3_For_1_ng_template_1_Template, 3, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(3, NgSelectComponent_Conditional_3_For_1_ng_template_3_Template, 0, 0, "ng-template", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const defaultLabelTemplate_r6 = \u0275\u0275reference(2);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ng-value-disabled", item_r5.disabled);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.labelTemplate() || defaultLabelTemplate_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction3(4, _c7, item_r5.value, ctx_r1.clearItem, item_r5.label));
  }
}
function NgSelectComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, NgSelectComponent_Conditional_3_For_1_Template, 4, 8, "div", 21, \u0275\u0275componentInstance().trackByOption, true);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r1.selectedItems);
  }
}
function NgSelectComponent_Conditional_4_ng_template_0_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, NgSelectComponent_Conditional_4_ng_template_0_Template, 0, 0, "ng-template", 12);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.multiLabelTemplate())("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c8, ctx_r1.selectedValues, ctx_r1.clearItem));
  }
}
function NgSelectComponent_Conditional_8_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 25);
  }
}
function NgSelectComponent_Conditional_8_ng_template_2_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, NgSelectComponent_Conditional_8_ng_template_0_Template, 1, 0, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(2, NgSelectComponent_Conditional_8_ng_template_2_Template, 0, 0, "ng-template", 19);
  }
  if (rf & 2) {
    const defaultLoadingSpinnerTemplate_r8 = \u0275\u0275reference(1);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.loadingSpinnerTemplate() || defaultLoadingSpinnerTemplate_r8);
  }
}
function NgSelectComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 19);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.clearButtonTemplate());
  }
}
function NgSelectComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 27, 4);
    \u0275\u0275listener("click", function NgSelectComponent_Conditional_9_Conditional_1_Template_span_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleClearClick($event));
    });
    \u0275\u0275elementStart(2, "span", 28);
    \u0275\u0275text(3, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", \u0275\u0275interpolate(ctx_r1.clearAllText() || ctx_r1.config.clearAllText));
    \u0275\u0275attribute("tabindex", ctx_r1.tabFocusOnClear() ? 0 : -1);
  }
}
function NgSelectComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, NgSelectComponent_Conditional_9_Conditional_0_Template, 1, 1, "ng-container", 19)(1, NgSelectComponent_Conditional_9_Conditional_1_Template, 4, 3, "span", 26);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.clearButtonTemplate() ? 0 : 1);
  }
}
function NgSelectComponent_Conditional_12_For_3_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 33);
  }
  if (rf & 2) {
    const item_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngItemLabel", item_r12.label)("escape", ctx_r1.escapeHTML);
  }
}
function NgSelectComponent_Conditional_12_For_3_ng_template_3_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_12_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275listener("click", function NgSelectComponent_Conditional_12_For_3_Template_div_click_0_listener() {
      const item_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleItem(item_r12));
    })("mouseover", function NgSelectComponent_Conditional_12_For_3_Template_div_mouseover_0_listener() {
      const item_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onItemHover(item_r12));
    });
    \u0275\u0275template(1, NgSelectComponent_Conditional_12_For_3_ng_template_1_Template, 1, 2, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(3, NgSelectComponent_Conditional_12_For_3_ng_template_3_Template, 0, 0, "ng-template", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r12 = ctx.$implicit;
    const defaultOptionTemplate_r13 = \u0275\u0275reference(2);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ng-option-disabled", item_r12.disabled)("ng-option-selected", item_r12.selected)("ng-optgroup", item_r12.children)("ng-option", !item_r12.children)("ng-option-child", !!item_r12.parent)("ng-option-marked", item_r12 === ctx_r1.itemsList.markedItem);
    \u0275\u0275attribute("role", item_r12.children ? "group" : "option")("aria-selected", item_r12.selected)("id", item_r12 == null ? null : item_r12.htmlId)("aria-setsize", ctx_r1.itemsList.filteredItems.length)("aria-posinset", item_r12.index + 1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", item_r12.children ? ctx_r1.optgroupTemplate() || defaultOptionTemplate_r13 : ctx_r1.optionTemplate() || defaultOptionTemplate_r13)("ngTemplateOutletContext", \u0275\u0275pureFunction4(19, _c9, item_r12.value, item_r12, item_r12.index, ctx_r1.searchTerm));
  }
}
function NgSelectComponent_Conditional_12_Conditional_4_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "span", 35);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.addTagText() || ctx_r1.config.addTagText);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1('"', ctx_r1.searchTerm, '"');
  }
}
function NgSelectComponent_Conditional_12_Conditional_4_ng_template_3_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275listener("mouseover", function NgSelectComponent_Conditional_12_Conditional_4_Template_div_mouseover_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.itemsList.unmarkItem());
    })("click", function NgSelectComponent_Conditional_12_Conditional_4_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectTag());
    });
    \u0275\u0275template(1, NgSelectComponent_Conditional_12_Conditional_4_ng_template_1_Template, 4, 2, "ng-template", null, 6, \u0275\u0275templateRefExtractor)(3, NgSelectComponent_Conditional_12_Conditional_4_ng_template_3_Template, 0, 0, "ng-template", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const defaultTagTemplate_r15 = \u0275\u0275reference(2);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("ng-option-marked", !ctx_r1.itemsList.markedItem);
    \u0275\u0275attribute("aria-selected", false);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.tagTemplate() || defaultTagTemplate_r15)("ngTemplateOutletContext", \u0275\u0275pureFunction1(5, _c4, ctx_r1.searchTerm));
  }
}
function NgSelectComponent_Conditional_12_Conditional_5_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.notFoundText() ?? ctx_r1.config.notFoundText);
  }
}
function NgSelectComponent_Conditional_12_Conditional_5_ng_template_2_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, NgSelectComponent_Conditional_12_Conditional_5_ng_template_0_Template, 2, 1, "ng-template", null, 7, \u0275\u0275templateRefExtractor)(2, NgSelectComponent_Conditional_12_Conditional_5_ng_template_2_Template, 0, 0, "ng-template", 12);
  }
  if (rf & 2) {
    const defaultNotFoundTemplate_r16 = \u0275\u0275reference(1);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.notFoundTemplate() || defaultNotFoundTemplate_r16)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c4, ctx_r1.searchTerm));
  }
}
function NgSelectComponent_Conditional_12_Conditional_6_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.typeToSearchText() || ctx_r1.config.typeToSearchText);
  }
}
function NgSelectComponent_Conditional_12_Conditional_6_ng_template_2_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_12_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, NgSelectComponent_Conditional_12_Conditional_6_ng_template_0_Template, 2, 1, "ng-template", null, 8, \u0275\u0275templateRefExtractor)(2, NgSelectComponent_Conditional_12_Conditional_6_ng_template_2_Template, 0, 0, "ng-template", 19);
  }
  if (rf & 2) {
    const defaultTypeToSearchTemplate_r17 = \u0275\u0275reference(1);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.typeToSearchTemplate() || defaultTypeToSearchTemplate_r17);
  }
}
function NgSelectComponent_Conditional_12_Conditional_7_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.loadingText() || ctx_r1.config.loadingText);
  }
}
function NgSelectComponent_Conditional_12_Conditional_7_ng_template_2_Template(rf, ctx) {
}
function NgSelectComponent_Conditional_12_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, NgSelectComponent_Conditional_12_Conditional_7_ng_template_0_Template, 2, 1, "ng-template", null, 9, \u0275\u0275templateRefExtractor)(2, NgSelectComponent_Conditional_12_Conditional_7_ng_template_2_Template, 0, 0, "ng-template", 12);
  }
  if (rf & 2) {
    const defaultLoadingTextTemplate_r18 = \u0275\u0275reference(1);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.loadingTextTemplate() || defaultLoadingTextTemplate_r18)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c4, ctx_r1.searchTerm));
  }
}
function NgSelectComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ng-dropdown-panel", 29);
    \u0275\u0275listener("update", function NgSelectComponent_Conditional_12_Template_ng_dropdown_panel_update_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewPortItems = $event);
    })("scroll", function NgSelectComponent_Conditional_12_Template_ng_dropdown_panel_scroll_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.scroll.emit($event));
    })("scrollToEnd", function NgSelectComponent_Conditional_12_Template_ng_dropdown_panel_scrollToEnd_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.scrollToEnd.emit($event));
    })("outsideClick", function NgSelectComponent_Conditional_12_Template_ng_dropdown_panel_outsideClick_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementContainerStart(1);
    \u0275\u0275repeaterCreate(2, NgSelectComponent_Conditional_12_For_3_Template, 4, 24, "div", 30, \u0275\u0275componentInstance().trackByOption, true);
    \u0275\u0275conditionalCreate(4, NgSelectComponent_Conditional_12_Conditional_4_Template, 4, 7, "div", 31);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275conditionalCreate(5, NgSelectComponent_Conditional_12_Conditional_5_Template, 3, 4);
    \u0275\u0275conditionalCreate(6, NgSelectComponent_Conditional_12_Conditional_6_Template, 3, 1);
    \u0275\u0275conditionalCreate(7, NgSelectComponent_Conditional_12_Conditional_7_Template, 3, 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const appendToValue_r19 = ctx_r1.appendTo() || ctx_r1.config.appendTo;
    \u0275\u0275classMap(appendToValue_r19 ? ctx_r1.ngClass() ? ctx_r1.ngClass() : ctx_r1.classes : null);
    \u0275\u0275classProp("ng-select-multiple", ctx_r1.multiple());
    \u0275\u0275property("virtualScroll", ctx_r1.virtualScroll() ?? !ctx_r1.config.disableVirtualScroll ?? false)("bufferAmount", ctx_r1.bufferAmount())("appendTo", appendToValue_r19)("position", ctx_r1.dropdownPosition())("outsideClickEvent", ctx_r1.outsideClickEvent())("headerTemplate", ctx_r1.headerTemplate())("footerTemplate", ctx_r1.footerTemplate())("filterValue", ctx_r1.searchTerm)("items", ctx_r1.itemsList.filteredItems)("showAddTag", ctx_r1.showAddTag)("markedItem", ctx_r1.itemsList.markedItem)("id", ctx_r1.dropdownId)("ariaLabelDropdown", ctx_r1.ariaLabelDropdown());
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.viewPortItems);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.showAddTag ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showNoItemsFound() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showTypeToSearch() ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() && ctx_r1.itemsList.filteredItems.length === 0 ? 7 : -1);
  }
}
function NgSelectComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" ", ctx_r1.notFoundText() ?? ctx_r1.config.notFoundText, " ");
  }
}
var unescapedHTMLExp = /[&<>"']/g;
var hasUnescapedHTMLExp = RegExp(unescapedHTMLExp.source);
var htmlEscapes = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function escapeHTML(value) {
  return value && hasUnescapedHTMLExp.test(value) ? value.replace(unescapedHTMLExp, (chr) => htmlEscapes[chr]) : value;
}
function isDefined2(value) {
  return value !== void 0 && value !== null;
}
function isObject(value) {
  return typeof value === "object" && isDefined2(value);
}
function isPromise(value) {
  return value instanceof Promise;
}
function isFunction(value) {
  return value instanceof Function;
}
var NgItemLabelDirective = class _NgItemLabelDirective {
  constructor() {
    this.element = inject(ElementRef);
    this.ngItemLabel = input(...ngDevMode ? [void 0, {
      debugName: "ngItemLabel"
    }] : []);
    this.escape = input(true, ...ngDevMode ? [{
      debugName: "escape"
    }] : []);
    effect(() => {
      this.element.nativeElement.innerHTML = this.escape() ? escapeHTML(this.ngItemLabel()) : this.ngItemLabel();
    });
  }
  static {
    this.\u0275fac = function NgItemLabelDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgItemLabelDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgItemLabelDirective,
      selectors: [["", "ngItemLabel", ""]],
      inputs: {
        ngItemLabel: [1, "ngItemLabel"],
        escape: [1, "escape"]
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgItemLabelDirective, [{
    type: Directive,
    args: [{
      selector: "[ngItemLabel]",
      standalone: true
    }]
  }], () => [], {
    ngItemLabel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ngItemLabel",
        required: false
      }]
    }],
    escape: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "escape",
        required: false
      }]
    }]
  });
})();
var NgOptionTemplateDirective = class _NgOptionTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgOptionTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgOptionTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgOptionTemplateDirective,
      selectors: [["", "ng-option-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgOptionTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-option-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgOptgroupTemplateDirective = class _NgOptgroupTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgOptgroupTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgOptgroupTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgOptgroupTemplateDirective,
      selectors: [["", "ng-optgroup-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgOptgroupTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-optgroup-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgLabelTemplateDirective = class _NgLabelTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgLabelTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgLabelTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgLabelTemplateDirective,
      selectors: [["", "ng-label-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgLabelTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-label-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgMultiLabelTemplateDirective = class _NgMultiLabelTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgMultiLabelTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgMultiLabelTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgMultiLabelTemplateDirective,
      selectors: [["", "ng-multi-label-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgMultiLabelTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-multi-label-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgHeaderTemplateDirective = class _NgHeaderTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgHeaderTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgHeaderTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgHeaderTemplateDirective,
      selectors: [["", "ng-header-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgHeaderTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-header-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgFooterTemplateDirective = class _NgFooterTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgFooterTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgFooterTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgFooterTemplateDirective,
      selectors: [["", "ng-footer-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgFooterTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-footer-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgNotFoundTemplateDirective = class _NgNotFoundTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgNotFoundTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgNotFoundTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgNotFoundTemplateDirective,
      selectors: [["", "ng-notfound-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgNotFoundTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-notfound-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgPlaceholderTemplateDirective = class _NgPlaceholderTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgPlaceholderTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgPlaceholderTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgPlaceholderTemplateDirective,
      selectors: [["", "ng-placeholder-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgPlaceholderTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-placeholder-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgTypeToSearchTemplateDirective = class _NgTypeToSearchTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgTypeToSearchTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgTypeToSearchTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgTypeToSearchTemplateDirective,
      selectors: [["", "ng-typetosearch-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgTypeToSearchTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-typetosearch-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgLoadingTextTemplateDirective = class _NgLoadingTextTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgLoadingTextTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgLoadingTextTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgLoadingTextTemplateDirective,
      selectors: [["", "ng-loadingtext-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgLoadingTextTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-loadingtext-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgTagTemplateDirective = class _NgTagTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgTagTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgTagTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgTagTemplateDirective,
      selectors: [["", "ng-tag-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgTagTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-tag-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgLoadingSpinnerTemplateDirective = class _NgLoadingSpinnerTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgLoadingSpinnerTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgLoadingSpinnerTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgLoadingSpinnerTemplateDirective,
      selectors: [["", "ng-loadingspinner-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgLoadingSpinnerTemplateDirective, [{
    type: Directive,
    args: [{
      // eslint-disable-next-line @angular-eslint/directive-selector
      selector: "[ng-loadingspinner-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgClearButtonTemplateDirective = class _NgClearButtonTemplateDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function NgClearButtonTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgClearButtonTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgClearButtonTemplateDirective,
      selectors: [["", "ng-clearbutton-tmp", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgClearButtonTemplateDirective, [{
    type: Directive,
    args: [{
      selector: "[ng-clearbutton-tmp]",
      standalone: true
    }]
  }], null, null);
})();
var NgSelectConfig = class _NgSelectConfig {
  constructor() {
    this.fixedPlaceholder = true;
    this.notFoundText = "No items found";
    this.typeToSearchText = "Type to search";
    this.addTagText = "Add item";
    this.loadingText = "Loading...";
    this.clearAllText = "Clear all";
    this.disableVirtualScroll = true;
    this.openOnEnter = true;
    this.appearance = "underline";
    this.tabFocusOnClear = true;
    this.outsideClickEvent = "click";
  }
  static {
    this.\u0275fac = function NgSelectConfig_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgSelectConfig)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgSelectConfig,
      factory: _NgSelectConfig.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgSelectConfig, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ConsoleService = class _ConsoleService {
  warn(message) {
    console.warn(message);
  }
  static {
    this.\u0275fac = function ConsoleService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ConsoleService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _ConsoleService,
      factory: _ConsoleService.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConsoleService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function newId() {
  return "axxxxxxxxxxx".replace(/[x]/g, () => {
    const val = Math.random() * 16 | 0;
    return val.toString(16);
  });
}
var diacritics = {
  "\u24B6": "A",
  "\uFF21": "A",
  "\xC0": "A",
  "\xC1": "A",
  "\xC2": "A",
  "\u1EA6": "A",
  "\u1EA4": "A",
  "\u1EAA": "A",
  "\u1EA8": "A",
  "\xC3": "A",
  "\u0100": "A",
  "\u0102": "A",
  "\u1EB0": "A",
  "\u1EAE": "A",
  "\u1EB4": "A",
  "\u1EB2": "A",
  "\u0226": "A",
  "\u01E0": "A",
  "\xC4": "A",
  "\u01DE": "A",
  "\u1EA2": "A",
  "\xC5": "A",
  "\u01FA": "A",
  "\u01CD": "A",
  "\u0200": "A",
  "\u0202": "A",
  "\u1EA0": "A",
  "\u1EAC": "A",
  "\u1EB6": "A",
  "\u1E00": "A",
  "\u0104": "A",
  "\u023A": "A",
  "\u2C6F": "A",
  "\uA732": "AA",
  "\xC6": "AE",
  "\u01FC": "AE",
  "\u01E2": "AE",
  "\uA734": "AO",
  "\uA736": "AU",
  "\uA738": "AV",
  "\uA73A": "AV",
  "\uA73C": "AY",
  "\u24B7": "B",
  "\uFF22": "B",
  "\u1E02": "B",
  "\u1E04": "B",
  "\u1E06": "B",
  "\u0243": "B",
  "\u0182": "B",
  "\u0181": "B",
  "\u24B8": "C",
  "\uFF23": "C",
  "\u0106": "C",
  "\u0108": "C",
  "\u010A": "C",
  "\u010C": "C",
  "\xC7": "C",
  "\u1E08": "C",
  "\u0187": "C",
  "\u023B": "C",
  "\uA73E": "C",
  "\u24B9": "D",
  "\uFF24": "D",
  "\u1E0A": "D",
  "\u010E": "D",
  "\u1E0C": "D",
  "\u1E10": "D",
  "\u1E12": "D",
  "\u1E0E": "D",
  "\u0110": "D",
  "\u018B": "D",
  "\u018A": "D",
  "\u0189": "D",
  "\uA779": "D",
  "\u01F1": "DZ",
  "\u01C4": "DZ",
  "\u01F2": "Dz",
  "\u01C5": "Dz",
  "\u24BA": "E",
  "\uFF25": "E",
  "\xC8": "E",
  "\xC9": "E",
  "\xCA": "E",
  "\u1EC0": "E",
  "\u1EBE": "E",
  "\u1EC4": "E",
  "\u1EC2": "E",
  "\u1EBC": "E",
  "\u0112": "E",
  "\u1E14": "E",
  "\u1E16": "E",
  "\u0114": "E",
  "\u0116": "E",
  "\xCB": "E",
  "\u1EBA": "E",
  "\u011A": "E",
  "\u0204": "E",
  "\u0206": "E",
  "\u1EB8": "E",
  "\u1EC6": "E",
  "\u0228": "E",
  "\u1E1C": "E",
  "\u0118": "E",
  "\u1E18": "E",
  "\u1E1A": "E",
  "\u0190": "E",
  "\u018E": "E",
  "\u24BB": "F",
  "\uFF26": "F",
  "\u1E1E": "F",
  "\u0191": "F",
  "\uA77B": "F",
  "\u24BC": "G",
  "\uFF27": "G",
  "\u01F4": "G",
  "\u011C": "G",
  "\u1E20": "G",
  "\u011E": "G",
  "\u0120": "G",
  "\u01E6": "G",
  "\u0122": "G",
  "\u01E4": "G",
  "\u0193": "G",
  "\uA7A0": "G",
  "\uA77D": "G",
  "\uA77E": "G",
  "\u24BD": "H",
  "\uFF28": "H",
  "\u0124": "H",
  "\u1E22": "H",
  "\u1E26": "H",
  "\u021E": "H",
  "\u1E24": "H",
  "\u1E28": "H",
  "\u1E2A": "H",
  "\u0126": "H",
  "\u2C67": "H",
  "\u2C75": "H",
  "\uA78D": "H",
  "\u24BE": "I",
  "\uFF29": "I",
  "\xCC": "I",
  "\xCD": "I",
  "\xCE": "I",
  "\u0128": "I",
  "\u012A": "I",
  "\u012C": "I",
  "\u0130": "I",
  "\xCF": "I",
  "\u1E2E": "I",
  "\u1EC8": "I",
  "\u01CF": "I",
  "\u0208": "I",
  "\u020A": "I",
  "\u1ECA": "I",
  "\u012E": "I",
  "\u1E2C": "I",
  "\u0197": "I",
  "\u24BF": "J",
  "\uFF2A": "J",
  "\u0134": "J",
  "\u0248": "J",
  "\u24C0": "K",
  "\uFF2B": "K",
  "\u1E30": "K",
  "\u01E8": "K",
  "\u1E32": "K",
  "\u0136": "K",
  "\u1E34": "K",
  "\u0198": "K",
  "\u2C69": "K",
  "\uA740": "K",
  "\uA742": "K",
  "\uA744": "K",
  "\uA7A2": "K",
  "\u24C1": "L",
  "\uFF2C": "L",
  "\u013F": "L",
  "\u0139": "L",
  "\u013D": "L",
  "\u1E36": "L",
  "\u1E38": "L",
  "\u013B": "L",
  "\u1E3C": "L",
  "\u1E3A": "L",
  "\u0141": "L",
  "\u023D": "L",
  "\u2C62": "L",
  "\u2C60": "L",
  "\uA748": "L",
  "\uA746": "L",
  "\uA780": "L",
  "\u01C7": "LJ",
  "\u01C8": "Lj",
  "\u24C2": "M",
  "\uFF2D": "M",
  "\u1E3E": "M",
  "\u1E40": "M",
  "\u1E42": "M",
  "\u2C6E": "M",
  "\u019C": "M",
  "\u24C3": "N",
  "\uFF2E": "N",
  "\u01F8": "N",
  "\u0143": "N",
  "\xD1": "N",
  "\u1E44": "N",
  "\u0147": "N",
  "\u1E46": "N",
  "\u0145": "N",
  "\u1E4A": "N",
  "\u1E48": "N",
  "\u0220": "N",
  "\u019D": "N",
  "\uA790": "N",
  "\uA7A4": "N",
  "\u01CA": "NJ",
  "\u01CB": "Nj",
  "\u24C4": "O",
  "\uFF2F": "O",
  "\xD2": "O",
  "\xD3": "O",
  "\xD4": "O",
  "\u1ED2": "O",
  "\u1ED0": "O",
  "\u1ED6": "O",
  "\u1ED4": "O",
  "\xD5": "O",
  "\u1E4C": "O",
  "\u022C": "O",
  "\u1E4E": "O",
  "\u014C": "O",
  "\u1E50": "O",
  "\u1E52": "O",
  "\u014E": "O",
  "\u022E": "O",
  "\u0230": "O",
  "\xD6": "O",
  "\u022A": "O",
  "\u1ECE": "O",
  "\u0150": "O",
  "\u01D1": "O",
  "\u020C": "O",
  "\u020E": "O",
  "\u01A0": "O",
  "\u1EDC": "O",
  "\u1EDA": "O",
  "\u1EE0": "O",
  "\u1EDE": "O",
  "\u1EE2": "O",
  "\u1ECC": "O",
  "\u1ED8": "O",
  "\u01EA": "O",
  "\u01EC": "O",
  "\xD8": "O",
  "\u01FE": "O",
  "\u0186": "O",
  "\u019F": "O",
  "\uA74A": "O",
  "\uA74C": "O",
  "\u01A2": "OI",
  "\uA74E": "OO",
  "\u0222": "OU",
  "\u24C5": "P",
  "\uFF30": "P",
  "\u1E54": "P",
  "\u1E56": "P",
  "\u01A4": "P",
  "\u2C63": "P",
  "\uA750": "P",
  "\uA752": "P",
  "\uA754": "P",
  "\u24C6": "Q",
  "\uFF31": "Q",
  "\uA756": "Q",
  "\uA758": "Q",
  "\u024A": "Q",
  "\u24C7": "R",
  "\uFF32": "R",
  "\u0154": "R",
  "\u1E58": "R",
  "\u0158": "R",
  "\u0210": "R",
  "\u0212": "R",
  "\u1E5A": "R",
  "\u1E5C": "R",
  "\u0156": "R",
  "\u1E5E": "R",
  "\u024C": "R",
  "\u2C64": "R",
  "\uA75A": "R",
  "\uA7A6": "R",
  "\uA782": "R",
  "\u24C8": "S",
  "\uFF33": "S",
  "\u1E9E": "S",
  "\u015A": "S",
  "\u1E64": "S",
  "\u015C": "S",
  "\u1E60": "S",
  "\u0160": "S",
  "\u1E66": "S",
  "\u1E62": "S",
  "\u1E68": "S",
  "\u0218": "S",
  "\u015E": "S",
  "\u2C7E": "S",
  "\uA7A8": "S",
  "\uA784": "S",
  "\u24C9": "T",
  "\uFF34": "T",
  "\u1E6A": "T",
  "\u0164": "T",
  "\u1E6C": "T",
  "\u021A": "T",
  "\u0162": "T",
  "\u1E70": "T",
  "\u1E6E": "T",
  "\u0166": "T",
  "\u01AC": "T",
  "\u01AE": "T",
  "\u023E": "T",
  "\uA786": "T",
  "\uA728": "TZ",
  "\u24CA": "U",
  "\uFF35": "U",
  "\xD9": "U",
  "\xDA": "U",
  "\xDB": "U",
  "\u0168": "U",
  "\u1E78": "U",
  "\u016A": "U",
  "\u1E7A": "U",
  "\u016C": "U",
  "\xDC": "U",
  "\u01DB": "U",
  "\u01D7": "U",
  "\u01D5": "U",
  "\u01D9": "U",
  "\u1EE6": "U",
  "\u016E": "U",
  "\u0170": "U",
  "\u01D3": "U",
  "\u0214": "U",
  "\u0216": "U",
  "\u01AF": "U",
  "\u1EEA": "U",
  "\u1EE8": "U",
  "\u1EEE": "U",
  "\u1EEC": "U",
  "\u1EF0": "U",
  "\u1EE4": "U",
  "\u1E72": "U",
  "\u0172": "U",
  "\u1E76": "U",
  "\u1E74": "U",
  "\u0244": "U",
  "\u24CB": "V",
  "\uFF36": "V",
  "\u1E7C": "V",
  "\u1E7E": "V",
  "\u01B2": "V",
  "\uA75E": "V",
  "\u0245": "V",
  "\uA760": "VY",
  "\u24CC": "W",
  "\uFF37": "W",
  "\u1E80": "W",
  "\u1E82": "W",
  "\u0174": "W",
  "\u1E86": "W",
  "\u1E84": "W",
  "\u1E88": "W",
  "\u2C72": "W",
  "\u24CD": "X",
  "\uFF38": "X",
  "\u1E8A": "X",
  "\u1E8C": "X",
  "\u24CE": "Y",
  "\uFF39": "Y",
  "\u1EF2": "Y",
  "\xDD": "Y",
  "\u0176": "Y",
  "\u1EF8": "Y",
  "\u0232": "Y",
  "\u1E8E": "Y",
  "\u0178": "Y",
  "\u1EF6": "Y",
  "\u1EF4": "Y",
  "\u01B3": "Y",
  "\u024E": "Y",
  "\u1EFE": "Y",
  "\u24CF": "Z",
  "\uFF3A": "Z",
  "\u0179": "Z",
  "\u1E90": "Z",
  "\u017B": "Z",
  "\u017D": "Z",
  "\u1E92": "Z",
  "\u1E94": "Z",
  "\u01B5": "Z",
  "\u0224": "Z",
  "\u2C7F": "Z",
  "\u2C6B": "Z",
  "\uA762": "Z",
  "\u24D0": "a",
  "\uFF41": "a",
  "\u1E9A": "a",
  "\xE0": "a",
  "\xE1": "a",
  "\xE2": "a",
  "\u1EA7": "a",
  "\u1EA5": "a",
  "\u1EAB": "a",
  "\u1EA9": "a",
  "\xE3": "a",
  "\u0101": "a",
  "\u0103": "a",
  "\u1EB1": "a",
  "\u1EAF": "a",
  "\u1EB5": "a",
  "\u1EB3": "a",
  "\u0227": "a",
  "\u01E1": "a",
  "\xE4": "a",
  "\u01DF": "a",
  "\u1EA3": "a",
  "\xE5": "a",
  "\u01FB": "a",
  "\u01CE": "a",
  "\u0201": "a",
  "\u0203": "a",
  "\u1EA1": "a",
  "\u1EAD": "a",
  "\u1EB7": "a",
  "\u1E01": "a",
  "\u0105": "a",
  "\u2C65": "a",
  "\u0250": "a",
  "\uA733": "aa",
  "\xE6": "ae",
  "\u01FD": "ae",
  "\u01E3": "ae",
  "\uA735": "ao",
  "\uA737": "au",
  "\uA739": "av",
  "\uA73B": "av",
  "\uA73D": "ay",
  "\u24D1": "b",
  "\uFF42": "b",
  "\u1E03": "b",
  "\u1E05": "b",
  "\u1E07": "b",
  "\u0180": "b",
  "\u0183": "b",
  "\u0253": "b",
  "\u24D2": "c",
  "\uFF43": "c",
  "\u0107": "c",
  "\u0109": "c",
  "\u010B": "c",
  "\u010D": "c",
  "\xE7": "c",
  "\u1E09": "c",
  "\u0188": "c",
  "\u023C": "c",
  "\uA73F": "c",
  "\u2184": "c",
  "\u24D3": "d",
  "\uFF44": "d",
  "\u1E0B": "d",
  "\u010F": "d",
  "\u1E0D": "d",
  "\u1E11": "d",
  "\u1E13": "d",
  "\u1E0F": "d",
  "\u0111": "d",
  "\u018C": "d",
  "\u0256": "d",
  "\u0257": "d",
  "\uA77A": "d",
  "\u01F3": "dz",
  "\u01C6": "dz",
  "\u24D4": "e",
  "\uFF45": "e",
  "\xE8": "e",
  "\xE9": "e",
  "\xEA": "e",
  "\u1EC1": "e",
  "\u1EBF": "e",
  "\u1EC5": "e",
  "\u1EC3": "e",
  "\u1EBD": "e",
  "\u0113": "e",
  "\u1E15": "e",
  "\u1E17": "e",
  "\u0115": "e",
  "\u0117": "e",
  "\xEB": "e",
  "\u1EBB": "e",
  "\u011B": "e",
  "\u0205": "e",
  "\u0207": "e",
  "\u1EB9": "e",
  "\u1EC7": "e",
  "\u0229": "e",
  "\u1E1D": "e",
  "\u0119": "e",
  "\u1E19": "e",
  "\u1E1B": "e",
  "\u0247": "e",
  "\u025B": "e",
  "\u01DD": "e",
  "\u24D5": "f",
  "\uFF46": "f",
  "\u1E1F": "f",
  "\u0192": "f",
  "\uA77C": "f",
  "\u24D6": "g",
  "\uFF47": "g",
  "\u01F5": "g",
  "\u011D": "g",
  "\u1E21": "g",
  "\u011F": "g",
  "\u0121": "g",
  "\u01E7": "g",
  "\u0123": "g",
  "\u01E5": "g",
  "\u0260": "g",
  "\uA7A1": "g",
  "\u1D79": "g",
  "\uA77F": "g",
  "\u24D7": "h",
  "\uFF48": "h",
  "\u0125": "h",
  "\u1E23": "h",
  "\u1E27": "h",
  "\u021F": "h",
  "\u1E25": "h",
  "\u1E29": "h",
  "\u1E2B": "h",
  "\u1E96": "h",
  "\u0127": "h",
  "\u2C68": "h",
  "\u2C76": "h",
  "\u0265": "h",
  "\u0195": "hv",
  "\u24D8": "i",
  "\uFF49": "i",
  "\xEC": "i",
  "\xED": "i",
  "\xEE": "i",
  "\u0129": "i",
  "\u012B": "i",
  "\u012D": "i",
  "\xEF": "i",
  "\u1E2F": "i",
  "\u1EC9": "i",
  "\u01D0": "i",
  "\u0209": "i",
  "\u020B": "i",
  "\u1ECB": "i",
  "\u012F": "i",
  "\u1E2D": "i",
  "\u0268": "i",
  "\u0131": "i",
  "\u24D9": "j",
  "\uFF4A": "j",
  "\u0135": "j",
  "\u01F0": "j",
  "\u0249": "j",
  "\u24DA": "k",
  "\uFF4B": "k",
  "\u1E31": "k",
  "\u01E9": "k",
  "\u1E33": "k",
  "\u0137": "k",
  "\u1E35": "k",
  "\u0199": "k",
  "\u2C6A": "k",
  "\uA741": "k",
  "\uA743": "k",
  "\uA745": "k",
  "\uA7A3": "k",
  "\u24DB": "l",
  "\uFF4C": "l",
  "\u0140": "l",
  "\u013A": "l",
  "\u013E": "l",
  "\u1E37": "l",
  "\u1E39": "l",
  "\u013C": "l",
  "\u1E3D": "l",
  "\u1E3B": "l",
  "\u017F": "l",
  "\u0142": "l",
  "\u019A": "l",
  "\u026B": "l",
  "\u2C61": "l",
  "\uA749": "l",
  "\uA781": "l",
  "\uA747": "l",
  "\u01C9": "lj",
  "\u24DC": "m",
  "\uFF4D": "m",
  "\u1E3F": "m",
  "\u1E41": "m",
  "\u1E43": "m",
  "\u0271": "m",
  "\u026F": "m",
  "\u24DD": "n",
  "\uFF4E": "n",
  "\u01F9": "n",
  "\u0144": "n",
  "\xF1": "n",
  "\u1E45": "n",
  "\u0148": "n",
  "\u1E47": "n",
  "\u0146": "n",
  "\u1E4B": "n",
  "\u1E49": "n",
  "\u019E": "n",
  "\u0272": "n",
  "\u0149": "n",
  "\uA791": "n",
  "\uA7A5": "n",
  "\u01CC": "nj",
  "\u24DE": "o",
  "\uFF4F": "o",
  "\xF2": "o",
  "\xF3": "o",
  "\xF4": "o",
  "\u1ED3": "o",
  "\u1ED1": "o",
  "\u1ED7": "o",
  "\u1ED5": "o",
  "\xF5": "o",
  "\u1E4D": "o",
  "\u022D": "o",
  "\u1E4F": "o",
  "\u014D": "o",
  "\u1E51": "o",
  "\u1E53": "o",
  "\u014F": "o",
  "\u022F": "o",
  "\u0231": "o",
  "\xF6": "o",
  "\u022B": "o",
  "\u1ECF": "o",
  "\u0151": "o",
  "\u01D2": "o",
  "\u020D": "o",
  "\u020F": "o",
  "\u01A1": "o",
  "\u1EDD": "o",
  "\u1EDB": "o",
  "\u1EE1": "o",
  "\u1EDF": "o",
  "\u1EE3": "o",
  "\u1ECD": "o",
  "\u1ED9": "o",
  "\u01EB": "o",
  "\u01ED": "o",
  "\xF8": "o",
  "\u01FF": "o",
  "\u0254": "o",
  "\uA74B": "o",
  "\uA74D": "o",
  "\u0275": "o",
  "\u01A3": "oi",
  "\u0223": "ou",
  "\uA74F": "oo",
  "\u24DF": "p",
  "\uFF50": "p",
  "\u1E55": "p",
  "\u1E57": "p",
  "\u01A5": "p",
  "\u1D7D": "p",
  "\uA751": "p",
  "\uA753": "p",
  "\uA755": "p",
  "\u24E0": "q",
  "\uFF51": "q",
  "\u024B": "q",
  "\uA757": "q",
  "\uA759": "q",
  "\u24E1": "r",
  "\uFF52": "r",
  "\u0155": "r",
  "\u1E59": "r",
  "\u0159": "r",
  "\u0211": "r",
  "\u0213": "r",
  "\u1E5B": "r",
  "\u1E5D": "r",
  "\u0157": "r",
  "\u1E5F": "r",
  "\u024D": "r",
  "\u027D": "r",
  "\uA75B": "r",
  "\uA7A7": "r",
  "\uA783": "r",
  "\u24E2": "s",
  "\uFF53": "s",
  "\xDF": "s",
  "\u015B": "s",
  "\u1E65": "s",
  "\u015D": "s",
  "\u1E61": "s",
  "\u0161": "s",
  "\u1E67": "s",
  "\u1E63": "s",
  "\u1E69": "s",
  "\u0219": "s",
  "\u015F": "s",
  "\u023F": "s",
  "\uA7A9": "s",
  "\uA785": "s",
  "\u1E9B": "s",
  "\u24E3": "t",
  "\uFF54": "t",
  "\u1E6B": "t",
  "\u1E97": "t",
  "\u0165": "t",
  "\u1E6D": "t",
  "\u021B": "t",
  "\u0163": "t",
  "\u1E71": "t",
  "\u1E6F": "t",
  "\u0167": "t",
  "\u01AD": "t",
  "\u0288": "t",
  "\u2C66": "t",
  "\uA787": "t",
  "\uA729": "tz",
  "\u24E4": "u",
  "\uFF55": "u",
  "\xF9": "u",
  "\xFA": "u",
  "\xFB": "u",
  "\u0169": "u",
  "\u1E79": "u",
  "\u016B": "u",
  "\u1E7B": "u",
  "\u016D": "u",
  "\xFC": "u",
  "\u01DC": "u",
  "\u01D8": "u",
  "\u01D6": "u",
  "\u01DA": "u",
  "\u1EE7": "u",
  "\u016F": "u",
  "\u0171": "u",
  "\u01D4": "u",
  "\u0215": "u",
  "\u0217": "u",
  "\u01B0": "u",
  "\u1EEB": "u",
  "\u1EE9": "u",
  "\u1EEF": "u",
  "\u1EED": "u",
  "\u1EF1": "u",
  "\u1EE5": "u",
  "\u1E73": "u",
  "\u0173": "u",
  "\u1E77": "u",
  "\u1E75": "u",
  "\u0289": "u",
  "\u24E5": "v",
  "\uFF56": "v",
  "\u1E7D": "v",
  "\u1E7F": "v",
  "\u028B": "v",
  "\uA75F": "v",
  "\u028C": "v",
  "\uA761": "vy",
  "\u24E6": "w",
  "\uFF57": "w",
  "\u1E81": "w",
  "\u1E83": "w",
  "\u0175": "w",
  "\u1E87": "w",
  "\u1E85": "w",
  "\u1E98": "w",
  "\u1E89": "w",
  "\u2C73": "w",
  "\u24E7": "x",
  "\uFF58": "x",
  "\u1E8B": "x",
  "\u1E8D": "x",
  "\u24E8": "y",
  "\uFF59": "y",
  "\u1EF3": "y",
  "\xFD": "y",
  "\u0177": "y",
  "\u1EF9": "y",
  "\u0233": "y",
  "\u1E8F": "y",
  "\xFF": "y",
  "\u1EF7": "y",
  "\u1E99": "y",
  "\u1EF5": "y",
  "\u01B4": "y",
  "\u024F": "y",
  "\u1EFF": "y",
  "\u24E9": "z",
  "\uFF5A": "z",
  "\u017A": "z",
  "\u1E91": "z",
  "\u017C": "z",
  "\u017E": "z",
  "\u1E93": "z",
  "\u1E95": "z",
  "\u01B6": "z",
  "\u0225": "z",
  "\u0240": "z",
  "\u2C6C": "z",
  "\uA763": "z",
  "\u0386": "\u0391",
  "\u0388": "\u0395",
  "\u0389": "\u0397",
  "\u038A": "\u0399",
  "\u03AA": "\u0399",
  "\u038C": "\u039F",
  "\u038E": "\u03A5",
  "\u03AB": "\u03A5",
  "\u038F": "\u03A9",
  "\u03AC": "\u03B1",
  "\u03AD": "\u03B5",
  "\u03AE": "\u03B7",
  "\u03AF": "\u03B9",
  "\u03CA": "\u03B9",
  "\u0390": "\u03B9",
  "\u03CC": "\u03BF",
  "\u03CD": "\u03C5",
  "\u03CB": "\u03C5",
  "\u03B0": "\u03C5",
  "\u03C9": "\u03C9",
  "\u03C2": "\u03C3"
};
function stripSpecialChars(text) {
  const match = (a) => diacritics[a] || a;
  return text.replace(/[^\u0000-\u007E]/g, match);
}
var ItemsList = class {
  constructor(_ngSelect, _selectionModel) {
    this._ngSelect = _ngSelect;
    this._selectionModel = _selectionModel;
    this._items = [];
    this._filteredItems = [];
    this._markedIndex = -1;
  }
  get items() {
    return this._items;
  }
  get filteredItems() {
    return this._filteredItems;
  }
  get markedIndex() {
    return this._markedIndex;
  }
  get selectedItems() {
    return this._selectionModel.value;
  }
  get markedItem() {
    return this._filteredItems[this._markedIndex];
  }
  get noItemsToSelect() {
    return this._ngSelect.hideSelected() && this._items.length === this.selectedItems.length;
  }
  get maxItemsSelected() {
    return this._ngSelect.multiple() && this._ngSelect.maxSelectedItems() <= this.selectedItems.length;
  }
  get lastSelectedItem() {
    let i = this.selectedItems.length - 1;
    for (; i >= 0; i--) {
      const item = this.selectedItems[i];
      if (!item.disabled) {
        return item;
      }
    }
    return null;
  }
  setItems(items) {
    this._items = items.map((item, index) => this.mapItem(item, index));
    const groupBy = this._ngSelect.groupBy();
    if (groupBy) {
      this._groups = this._groupBy(this._items, groupBy);
      this._items = this._flatten(this._groups);
    } else {
      this._groups = /* @__PURE__ */ new Map();
      this._groups.set(void 0, this._items);
    }
    this._filteredItems = [...this._items];
  }
  select(item) {
    if (item.selected || this.maxItemsSelected) {
      return;
    }
    const multiple = this._ngSelect.multiple();
    if (!multiple) {
      this.clearSelected();
    }
    this._selectionModel.select(item, multiple, this._ngSelect.selectableGroupAsModel());
    if (this._ngSelect.hideSelected()) {
      this._hideSelected(item);
    }
  }
  unselect(item) {
    if (!item.selected) {
      return;
    }
    const multiple = this._ngSelect.multiple();
    this._selectionModel.unselect(item, multiple);
    if (this._ngSelect.hideSelected() && isDefined2(item.index) && multiple) {
      this._showSelected(item);
    }
  }
  findItem(value) {
    let findBy;
    if (this._ngSelect.compareWith()) {
      findBy = (item) => this._ngSelect.compareWith()(item.value, value);
    } else if (this._ngSelect.bindValue()) {
      findBy = (item) => !item.children && this.resolveNested(item.value, this._ngSelect.bindValue()) === value;
    } else {
      findBy = (item) => item.value === value || !item.children && item.label && item.label === this.resolveNested(value, this._ngSelect.bindLabel());
    }
    return this._items.find((item) => findBy(item));
  }
  addItem(item) {
    const option = this.mapItem(item, this._items.length);
    this._items.push(option);
    this._filteredItems.push(option);
    return option;
  }
  clearSelected(keepDisabled = false) {
    this._selectionModel.clear(keepDisabled);
    this._items.forEach((item) => {
      item.selected = keepDisabled && item.selected && item.disabled;
      item.marked = false;
    });
    if (this._ngSelect.hideSelected()) {
      this.resetFilteredItems();
    }
  }
  findByLabel(term) {
    term = stripSpecialChars(term).toLocaleLowerCase();
    return this.filteredItems.find((item) => {
      const label = stripSpecialChars(item.label).toLocaleLowerCase();
      return label.substr(0, term.length) === term;
    });
  }
  filter(term) {
    if (!term) {
      this.resetFilteredItems();
      return;
    }
    this._filteredItems = [];
    term = this._ngSelect.searchFn() ? term : stripSpecialChars(term).toLocaleLowerCase();
    const match = this._ngSelect.searchFn() || this._defaultSearchFn;
    const hideSelected = this._ngSelect.hideSelected();
    for (const key of Array.from(this._groups.keys())) {
      const matchedItems = [];
      for (const item of this._groups.get(key)) {
        if (hideSelected && (item.parent && item.parent.selected || item.selected)) {
          continue;
        }
        const searchItem = this._ngSelect.searchFn() ? item.value : item;
        if (match(term, searchItem)) {
          matchedItems.push(item);
        }
      }
      if (matchedItems.length > 0) {
        const [last] = matchedItems.slice(-1);
        if (last.parent) {
          const head = this._items.find((x) => x === last.parent);
          this._filteredItems.push(head);
        }
        this._filteredItems.push(...matchedItems);
      }
    }
  }
  resetFilteredItems() {
    if (this._filteredItems.length === this._items.length) {
      return;
    }
    if (this._ngSelect.hideSelected() && this.selectedItems.length > 0) {
      this._filteredItems = this._items.filter((x) => !x.selected);
    } else {
      this._filteredItems = this._items;
    }
  }
  unmarkItem() {
    this._markedIndex = -1;
  }
  markNextItem() {
    this._stepToItem(1);
  }
  markPreviousItem() {
    this._stepToItem(-1);
  }
  markItem(item) {
    this._markedIndex = this._filteredItems.indexOf(item);
  }
  markSelectedOrDefault(markDefault) {
    if (this._filteredItems.length === 0) {
      return;
    }
    const lastMarkedIndex = this._getLastMarkedIndex();
    if (lastMarkedIndex > -1) {
      this._markedIndex = lastMarkedIndex;
    } else {
      this._markedIndex = markDefault ? this.filteredItems.findIndex((x) => !x.disabled) : -1;
    }
  }
  resolveNested(option, key) {
    if (!isObject(option)) {
      return option;
    }
    if (key.indexOf(".") === -1) {
      return option[key];
    } else {
      const keys = key.split(".");
      let value = option;
      for (let i = 0, len = keys.length; i < len; ++i) {
        if (value == null) {
          return null;
        }
        value = value[keys[i]];
      }
      return value;
    }
  }
  mapItem(item, index) {
    const hasNgOptionLabel = isObject(item) && "$ngOptionLabel" in item;
    const hasNgOptionValue = isObject(item) && "$ngOptionValue" in item;
    const label = hasNgOptionLabel ? item.$ngOptionLabel : this.resolveNested(item, this._ngSelect.bindLabel());
    const value = hasNgOptionValue ? item.$ngOptionValue : item;
    return {
      index,
      label: isDefined2(label) ? label.toString() : "",
      value,
      disabled: item && item.disabled ? item.disabled : false,
      htmlId: `${this._ngSelect.dropdownId}-${index}`
    };
  }
  mapSelectedItems() {
    const multiple = this._ngSelect.multiple();
    for (const selected of this.selectedItems) {
      const bindValue = this._ngSelect.bindValue();
      let item = null;
      if (this._ngSelect.compareWith()) {
        item = this._items.find((item2) => this._ngSelect.compareWith()(item2.value, selected.value));
      } else {
        const value = bindValue ? this.resolveNested(selected.value, bindValue) : selected.value;
        item = isDefined2(value) ? this.findItem(value) : null;
      }
      this._selectionModel.unselect(selected, multiple);
      this._selectionModel.select(item || selected, multiple, this._ngSelect.selectableGroupAsModel());
    }
    if (this._ngSelect.hideSelected()) {
      this._filteredItems = this.filteredItems.filter((x) => this.selectedItems.indexOf(x) === -1);
    }
  }
  _showSelected(item) {
    this._filteredItems.push(item);
    if (item.parent) {
      const parent = item.parent;
      const parentExists = this._filteredItems.find((x) => x === parent);
      if (!parentExists) {
        this._filteredItems.push(parent);
      }
    } else if (item.children) {
      for (const child of item.children) {
        child.selected = false;
        this._filteredItems.push(child);
      }
    }
    this._filteredItems = [...this._filteredItems.sort((a, b) => a.index - b.index)];
  }
  _hideSelected(item) {
    this._filteredItems = this._filteredItems.filter((x) => x !== item);
    if (item.parent) {
      const children = item.parent.children;
      if (children.every((x) => x.selected)) {
        this._filteredItems = this._filteredItems.filter((x) => x !== item.parent);
      }
    } else if (item.children) {
      this._filteredItems = this.filteredItems.filter((x) => x.parent !== item);
    }
  }
  _defaultSearchFn(search, opt) {
    const label = stripSpecialChars(opt.label).toLocaleLowerCase();
    return label.indexOf(search) > -1;
  }
  _getNextItemIndex(steps) {
    if (steps > 0) {
      return this._markedIndex >= this._filteredItems.length - 1 ? 0 : this._markedIndex + 1;
    }
    return this._markedIndex <= 0 ? this._filteredItems.length - 1 : this._markedIndex - 1;
  }
  _stepToItem(steps) {
    if (this._filteredItems.length === 0 || this._filteredItems.every((x) => x.disabled)) {
      return;
    }
    this._markedIndex = this._getNextItemIndex(steps);
    if (this.markedItem.disabled) {
      this._stepToItem(steps);
    }
  }
  _getLastMarkedIndex() {
    if (this._ngSelect.hideSelected()) {
      return -1;
    }
    if (this._markedIndex > -1 && this.markedItem === void 0) {
      return -1;
    }
    const selectedIndex = this._filteredItems.indexOf(this.lastSelectedItem);
    if (this.lastSelectedItem && selectedIndex < 0) {
      return -1;
    }
    return Math.max(this.markedIndex, selectedIndex);
  }
  _groupBy(items, prop) {
    const groups = /* @__PURE__ */ new Map();
    if (items.length === 0) {
      return groups;
    }
    if (Array.isArray(items[0].value[prop])) {
      for (const item of items) {
        const children = (item.value[prop] || []).map((x, index) => this.mapItem(x, index));
        groups.set(item, children);
      }
      return groups;
    }
    const isFnKey = isFunction(this._ngSelect.groupBy());
    const keyFn = (item) => {
      const key = isFnKey ? prop(item.value) : item.value[prop];
      return isDefined2(key) ? key : void 0;
    };
    for (const item of items) {
      const key = keyFn(item);
      const group = groups.get(key);
      if (group) {
        group.push(item);
      } else {
        groups.set(key, [item]);
      }
    }
    return groups;
  }
  _flatten(groups) {
    const isGroupByFn = isFunction(this._ngSelect.groupBy());
    const items = [];
    for (const key of Array.from(groups.keys())) {
      let i = items.length;
      if (key === void 0) {
        const withoutGroup = groups.get(void 0) || [];
        items.push(...withoutGroup.map((x) => {
          x.index = i++;
          return x;
        }));
        continue;
      }
      const isObjectKey = isObject(key);
      const parent = {
        label: isObjectKey ? "" : String(key),
        children: void 0,
        parent: null,
        index: i++,
        disabled: !this._ngSelect.selectableGroup(),
        htmlId: newId()
      };
      const groupKey = isGroupByFn ? this._ngSelect.bindLabel() : this._ngSelect.groupBy();
      const groupValue = this._ngSelect.groupValue() || (() => {
        if (isObjectKey) {
          return key.value;
        }
        return {
          [groupKey]: key
        };
      });
      const children = groups.get(key).map((x) => {
        x.parent = parent;
        x.children = void 0;
        x.index = i++;
        return x;
      });
      parent.children = children;
      parent.value = groupValue(key, children.map((x) => x.value));
      items.push(parent);
      items.push(...children);
    }
    return items;
  }
};
var NgDropdownPanelService = class _NgDropdownPanelService {
  constructor() {
    this._dimensions = {
      itemHeight: 0,
      panelHeight: 0,
      itemsPerViewport: 0
    };
  }
  get dimensions() {
    return this._dimensions;
  }
  calculateItems(scrollPos, itemsLength, buffer) {
    const d = this._dimensions;
    const scrollHeight = d.itemHeight * itemsLength;
    const scrollTop = Math.max(0, scrollPos);
    const indexByScrollTop = scrollTop / scrollHeight * itemsLength;
    let end = Math.min(itemsLength, Math.ceil(indexByScrollTop) + (d.itemsPerViewport + 1));
    const maxStartEnd = end;
    const maxStart = Math.max(0, maxStartEnd - d.itemsPerViewport);
    let start = Math.min(maxStart, Math.floor(indexByScrollTop));
    let topPadding = d.itemHeight * Math.ceil(start) - d.itemHeight * Math.min(start, buffer);
    topPadding = !isNaN(topPadding) ? topPadding : 0;
    start = !isNaN(start) ? start : -1;
    end = !isNaN(end) ? end : -1;
    start -= buffer;
    start = Math.max(0, start);
    end += buffer;
    end = Math.min(itemsLength, end);
    return {
      topPadding,
      scrollHeight,
      start,
      end
    };
  }
  setDimensions(itemHeight, panelHeight) {
    const itemsPerViewport = Math.max(1, Math.floor(panelHeight / itemHeight));
    this._dimensions = {
      itemHeight,
      panelHeight,
      itemsPerViewport
    };
  }
  getScrollTo(itemTop, itemHeight, lastScroll) {
    const {
      panelHeight
    } = this.dimensions;
    const itemBottom = itemTop + itemHeight;
    const top = lastScroll;
    const bottom = top + panelHeight;
    if (panelHeight >= itemBottom && lastScroll === itemTop) {
      return null;
    }
    if (itemBottom > bottom) {
      return top + itemBottom - bottom;
    } else if (itemTop <= top) {
      return itemTop;
    }
    return null;
  }
  static {
    this.\u0275fac = function NgDropdownPanelService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgDropdownPanelService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgDropdownPanelService,
      factory: _NgDropdownPanelService.\u0275fac
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgDropdownPanelService, [{
    type: Injectable
  }], null, null);
})();
var CSS_POSITIONS = ["top", "right", "bottom", "left"];
var SCROLL_SCHEDULER = typeof requestAnimationFrame !== "undefined" ? animationFrameScheduler : asapScheduler;
var NgDropdownPanelComponent = class _NgDropdownPanelComponent {
  constructor() {
    this.items = input([], ...ngDevMode ? [{
      debugName: "items"
    }] : []);
    this.showAddTag = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "showAddTag"
    } : {}), {
      transform: booleanAttribute
    }));
    this.markedItem = input(void 0, ...ngDevMode ? [{
      debugName: "markedItem"
    }] : []);
    this.position = input("auto", ...ngDevMode ? [{
      debugName: "position"
    }] : []);
    this.appendTo = input(void 0, ...ngDevMode ? [{
      debugName: "appendTo"
    }] : []);
    this.bufferAmount = input(void 0, ...ngDevMode ? [{
      debugName: "bufferAmount"
    }] : []);
    this.virtualScroll = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "virtualScroll"
    } : {}), {
      transform: booleanAttribute
    }));
    this.headerTemplate = input(void 0, ...ngDevMode ? [{
      debugName: "headerTemplate"
    }] : []);
    this.footerTemplate = input(void 0, ...ngDevMode ? [{
      debugName: "footerTemplate"
    }] : []);
    this.filterValue = input(null, ...ngDevMode ? [{
      debugName: "filterValue"
    }] : []);
    this.ariaLabelDropdown = input(null, ...ngDevMode ? [{
      debugName: "ariaLabelDropdown"
    }] : []);
    this.outsideClickEvent = input("click", ...ngDevMode ? [{
      debugName: "outsideClickEvent"
    }] : []);
    this.update = output();
    this.scroll = output();
    this.scrollToEnd = output();
    this.outsideClick = output();
    this._renderer = inject(Renderer2);
    this._zone = inject(NgZone);
    this._panelService = inject(NgDropdownPanelService);
    this._document = inject(DOCUMENT, {
      optional: true
    });
    this._destroyRef = inject(DestroyRef);
    this._dropdown = inject(ElementRef).nativeElement;
    this.contentElementRef = viewChild("content", __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "contentElementRef"
    } : {}), {
      read: ElementRef
    }));
    this.scrollElementRef = viewChild("scroll", __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "scrollElementRef"
    } : {}), {
      read: ElementRef
    }));
    this.paddingElementRef = viewChild("padding", __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "paddingElementRef"
    } : {}), {
      read: ElementRef
    }));
    this._virtualPadding = computed(() => this.paddingElementRef()?.nativeElement, ...ngDevMode ? [{
      debugName: "_virtualPadding"
    }] : []);
    this._scrollablePanel = computed(() => this.scrollElementRef()?.nativeElement, ...ngDevMode ? [{
      debugName: "_scrollablePanel"
    }] : []);
    this._contentPanel = computed(() => this.contentElementRef()?.nativeElement, ...ngDevMode ? [{
      debugName: "_contentPanel"
    }] : []);
    this._scrollToEndFired = false;
    this._updateScrollHeight = false;
    this._lastScrollPosition = 0;
    this._destroyRef.onDestroy(() => {
      if (this.appendTo()) {
        this._renderer.removeChild(this._dropdown.parentNode, this._dropdown);
      }
    });
  }
  get currentPosition() {
    return this._currentPosition;
  }
  get itemsLength() {
    return this._itemsLength;
  }
  set itemsLength(value) {
    if (value !== this._itemsLength) {
      this._itemsLength = value;
      this._onItemsLengthChanged();
    }
  }
  get _startOffset() {
    if (this.markedItem()) {
      const {
        itemHeight,
        panelHeight
      } = this._panelService.dimensions;
      const offset = this.markedItem().index * itemHeight;
      return panelHeight > offset ? 0 : offset;
    }
    return 0;
  }
  ngOnInit() {
    this._select = this._dropdown.parentElement;
    this._handleScroll();
    this._handleOutsideClick();
    this._appendDropdown();
    this._setupMousedownListener();
  }
  ngOnChanges(changes) {
    if (changes.items) {
      const change = changes.items;
      this._onItemsOrShowAddTagChange(change.currentValue, this.showAddTag(), change.firstChange);
    }
    if (changes.showAddTag) {
      const change = changes.showAddTag;
      this._onItemsOrShowAddTagChange(this.items(), change.currentValue, change.firstChange);
    }
  }
  scrollTo(option, startFromOption = false) {
    if (!option) {
      return;
    }
    const index = this.items().indexOf(option);
    if (index < 0 || index >= this.itemsLength) {
      return;
    }
    let scrollTo;
    if (this.virtualScroll()) {
      const itemHeight = this._panelService.dimensions.itemHeight;
      scrollTo = this._panelService.getScrollTo(index * itemHeight, itemHeight, this._lastScrollPosition);
    } else {
      const item = this._dropdown.querySelector(`#${option.htmlId}`);
      const lastScroll = startFromOption ? item.offsetTop : this._lastScrollPosition;
      scrollTo = this._panelService.getScrollTo(item.offsetTop, item.clientHeight, lastScroll);
    }
    if (isDefined2(scrollTo)) {
      this._scrollablePanel().scrollTop = scrollTo;
    }
  }
  scrollToTag() {
    const panel = this._scrollablePanel();
    panel.scrollTop = panel.scrollHeight - panel.clientHeight;
  }
  adjustPosition() {
    this._updateYPosition();
  }
  _handleDropdownPosition() {
    this._currentPosition = this._calculateCurrentPosition(this._dropdown);
    if (CSS_POSITIONS.includes(this._currentPosition)) {
      this._updateDropdownClass(this._currentPosition);
    } else {
      this._updateDropdownClass("bottom");
    }
    if (this.appendTo()) {
      this._updateYPosition();
    }
    this._dropdown.style.opacity = "1";
  }
  _updateDropdownClass(currentPosition) {
    CSS_POSITIONS.forEach((position) => {
      const REMOVE_CSS_CLASS = `ng-select-${position}`;
      this._renderer.removeClass(this._dropdown, REMOVE_CSS_CLASS);
      this._renderer.removeClass(this._select, REMOVE_CSS_CLASS);
    });
    const ADD_CSS_CLASS = `ng-select-${currentPosition}`;
    this._renderer.addClass(this._dropdown, ADD_CSS_CLASS);
    this._renderer.addClass(this._select, ADD_CSS_CLASS);
  }
  _handleScroll() {
    this._zone.runOutsideAngular(() => {
      if (!this._scrollablePanel()) {
        return;
      }
      fromEvent(this._scrollablePanel(), "scroll").pipe(takeUntilDestroyed(this._destroyRef), auditTime(0, SCROLL_SCHEDULER)).subscribe((event) => {
        const target = event.target;
        if (target && "scrollTop" in target) {
          this._onContentScrolled(target.scrollTop);
        }
      });
    });
  }
  _handleOutsideClick() {
    if (!this._document) {
      return;
    }
    this._zone.runOutsideAngular(() => {
      fromEvent(this._document, this.outsideClickEvent(), {
        capture: true
      }).pipe(takeUntilDestroyed(this._destroyRef)).subscribe(($event) => this._checkToClose($event));
    });
  }
  _checkToClose($event) {
    if (this._select.contains($event.target) || this._dropdown.contains($event.target)) {
      return;
    }
    const path = $event.path || $event.composedPath && $event.composedPath();
    if ($event.target && $event.target.shadowRoot && path && path[0] && this._select.contains(path[0])) {
      return;
    }
    this._zone.run(() => this.outsideClick.emit());
  }
  _onItemsOrShowAddTagChange(items = [], showAddTag, firstChange) {
    this._scrollToEndFired = false;
    this.itemsLength = items.length;
    if (showAddTag && items.length) {
      this.itemsLength++;
    }
    if (this.virtualScroll()) {
      this._updateItemsRange(firstChange);
    } else {
      this._setVirtualHeight();
      this._updateItems(firstChange);
    }
  }
  _updateItems(firstChange) {
    this.update.emit(this.items());
    if (firstChange === false) {
      return;
    }
    this._zone.runOutsideAngular(() => {
      Promise.resolve().then(() => {
        const panelHeight = this._scrollablePanel().clientHeight;
        this._panelService.setDimensions(0, panelHeight);
        this._handleDropdownPosition();
        this.scrollTo(this.markedItem(), firstChange);
      });
    });
  }
  _updateItemsRange(firstChange) {
    this._zone.runOutsideAngular(() => {
      this._measureDimensions().then(() => {
        if (firstChange) {
          this._renderItemsRange(this._startOffset);
          this._handleDropdownPosition();
        } else {
          this._renderItemsRange();
        }
      });
    });
  }
  _onContentScrolled(scrollTop) {
    if (this.virtualScroll()) {
      this._renderItemsRange(scrollTop);
    }
    this._lastScrollPosition = scrollTop;
    this._fireScrollToEnd(scrollTop);
  }
  _updateVirtualHeight(height) {
    if (this._updateScrollHeight) {
      this._virtualPadding().style.height = `${height}px`;
      this._updateScrollHeight = false;
    }
  }
  _setVirtualHeight() {
    if (!this._virtualPadding()) {
      return;
    }
    this._virtualPadding().style.height = `0px`;
  }
  _onItemsLengthChanged() {
    this._updateScrollHeight = true;
  }
  _renderItemsRange(scrollTop = null) {
    if (scrollTop && this._lastScrollPosition === scrollTop) {
      return;
    }
    scrollTop = scrollTop || this._scrollablePanel().scrollTop;
    const range = this._panelService.calculateItems(scrollTop, this.itemsLength, this.bufferAmount());
    this._updateVirtualHeight(range.scrollHeight);
    this._contentPanel().style.transform = `translateY(${range.topPadding}px)`;
    this._zone.run(() => {
      this.update.emit(this.items().slice(range.start, range.end));
      this.scroll.emit({
        start: range.start,
        end: range.end
      });
    });
    if (isDefined2(scrollTop) && this._lastScrollPosition === 0) {
      this._scrollablePanel().scrollTop = scrollTop;
      this._lastScrollPosition = scrollTop;
    }
  }
  _measureDimensions() {
    if (this._panelService.dimensions.itemHeight > 0 || this.itemsLength === 0) {
      return Promise.resolve(this._panelService.dimensions);
    }
    const [first] = this.items();
    this.update.emit([first]);
    return Promise.resolve().then(() => {
      const option = this._dropdown.querySelector(`#${first.htmlId}`);
      const optionHeight = option.clientHeight;
      this._virtualPadding().style.height = `${optionHeight * this.itemsLength}px`;
      const panelHeight = this._scrollablePanel().clientHeight;
      this._panelService.setDimensions(optionHeight, panelHeight);
      return this._panelService.dimensions;
    });
  }
  _fireScrollToEnd(scrollTop) {
    if (this._scrollToEndFired || scrollTop === 0) {
      return;
    }
    const padding = this.virtualScroll() ? this._virtualPadding() : this._contentPanel();
    if (scrollTop + this._dropdown.clientHeight >= padding.clientHeight - 1) {
      this._zone.run(() => this.scrollToEnd.emit());
      this._scrollToEndFired = true;
    }
  }
  _calculateCurrentPosition(dropdownEl) {
    const position = this.position();
    if (position !== "auto") {
      return position;
    }
    const selectRect = this._select.getBoundingClientRect();
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const offsetTop = selectRect.top + window.pageYOffset;
    const height = selectRect.height;
    const dropdownHeight = dropdownEl.getBoundingClientRect().height;
    if (offsetTop + height + dropdownHeight > scrollTop + document.documentElement.clientHeight) {
      return "top";
    } else {
      return "bottom";
    }
  }
  _appendDropdown() {
    if (!this.appendTo()) {
      return;
    }
    this._parent = this._dropdown.shadowRoot ? this._dropdown.shadowRoot.querySelector(this.appendTo()) : document.querySelector(this.appendTo());
    if (!this._parent) {
      throw new Error(`appendTo selector ${this.appendTo()} did not found any parent element`);
    }
    this._updateXPosition();
    this._parent.appendChild(this._dropdown);
  }
  _updateXPosition() {
    const select = this._select.getBoundingClientRect();
    const parent = this._parent.getBoundingClientRect();
    const isRTL = document.documentElement.dir === "rtl";
    const offsetLeft = select.left - parent.left;
    if (isRTL) {
      const offsetRight = parent.right - select.right;
      this._dropdown.style.right = offsetRight + "px";
      this._dropdown.style.left = "auto";
    } else {
      this._dropdown.style.left = offsetLeft + "px";
      this._dropdown.style.right = "auto";
    }
    this._dropdown.style.width = select.width + "px";
    this._dropdown.style.minWidth = select.width + "px";
  }
  _updateYPosition() {
    const select = this._select.getBoundingClientRect();
    const parent = this._parent.getBoundingClientRect();
    const delta = select.height;
    if (this._currentPosition === "top") {
      const offsetBottom = parent.bottom - select.bottom;
      this._dropdown.style.bottom = offsetBottom + delta + "px";
      this._dropdown.style.top = "auto";
    } else if (this._currentPosition === "bottom") {
      const offsetTop = select.top - parent.top;
      this._dropdown.style.top = offsetTop + delta + "px";
      this._dropdown.style.bottom = "auto";
    }
  }
  _setupMousedownListener() {
    this._zone.runOutsideAngular(() => {
      fromEvent(this._dropdown, "mousedown").pipe(takeUntilDestroyed(this._destroyRef)).subscribe((event) => {
        const target = event.target;
        if (target.tagName === "INPUT") {
          return;
        }
        event.preventDefault();
      });
    });
  }
  static {
    this.\u0275fac = function NgDropdownPanelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgDropdownPanelComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NgDropdownPanelComponent,
      selectors: [["ng-dropdown-panel"]],
      viewQuery: function NgDropdownPanelComponent_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx.contentElementRef, _c02, 5, ElementRef)(ctx.scrollElementRef, _c12, 5, ElementRef)(ctx.paddingElementRef, _c2, 5, ElementRef);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(3);
        }
      },
      inputs: {
        items: [1, "items"],
        showAddTag: [1, "showAddTag"],
        markedItem: [1, "markedItem"],
        position: [1, "position"],
        appendTo: [1, "appendTo"],
        bufferAmount: [1, "bufferAmount"],
        virtualScroll: [1, "virtualScroll"],
        headerTemplate: [1, "headerTemplate"],
        footerTemplate: [1, "footerTemplate"],
        filterValue: [1, "filterValue"],
        ariaLabelDropdown: [1, "ariaLabelDropdown"],
        outsideClickEvent: [1, "outsideClickEvent"]
      },
      outputs: {
        update: "update",
        scroll: "scroll",
        scrollToEnd: "scrollToEnd",
        outsideClick: "outsideClick"
      },
      features: [\u0275\u0275NgOnChangesFeature],
      ngContentSelectors: _c3,
      decls: 9,
      vars: 7,
      consts: [["scroll", ""], ["padding", ""], ["content", ""], [1, "ng-dropdown-header"], ["role", "listbox", 1, "ng-dropdown-panel-items", "scroll-host"], [1, "ng-dropdown-footer"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"]],
      template: function NgDropdownPanelComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275conditionalCreate(0, NgDropdownPanelComponent_Conditional_0_Template, 2, 4, "div", 3);
          \u0275\u0275elementStart(1, "div", 4, 0);
          \u0275\u0275element(3, "div", null, 1);
          \u0275\u0275elementStart(5, "div", null, 2);
          \u0275\u0275projection(7);
          \u0275\u0275elementEnd()();
          \u0275\u0275conditionalCreate(8, NgDropdownPanelComponent_Conditional_8_Template, 2, 4, "div", 5);
        }
        if (rf & 2) {
          \u0275\u0275conditional(ctx.headerTemplate() ? 0 : -1);
          \u0275\u0275advance();
          \u0275\u0275attribute("aria-label", ctx.ariaLabelDropdown());
          \u0275\u0275advance(2);
          \u0275\u0275classProp("total-padding", ctx.virtualScroll());
          \u0275\u0275advance(2);
          \u0275\u0275classProp("scrollable-content", ctx.virtualScroll() && ctx.items().length);
          \u0275\u0275advance(3);
          \u0275\u0275conditional(ctx.footerTemplate() ? 8 : -1);
        }
      },
      dependencies: [NgTemplateOutlet],
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgDropdownPanelComponent, [{
    type: Component,
    args: [{
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      selector: "ng-dropdown-panel",
      template: `
		@if (headerTemplate()) {
			<div class="ng-dropdown-header">
				<ng-container [ngTemplateOutlet]="headerTemplate()" [ngTemplateOutletContext]="{ searchTerm: filterValue() }" />
			</div>
		}
		<div #scroll role="listbox" class="ng-dropdown-panel-items scroll-host" [attr.aria-label]="ariaLabelDropdown()">
			<div #padding [class.total-padding]="virtualScroll()"></div>
			<div #content [class.scrollable-content]="virtualScroll() && items().length">
				<ng-content />
			</div>
		</div>
		@if (footerTemplate()) {
			<div class="ng-dropdown-footer">
				<ng-container [ngTemplateOutlet]="footerTemplate()" [ngTemplateOutletContext]="{ searchTerm: filterValue() }" />
			</div>
		}
	`,
      imports: [NgTemplateOutlet]
    }]
  }], () => [], {
    items: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "items",
        required: false
      }]
    }],
    showAddTag: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "showAddTag",
        required: false
      }]
    }],
    markedItem: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "markedItem",
        required: false
      }]
    }],
    position: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "position",
        required: false
      }]
    }],
    appendTo: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "appendTo",
        required: false
      }]
    }],
    bufferAmount: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "bufferAmount",
        required: false
      }]
    }],
    virtualScroll: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "virtualScroll",
        required: false
      }]
    }],
    headerTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "headerTemplate",
        required: false
      }]
    }],
    footerTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "footerTemplate",
        required: false
      }]
    }],
    filterValue: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "filterValue",
        required: false
      }]
    }],
    ariaLabelDropdown: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaLabelDropdown",
        required: false
      }]
    }],
    outsideClickEvent: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "outsideClickEvent",
        required: false
      }]
    }],
    update: [{
      type: Output,
      args: ["update"]
    }],
    scroll: [{
      type: Output,
      args: ["scroll"]
    }],
    scrollToEnd: [{
      type: Output,
      args: ["scrollToEnd"]
    }],
    outsideClick: [{
      type: Output,
      args: ["outsideClick"]
    }],
    contentElementRef: [{
      type: ViewChild,
      args: ["content", __spreadProps(__spreadValues({}, {
        read: ElementRef
      }), {
        isSignal: true
      })]
    }],
    scrollElementRef: [{
      type: ViewChild,
      args: ["scroll", __spreadProps(__spreadValues({}, {
        read: ElementRef
      }), {
        isSignal: true
      })]
    }],
    paddingElementRef: [{
      type: ViewChild,
      args: ["padding", __spreadProps(__spreadValues({}, {
        read: ElementRef
      }), {
        isSignal: true
      })]
    }]
  });
})();
var NgOptionComponent = class _NgOptionComponent {
  constructor() {
    this.value = input(...ngDevMode ? [void 0, {
      debugName: "value"
    }] : []);
    this.disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "disabled"
    } : {}), {
      transform: booleanAttribute
    }));
    this.elementRef = inject(ElementRef);
    this.label = signal("", ...ngDevMode ? [{
      debugName: "label"
    }] : []);
    afterEveryRender(() => {
      const currentLabel = (this.elementRef.nativeElement.innerHTML || "").trim();
      if (currentLabel !== this.label()) {
        this.label.set(currentLabel);
      }
    });
  }
  static {
    this.\u0275fac = function NgOptionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgOptionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NgOptionComponent,
      selectors: [["ng-option"]],
      inputs: {
        value: [1, "value"],
        disabled: [1, "disabled"]
      },
      ngContentSelectors: _c3,
      decls: 1,
      vars: 0,
      template: function NgOptionComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
        }
      },
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgOptionComponent, [{
    type: Component,
    args: [{
      selector: "ng-option",
      standalone: true,
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `<ng-content />`
    }]
  }], () => [], {
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }]
  });
})();
var KeyCode;
(function(KeyCode2) {
  KeyCode2["Tab"] = "Tab";
  KeyCode2["Enter"] = "Enter";
  KeyCode2["Esc"] = "Escape";
  KeyCode2["Space"] = " ";
  KeyCode2["ArrowUp"] = "ArrowUp";
  KeyCode2["ArrowDown"] = "ArrowDown";
  KeyCode2["Backspace"] = "Backspace";
})(KeyCode || (KeyCode = {}));
function DefaultSelectionModelFactory() {
  return new DefaultSelectionModel();
}
var DefaultSelectionModel = class {
  constructor() {
    this._selected = [];
  }
  get value() {
    return this._selected;
  }
  select(item, multiple, groupAsModel) {
    item.selected = true;
    if (!item.children || !multiple && groupAsModel) {
      this._selected.push(item);
    }
    if (multiple) {
      if (item.parent) {
        const childrenCount = item.parent.children.length;
        const selectedCount = item.parent.children.filter((x) => x.selected).length;
        item.parent.selected = childrenCount === selectedCount;
      } else if (item.children) {
        this._setChildrenSelectedState(item.children, true);
        this._removeChildren(item);
        if (groupAsModel && this._activeChildren(item)) {
          this._selected = [...this._selected.filter((x) => x.parent !== item), item];
        } else {
          this._selected = [...this._selected, ...item.children.filter((x) => !x.disabled)];
        }
      }
    }
  }
  unselect(item, multiple) {
    this._selected = this._selected.filter((x) => x !== item);
    item.selected = false;
    if (multiple) {
      if (item.parent && item.parent.selected) {
        const children = item.parent.children;
        this._removeParent(item.parent);
        this._removeChildren(item.parent);
        this._selected.push(...children.filter((x) => x !== item && !x.disabled));
        item.parent.selected = false;
      } else if (item.children) {
        this._setChildrenSelectedState(item.children, false);
        this._removeChildren(item);
      }
    }
  }
  clear(keepDisabled) {
    this._selected = keepDisabled ? this._selected.filter((x) => x.disabled) : [];
  }
  _setChildrenSelectedState(children, selected) {
    for (const child of children) {
      if (child.disabled) {
        continue;
      }
      child.selected = selected;
    }
  }
  _removeChildren(parent) {
    this._selected = [...this._selected.filter((x) => x.parent !== parent), ...parent.children.filter((x) => x.parent === parent && x.disabled && x.selected)];
  }
  _removeParent(parent) {
    this._selected = this._selected.filter((x) => x !== parent);
  }
  _activeChildren(item) {
    return item.children.every((x) => !x.disabled || x.selected);
  }
};
var SELECTION_MODEL_FACTORY = new InjectionToken("ng-select-selection-model");
var NgSelectComponent = class _NgSelectComponent {
  constructor() {
    this.classes = inject(new HostAttributeToken("class"), {
      optional: true
    });
    this.config = inject(NgSelectConfig);
    this._cd = inject(ChangeDetectorRef);
    this._console = inject(ConsoleService);
    this._destroyRef = inject(DestroyRef);
    this._disabled = signal(false, ...ngDevMode ? [{
      debugName: "_disabled"
    }] : []);
    this.ariaLabelDropdown = input("Options List", ...ngDevMode ? [{
      debugName: "ariaLabelDropdown"
    }] : []);
    this.ariaLabel = input(void 0, ...ngDevMode ? [{
      debugName: "ariaLabel"
    }] : []);
    this.markFirst = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "markFirst"
    } : {}), {
      transform: booleanAttribute
    }));
    this.placeholder = input(this.config.placeholder, ...ngDevMode ? [{
      debugName: "placeholder"
    }] : []);
    this.fixedPlaceholder = input(true, ...ngDevMode ? [{
      debugName: "fixedPlaceholder"
    }] : []);
    this.notFoundText = input(void 0, ...ngDevMode ? [{
      debugName: "notFoundText"
    }] : []);
    this.typeToSearchText = input(void 0, ...ngDevMode ? [{
      debugName: "typeToSearchText"
    }] : []);
    this.preventToggleOnRightClick = input(false, ...ngDevMode ? [{
      debugName: "preventToggleOnRightClick"
    }] : []);
    this.addTagText = input(void 0, ...ngDevMode ? [{
      debugName: "addTagText"
    }] : []);
    this.loadingText = input(void 0, ...ngDevMode ? [{
      debugName: "loadingText"
    }] : []);
    this.clearAllText = input(void 0, ...ngDevMode ? [{
      debugName: "clearAllText"
    }] : []);
    this.dropdownPosition = input("auto", ...ngDevMode ? [{
      debugName: "dropdownPosition"
    }] : []);
    this.appendTo = input(void 0, ...ngDevMode ? [{
      debugName: "appendTo"
    }] : []);
    this.outsideClickEvent = input(this.config.outsideClickEvent, ...ngDevMode ? [{
      debugName: "outsideClickEvent"
    }] : []);
    this.loading = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "loading"
    } : {}), {
      transform: booleanAttribute
    }));
    this.closeOnSelect = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "closeOnSelect"
    } : {}), {
      transform: booleanAttribute
    }));
    this.hideSelected = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "hideSelected"
    } : {}), {
      transform: booleanAttribute
    }));
    this.selectOnTab = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "selectOnTab"
    } : {}), {
      transform: booleanAttribute
    }));
    this.openOnEnter = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "openOnEnter"
    } : {}), {
      transform: booleanAttribute
    }));
    this.maxSelectedItems = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "maxSelectedItems"
    } : {}), {
      transform: numberAttribute
    }));
    this.groupBy = input(void 0, ...ngDevMode ? [{
      debugName: "groupBy"
    }] : []);
    this.groupValue = input(void 0, ...ngDevMode ? [{
      debugName: "groupValue"
    }] : []);
    this.bufferAmount = input(4, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "bufferAmount"
    } : {}), {
      transform: numberAttribute
    }));
    this.virtualScroll = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "virtualScroll"
    } : {}), {
      transform: booleanAttribute
    }));
    this.selectableGroup = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "selectableGroup"
    } : {}), {
      transform: booleanAttribute
    }));
    this.tabFocusOnClearButton = input(...ngDevMode ? [void 0, {
      debugName: "tabFocusOnClearButton"
    }] : []);
    this.selectableGroupAsModel = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "selectableGroupAsModel"
    } : {}), {
      transform: booleanAttribute
    }));
    this.searchFn = input(null, ...ngDevMode ? [{
      debugName: "searchFn"
    }] : []);
    this.trackByFn = input(null, ...ngDevMode ? [{
      debugName: "trackByFn"
    }] : []);
    this.clearOnBackspace = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "clearOnBackspace"
    } : {}), {
      transform: booleanAttribute
    }));
    this.labelForId = input(null, ...ngDevMode ? [{
      debugName: "labelForId"
    }] : []);
    this.inputAttrs = input({}, ...ngDevMode ? [{
      debugName: "inputAttrs"
    }] : []);
    this.tabIndex = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "tabIndex"
    } : {}), {
      transform: numberAttribute
    }));
    this.readonly = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "readonly"
    } : {}), {
      transform: booleanAttribute
    }));
    this.searchWhileComposing = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "searchWhileComposing"
    } : {}), {
      transform: booleanAttribute
    }));
    this.minTermLength = input(0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "minTermLength"
    } : {}), {
      transform: numberAttribute
    }));
    this.editableSearchTerm = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "editableSearchTerm"
    } : {}), {
      transform: booleanAttribute
    }));
    this.ngClass = input(null, ...ngDevMode ? [{
      debugName: "ngClass"
    }] : []);
    this.typeahead = input(void 0, ...ngDevMode ? [{
      debugName: "typeahead"
    }] : []);
    this.multiple = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "multiple"
    } : {}), {
      transform: booleanAttribute
    }));
    this.addTag = input(false, ...ngDevMode ? [{
      debugName: "addTag"
    }] : []);
    this.searchable = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "searchable"
    } : {}), {
      transform: booleanAttribute
    }));
    this.clearable = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "clearable"
    } : {}), {
      transform: booleanAttribute
    }));
    this.deselectOnClick = input(...ngDevMode ? [void 0, {
      debugName: "deselectOnClick"
    }] : []);
    this.clearSearchOnAdd = input(void 0, ...ngDevMode ? [{
      debugName: "clearSearchOnAdd"
    }] : []);
    this.compareWith = input(void 0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "compareWith"
    } : {}), {
      transform: (fn) => {
        if (fn !== void 0 && fn !== null && !isFunction(fn)) {
          throw Error("`compareWith` must be a function.");
        }
        return fn;
      }
    }));
    this.keyDownFn = input((_) => true, ...ngDevMode ? [{
      debugName: "keyDownFn"
    }] : []);
    this.bindLabel = model(void 0, ...ngDevMode ? [{
      debugName: "bindLabel"
    }] : []);
    this.bindValue = model(void 0, ...ngDevMode ? [{
      debugName: "bindValue"
    }] : []);
    this.appearance = model(void 0, ...ngDevMode ? [{
      debugName: "appearance"
    }] : []);
    this.isOpen = model(false, ...ngDevMode ? [{
      debugName: "isOpen"
    }] : []);
    this.items = model([], ...ngDevMode ? [{
      debugName: "items"
    }] : []);
    this.blurEvent = output({
      alias: "blur"
    });
    this.focusEvent = output({
      alias: "focus"
    });
    this.changeEvent = output({
      alias: "change"
    });
    this.openEvent = output({
      alias: "open"
    });
    this.closeEvent = output({
      alias: "close"
    });
    this.searchEvent = output({
      alias: "search"
    });
    this.clearEvent = output({
      alias: "clear"
    });
    this.addEvent = output({
      alias: "add"
    });
    this.removeEvent = output({
      alias: "remove"
    });
    this.scroll = output({
      alias: "scroll"
    });
    this.scrollToEnd = output({
      alias: "scrollToEnd"
    });
    this.disabled = computed(() => this.readonly() || this._disabled(), ...ngDevMode ? [{
      debugName: "disabled"
    }] : []);
    this.clearSearchOnAddValue = computed(() => {
      if (isDefined2(this.clearSearchOnAdd())) {
        return this.clearSearchOnAdd();
      }
      if (isDefined2(this.config.clearSearchOnAdd)) {
        return this.config.clearSearchOnAdd;
      }
      return this.closeOnSelect();
    }, ...ngDevMode ? [{
      debugName: "clearSearchOnAddValue"
    }] : []);
    this.deselectOnClickValue = computed(() => {
      if (isDefined2(this.deselectOnClick())) {
        return this.deselectOnClick();
      }
      if (isDefined2(this.config.deselectOnClick)) {
        return this.config.deselectOnClick;
      }
      return this.multiple();
    }, ...ngDevMode ? [{
      debugName: "deselectOnClickValue"
    }] : []);
    this.optionTemplate = contentChild(NgOptionTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "optionTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.optgroupTemplate = contentChild(NgOptgroupTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "optgroupTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.labelTemplate = contentChild(NgLabelTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "labelTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.multiLabelTemplate = contentChild(NgMultiLabelTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "multiLabelTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.headerTemplate = contentChild(NgHeaderTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "headerTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.footerTemplate = contentChild(NgFooterTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "footerTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.notFoundTemplate = contentChild(NgNotFoundTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "notFoundTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.placeholderTemplate = contentChild(NgPlaceholderTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "placeholderTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.typeToSearchTemplate = contentChild(NgTypeToSearchTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "typeToSearchTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.loadingTextTemplate = contentChild(NgLoadingTextTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "loadingTextTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.tagTemplate = contentChild(NgTagTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "tagTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.loadingSpinnerTemplate = contentChild(NgLoadingSpinnerTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "loadingSpinnerTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.clearButtonTemplate = contentChild(NgClearButtonTemplateDirective, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "clearButtonTemplate"
    } : {}), {
      read: TemplateRef
    }));
    this.ngOptions = contentChildren(NgOptionComponent, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "ngOptions"
    } : {}), {
      descendants: true
    }));
    this.dropdownPanel = viewChild(forwardRef(() => NgDropdownPanelComponent), ...ngDevMode ? [{
      debugName: "dropdownPanel"
    }] : []);
    this.searchInput = viewChild("searchInput", ...ngDevMode ? [{
      debugName: "searchInput"
    }] : []);
    this.clearButton = viewChild("clearButton", ...ngDevMode ? [{
      debugName: "clearButton"
    }] : []);
    this.dropdownId = newId();
    this.escapeHTML = true;
    this.viewPortItems = [];
    this.tabFocusOnClear = signal(true, ...ngDevMode ? [{
      debugName: "tabFocusOnClear"
    }] : []);
    this.autoFocus = inject(new HostAttributeToken("autofocus"), {
      optional: true
    });
    this._defaultLabel = "label";
    this._editableSearchTerm = computed(() => this.editableSearchTerm() && !this.multiple(), ...ngDevMode ? [{
      debugName: "_editableSearchTerm"
    }] : []);
    this._injector = inject(Injector);
    this._isComposing = false;
    this._keyPress$ = new Subject();
    this._pressedKeys = [];
    this._searchTerm = signal(null, ...ngDevMode ? [{
      debugName: "_searchTerm"
    }] : []);
    this._validTerm = computed(() => {
      const term = this._searchTerm()?.trim();
      return term && term.length >= this.minTermLength();
    }, ...ngDevMode ? [{
      debugName: "_validTerm"
    }] : []);
    this.clearItem = (item) => {
      const option = this.selectedItems.find((x) => x.value === item);
      this.unselect(option);
    };
    this.trackByOption = (_, item) => {
      if (this.trackByFn()) {
        return this.trackByFn()(item.value);
      }
      return item;
    };
    this._onChange = (_) => {
    };
    this._onTouched = () => {
    };
    const config = this.config;
    const newSelectionModel = inject(SELECTION_MODEL_FACTORY, {
      optional: true
    });
    const _elementRef = inject(ElementRef);
    this._mergeGlobalConfig(config);
    this.itemsList = new ItemsList(this, newSelectionModel ? newSelectionModel() : DefaultSelectionModelFactory());
    this.element = _elementRef.nativeElement;
  }
  get filtered() {
    return !!this.searchTerm && this.searchable() || this._isComposing;
  }
  get focused() {
    return this._focused;
  }
  get searchTerm() {
    return this._searchTerm();
  }
  get selectedItems() {
    return this.itemsList.selectedItems;
  }
  get selectedValues() {
    return this.selectedItems.map((x) => x.value);
  }
  get hasValue() {
    return this.selectedItems.length > 0;
  }
  get currentPanelPosition() {
    if (this.dropdownPanel()) {
      return this.dropdownPanel().currentPosition;
    }
    return void 0;
  }
  get showAddTag() {
    if (!this._validTerm()) {
      return false;
    }
    const term = this.searchTerm.toLowerCase().trim();
    return this.addTag() && !this.itemsList.filteredItems.some((x) => x.label.toLowerCase() === term) && (!this.hideSelected() && this.isOpen() || !this.selectedItems.some((x) => x.label.toLowerCase() === term)) && !this.loading();
  }
  ngOnInit() {
    this._handleKeyPresses();
    this._setInputAttributes();
  }
  ngOnChanges(changes) {
    if (changes.multiple) {
      this.itemsList.clearSelected();
    }
    if (changes.items) {
      this._itemsAreUsed = true;
      this._setItems(changes.items.currentValue || []);
    }
    if (changes.isOpen) {
      this._manualOpen = isDefined2(changes.isOpen.currentValue);
    }
    if (changes.groupBy) {
      if (!changes.items) {
        this._setItems([...this.items()]);
      }
    }
    if (changes.inputAttrs) {
      this._setInputAttributes();
    }
    this._setTabFocusOnClear();
  }
  ngAfterViewInit() {
    if (!this._itemsAreUsed) {
      this.escapeHTML = false;
      this._setItemsFromNgOptions();
    }
    if (isDefined2(this.autoFocus)) {
      this.focus();
    }
  }
  handleKeyDown($event) {
    const keyName = $event.key;
    if (Object.values(KeyCode).includes(keyName)) {
      if (this.keyDownFn()($event) === false) {
        return;
      }
      this.handleKeyCode($event);
    } else if (keyName && keyName.length === 1) {
      this._keyPress$.next(keyName.toLocaleLowerCase());
    }
  }
  handleKeyCode($event) {
    const target = $event.target;
    if (this.clearButton() && this.clearButton().nativeElement === target) {
      this.handleKeyCodeClear($event);
    } else {
      this.handleKeyCodeInput($event);
    }
  }
  handleKeyCodeInput($event) {
    switch ($event.key) {
      case KeyCode.ArrowDown:
        this._handleArrowDown($event);
        break;
      case KeyCode.ArrowUp:
        this._handleArrowUp($event);
        break;
      case KeyCode.Space:
        this._handleSpace($event);
        break;
      case KeyCode.Enter:
        this._handleEnter($event);
        break;
      case KeyCode.Tab:
        this._handleTab($event);
        break;
      case KeyCode.Esc:
        this.close();
        $event.preventDefault();
        break;
      case KeyCode.Backspace:
        this._handleBackspace();
        break;
    }
  }
  handleKeyCodeClear($event) {
    switch ($event.key) {
      case KeyCode.Enter:
        this.handleClearClick();
        $event.preventDefault();
        break;
    }
  }
  handleMousedown($event) {
    if (this.disabled()) {
      return;
    }
    if (this.preventToggleOnRightClick() && $event.button === 2) {
      return false;
    }
    const target = $event.target;
    if (target.tagName !== "INPUT") {
      $event.preventDefault();
    }
    if (target.classList.contains("ng-clear-wrapper")) {
      return;
    }
    if (target.classList.contains("ng-arrow-wrapper")) {
      this.handleArrowClick();
      return;
    }
    if (target.classList.contains("ng-value-icon")) {
      return;
    }
    if (!this._focused) {
      this.focus();
    }
    if (this.searchable()) {
      this.open();
    } else {
      this.toggle();
    }
  }
  handleArrowClick() {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }
  handleClearClick(_event) {
    if (this.hasValue) {
      this.itemsList.clearSelected(true);
      this._updateNgModel();
    }
    this._clearSearch();
    this.focus();
    this.clearEvent.emit();
    this._onSelectionChanged();
  }
  clearModel() {
    if (!this.clearable()) {
      return;
    }
    this.itemsList.clearSelected();
    this._updateNgModel();
  }
  writeValue(value) {
    this.itemsList.clearSelected();
    this._handleWriteValue(value);
    if (this._editableSearchTerm()) {
      this._setSearchTermFromItems();
    }
    this._cd.markForCheck();
  }
  registerOnChange(fn) {
    this._onChange = fn;
  }
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  setDisabledState(state) {
    this._disabled.set(state);
    this._cd.markForCheck();
  }
  toggle() {
    if (!this.isOpen()) {
      this.open();
    } else {
      this.close();
    }
  }
  open() {
    if (this.disabled() || this.isOpen() || this._manualOpen) {
      return;
    }
    if (!this.typeahead()?.observed && !this.addTag() && this.itemsList.noItemsToSelect) {
      return;
    }
    this.isOpen.set(true);
    this.itemsList.markSelectedOrDefault(this.markFirst());
    this.openEvent.emit();
    if (!this.searchTerm) {
      this.focus();
    }
    this.detectChanges();
  }
  close() {
    if (!this.isOpen() || this._manualOpen) {
      return;
    }
    this.isOpen.set(false);
    this._isComposing = false;
    if (!this._editableSearchTerm()) {
      this._clearSearch();
    } else {
      this.itemsList.resetFilteredItems();
    }
    this.itemsList.unmarkItem();
    this._onTouched();
    this.closeEvent.emit();
    this._cd.markForCheck();
  }
  toggleItem(item) {
    if (!item || item.disabled || this.disabled()) {
      return;
    }
    if (this.deselectOnClickValue() && item.selected) {
      this.unselect(item);
    } else {
      this.select(item);
    }
    if (this._editableSearchTerm()) {
      this._setSearchTermFromItems();
    }
  }
  select(item) {
    if (!item.selected) {
      this.itemsList.select(item);
      if (this.clearSearchOnAddValue() && !this._editableSearchTerm()) {
        this._clearSearch();
      }
      this._updateNgModel();
      if (this.multiple()) {
        this.addEvent.emit(item.value);
      }
    }
    if (this.closeOnSelect() || this.itemsList.noItemsToSelect) {
      this.close();
    }
    this._onSelectionChanged();
  }
  focus() {
    this.searchInput().nativeElement.focus();
  }
  blur() {
    this.searchInput().nativeElement.blur();
  }
  unselect(item) {
    if (!item) {
      return;
    }
    this.itemsList.unselect(item);
    this.focus();
    this._updateNgModel();
    this.removeEvent.emit(item.value);
    this._onSelectionChanged();
  }
  selectTag() {
    let tag;
    if (isFunction(this.addTag())) {
      tag = this.addTag()(this.searchTerm);
    } else {
      tag = this._primitive ? this.searchTerm : {
        [this.bindLabel()]: this.searchTerm
      };
    }
    const handleTag = (item) => this.typeahead()?.observed || !this.isOpen() ? this.itemsList.mapItem(item, null) : this.itemsList.addItem(item);
    if (isPromise(tag)) {
      tag.then((item) => this.select(handleTag(item))).catch(() => {
      });
    } else if (tag) {
      this.select(handleTag(tag));
    }
  }
  showClear() {
    return this.clearable() && (this.hasValue || this.searchTerm) && !this.disabled();
  }
  focusOnClear() {
    this.blur();
    if (this.clearButton()) {
      this.clearButton().nativeElement.focus();
    }
  }
  showNoItemsFound() {
    const empty = this.itemsList.filteredItems.length === 0;
    return (empty && !this.typeahead()?.observed && !this.loading() || empty && this.typeahead()?.observed && this._validTerm() && !this.loading()) && !this.showAddTag;
  }
  showTypeToSearch() {
    const empty = this.itemsList.filteredItems.length === 0;
    return empty && this.typeahead()?.observed && !this._validTerm() && !this.loading();
  }
  onCompositionStart() {
    this._isComposing = true;
  }
  onCompositionEnd(term) {
    this._isComposing = false;
    if (this.searchWhileComposing()) {
      return;
    }
    this.filter(term);
  }
  filter(term) {
    if (this._isComposing && !this.searchWhileComposing()) {
      return;
    }
    this._searchTerm.set(term);
    if (this.typeahead()?.observed && (this._validTerm() || this.minTermLength() === 0)) {
      this.typeahead().next(term);
    }
    if (!this.typeahead()?.observed) {
      this.itemsList.filter(term);
      if (this.isOpen()) {
        this.itemsList.markSelectedOrDefault(this.markFirst());
      }
    }
    this.searchEvent.emit({
      term,
      items: this.itemsList.filteredItems.map((x) => x.value)
    });
    this.open();
  }
  onInputFocus($event) {
    if (this._focused) {
      return;
    }
    if (this._editableSearchTerm()) {
      this._setSearchTermFromItems();
    }
    this.element.classList.add("ng-select-focused");
    this.focusEvent.emit($event);
    this._focused = true;
  }
  onInputBlur($event) {
    this.element.classList.remove("ng-select-focused");
    this.blurEvent.emit($event);
    if (!this.isOpen() && !this.disabled()) {
      this._onTouched();
    }
    if (this._editableSearchTerm()) {
      this._setSearchTermFromItems();
    }
    this._focused = false;
  }
  onItemHover(item) {
    if (item.disabled) {
      return;
    }
    this.itemsList.markItem(item);
  }
  detectChanges() {
    if (!this._cd.destroyed) {
      this._cd.detectChanges();
    }
  }
  _setSearchTermFromItems() {
    const selected = this.selectedItems?.[0];
    this._searchTerm.set(selected?.label ?? null);
  }
  _setItems(items) {
    const firstItem = items[0];
    this.bindLabel.set(this.bindLabel() || this._defaultLabel);
    this._primitive = isDefined2(firstItem) ? !isObject(firstItem) : this._primitive || this.bindLabel() === this._defaultLabel;
    this.itemsList.setItems(items);
    if (items.length > 0 && this.hasValue) {
      this.itemsList.mapSelectedItems();
    }
    if (this.isOpen() && isDefined2(this.searchTerm) && !this.typeahead()?.observed) {
      this.itemsList.filter(this.searchTerm);
    }
    if (this.typeahead()?.observed || this.isOpen()) {
      this.itemsList.markSelectedOrDefault(this.markFirst());
    }
  }
  _setItemsFromNgOptions() {
    effect(() => {
      const options = this.ngOptions();
      this.bindLabel.set(this._defaultLabel);
      const items = options.map((option) => ({
        $ngOptionValue: option.value(),
        $ngOptionLabel: option.elementRef.nativeElement.innerHTML,
        disabled: option.disabled()
      })) ?? [];
      this.items.set(items);
      this.itemsList.setItems(items);
      if (this.hasValue) {
        this.itemsList.mapSelectedItems();
      }
      this._cd.detectChanges();
      options.map((option) => ({
        option,
        item: this.itemsList.findItem(option.value())
      })).filter(({
        item
      }) => isDefined2(item)).forEach(({
        option,
        item
      }) => {
        item.disabled = option.disabled();
        item.label = option.label() || item.label;
      });
    }, {
      injector: this._injector
    });
  }
  _isValidWriteValue(value) {
    if (!isDefined2(value) || this.multiple() && value === "" || Array.isArray(value) && value.length === 0) {
      return false;
    }
    const validateBinding = (item) => {
      if (!isDefined2(this.compareWith()) && isObject(item) && this.bindValue()) {
        this._console.warn(`Setting object(${JSON.stringify(item)}) as your model with bindValue is not allowed unless [compareWith] is used.`);
        return false;
      }
      return true;
    };
    if (this.multiple()) {
      if (!Array.isArray(value)) {
        this._console.warn("Multiple select ngModel should be array.");
        return false;
      }
      return value.every((item) => validateBinding(item));
    } else {
      return validateBinding(value);
    }
  }
  _handleWriteValue(ngModel) {
    if (!this._isValidWriteValue(ngModel)) {
      return;
    }
    const select = (val) => {
      let item = this.itemsList.findItem(val);
      if (item) {
        this.itemsList.select(item);
      } else {
        const isValObject = isObject(val);
        const isPrimitive = !isValObject && !this.bindValue();
        if (isValObject || isPrimitive) {
          this.itemsList.select(this.itemsList.mapItem(val, null));
        } else if (this.bindValue()) {
          item = {
            [this.bindLabel()]: null,
            [this.bindValue()]: val
          };
          this.itemsList.select(this.itemsList.mapItem(item, null));
        }
      }
    };
    if (this.multiple()) {
      ngModel.forEach((item) => select(item));
    } else {
      select(ngModel);
    }
  }
  _handleKeyPresses() {
    if (this.searchable()) {
      return;
    }
    this._keyPress$.pipe(takeUntilDestroyed(this._destroyRef), tap((letter) => this._pressedKeys.push(letter)), debounceTime(200), filter(() => this._pressedKeys.length > 0), map(() => this._pressedKeys.join(""))).subscribe((term) => {
      const item = this.itemsList.findByLabel(term);
      if (item) {
        if (this.isOpen()) {
          this.itemsList.markItem(item);
          this._scrollToMarked();
          this._cd.markForCheck();
        } else {
          this.select(item);
        }
      }
      this._pressedKeys = [];
    });
  }
  _setInputAttributes() {
    const input2 = this.searchInput().nativeElement;
    const attributes = __spreadValues({
      type: "text",
      autocorrect: "off",
      autocapitalize: "off",
      autocomplete: "off",
      "aria-controls": this.dropdownId
    }, this.inputAttrs());
    for (const key of Object.keys(attributes)) {
      input2.setAttribute(key, attributes[key]);
    }
  }
  _setTabFocusOnClear() {
    this.tabFocusOnClear.set(isDefined2(this.tabFocusOnClearButton()) ? !!this.tabFocusOnClearButton() : this.config.tabFocusOnClear);
  }
  _updateNgModel() {
    const model2 = [];
    for (const item of this.selectedItems) {
      if (this.bindValue()) {
        let value = null;
        if (item.children) {
          const groupKey = this.groupValue() ? this.bindValue() : this.groupBy();
          value = item.value[groupKey || this.groupBy()];
        } else {
          value = this.itemsList.resolveNested(item.value, this.bindValue());
        }
        model2.push(value);
      } else {
        model2.push(item.value);
      }
    }
    const selected = this.selectedItems.map((x) => x.value);
    if (this.multiple()) {
      this._onChange(model2);
      this.changeEvent.emit(selected);
    } else {
      this._onChange(isDefined2(model2[0]) ? model2[0] : null);
      this.changeEvent.emit(selected[0]);
    }
    this._cd.markForCheck();
  }
  _clearSearch() {
    if (!this.searchTerm) {
      return;
    }
    this._changeSearch(null);
    this.itemsList.resetFilteredItems();
  }
  _changeSearch(searchTerm) {
    this._searchTerm.set(searchTerm);
    if (this.typeahead()?.observed) {
      this.typeahead().next(searchTerm);
    }
  }
  _scrollToMarked() {
    if (!this.isOpen() || !this.dropdownPanel()) {
      return;
    }
    this.dropdownPanel().scrollTo(this.itemsList.markedItem);
  }
  _scrollToTag() {
    if (!this.isOpen() || !this.dropdownPanel()) {
      return;
    }
    this.dropdownPanel().scrollToTag();
  }
  _onSelectionChanged() {
    const appendTo = this.appendTo() ?? this.config.appendTo;
    if (this.isOpen() && this.deselectOnClickValue() && appendTo) {
      this._cd.detectChanges();
      this.dropdownPanel().adjustPosition();
    }
  }
  _handleTab($event) {
    if (this.isOpen() === false) {
      if (this.showClear() && !$event.shiftKey && this.tabFocusOnClear()) {
        this.focusOnClear();
        $event.preventDefault();
      } else if (!this.addTag()) {
        return;
      }
    }
    if (this.selectOnTab()) {
      if (this.itemsList.markedItem) {
        this.toggleItem(this.itemsList.markedItem);
        $event.preventDefault();
      } else if (this.showAddTag) {
        this.selectTag();
        $event.preventDefault();
      } else {
        this.close();
      }
    } else {
      this.close();
    }
  }
  _handleEnter($event) {
    const openOnEnter = this.openOnEnter() ?? this.config.openOnEnter;
    if (this.isOpen() || this._manualOpen) {
      if (this.itemsList.markedItem) {
        this.toggleItem(this.itemsList.markedItem);
      } else if (this.showAddTag) {
        this.selectTag();
      }
    } else if (openOnEnter) {
      this.open();
    } else {
      return;
    }
    $event.preventDefault();
  }
  _handleSpace($event) {
    if (this.isOpen() || this._manualOpen) {
      return;
    }
    this.open();
    $event.preventDefault();
  }
  _handleArrowDown($event) {
    if (this._nextItemIsTag(1)) {
      this.itemsList.unmarkItem();
      this._scrollToTag();
    } else {
      this.itemsList.markNextItem();
      this._scrollToMarked();
    }
    this.open();
    $event.preventDefault();
  }
  _handleArrowUp($event) {
    if (!this.isOpen()) {
      return;
    }
    if (this._nextItemIsTag(-1)) {
      this.itemsList.unmarkItem();
      this._scrollToTag();
    } else {
      this.itemsList.markPreviousItem();
      this._scrollToMarked();
    }
    $event.preventDefault();
  }
  _nextItemIsTag(nextStep) {
    const nextIndex = this.itemsList.markedIndex + nextStep;
    return this.addTag() && this.searchTerm && this.itemsList.markedItem && (nextIndex < 0 || nextIndex === this.itemsList.filteredItems.length);
  }
  _handleBackspace() {
    if (this.searchTerm || !this.clearable() || !this.clearOnBackspace() || !this.hasValue) {
      return;
    }
    if (this.multiple()) {
      this.unselect(this.itemsList.lastSelectedItem);
    } else {
      this.clearModel();
    }
  }
  _mergeGlobalConfig(config) {
    this.bindValue.set(this.bindValue() || config.bindValue);
    this.bindLabel.set(this.bindLabel() || config.bindLabel);
    this.appearance.set(this.appearance() || config.appearance);
    this._setTabFocusOnClear();
  }
  /**
   * Gets virtual scroll value from input or from config
   *
   *  @param config NgSelectConfig object
   *
   *  @returns `true` if virtual scroll is enabled, `false` otherwise
   */
  getVirtualScroll(config) {
    return isDefined2(this.virtualScroll) ? this.virtualScroll() : this.isVirtualScrollDisabled(config);
  }
  /**
   * Gets disableVirtualScroll value from input or from config
   *
   *  @param config NgSelectConfig object
   *
   *  @returns `true` if disableVirtualScroll is enabled, `false` otherwise
   */
  isVirtualScrollDisabled(config) {
    return isDefined2(config.disableVirtualScroll) ? !config.disableVirtualScroll : false;
  }
  static {
    this.\u0275fac = function NgSelectComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgSelectComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NgSelectComponent,
      selectors: [["ng-select"]],
      contentQueries: function NgSelectComponent_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx.optionTemplate, NgOptionTemplateDirective, 5, TemplateRef)(dirIndex, ctx.optgroupTemplate, NgOptgroupTemplateDirective, 5, TemplateRef)(dirIndex, ctx.labelTemplate, NgLabelTemplateDirective, 5, TemplateRef)(dirIndex, ctx.multiLabelTemplate, NgMultiLabelTemplateDirective, 5, TemplateRef)(dirIndex, ctx.headerTemplate, NgHeaderTemplateDirective, 5, TemplateRef)(dirIndex, ctx.footerTemplate, NgFooterTemplateDirective, 5, TemplateRef)(dirIndex, ctx.notFoundTemplate, NgNotFoundTemplateDirective, 5, TemplateRef)(dirIndex, ctx.placeholderTemplate, NgPlaceholderTemplateDirective, 5, TemplateRef)(dirIndex, ctx.typeToSearchTemplate, NgTypeToSearchTemplateDirective, 5, TemplateRef)(dirIndex, ctx.loadingTextTemplate, NgLoadingTextTemplateDirective, 5, TemplateRef)(dirIndex, ctx.tagTemplate, NgTagTemplateDirective, 5, TemplateRef)(dirIndex, ctx.loadingSpinnerTemplate, NgLoadingSpinnerTemplateDirective, 5, TemplateRef)(dirIndex, ctx.clearButtonTemplate, NgClearButtonTemplateDirective, 5, TemplateRef)(dirIndex, ctx.ngOptions, NgOptionComponent, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(14);
        }
      },
      viewQuery: function NgSelectComponent_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx.dropdownPanel, NgDropdownPanelComponent, 5)(ctx.searchInput, _c5, 5)(ctx.clearButton, _c6, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(3);
        }
      },
      hostVars: 20,
      hostBindings: function NgSelectComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("keydown", function NgSelectComponent_keydown_HostBindingHandler($event) {
            return ctx.handleKeyDown($event);
          });
        }
        if (rf & 2) {
          \u0275\u0275classProp("ng-select", true)("ng-select-single", !ctx.multiple())("ng-select-typeahead", ctx.typeahead())("ng-select-multiple", ctx.multiple())("ng-select-taggable", ctx.addTag())("ng-select-searchable", ctx.searchable())("ng-select-clearable", ctx.clearable())("ng-select-opened", ctx.isOpen())("ng-select-filtered", ctx.filtered)("ng-select-disabled", ctx.disabled());
        }
      },
      inputs: {
        ariaLabelDropdown: [1, "ariaLabelDropdown"],
        ariaLabel: [1, "ariaLabel"],
        markFirst: [1, "markFirst"],
        placeholder: [1, "placeholder"],
        fixedPlaceholder: [1, "fixedPlaceholder"],
        notFoundText: [1, "notFoundText"],
        typeToSearchText: [1, "typeToSearchText"],
        preventToggleOnRightClick: [1, "preventToggleOnRightClick"],
        addTagText: [1, "addTagText"],
        loadingText: [1, "loadingText"],
        clearAllText: [1, "clearAllText"],
        dropdownPosition: [1, "dropdownPosition"],
        appendTo: [1, "appendTo"],
        outsideClickEvent: [1, "outsideClickEvent"],
        loading: [1, "loading"],
        closeOnSelect: [1, "closeOnSelect"],
        hideSelected: [1, "hideSelected"],
        selectOnTab: [1, "selectOnTab"],
        openOnEnter: [1, "openOnEnter"],
        maxSelectedItems: [1, "maxSelectedItems"],
        groupBy: [1, "groupBy"],
        groupValue: [1, "groupValue"],
        bufferAmount: [1, "bufferAmount"],
        virtualScroll: [1, "virtualScroll"],
        selectableGroup: [1, "selectableGroup"],
        tabFocusOnClearButton: [1, "tabFocusOnClearButton"],
        selectableGroupAsModel: [1, "selectableGroupAsModel"],
        searchFn: [1, "searchFn"],
        trackByFn: [1, "trackByFn"],
        clearOnBackspace: [1, "clearOnBackspace"],
        labelForId: [1, "labelForId"],
        inputAttrs: [1, "inputAttrs"],
        tabIndex: [1, "tabIndex"],
        readonly: [1, "readonly"],
        searchWhileComposing: [1, "searchWhileComposing"],
        minTermLength: [1, "minTermLength"],
        editableSearchTerm: [1, "editableSearchTerm"],
        ngClass: [1, "ngClass"],
        typeahead: [1, "typeahead"],
        multiple: [1, "multiple"],
        addTag: [1, "addTag"],
        searchable: [1, "searchable"],
        clearable: [1, "clearable"],
        deselectOnClick: [1, "deselectOnClick"],
        clearSearchOnAdd: [1, "clearSearchOnAdd"],
        compareWith: [1, "compareWith"],
        keyDownFn: [1, "keyDownFn"],
        bindLabel: [1, "bindLabel"],
        bindValue: [1, "bindValue"],
        appearance: [1, "appearance"],
        isOpen: [1, "isOpen"],
        items: [1, "items"]
      },
      outputs: {
        bindLabel: "bindLabelChange",
        bindValue: "bindValueChange",
        appearance: "appearanceChange",
        isOpen: "isOpenChange",
        items: "itemsChange",
        blurEvent: "blur",
        focusEvent: "focus",
        changeEvent: "change",
        openEvent: "open",
        closeEvent: "close",
        searchEvent: "search",
        clearEvent: "clear",
        addEvent: "add",
        removeEvent: "remove",
        scroll: "scroll",
        scrollToEnd: "scrollToEnd"
      },
      exportAs: ["ngSelect"],
      features: [\u0275\u0275ProvidersFeature([{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => _NgSelectComponent),
        multi: true
      }, NgDropdownPanelService]), \u0275\u0275NgOnChangesFeature],
      decls: 15,
      vars: 20,
      consts: [["searchInput", ""], ["defaultPlaceholderTemplate", ""], ["defaultLabelTemplate", ""], ["defaultLoadingSpinnerTemplate", ""], ["clearButton", ""], ["defaultOptionTemplate", ""], ["defaultTagTemplate", ""], ["defaultNotFoundTemplate", ""], ["defaultTypeToSearchTemplate", ""], ["defaultLoadingTextTemplate", ""], [1, "ng-select-container", 3, "mousedown"], [1, "ng-value-container"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "ng-input"], ["aria-autocomplete", "list", "role", "combobox", 3, "blur", "change", "compositionend", "compositionstart", "focus", "input", "disabled", "readOnly", "value"], [1, "ng-arrow-wrapper"], [1, "ng-arrow"], [1, "ng-dropdown-panel", 3, "virtualScroll", "bufferAmount", "appendTo", "position", "outsideClickEvent", "headerTemplate", "footerTemplate", "filterValue", "items", "showAddTag", "markedItem", "ng-select-multiple", "class", "id", "ariaLabelDropdown"], ["aria-atomic", "true", "aria-live", "polite", "role", "status", 1, "ng-visually-hidden"], [3, "ngTemplateOutlet"], [1, "ng-placeholder"], [1, "ng-value", 3, "ng-value-disabled"], [1, "ng-value"], ["aria-hidden", "true", 1, "ng-value-icon", "left", 3, "click"], [1, "ng-value-label", 3, "ngItemLabel", "escape"], [1, "ng-spinner-loader"], ["role", "button", "tabindex", "0", 1, "ng-clear-wrapper", 3, "title"], ["role", "button", "tabindex", "0", 1, "ng-clear-wrapper", 3, "click", "title"], ["aria-hidden", "true", 1, "ng-clear"], [1, "ng-dropdown-panel", 3, "update", "scroll", "scrollToEnd", "outsideClick", "virtualScroll", "bufferAmount", "appendTo", "position", "outsideClickEvent", "headerTemplate", "footerTemplate", "filterValue", "items", "showAddTag", "markedItem", "id", "ariaLabelDropdown"], [1, "ng-option", 3, "ng-option-disabled", "ng-option-selected", "ng-optgroup", "ng-option", "ng-option-child", "ng-option-marked"], ["role", "option", 1, "ng-option", 3, "ng-option-marked"], [1, "ng-option", 3, "click", "mouseover"], [1, "ng-option-label", 3, "ngItemLabel", "escape"], ["role", "option", 1, "ng-option", 3, "mouseover", "click"], [1, "ng-tag-label"], [1, "ng-option", "ng-option-disabled"]],
      template: function NgSelectComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = \u0275\u0275getCurrentView();
          \u0275\u0275elementStart(0, "div", 10);
          \u0275\u0275listener("mousedown", function NgSelectComponent_Template_div_mousedown_0_listener($event) {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView(ctx.handleMousedown($event));
          });
          \u0275\u0275elementStart(1, "div", 11);
          \u0275\u0275conditionalCreate(2, NgSelectComponent_Conditional_2_Template, 3, 1);
          \u0275\u0275conditionalCreate(3, NgSelectComponent_Conditional_3_Template, 2, 0);
          \u0275\u0275conditionalCreate(4, NgSelectComponent_Conditional_4_Template, 1, 5, null, 12);
          \u0275\u0275elementStart(5, "div", 13)(6, "input", 14, 0);
          \u0275\u0275listener("blur", function NgSelectComponent_Template_input_blur_6_listener($event) {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView(ctx.onInputBlur($event));
          })("change", function NgSelectComponent_Template_input_change_6_listener($event) {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView($event.stopPropagation());
          })("compositionend", function NgSelectComponent_Template_input_compositionend_6_listener() {
            \u0275\u0275restoreView(_r1);
            const searchInput_r7 = \u0275\u0275reference(7);
            return \u0275\u0275resetView(ctx.onCompositionEnd(searchInput_r7.value));
          })("compositionstart", function NgSelectComponent_Template_input_compositionstart_6_listener() {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView(ctx.onCompositionStart());
          })("focus", function NgSelectComponent_Template_input_focus_6_listener($event) {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView(ctx.onInputFocus($event));
          })("input", function NgSelectComponent_Template_input_input_6_listener() {
            \u0275\u0275restoreView(_r1);
            const searchInput_r7 = \u0275\u0275reference(7);
            return \u0275\u0275resetView(ctx.filter(searchInput_r7.value));
          });
          \u0275\u0275elementEnd()()();
          \u0275\u0275conditionalCreate(8, NgSelectComponent_Conditional_8_Template, 3, 1);
          \u0275\u0275conditionalCreate(9, NgSelectComponent_Conditional_9_Template, 2, 1);
          \u0275\u0275elementStart(10, "span", 15);
          \u0275\u0275element(11, "span", 16);
          \u0275\u0275elementEnd()();
          \u0275\u0275conditionalCreate(12, NgSelectComponent_Conditional_12_Template, 8, 21, "ng-dropdown-panel", 17);
          \u0275\u0275elementStart(13, "div", 18);
          \u0275\u0275conditionalCreate(14, NgSelectComponent_Conditional_14_Template, 1, 1);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275classProp("ng-appearance-outline", ctx.appearance() === "outline")("ng-has-value", ctx.hasValue);
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx.selectedItems.length === 0 && !ctx.searchTerm || (ctx.fixedPlaceholder() ?? ctx.config.fixedPlaceholder) ? 2 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional((!ctx.multiLabelTemplate() || !ctx.multiple()) && ctx.selectedItems.length > 0 ? 3 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.multiple() && ctx.multiLabelTemplate() && ctx.selectedValues.length > 0 ? 4 : -1);
          \u0275\u0275advance(2);
          \u0275\u0275property("disabled", ctx.disabled())("readOnly", !ctx.searchable() || ctx.itemsList.maxItemsSelected)("value", ctx.searchTerm ?? "");
          \u0275\u0275attribute("aria-activedescendant", ctx.isOpen() ? ctx.itemsList == null ? null : ctx.itemsList.markedItem == null ? null : ctx.itemsList.markedItem.htmlId : null)("aria-controls", ctx.isOpen() ? ctx.dropdownId : null)("aria-expanded", ctx.isOpen())("aria-label", ctx.ariaLabel())("id", ctx.labelForId())("tabindex", ctx.tabIndex());
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx.loading() ? 8 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.showClear() ? 9 : -1);
          \u0275\u0275advance(3);
          \u0275\u0275conditional(ctx.isOpen() ? 12 : -1);
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx.isOpen() && ctx.showNoItemsFound() ? 14 : -1);
        }
      },
      dependencies: [NgTemplateOutlet, NgItemLabelDirective, NgDropdownPanelComponent],
      styles: ['@charset "UTF-8";.ng-select{position:relative;display:block;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box}.ng-select div,.ng-select input,.ng-select span{-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box}.ng-select [hidden]{display:none}.ng-select.ng-select-searchable .ng-select-container .ng-value-container .ng-input{opacity:1}.ng-select.ng-select-opened .ng-select-container{z-index:1001}.ng-select.ng-select-disabled .ng-select-container .ng-value-container .ng-placeholder,.ng-select.ng-select-disabled .ng-select-container .ng-value-container .ng-value{-webkit-user-select:none;user-select:none;cursor:default}.ng-select.ng-select-disabled .ng-arrow-wrapper{cursor:default}.ng-select.ng-select-filtered .ng-placeholder{display:none}.ng-select .ng-select-container{cursor:default;display:flex;outline:none;overflow:hidden;position:relative;width:100%}.ng-select .ng-select-container .ng-value-container{display:flex;flex:1}.ng-select .ng-select-container .ng-value-container .ng-input{opacity:0}.ng-select .ng-select-container .ng-value-container .ng-input>input{box-sizing:content-box;background:none transparent;border:0 none;box-shadow:none;outline:none;padding:0;cursor:default;width:100%}.ng-select .ng-select-container .ng-value-container .ng-input>input::-ms-clear{display:none}.ng-select .ng-select-container .ng-value-container .ng-input>input[readonly]{-webkit-user-select:unset;user-select:unset;width:0;padding:0}.ng-select.ng-select-single.ng-select-filtered .ng-select-container .ng-value-container .ng-value{visibility:hidden}.ng-select.ng-select-single .ng-select-container .ng-value-container,.ng-select.ng-select-single .ng-select-container .ng-value-container .ng-value{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ng-select.ng-select-single .ng-select-container .ng-value-container .ng-value .ng-value-icon{display:none}.ng-select.ng-select-single .ng-select-container .ng-value-container .ng-input{position:absolute;left:0;width:100%}.ng-select.ng-select-multiple.ng-select-disabled>.ng-select-container .ng-value-container .ng-value .ng-value-icon{display:none}.ng-select.ng-select-multiple .ng-select-container .ng-value-container{flex-wrap:wrap}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-placeholder{position:absolute}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-value{white-space:nowrap}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-value.ng-value-disabled .ng-value-icon{display:none}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-value .ng-value-icon{cursor:pointer}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-input{flex:1;z-index:2}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-placeholder{z-index:1}.ng-select .ng-clear-wrapper{cursor:pointer;position:relative;width:17px;-webkit-user-select:none;user-select:none}.ng-select .ng-clear-wrapper .ng-clear{display:inline-block;font-size:18px;line-height:1;pointer-events:none}.ng-select .ng-spinner-loader{border-radius:50%;width:17px;height:17px;margin-right:5px;font-size:10px;position:relative;text-indent:-9999em;border-top:2px solid rgba(66,66,66,.2);border-right:2px solid rgba(66,66,66,.2);border-bottom:2px solid rgba(66,66,66,.2);border-left:2px solid #424242;transform:translateZ(0);animation:load8 .8s infinite linear}.ng-select .ng-spinner-loader:after{border-radius:50%;width:17px;height:17px}@-webkit-keyframes load8{0%{-webkit-transform:rotate(0deg);transform:rotate(0)}to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes load8{0%{-webkit-transform:rotate(0deg);transform:rotate(0)}to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.ng-select .ng-arrow-wrapper{cursor:pointer;position:relative;text-align:center;-webkit-user-select:none;user-select:none}.ng-select .ng-arrow-wrapper .ng-arrow{pointer-events:none;display:inline-block;height:0;width:0;position:relative}.ng-dropdown-panel{box-sizing:border-box;position:absolute;opacity:0;width:100%;z-index:1050;-webkit-overflow-scrolling:touch}.ng-dropdown-panel .ng-dropdown-panel-items{display:block;height:auto;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box;max-height:240px;overflow-y:auto}.ng-dropdown-panel .ng-dropdown-panel-items .ng-optgroup{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option{box-sizing:border-box;cursor:pointer;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option .ng-option-label:empty:before{content:"\\200b"}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option .highlighted{font-weight:700;text-decoration:underline}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option.disabled{cursor:default}.ng-dropdown-panel .scroll-host{overflow:hidden;overflow-y:auto;position:relative;display:block;-webkit-overflow-scrolling:touch}.ng-dropdown-panel .scrollable-content{top:0;left:0;width:100%;height:100%;position:absolute}.ng-dropdown-panel .total-padding{width:1px;opacity:0}.ng-visually-hidden{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);border:0;white-space:nowrap}\n'],
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgSelectComponent, [{
    type: Component,
    args: [{
      selector: "ng-select",
      exportAs: "ngSelect",
      providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => NgSelectComponent),
        multi: true
      }, NgDropdownPanelService],
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      imports: [NgTemplateOutlet, NgItemLabelDirective, NgDropdownPanelComponent],
      host: {
        "[class.ng-select]": "true",
        "[class.ng-select-single]": "!multiple()",
        "[class.ng-select-typeahead]": "typeahead()",
        "[class.ng-select-multiple]": "multiple()",
        "[class.ng-select-taggable]": "addTag()",
        "[class.ng-select-searchable]": "searchable()",
        "[class.ng-select-clearable]": "clearable()",
        "[class.ng-select-opened]": "isOpen()",
        "[class.ng-select-filtered]": "filtered",
        "[class.ng-select-disabled]": "disabled()"
      },
      template: `<div
	(mousedown)="handleMousedown($event)"
	[class.ng-appearance-outline]="appearance() === 'outline'"
	[class.ng-has-value]="hasValue"
	class="ng-select-container">
	<div class="ng-value-container">
		@if ((selectedItems.length === 0 && !searchTerm) || (fixedPlaceholder() ?? config.fixedPlaceholder)) {
			<ng-template #defaultPlaceholderTemplate>
				<div class="ng-placeholder">{{ placeholder() ?? config.placeholder }}</div>
			</ng-template>
			<ng-template [ngTemplateOutlet]="placeholderTemplate() || defaultPlaceholderTemplate"> </ng-template>
		}

		@if ((!multiLabelTemplate() || !multiple()) && selectedItems.length > 0) {
			@for (item of selectedItems; track trackByOption($index, item)) {
				<div [class.ng-value-disabled]="item.disabled" class="ng-value">
					<ng-template #defaultLabelTemplate>
						<span class="ng-value-icon left" (click)="unselect(item)" aria-hidden="true">\xD7</span>
						<span class="ng-value-label" [ngItemLabel]="item.label" [escape]="escapeHTML"></span>
					</ng-template>
					<ng-template
						[ngTemplateOutlet]="labelTemplate() || defaultLabelTemplate"
						[ngTemplateOutletContext]="{ item: item.value, clear: clearItem, label: item.label }">
					</ng-template>
				</div>
			}
		}

		@if (multiple() && multiLabelTemplate() && selectedValues.length > 0) {
			<ng-template [ngTemplateOutlet]="multiLabelTemplate()" [ngTemplateOutletContext]="{ items: selectedValues, clear: clearItem }">
			</ng-template>
		}

		<div class="ng-input">
			<input
				#searchInput
				(blur)="onInputBlur($event)"
				(change)="$event.stopPropagation()"
				(compositionend)="onCompositionEnd(searchInput.value)"
				(compositionstart)="onCompositionStart()"
				(focus)="onInputFocus($event)"
				(input)="filter(searchInput.value)"
				[attr.aria-activedescendant]="isOpen() ? itemsList?.markedItem?.htmlId : null"
				[attr.aria-controls]="isOpen() ? dropdownId : null"
				[attr.aria-expanded]="isOpen()"
				[attr.aria-label]="ariaLabel()"
				[attr.id]="labelForId()"
				[attr.tabindex]="tabIndex()"
				[disabled]="disabled()"
				[readOnly]="!searchable() || itemsList.maxItemsSelected"
				[value]="searchTerm ?? ''"
				aria-autocomplete="list"
				role="combobox" />
		</div>
	</div>

	@if (loading()) {
		<ng-template #defaultLoadingSpinnerTemplate>
			<div class="ng-spinner-loader"></div>
		</ng-template>
		<ng-template [ngTemplateOutlet]="loadingSpinnerTemplate() || defaultLoadingSpinnerTemplate"></ng-template>
	}

	@if (showClear()) {
		@if (clearButtonTemplate()) {
			<ng-container [ngTemplateOutlet]="clearButtonTemplate()"></ng-container>
		} @else {
			<span
				class="ng-clear-wrapper"
				role="button"
				tabindex="0"
				[attr.tabindex]="tabFocusOnClear() ? 0 : -1"
				title="{{ clearAllText() || config.clearAllText }}"
				#clearButton
				(click)="handleClearClick($event)">
				<span class="ng-clear" aria-hidden="true">\xD7</span>
			</span>
		}
	}

	<span class="ng-arrow-wrapper">
		<span class="ng-arrow"></span>
	</span>
</div>

@if (isOpen()) {
	@let appendToValue = appendTo() || config.appendTo;
	<ng-dropdown-panel
		class="ng-dropdown-panel"
		[virtualScroll]="virtualScroll() ?? !config.disableVirtualScroll ?? false"
		[bufferAmount]="bufferAmount()"
		[appendTo]="appendToValue"
		[position]="dropdownPosition()"
		[outsideClickEvent]="outsideClickEvent()"
		[headerTemplate]="headerTemplate()"
		[footerTemplate]="footerTemplate()"
		[filterValue]="searchTerm"
		[items]="itemsList.filteredItems"
		[showAddTag]="showAddTag"
		[markedItem]="itemsList.markedItem"
		(update)="viewPortItems = $event"
		(scroll)="scroll.emit($event)"
		(scrollToEnd)="scrollToEnd.emit($event)"
		(outsideClick)="close()"
		[class.ng-select-multiple]="multiple()"
		[class]="appendToValue ? (ngClass() ? ngClass() : classes) : null"
		[id]="dropdownId"
		[ariaLabelDropdown]="ariaLabelDropdown()">
		<ng-container>
			@for (item of viewPortItems; track trackByOption($index, item)) {
				<!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus, @angular-eslint/template/mouse-events-have-key-events -->
				<div
					class="ng-option"
					[attr.role]="item.children ? 'group' : 'option'"
					(click)="toggleItem(item)"
					(mouseover)="onItemHover(item)"
					[class.ng-option-disabled]="item.disabled"
					[class.ng-option-selected]="item.selected"
					[class.ng-optgroup]="item.children"
					[class.ng-option]="!item.children"
					[class.ng-option-child]="!!item.parent"
					[class.ng-option-marked]="item === itemsList.markedItem"
					[attr.aria-selected]="item.selected"
					[attr.id]="item?.htmlId"
					[attr.aria-setsize]="itemsList.filteredItems.length"
					[attr.aria-posinset]="item.index + 1">
					<ng-template #defaultOptionTemplate>
						<span class="ng-option-label" [ngItemLabel]="item.label" [escape]="escapeHTML"></span>
					</ng-template>
					<ng-template
						[ngTemplateOutlet]="
							item.children ? optgroupTemplate() || defaultOptionTemplate : optionTemplate() || defaultOptionTemplate
						"
						[ngTemplateOutletContext]="{ item: item.value, item$: item, index: item.index, searchTerm: searchTerm }">
					</ng-template>
				</div>
			}
			@if (showAddTag) {
				<!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus, @angular-eslint/template/mouse-events-have-key-events -->
				<div
					class="ng-option"
					[class.ng-option-marked]="!itemsList.markedItem"
					(mouseover)="itemsList.unmarkItem()"
					role="option"
					[attr.aria-selected]="false"
					(click)="selectTag()">
					<ng-template #defaultTagTemplate>
						<span
							><span class="ng-tag-label">{{ addTagText() || config.addTagText }}</span
							>"{{ searchTerm }}"</span
						>
					</ng-template>
					<ng-template
						[ngTemplateOutlet]="tagTemplate() || defaultTagTemplate"
						[ngTemplateOutletContext]="{ searchTerm: searchTerm }">
					</ng-template>
				</div>
			}
		</ng-container>
		@if (showNoItemsFound()) {
			<ng-template #defaultNotFoundTemplate>
				<div class="ng-option ng-option-disabled">{{ notFoundText() ?? config.notFoundText }}</div>
			</ng-template>
			<ng-template
				[ngTemplateOutlet]="notFoundTemplate() || defaultNotFoundTemplate"
				[ngTemplateOutletContext]="{ searchTerm: searchTerm }">
			</ng-template>
		}
		@if (showTypeToSearch()) {
			<ng-template #defaultTypeToSearchTemplate>
				<div class="ng-option ng-option-disabled">{{ typeToSearchText() || config.typeToSearchText }}</div>
			</ng-template>
			<ng-template [ngTemplateOutlet]="typeToSearchTemplate() || defaultTypeToSearchTemplate"></ng-template>
		}
		@if (loading() && itemsList.filteredItems.length === 0) {
			<ng-template #defaultLoadingTextTemplate>
				<div class="ng-option ng-option-disabled">{{ loadingText() || config.loadingText }}</div>
			</ng-template>
			<ng-template
				[ngTemplateOutlet]="loadingTextTemplate() || defaultLoadingTextTemplate"
				[ngTemplateOutletContext]="{ searchTerm: searchTerm }">
			</ng-template>
		}
	</ng-dropdown-panel>
}

<!-- Always present aria-live region -->
<div aria-atomic="true" aria-live="polite" class="ng-visually-hidden" role="status">
	@if (isOpen() && showNoItemsFound()) {
		{{ notFoundText() ?? config.notFoundText }}
	}
</div>
`,
      styles: ['@charset "UTF-8";.ng-select{position:relative;display:block;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box}.ng-select div,.ng-select input,.ng-select span{-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box}.ng-select [hidden]{display:none}.ng-select.ng-select-searchable .ng-select-container .ng-value-container .ng-input{opacity:1}.ng-select.ng-select-opened .ng-select-container{z-index:1001}.ng-select.ng-select-disabled .ng-select-container .ng-value-container .ng-placeholder,.ng-select.ng-select-disabled .ng-select-container .ng-value-container .ng-value{-webkit-user-select:none;user-select:none;cursor:default}.ng-select.ng-select-disabled .ng-arrow-wrapper{cursor:default}.ng-select.ng-select-filtered .ng-placeholder{display:none}.ng-select .ng-select-container{cursor:default;display:flex;outline:none;overflow:hidden;position:relative;width:100%}.ng-select .ng-select-container .ng-value-container{display:flex;flex:1}.ng-select .ng-select-container .ng-value-container .ng-input{opacity:0}.ng-select .ng-select-container .ng-value-container .ng-input>input{box-sizing:content-box;background:none transparent;border:0 none;box-shadow:none;outline:none;padding:0;cursor:default;width:100%}.ng-select .ng-select-container .ng-value-container .ng-input>input::-ms-clear{display:none}.ng-select .ng-select-container .ng-value-container .ng-input>input[readonly]{-webkit-user-select:unset;user-select:unset;width:0;padding:0}.ng-select.ng-select-single.ng-select-filtered .ng-select-container .ng-value-container .ng-value{visibility:hidden}.ng-select.ng-select-single .ng-select-container .ng-value-container,.ng-select.ng-select-single .ng-select-container .ng-value-container .ng-value{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ng-select.ng-select-single .ng-select-container .ng-value-container .ng-value .ng-value-icon{display:none}.ng-select.ng-select-single .ng-select-container .ng-value-container .ng-input{position:absolute;left:0;width:100%}.ng-select.ng-select-multiple.ng-select-disabled>.ng-select-container .ng-value-container .ng-value .ng-value-icon{display:none}.ng-select.ng-select-multiple .ng-select-container .ng-value-container{flex-wrap:wrap}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-placeholder{position:absolute}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-value{white-space:nowrap}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-value.ng-value-disabled .ng-value-icon{display:none}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-value .ng-value-icon{cursor:pointer}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-input{flex:1;z-index:2}.ng-select.ng-select-multiple .ng-select-container .ng-value-container .ng-placeholder{z-index:1}.ng-select .ng-clear-wrapper{cursor:pointer;position:relative;width:17px;-webkit-user-select:none;user-select:none}.ng-select .ng-clear-wrapper .ng-clear{display:inline-block;font-size:18px;line-height:1;pointer-events:none}.ng-select .ng-spinner-loader{border-radius:50%;width:17px;height:17px;margin-right:5px;font-size:10px;position:relative;text-indent:-9999em;border-top:2px solid rgba(66,66,66,.2);border-right:2px solid rgba(66,66,66,.2);border-bottom:2px solid rgba(66,66,66,.2);border-left:2px solid #424242;transform:translateZ(0);animation:load8 .8s infinite linear}.ng-select .ng-spinner-loader:after{border-radius:50%;width:17px;height:17px}@-webkit-keyframes load8{0%{-webkit-transform:rotate(0deg);transform:rotate(0)}to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes load8{0%{-webkit-transform:rotate(0deg);transform:rotate(0)}to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}.ng-select .ng-arrow-wrapper{cursor:pointer;position:relative;text-align:center;-webkit-user-select:none;user-select:none}.ng-select .ng-arrow-wrapper .ng-arrow{pointer-events:none;display:inline-block;height:0;width:0;position:relative}.ng-dropdown-panel{box-sizing:border-box;position:absolute;opacity:0;width:100%;z-index:1050;-webkit-overflow-scrolling:touch}.ng-dropdown-panel .ng-dropdown-panel-items{display:block;height:auto;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box;max-height:240px;overflow-y:auto}.ng-dropdown-panel .ng-dropdown-panel-items .ng-optgroup{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option{box-sizing:border-box;cursor:pointer;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option .ng-option-label:empty:before{content:"\\200b"}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option .highlighted{font-weight:700;text-decoration:underline}.ng-dropdown-panel .ng-dropdown-panel-items .ng-option.disabled{cursor:default}.ng-dropdown-panel .scroll-host{overflow:hidden;overflow-y:auto;position:relative;display:block;-webkit-overflow-scrolling:touch}.ng-dropdown-panel .scrollable-content{top:0;left:0;width:100%;height:100%;position:absolute}.ng-dropdown-panel .total-padding{width:1px;opacity:0}.ng-visually-hidden{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);border:0;white-space:nowrap}\n']
    }]
  }], () => [], {
    ariaLabelDropdown: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaLabelDropdown",
        required: false
      }]
    }],
    ariaLabel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaLabel",
        required: false
      }]
    }],
    markFirst: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "markFirst",
        required: false
      }]
    }],
    placeholder: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "placeholder",
        required: false
      }]
    }],
    fixedPlaceholder: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "fixedPlaceholder",
        required: false
      }]
    }],
    notFoundText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "notFoundText",
        required: false
      }]
    }],
    typeToSearchText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "typeToSearchText",
        required: false
      }]
    }],
    preventToggleOnRightClick: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "preventToggleOnRightClick",
        required: false
      }]
    }],
    addTagText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "addTagText",
        required: false
      }]
    }],
    loadingText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "loadingText",
        required: false
      }]
    }],
    clearAllText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "clearAllText",
        required: false
      }]
    }],
    dropdownPosition: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dropdownPosition",
        required: false
      }]
    }],
    appendTo: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "appendTo",
        required: false
      }]
    }],
    outsideClickEvent: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "outsideClickEvent",
        required: false
      }]
    }],
    loading: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "loading",
        required: false
      }]
    }],
    closeOnSelect: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "closeOnSelect",
        required: false
      }]
    }],
    hideSelected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "hideSelected",
        required: false
      }]
    }],
    selectOnTab: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectOnTab",
        required: false
      }]
    }],
    openOnEnter: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "openOnEnter",
        required: false
      }]
    }],
    maxSelectedItems: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maxSelectedItems",
        required: false
      }]
    }],
    groupBy: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupBy",
        required: false
      }]
    }],
    groupValue: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupValue",
        required: false
      }]
    }],
    bufferAmount: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "bufferAmount",
        required: false
      }]
    }],
    virtualScroll: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "virtualScroll",
        required: false
      }]
    }],
    selectableGroup: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectableGroup",
        required: false
      }]
    }],
    tabFocusOnClearButton: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabFocusOnClearButton",
        required: false
      }]
    }],
    selectableGroupAsModel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectableGroupAsModel",
        required: false
      }]
    }],
    searchFn: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "searchFn",
        required: false
      }]
    }],
    trackByFn: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "trackByFn",
        required: false
      }]
    }],
    clearOnBackspace: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "clearOnBackspace",
        required: false
      }]
    }],
    labelForId: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "labelForId",
        required: false
      }]
    }],
    inputAttrs: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "inputAttrs",
        required: false
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tabIndex",
        required: false
      }]
    }],
    readonly: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "readonly",
        required: false
      }]
    }],
    searchWhileComposing: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "searchWhileComposing",
        required: false
      }]
    }],
    minTermLength: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "minTermLength",
        required: false
      }]
    }],
    editableSearchTerm: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "editableSearchTerm",
        required: false
      }]
    }],
    ngClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ngClass",
        required: false
      }]
    }],
    typeahead: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "typeahead",
        required: false
      }]
    }],
    multiple: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "multiple",
        required: false
      }]
    }],
    addTag: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "addTag",
        required: false
      }]
    }],
    searchable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "searchable",
        required: false
      }]
    }],
    clearable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "clearable",
        required: false
      }]
    }],
    deselectOnClick: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "deselectOnClick",
        required: false
      }]
    }],
    clearSearchOnAdd: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "clearSearchOnAdd",
        required: false
      }]
    }],
    compareWith: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "compareWith",
        required: false
      }]
    }],
    keyDownFn: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "keyDownFn",
        required: false
      }]
    }],
    bindLabel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "bindLabel",
        required: false
      }]
    }, {
      type: Output,
      args: ["bindLabelChange"]
    }],
    bindValue: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "bindValue",
        required: false
      }]
    }, {
      type: Output,
      args: ["bindValueChange"]
    }],
    appearance: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "appearance",
        required: false
      }]
    }, {
      type: Output,
      args: ["appearanceChange"]
    }],
    isOpen: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "isOpen",
        required: false
      }]
    }, {
      type: Output,
      args: ["isOpenChange"]
    }],
    items: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "items",
        required: false
      }]
    }, {
      type: Output,
      args: ["itemsChange"]
    }],
    blurEvent: [{
      type: Output,
      args: ["blur"]
    }],
    focusEvent: [{
      type: Output,
      args: ["focus"]
    }],
    changeEvent: [{
      type: Output,
      args: ["change"]
    }],
    openEvent: [{
      type: Output,
      args: ["open"]
    }],
    closeEvent: [{
      type: Output,
      args: ["close"]
    }],
    searchEvent: [{
      type: Output,
      args: ["search"]
    }],
    clearEvent: [{
      type: Output,
      args: ["clear"]
    }],
    addEvent: [{
      type: Output,
      args: ["add"]
    }],
    removeEvent: [{
      type: Output,
      args: ["remove"]
    }],
    scroll: [{
      type: Output,
      args: ["scroll"]
    }],
    scrollToEnd: [{
      type: Output,
      args: ["scrollToEnd"]
    }],
    optionTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgOptionTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    optgroupTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgOptgroupTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    labelTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgLabelTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    multiLabelTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgMultiLabelTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    headerTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgHeaderTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    footerTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgFooterTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    notFoundTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgNotFoundTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    placeholderTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgPlaceholderTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    typeToSearchTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgTypeToSearchTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    loadingTextTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgLoadingTextTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    tagTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgTagTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    loadingSpinnerTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgLoadingSpinnerTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    clearButtonTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => NgClearButtonTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    ngOptions: [{
      type: ContentChildren,
      args: [forwardRef(() => NgOptionComponent), __spreadProps(__spreadValues({}, {
        descendants: true
      }), {
        isSignal: true
      })]
    }],
    dropdownPanel: [{
      type: ViewChild,
      args: [forwardRef(() => NgDropdownPanelComponent), {
        isSignal: true
      }]
    }],
    searchInput: [{
      type: ViewChild,
      args: ["searchInput", {
        isSignal: true
      }]
    }],
    clearButton: [{
      type: ViewChild,
      args: ["clearButton", {
        isSignal: true
      }]
    }],
    handleKeyDown: [{
      type: HostListener,
      args: ["keydown", ["$event"]]
    }]
  });
})();
var NgSelectModule = class _NgSelectModule {
  static {
    this.\u0275fac = function NgSelectModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgSelectModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
      type: _NgSelectModule,
      imports: [NgDropdownPanelComponent, NgOptionComponent, NgSelectComponent, NgOptgroupTemplateDirective, NgOptionTemplateDirective, NgLabelTemplateDirective, NgMultiLabelTemplateDirective, NgHeaderTemplateDirective, NgFooterTemplateDirective, NgPlaceholderTemplateDirective, NgClearButtonTemplateDirective, NgNotFoundTemplateDirective, NgTypeToSearchTemplateDirective, NgLoadingTextTemplateDirective, NgTagTemplateDirective, NgLoadingSpinnerTemplateDirective, NgItemLabelDirective],
      exports: [NgSelectComponent, NgOptionComponent, NgOptgroupTemplateDirective, NgOptionTemplateDirective, NgLabelTemplateDirective, NgMultiLabelTemplateDirective, NgHeaderTemplateDirective, NgFooterTemplateDirective, NgPlaceholderTemplateDirective, NgNotFoundTemplateDirective, NgTypeToSearchTemplateDirective, NgLoadingTextTemplateDirective, NgTagTemplateDirective, NgLoadingSpinnerTemplateDirective, NgClearButtonTemplateDirective]
    });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
      providers: provideNgSelect()
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgSelectModule, [{
    type: NgModule,
    args: [{
      imports: [NgDropdownPanelComponent, NgOptionComponent, NgSelectComponent, NgOptgroupTemplateDirective, NgOptionTemplateDirective, NgLabelTemplateDirective, NgMultiLabelTemplateDirective, NgHeaderTemplateDirective, NgFooterTemplateDirective, NgPlaceholderTemplateDirective, NgClearButtonTemplateDirective, NgNotFoundTemplateDirective, NgTypeToSearchTemplateDirective, NgLoadingTextTemplateDirective, NgTagTemplateDirective, NgLoadingSpinnerTemplateDirective, NgItemLabelDirective],
      exports: [NgSelectComponent, NgOptionComponent, NgOptgroupTemplateDirective, NgOptionTemplateDirective, NgLabelTemplateDirective, NgMultiLabelTemplateDirective, NgHeaderTemplateDirective, NgFooterTemplateDirective, NgPlaceholderTemplateDirective, NgNotFoundTemplateDirective, NgTypeToSearchTemplateDirective, NgLoadingTextTemplateDirective, NgTagTemplateDirective, NgLoadingSpinnerTemplateDirective, NgClearButtonTemplateDirective],
      providers: provideNgSelect()
    }]
  }], null, null);
})();
function provideNgSelect() {
  return [{
    provide: SELECTION_MODEL_FACTORY,
    useValue: DefaultSelectionModelFactory
  }];
}

// src/app/models/user-edit.model.ts
var UserEdit = class extends User {
  currentPassword;
  newPassword;
  confirmPassword;
  constructor(currentPassword, newPassword, confirmPassword) {
    super();
    this.currentPassword = currentPassword;
    this.newPassword = newPassword;
    this.confirmPassword = confirmPassword;
  }
};

// src/app/models/role.model.ts
var Role = class {
  name;
  description;
  permissions;
  constructor(name = "", description = "", permissions = []) {
    this.name = name;
    this.description = description;
    this.permissions = permissions;
  }
  id = "";
  usersCount = 0;
};

// src/app/directives/autofocus.directive.ts
var AutofocusDirective = class _AutofocusDirective {
  elementRef = inject(ElementRef);
  ngOnInit() {
    setTimeout(() => this.elementRef.nativeElement.focus(), 500);
  }
  static \u0275fac = function AutofocusDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AutofocusDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _AutofocusDirective, selectors: [["", "appAutofocus", ""]] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AutofocusDirective, [{
    type: Directive,
    args: [{
      selector: "[appAutofocus]",
      standalone: true
    }]
  }], null, null);
})();

// src/app/directives/equal-validator.directive.ts
var EqualValidator = class _EqualValidator {
  validateEqual = inject(new HostAttributeToken("appValidateEqual"));
  reverse = inject(new HostAttributeToken("reverse"), { optional: true });
  validate(control) {
    const other = control.root.get(this.validateEqual);
    if (!other) {
      return null;
    }
    return this.reverse === "true" ? this.validateReverse(control, other) : this.validateNoReverse(control, other);
  }
  validateNoReverse(control, other) {
    return other.value === control.value ? null : { validateEqual: true };
  }
  validateReverse(control, other) {
    if (control.value === other.value) {
      if (other.errors) {
        delete other.errors["validateEqual"];
        if (Object.keys(other.errors).length === 0) {
          other.setErrors(null);
        }
      }
    } else {
      other.setErrors({ validateEqual: true });
    }
    return null;
  }
  static \u0275fac = function EqualValidator_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EqualValidator)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _EqualValidator, selectors: [["", "appValidateEqual", "", "formControlName", ""], ["", "appValidateEqual", "", "formControl", ""], ["", "appValidateEqual", "", "ngModel", ""]], features: [\u0275\u0275ProvidersFeature([
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => _EqualValidator), multi: true }
  ])] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EqualValidator, [{
    type: Directive,
    args: [{
      selector: "[appValidateEqual][formControlName],[appValidateEqual][formControl],[appValidateEqual][ngModel]",
      providers: [
        { provide: NG_VALIDATORS, useExisting: forwardRef(() => EqualValidator), multi: true }
      ],
      standalone: true
    }]
  }], null, null);
})();

// src/app/components/controls/user-info.component.ts
var _c03 = ["f"];
var _c13 = ["userName"];
var _c22 = ["userPassword"];
var _c32 = ["email"];
var _c42 = ["currentPassword"];
var _c52 = ["newPassword"];
var _c62 = ["confirmPassword"];
var _c72 = ["roles"];
var _c82 = (a0, a1) => ({ "is-valid": a0, "is-invalid": a1 });
function UserInfoComponent_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_6_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.jobTitle, $event) || (ctx_r2.userEdit.jobTitle = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance();
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("jobTitle-", ctx_r2.uniqueId));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.jobTitle);
  }
}
function UserInfoComponent_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.user.jobTitle);
  }
}
function UserInfoComponent_Conditional_1_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.UserNameRequired"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "input", 18, 1);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_15_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.userName, $event) || (ctx_r2.userEdit.userName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, UserInfoComponent_Conditional_1_Conditional_15_Conditional_3_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const userName_r6 = \u0275\u0275reference(2);
    \u0275\u0275nextContext();
    const f_r2 = \u0275\u0275reference(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance();
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("userName-", ctx_r2.uniqueId));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(10, _c82, f_r2.submitted && userName_r6.valid, f_r2.submitted && !userName_r6.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.userName);
    \u0275\u0275attribute("autocomplete", ctx_r2.isGeneralEditor ? "new-password" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showValidationErrors && f_r2.submitted && !userName_r6.valid ? 3 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.user.userName);
  }
}
function UserInfoComponent_Conditional_1_Conditional_17_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.CurrentPasswordRequired"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 13);
    \u0275\u0275element(2, "hr", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 10)(4, "label", 21);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 22)(8, "input", 23, 2);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_17_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.currentPassword, $event) || (ctx_r2.userEdit.currentPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "small", 24);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, UserInfoComponent_Conditional_1_Conditional_17_Conditional_13_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const userPassword_r8 = \u0275\u0275reference(9);
    \u0275\u0275nextContext();
    const f_r2 = \u0275\u0275reference(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("for", \u0275\u0275interpolate1("userPassword-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 10, "users.editor.Password"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("userPassword-", ctx_r2.uniqueId));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(14, _c82, f_r2.submitted && userPassword_r8.valid, f_r2.submitted && !userPassword_r8.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.currentPassword);
    \u0275\u0275attribute("autocomplete", ctx_r2.isGeneralEditor ? "new-password" : null);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 12, "users.editor.PasswordHint"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showValidationErrors && f_r2.submitted && !userPassword_r8.valid ? 13 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_25_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.EmailRequired"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_25_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.InvalidEmail"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "input", 25, 3);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_25_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.email, $event) || (ctx_r2.userEdit.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, UserInfoComponent_Conditional_1_Conditional_25_Conditional_3_Template, 3, 3, "span", 19)(4, UserInfoComponent_Conditional_1_Conditional_25_Conditional_4_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const email_r10 = \u0275\u0275reference(2);
    \u0275\u0275nextContext();
    const f_r2 = \u0275\u0275reference(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance();
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("email-", ctx_r2.uniqueId));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(9, _c82, f_r2.submitted && email_r10.valid, f_r2.submitted && !email_r10.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.email);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showValidationErrors && f_r2.submitted && (email_r10.errors == null ? null : email_r10.errors["required"]) ? 3 : ctx_r2.showValidationErrors && f_r2.submitted && (email_r10.errors == null ? null : email_r10.errors["pattern"]) ? 4 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.user.email);
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "button", 26);
    \u0275\u0275listener("click", function UserInfoComponent_Conditional_1_Conditional_27_Conditional_7_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.changePassword());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "users.editor.ChangePassword"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.CurrentPasswordRequired"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "label", 28);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 29)(5, "input", 32, 6);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_2_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.currentPassword, $event) || (ctx_r2.userEdit.currentPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_2_Conditional_7_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const currentPassword_r14 = \u0275\u0275reference(6);
    \u0275\u0275nextContext(3);
    const f_r2 = \u0275\u0275reference(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("for", \u0275\u0275interpolate1("currentPassword-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 9, "users.editor.CurrentPassword"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("currentPassword-", ctx_r2.uniqueId));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(11, _c82, f_r2.submitted && currentPassword_r14.valid, f_r2.submitted && !currentPassword_r14.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.currentPassword);
    \u0275\u0275attribute("autocomplete", ctx_r2.isGeneralEditor ? "new-password" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showValidationErrors && f_r2.submitted && !currentPassword_r14.valid ? 7 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 13);
    \u0275\u0275element(2, "hr", 20);
    \u0275\u0275elementEnd()();
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.NewPasswordRequired"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.ConfirmationPasswordRequired"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.PasswordMismatch"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 27);
    \u0275\u0275conditionalCreate(2, UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_2_Template, 8, 14, "div", 10);
    \u0275\u0275conditionalCreate(3, UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_3_Template, 3, 0, "div", 10);
    \u0275\u0275elementStart(4, "div", 10)(5, "label", 28);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 29)(9, "input", 30, 4);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.newPassword, $event) || (ctx_r2.userEdit.newPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_11_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 10)(13, "div", 13);
    \u0275\u0275element(14, "hr", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 10)(16, "label", 28);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 29)(20, "input", 31, 5);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.confirmPassword, $event) || (ctx_r2.userEdit.confirmPassword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(22, UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_22_Template, 3, 3, "span", 19)(23, UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Conditional_23_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const newPassword_r15 = \u0275\u0275reference(10);
    const confirmPassword_r16 = \u0275\u0275reference(21);
    \u0275\u0275nextContext(2);
    const f_r2 = \u0275\u0275reference(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditingSelf ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.isNewUser ? 3 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("for", \u0275\u0275interpolate1("newPassword-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 20, "users.editor.NewPassword"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("newPassword-", ctx_r2.uniqueId));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(24, _c82, f_r2.submitted && newPassword_r15.valid, f_r2.submitted && !newPassword_r15.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.newPassword);
    \u0275\u0275attribute("autocomplete", ctx_r2.isGeneralEditor ? "new-password" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showValidationErrors && f_r2.submitted && !newPassword_r15.valid ? 11 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("for", \u0275\u0275interpolate1("confirmPassword-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 22, "users.editor.ConfirmPassword"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("confirmPassword-", ctx_r2.uniqueId));
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(27, _c82, f_r2.submitted && confirmPassword_r16.valid, f_r2.submitted && !confirmPassword_r16.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.confirmPassword);
    \u0275\u0275attribute("autocomplete", ctx_r2.isGeneralEditor ? "new-password" : null);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.showValidationErrors && f_r2.submitted && (confirmPassword_r16.errors == null ? null : confirmPassword_r16.errors["required"]) ? 22 : ctx_r2.showValidationErrors && f_r2.submitted && (confirmPassword_r16.errors == null ? null : confirmPassword_r16.errors["validateEqual"]) ? 23 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 13);
    \u0275\u0275element(2, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 10)(4, "label", 21);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, UserInfoComponent_Conditional_1_Conditional_27_Conditional_7_Template, 4, 3, "div", 22)(8, UserInfoComponent_Conditional_1_Conditional_27_Conditional_8_Template, 24, 30, "div", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("info-separator", !ctx_r2.isEditMode)("edit-separator", ctx_r2.isEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275property("for", \u0275\u0275interpolate1("newPassword-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 8, "users.editor.Password"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.isChangePassword && !ctx_r2.isNewUser ? 7 : 8);
  }
}
function UserInfoComponent_Conditional_1_Conditional_28_Conditional_7_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "\n                  ");
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, "\n                    ");
    \u0275\u0275elementStart(3, "span", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, "\n                  ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, "\n                ");
  }
  if (rf & 2) {
    let tmp_14_0;
    const role_r17 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275property("title", \u0275\u0275interpolate((tmp_14_0 = ctx_r2.getRoleByName(role_r17)) == null ? null : tmp_14_0.description));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(role_r17);
  }
}
function UserInfoComponent_Conditional_1_Conditional_28_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 17);
    \u0275\u0275text(2, "\n                ");
    \u0275\u0275repeaterCreate(3, UserInfoComponent_Conditional_1_Conditional_28_Conditional_7_For_4_Template, 7, 3, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.user.roles);
  }
}
function UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 40);
    \u0275\u0275listener("click", function UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_ng_template_3_Template_span_click_2_listener() {
      const ctx_r19 = \u0275\u0275restoreView(_r19);
      const item_r21 = ctx_r19.item;
      const clear_r22 = ctx_r19.clear;
      return \u0275\u0275resetView(clear_r22(item_r21));
    });
    \u0275\u0275text(3, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r21 = ctx.item;
    \u0275\u0275property("title", \u0275\u0275interpolate(item_r21.description));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r21.name);
  }
}
function UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "i", 41);
  }
  if (rf & 2) {
    const item_r23 = ctx.item;
    \u0275\u0275property("title", \u0275\u0275interpolate(item_r23.description));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r23.name);
  }
}
function UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "users.editor.RoleRequired"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "ng-select", 37, 7);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_Template_ng_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.roles, $event) || (ctx_r2.userEdit.roles = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(3, UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_ng_template_3_Template, 4, 3, "ng-template", 38)(4, UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_ng_template_4_Template, 3, 3, "ng-template", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_Conditional_5_Template, 3, 3, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const roles_r24 = \u0275\u0275reference(2);
    \u0275\u0275nextContext(2);
    const f_r2 = \u0275\u0275reference(1);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(10, _c82, f_r2.submitted && roles_r24.valid, f_r2.submitted && !roles_r24.valid));
    \u0275\u0275advance();
    \u0275\u0275property("items", ctx_r2.allRoles)("multiple", true)("closeOnSelect", false);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.roles);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r2.showValidationErrors && f_r2.submitted && !roles_r24.valid ? 5 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 13);
    \u0275\u0275element(2, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 10)(4, "label", 33);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, UserInfoComponent_Conditional_1_Conditional_28_Conditional_7_Template, 5, 4, "div", 12);
    \u0275\u0275conditionalCreate(8, UserInfoComponent_Conditional_1_Conditional_28_Conditional_8_Template, 6, 13, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("info-separator", !ctx_r2.isEditMode)("edit-separator", ctx_r2.isEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("col-lg-3", ctx_r2.isViewOnly())("col-lg-2", !ctx_r2.isViewOnly());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 11, "users.editor.Roles"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.isEditMode ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isEditMode && ctx_r2.canAssignRoles ? 8 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_36_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.fullName, $event) || (ctx_r2.userEdit.fullName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance();
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("fullName-", ctx_r2.uniqueId));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.fullName);
  }
}
function UserInfoComponent_Conditional_1_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.user.fullName);
  }
}
function UserInfoComponent_Conditional_1_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_45_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r26);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.phoneNumber, $event) || (ctx_r2.userEdit.phoneNumber = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance();
    \u0275\u0275attribute("id", \u0275\u0275interpolate1("phoneNumber-", ctx_r2.uniqueId));
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.phoneNumber);
  }
}
function UserInfoComponent_Conditional_1_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("col-lg-9", ctx_r2.isViewOnly())("col-lg-10", !ctx_r2.isViewOnly());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.user.phoneNumber);
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Conditional_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function UserInfoComponent_Conditional_1_Conditional_47_Conditional_5_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.unlockUser());
    });
    \u0275\u0275element(1, "i", 53);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", ctx_r2.isSaving);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "users.editor.Unblock"), " ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 48)(2, "input", 49);
    \u0275\u0275twoWayListener("ngModelChange", function UserInfoComponent_Conditional_1_Conditional_47_Conditional_5_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r27);
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.userEdit.isEnabled, $event) || (ctx_r2.userEdit.isEnabled = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 50);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, UserInfoComponent_Conditional_1_Conditional_47_Conditional_5_Conditional_6_Template, 4, 4, "button", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.userEdit.isEnabled);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, "users.editor.Enabled"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.userEdit.isLockedOut ? 6 : -1);
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275text(0, "\n                ");
    \u0275\u0275elementStart(1, "button", 54);
    \u0275\u0275listener("click", function UserInfoComponent_Conditional_1_Conditional_47_Conditional_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.close());
    });
    \u0275\u0275text(2, "\n                  ");
    \u0275\u0275element(3, "i", 55);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, "\n              ");
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "users.editor.Close"), "\n                ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275text(0, "\n                ");
    \u0275\u0275elementStart(1, "button", 54);
    \u0275\u0275listener("click", function UserInfoComponent_Conditional_1_Conditional_47_Conditional_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.edit());
    });
    \u0275\u0275text(2, "\n                  ");
    \u0275\u0275element(3, "i", 56);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, "\n              ");
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "users.editor.Edit"), "\n                ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Conditional_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "\n                    ");
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "users.editor.Saving"), "\n                  ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Conditional_11_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "\n                    ");
    \u0275\u0275element(1, "i", 61);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "users.editor.Save"), "\n                  ");
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275text(0, "\n                ");
    \u0275\u0275elementStart(1, "button", 57);
    \u0275\u0275listener("click", function UserInfoComponent_Conditional_1_Conditional_47_Conditional_11_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.cancel());
    });
    \u0275\u0275text(2, "\n                  ");
    \u0275\u0275element(3, "i", 58);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, "\n\n                ");
    \u0275\u0275elementStart(7, "button", 59);
    \u0275\u0275text(8, "\n                  ");
    \u0275\u0275conditionalCreate(9, UserInfoComponent_Conditional_1_Conditional_47_Conditional_11_Conditional_9_Template, 4, 3)(10, UserInfoComponent_Conditional_1_Conditional_47_Conditional_11_Conditional_10_Template, 4, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, "\n              ");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.isSaving);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "users.editor.Cancel"), "\n                ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.isSaving);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isSaving ? 9 : 10);
  }
}
function UserInfoComponent_Conditional_1_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 13);
    \u0275\u0275element(2, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "div", 10)(4, "div", 44);
    \u0275\u0275conditionalCreate(5, UserInfoComponent_Conditional_1_Conditional_47_Conditional_5_Template, 7, 5, "div", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 46)(7, "div", 47);
    \u0275\u0275text(8, "\n              ");
    \u0275\u0275conditionalCreate(9, UserInfoComponent_Conditional_1_Conditional_47_Conditional_9_Template, 7, 3);
    \u0275\u0275conditionalCreate(10, UserInfoComponent_Conditional_1_Conditional_47_Conditional_10_Template, 7, 3);
    \u0275\u0275conditionalCreate(11, UserInfoComponent_Conditional_1_Conditional_47_Conditional_11_Template, 12, 6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("last-separator", !ctx_r2.isEditMode)("last-edit-separator", ctx_r2.isEditMode);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.isGeneralEditor && ctx_r2.isEditMode ? 5 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(!ctx_r2.isEditMode && ctx_r2.isGeneralEditor ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.isEditMode && !ctx_r2.isGeneralEditor ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.isEditMode ? 11 : -1);
  }
}
function UserInfoComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 9, 0);
    \u0275\u0275listener("ngSubmit", function UserInfoComponent_Conditional_1_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const f_r2 = \u0275\u0275reference(1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(f_r2.form.valid ? ctx_r2.save() : ctx_r2.showValidationAlerts());
    });
    \u0275\u0275elementStart(2, "div", 10)(3, "label", 11);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, UserInfoComponent_Conditional_1_Conditional_6_Template, 2, 7, "div", 12)(7, UserInfoComponent_Conditional_1_Conditional_7_Template, 3, 5, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 10)(9, "div", 13);
    \u0275\u0275element(10, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 10)(12, "label", 11);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, UserInfoComponent_Conditional_1_Conditional_15_Template, 4, 13, "div", 12)(16, UserInfoComponent_Conditional_1_Conditional_16_Template, 3, 5, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(17, UserInfoComponent_Conditional_1_Conditional_17_Template, 14, 17);
    \u0275\u0275elementStart(18, "div", 10)(19, "div", 13);
    \u0275\u0275element(20, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 10)(22, "label", 11);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(25, UserInfoComponent_Conditional_1_Conditional_25_Template, 5, 12, "div", 12)(26, UserInfoComponent_Conditional_1_Conditional_26_Template, 3, 5, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(27, UserInfoComponent_Conditional_1_Conditional_27_Template, 9, 10);
    \u0275\u0275conditionalCreate(28, UserInfoComponent_Conditional_1_Conditional_28_Template, 9, 13);
    \u0275\u0275elementStart(29, "div", 10)(30, "div", 13);
    \u0275\u0275element(31, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 10)(33, "label", 11);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(36, UserInfoComponent_Conditional_1_Conditional_36_Template, 2, 7, "div", 12)(37, UserInfoComponent_Conditional_1_Conditional_37_Template, 3, 5, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 10)(39, "div", 13);
    \u0275\u0275element(40, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 10)(42, "label", 11);
    \u0275\u0275text(43);
    \u0275\u0275pipe(44, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(45, UserInfoComponent_Conditional_1_Conditional_45_Template, 2, 7, "div", 12)(46, UserInfoComponent_Conditional_1_Conditional_46_Template, 3, 5, "div", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(47, UserInfoComponent_Conditional_1_Conditional_47_Template, 12, 8);
    \u0275\u0275element(48, "div", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("autocomplete", ctx_r2.isGeneralEditor ? "NaN" : null);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("col-lg-3", ctx_r2.isViewOnly())("col-lg-2", !ctx_r2.isViewOnly());
    \u0275\u0275property("for", \u0275\u0275interpolate1("jobTitle-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 61, "users.editor.JobTitle"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditMode ? 6 : 7);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("info-separator", !ctx_r2.isEditMode)("edit-separator", ctx_r2.isEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("col-lg-3", ctx_r2.isViewOnly())("col-lg-2", !ctx_r2.isViewOnly());
    \u0275\u0275property("for", \u0275\u0275interpolate1("userName-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 63, "users.editor.UserName"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditMode ? 15 : 16);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditMode && ctx_r2.isEditingSelf && !ctx_r2.isChangePassword && ctx_r2.user.userName !== ctx_r2.userEdit.userName ? 17 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("info-separator", !ctx_r2.isEditMode)("edit-separator", ctx_r2.isEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("col-lg-3", ctx_r2.isViewOnly())("col-lg-2", !ctx_r2.isViewOnly());
    \u0275\u0275property("for", \u0275\u0275interpolate1("email-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(24, 65, "users.editor.Email"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditMode ? 25 : 26);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditMode ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.isEditMode || ctx_r2.canAssignRoles ? 28 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("info-separator", !ctx_r2.isEditMode)("edit-separator", ctx_r2.isEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("col-lg-3", ctx_r2.isViewOnly())("col-lg-2", !ctx_r2.isViewOnly());
    \u0275\u0275property("for", \u0275\u0275interpolate1("fullName-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(35, 67, "users.editor.FullName"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditMode ? 36 : 37);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("info-separator", !ctx_r2.isEditMode)("edit-separator", ctx_r2.isEditMode);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("col-lg-3", ctx_r2.isViewOnly())("col-lg-2", !ctx_r2.isViewOnly());
    \u0275\u0275property("for", \u0275\u0275interpolate1("phoneNumber-", ctx_r2.uniqueId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(44, 69, "users.editor.PhoneNumber"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.isEditMode ? 45 : 46);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.isViewOnly() ? 47 : -1);
  }
}
var UserInfoComponent = class _UserInfoComponent {
  alertService = inject(AlertService);
  accountService = inject(AccountService);
  isEditMode = false;
  isNewUser = false;
  isSaving = false;
  isChangePassword = false;
  isEditingSelf = false;
  showValidationErrors = false;
  uniqueId = Utilities.uniqueId();
  user = new User();
  userEdit = new UserEdit();
  allRoles = [];
  formResetToggle = true;
  changesSavedCallback;
  changesFailedCallback;
  changesCancelledCallback;
  isViewOnly = input(false, ...ngDevMode ? [{ debugName: "isViewOnly" }] : []);
  isGeneralEditor = false;
  // Outupt to broadcast this instance so it can be accessible from within ng-bootstrap modal template
  afterOnInit = output();
  form = viewChild("f", ...ngDevMode ? [{ debugName: "form" }] : []);
  userName = viewChild("userName", ...ngDevMode ? [{ debugName: "userName" }] : []);
  userPassword = viewChild("userPassword", ...ngDevMode ? [{ debugName: "userPassword" }] : []);
  email = viewChild("email", ...ngDevMode ? [{ debugName: "email" }] : []);
  currentPassword = viewChild("currentPassword", ...ngDevMode ? [{ debugName: "currentPassword" }] : []);
  newPassword = viewChild("newPassword", ...ngDevMode ? [{ debugName: "newPassword" }] : []);
  confirmPassword = viewChild("confirmPassword", ...ngDevMode ? [{ debugName: "confirmPassword" }] : []);
  roles = viewChild("roles", ...ngDevMode ? [{ debugName: "roles" }] : []);
  ngOnInit() {
    if (!this.isGeneralEditor) {
      this.loadCurrentUserData();
    }
    this.afterOnInit.emit(this);
  }
  loadCurrentUserData() {
    this.alertService.startLoadingMessage();
    if (this.canViewAllRoles) {
      this.accountService.getUserAndRoles().subscribe({
        next: (results) => this.onCurrentUserDataLoadSuccessful(results[0], results[1]),
        error: (error) => this.onCurrentUserDataLoadFailed(error)
      });
    } else {
      this.accountService.getUser().subscribe({
        next: (user) => this.onCurrentUserDataLoadSuccessful(user, user.roles.map((role) => new Role(role))),
        error: (error) => this.onCurrentUserDataLoadFailed(error)
      });
    }
  }
  onCurrentUserDataLoadSuccessful(user, roles) {
    this.alertService.stopLoadingMessage();
    this.user = user;
    this.allRoles = roles;
  }
  onCurrentUserDataLoadFailed(error) {
    this.alertService.stopLoadingMessage();
    this.alertService.showStickyMessage("Load Error", `Unable to retrieve user data from the server.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
    this.user = new User();
  }
  getRoleByName(name) {
    return this.allRoles.find((r) => r.name === name);
  }
  showErrorAlert(caption, message) {
    this.alertService.showMessage(caption, message, MessageSeverity.error);
  }
  deletePasswordFromUser(user) {
    const userEdit = user;
    delete userEdit.currentPassword;
    delete userEdit.newPassword;
    delete userEdit.confirmPassword;
  }
  edit() {
    if (!this.isGeneralEditor) {
      this.isEditingSelf = true;
      this.userEdit = new UserEdit();
      Object.assign(this.userEdit, this.user);
    } else {
      if (!this.userEdit) {
        this.userEdit = new UserEdit();
      }
      this.isEditingSelf = this.accountService.currentUser ? this.userEdit.id === this.accountService.currentUser.id : false;
    }
    this.isEditMode = true;
    this.showValidationErrors = true;
    this.isChangePassword = false;
  }
  showValidationAlerts() {
    if (!this.userName()?.valid)
      this.showErrorAlert("User name is required", "Please enter a user name (minimum of 2 and maximum of 200 characters)");
    if (this.userPassword() && !this.userPassword()?.valid)
      this.showErrorAlert("Password is required", "Please enter the current password");
    if (this.email()?.errors?.["required"])
      this.showErrorAlert("Email is required", "Please enter an email address (maximum of 200 characters)");
    if (this.email()?.errors?.["pattern"])
      this.showErrorAlert("Invalid Email", "Please enter a valid email address");
    if (this.isChangePassword && this.isEditingSelf && !this.currentPassword()?.valid)
      this.showErrorAlert("Current password is required", "Please enter the current password");
    if ((this.isChangePassword || this.isNewUser) && !this.newPassword()?.valid)
      this.showErrorAlert("New password is required", "Please enter the new password (minimum of 6 characters)");
    if ((this.isChangePassword || this.isNewUser) && this.newPassword()?.valid && this.confirmPassword()?.errors?.["required"])
      this.showErrorAlert("Confirmation password is required", "Please enter the confirmation password");
    if ((this.isChangePassword || this.isNewUser) && this.newPassword()?.valid && this.confirmPassword()?.errors?.["validateEqual"])
      this.showErrorAlert("Passwword mismatch", "New password and confirmation password do not match");
    if (this.canAssignRoles && !this.roles()?.valid)
      this.showErrorAlert("Roles is required", "Please select a minimum of 1 role");
  }
  save() {
    this.isSaving = true;
    this.alertService.startLoadingMessage("Saving changes...");
    if (this.isNewUser) {
      this.accountService.newUser(this.userEdit).subscribe({
        next: (user) => this.saveSuccessHelper(user),
        error: (error) => this.saveFailedHelper(error)
      });
    } else {
      this.accountService.updateUser(this.userEdit).subscribe({
        next: () => this.saveSuccessHelper(),
        error: (error) => this.saveFailedHelper(error)
      });
    }
  }
  saveSuccessHelper(user) {
    this.testIsRoleUserCountChanged(this.user, this.userEdit);
    if (user) {
      Object.assign(this.userEdit, user);
    }
    this.isSaving = false;
    this.alertService.stopLoadingMessage();
    this.isChangePassword = false;
    this.showValidationErrors = false;
    this.deletePasswordFromUser(this.userEdit);
    Object.assign(this.user, this.userEdit);
    this.userEdit = new UserEdit();
    this.resetForm();
    if (this.isGeneralEditor) {
      if (this.isNewUser) {
        this.alertService.showMessage("Success", `User "${this.user.userName}" was created successfully`, MessageSeverity.success);
      } else if (!this.isEditingSelf) {
        this.alertService.showMessage("Success", `Changes to user "${this.user.userName}" was saved successfully`, MessageSeverity.success);
      }
    }
    if (this.isEditingSelf) {
      this.alertService.showMessage("Success", "Changes to your User Profile was saved successfully", MessageSeverity.success);
      this.refreshLoggedInUser();
    }
    this.isEditMode = false;
    if (this.changesSavedCallback) {
      this.changesSavedCallback();
    }
  }
  saveFailedHelper(error) {
    this.isSaving = false;
    this.alertService.stopLoadingMessage();
    this.alertService.showStickyMessage("Save Error", "The below errors occurred whilst saving your changes:", MessageSeverity.error, error);
    this.alertService.showStickyMessage(error, null, MessageSeverity.error);
    if (this.changesFailedCallback) {
      this.changesFailedCallback();
    }
  }
  testIsRoleUserCountChanged(currentUser, editedUser) {
    const rolesAdded = this.isNewUser ? editedUser.roles : editedUser.roles.filter((role) => currentUser.roles.indexOf(role) === -1);
    const rolesRemoved = this.isNewUser ? [] : currentUser.roles.filter((role) => editedUser.roles.indexOf(role) === -1);
    const modifiedRoles = rolesAdded.concat(rolesRemoved);
    if (modifiedRoles.length) {
      setTimeout(() => this.accountService.onRolesUserCountChanged(modifiedRoles));
    }
  }
  cancel() {
    if (this.isGeneralEditor) {
      this.userEdit = this.user = new UserEdit();
    } else {
      this.userEdit = new UserEdit();
    }
    this.showValidationErrors = false;
    this.resetForm();
    this.alertService.showMessage("Cancelled", "Operation cancelled by user", MessageSeverity.default);
    this.alertService.resetStickyMessage();
    if (!this.isGeneralEditor) {
      this.isEditMode = false;
    }
    if (this.changesCancelledCallback) {
      this.changesCancelledCallback();
    }
  }
  close() {
    this.userEdit = this.user = new UserEdit();
    this.showValidationErrors = false;
    this.resetForm();
    this.isEditMode = false;
    if (this.changesSavedCallback) {
      this.changesSavedCallback();
    }
  }
  refreshLoggedInUser() {
    this.accountService.refreshLoggedInUser().subscribe({
      next: () => {
        this.loadCurrentUserData();
      },
      error: (error) => {
        this.alertService.resetStickyMessage();
        this.alertService.showStickyMessage("Refresh failed", "An error occurred whilst refreshing logged in user information from the server", MessageSeverity.error, error);
      }
    });
  }
  changePassword() {
    this.isChangePassword = true;
  }
  unlockUser() {
    this.isSaving = true;
    this.alertService.startLoadingMessage("Unblocking user...");
    this.accountService.unblockUser(this.userEdit.id).subscribe({
      next: () => {
        this.isSaving = false;
        this.userEdit.isLockedOut = false;
        this.alertService.stopLoadingMessage();
        this.alertService.showMessage("Success", "User has been successfully unblocked", MessageSeverity.success);
      },
      error: (error) => {
        this.isSaving = false;
        this.alertService.stopLoadingMessage();
        this.alertService.showStickyMessage("Unblock Error", "The below errors occurred whilst unblocking the user:", MessageSeverity.error, error);
        this.alertService.showStickyMessage(error, null, MessageSeverity.error);
      }
    });
  }
  resetForm(replace = false) {
    this.isChangePassword = false;
    if (!replace) {
      this.form()?.reset();
    } else {
      this.formResetToggle = false;
      setTimeout(() => {
        this.formResetToggle = true;
      });
    }
  }
  newUser(allRoles) {
    this.isGeneralEditor = true;
    this.isNewUser = true;
    this.allRoles = [...allRoles];
    this.user = this.userEdit = new UserEdit();
    this.userEdit.isEnabled = true;
    this.edit();
    return this.userEdit;
  }
  editUser(user, allRoles) {
    if (user) {
      this.isGeneralEditor = true;
      this.isNewUser = false;
      this.setRoles(user, allRoles);
      this.user = new User();
      this.userEdit = new UserEdit();
      Object.assign(this.user, user);
      Object.assign(this.userEdit, user);
      this.edit();
      return this.userEdit;
    } else {
      return this.newUser(allRoles);
    }
  }
  displayUser(user, allRoles) {
    this.user = new User();
    Object.assign(this.user, user);
    this.deletePasswordFromUser(this.user);
    this.setRoles(user, allRoles);
    this.isEditMode = false;
  }
  setRoles(user, allRoles) {
    this.allRoles = allRoles ? [...allRoles] : [];
    for (const role of user.roles) {
      if (!this.allRoles.some((r) => r.name === role)) {
        this.allRoles.unshift(new Role(role));
      }
    }
  }
  get canViewAllRoles() {
    return this.accountService.userHasPermission(Permissions.viewRoles);
  }
  get canAssignRoles() {
    return this.accountService.userHasPermission(Permissions.assignRoles);
  }
  static \u0275fac = function UserInfoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserInfoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserInfoComponent, selectors: [["app-user-info"]], viewQuery: function UserInfoComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.form, _c03, 5)(ctx.userName, _c13, 5)(ctx.userPassword, _c22, 5)(ctx.email, _c32, 5)(ctx.currentPassword, _c42, 5)(ctx.newPassword, _c52, 5)(ctx.confirmPassword, _c62, 5)(ctx.roles, _c72, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(8);
    }
  }, inputs: { isViewOnly: [1, "isViewOnly"], isGeneralEditor: "isGeneralEditor" }, outputs: { afterOnInit: "afterOnInit" }, decls: 2, vars: 1, consts: [["f", "ngForm"], ["userName", "ngModel"], ["userPassword", "ngModel"], ["email", "ngModel"], ["newPassword", "ngModel"], ["confirmPassword", "ngModel"], ["currentPassword", "ngModel"], ["roles", "ngModel"], ["name", "userInfoForm", "novalidate", ""], ["name", "userInfoForm", "novalidate", "", 3, "ngSubmit"], [1, "row"], [1, "col-form-label", 3, "for"], [3, "col-lg-9", "col-lg-10"], [1, "col-lg-12"], [1, "hr-separator"], [1, "clearfix"], ["appAutofocus", "", "type", "text", "name", "jobTitle", "placeholder", "Enter Job Title", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-control-plaintext"], ["type", "text", "name", "userName", "placeholder", "Enter user name", "required", "", "minlength", "2", "maxlength", "200", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], [1, "invalid-feedback"], [1, "hr-password-separator"], [1, "col-form-label", "col-lg-2", 3, "for"], [1, "col-lg-10"], ["type", "password", "name", "userPassword", "placeholder", "Enter password", "required", "", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], [1, "hint-sm"], ["type", "text", "name", "email", "placeholder", "Enter email address", "required", "", "maxlength", "200", "pattern", "^[a-zA-Z0-9_.+\\-]+@[a-zA-Z0-9\\-]+\\.[a-zA-Z0-9\\-.]+$", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], ["type", "button", 1, "btn", "btn-link", "text-link", 3, "click"], [1, "password-well", "card", "card-body", "bg-light"], [1, "col-form-label", "col-lg-3", 3, "for"], [1, "col-lg-9"], ["type", "password", "name", "newPassword", "placeholder", "Enter new password", "required", "", "minlength", "6", "appValidateEqual", "confirmPassword", "reverse", "true", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], ["type", "password", "name", "confirmPassword", "placeholder", "Confirm new password", "required", "", "appValidateEqual", "newPassword", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], ["type", "password", "name", "currentPassword", "placeholder", "Enter current password", "required", "", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], ["for", "roles-user-info", 1, "col-form-label"], [3, "ngClass", "col-lg-9", "col-lg-10"], [1, "badge", "rounded-pill", "bg-secondary", 3, "title"], [3, "ngClass"], ["id", "roles-user-info", "name", "roles", "bindLabel", "name", "bindValue", "name", "placeholder", "Select Roles", "required", "", 1, "form-control", "left-status", "pill-items", 3, "ngModelChange", "items", "multiple", "closeOnSelect", "ngModel"], ["ng-label-tmp", ""], ["ng-option-tmp", ""], ["aria-hidden", "true", 1, "ng-value-icon", "right", 3, "click"], [1, "fa", "fa-check", "d-none"], ["type", "text", "name", "fullName", "placeholder", "Enter full name", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "phoneNumber", "placeholder", "Enter phone number", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "col-sm-5"], [1, "float-start"], [1, "col-sm-7"], [1, "float-end"], [1, "form-check", "user-enabled"], ["type", "checkbox", "id", "idEnabled", "name", "isEnabled", 1, "form-check-input", 3, "ngModelChange", "ngModel"], ["for", "idEnabled", 1, "form-check-label"], ["type", "button", 1, "btn", "btn-warning", "unblock-user", 3, "disabled"], ["type", "button", 1, "btn", "btn-warning", "unblock-user", 3, "click", "disabled"], [1, "fa", "fa-unlock-alt"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "fa", "fa-close"], [1, "fa", "fa-edit"], ["type", "button", 1, "btn", "btn-danger", 3, "click", "disabled"], [1, "fa", "fa-times"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "fa", "fa-circle-o-notch", "fa-spin"], [1, "fa", "fa-save"]], template: function UserInfoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div");
      \u0275\u0275conditionalCreate(1, UserInfoComponent_Conditional_1_Template, 49, 71, "form", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.formResetToggle ? 1 : -1);
    }
  }, dependencies: [
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    CheckboxControlValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    RequiredValidator,
    MinLengthValidator,
    MaxLengthValidator,
    PatternValidator,
    NgModel,
    NgForm,
    AutofocusDirective,
    NgClass,
    EqualValidator,
    NgSelectComponent,
    NgLabelTemplateDirective,
    NgOptionTemplateDirective,
    TranslateModule,
    TranslatePipe
  ], styles: ["\n\n.row[_ngcontent-%COMP%]:not(:last-child) {\n}\n.info-separator[_ngcontent-%COMP%] {\n  margin: 0 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.edit-separator[_ngcontent-%COMP%] {\n  margin: 10px 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.hr-password-separator[_ngcontent-%COMP%] {\n  margin: 4px;\n  border-style: none;\n  height: 0;\n}\n.last-separator[_ngcontent-%COMP%] {\n  margin-top: 5px;\n}\n.last-edit-separator[_ngcontent-%COMP%] {\n  margin-top: 15px;\n}\ninput.form-control[_ngcontent-%COMP%] {\n  border-left-width: 5px;\n}\n.invalid-feedback[_ngcontent-%COMP%] {\n  display: block;\n}\n.password-well[_ngcontent-%COMP%] {\n  padding: 0.5rem;\n}\n.hint-sm[_ngcontent-%COMP%] {\n  display: block;\n}\n.form-check.user-enabled[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.unblock-user[_ngcontent-%COMP%] {\n  margin-left: 34px;\n}\n.send-confirm-email[_ngcontent-%COMP%] {\n  padding: 0;\n  vertical-align: inherit;\n  font-size: 80%;\n}\n@media (min-width: 992px) {\n  .user-enabled[_ngcontent-%COMP%] {\n    margin-left: 40px;\n  }\n}\n/*# sourceMappingURL=user-info.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserInfoComponent, [{
    type: Component,
    args: [{ selector: "app-user-info", imports: [
      FormsModule,
      AutofocusDirective,
      NgClass,
      EqualValidator,
      NgSelectComponent,
      NgLabelTemplateDirective,
      NgOptionTemplateDirective,
      TranslateModule
    ], template: `<div>\r
  @if (formResetToggle) {\r
    <form [attr.autocomplete]="isGeneralEditor ? 'NaN' : null" name="userInfoForm" #f="ngForm" novalidate\r
          (ngSubmit)="f.form.valid ? save() : showValidationAlerts()">\r
      <div class="row">\r
        <label [class.col-lg-3]="isViewOnly()" [class.col-lg-2]="!isViewOnly()" class="col-form-label" for="jobTitle-{{uniqueId}}">\r
          {{'users.editor.JobTitle' | translate}}\r
        </label>\r
        @if (isEditMode) {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <input appAutofocus type="text" attr.id="jobTitle-{{uniqueId}}" name="jobTitle"\r
                   placeholder="Enter Job Title" class="form-control" [(ngModel)]="userEdit.jobTitle" />\r
          </div>\r
        }\r
        @else {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <p class="form-control-plaintext">{{user.jobTitle}}</p>\r
          </div>\r
        }\r
      </div>\r
      <div class="row">\r
        <div class="col-lg-12">\r
          <hr class="hr-separator" [class.info-separator]="!isEditMode" [class.edit-separator]="isEditMode" />\r
        </div>\r
      </div>\r
      <div class="row">\r
        <label [class.col-lg-3]="isViewOnly()" [class.col-lg-2]="!isViewOnly()" class="col-form-label" for="userName-{{uniqueId}}">\r
          {{'users.editor.UserName' | translate}}\r
        </label>\r
        @if (isEditMode) {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <input type="text" attr.id="userName-{{uniqueId}}" name="userName" class="form-control"\r
                   [attr.autocomplete]="isGeneralEditor ? 'new-password' : null" placeholder="Enter user name"\r
                   [ngClass]="{'is-valid': f.submitted && userName.valid, 'is-invalid' : f.submitted && !userName.valid}"\r
                   [(ngModel)]="userEdit.userName" #userName="ngModel" required minlength="2" maxlength="200" />\r
            @if (showValidationErrors && f.submitted && !userName.valid) {\r
              <span class="invalid-feedback">\r
                {{'users.editor.UserNameRequired' | translate}}\r
              </span>\r
            }\r
          </div>\r
        }\r
        @else {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <p class="form-control-plaintext">{{user.userName}}</p>\r
          </div>\r
        }\r
      </div>\r
      @if (isEditMode && isEditingSelf && !isChangePassword && user.userName !== userEdit.userName) {\r
        <div class="row">\r
          <div class="col-lg-12">\r
            <hr class="hr-password-separator" />\r
          </div>\r
        </div>\r
\r
        <div class="row">\r
          <label class="col-form-label col-lg-2" for="userPassword-{{uniqueId}}">\r
            {{'users.editor.Password' | translate}}\r
          </label>\r
          <div class="col-lg-10">\r
            <input type="password" attr.id="userPassword-{{uniqueId}}" name="userPassword" class="form-control"\r
                   [attr.autocomplete]="isGeneralEditor ? 'new-password' : null" placeholder="Enter password"\r
                   [ngClass]="{'is-valid': f.submitted && userPassword.valid, 'is-invalid' : f.submitted && !userPassword.valid}"\r
                   [(ngModel)]="userEdit.currentPassword" #userPassword="ngModel" required />\r
            <small class="hint-sm">{{'users.editor.PasswordHint' | translate}}</small>\r
            @if (showValidationErrors && f.submitted && !userPassword.valid) {\r
              <span class="invalid-feedback">\r
                {{'users.editor.CurrentPasswordRequired' | translate}}\r
              </span>\r
            }\r
          </div>\r
        </div>\r
      }\r
      <div class="row">\r
        <div class="col-lg-12">\r
          <hr class="hr-separator" [class.info-separator]="!isEditMode" [class.edit-separator]="isEditMode" />\r
        </div>\r
      </div>\r
      <div class="row">\r
        <label [class.col-lg-3]="isViewOnly()" [class.col-lg-2]="!isViewOnly()" class="col-form-label" for="email-{{uniqueId}}">\r
          {{'users.editor.Email' | translate}}\r
        </label>\r
        @if (isEditMode) {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <input type="text" attr.id="email-{{uniqueId}}" name="email" placeholder="Enter email address"\r
                   [ngClass]="{'is-valid': f.submitted && email.valid, 'is-invalid' : f.submitted && !email.valid}"\r
                   class="form-control" [(ngModel)]="userEdit.email" #email="ngModel" required maxlength="200"\r
                   pattern="^[a-zA-Z0-9_.+\\-]+@[a-zA-Z0-9\\-]+\\.[a-zA-Z0-9\\-.]+$" />\r
            @if (showValidationErrors && f.submitted && email.errors?.['required']) {\r
              <span class="invalid-feedback">\r
                {{'users.editor.EmailRequired' | translate}}\r
              </span>\r
            }\r
            @else if (showValidationErrors && f.submitted && email.errors?.['pattern']) {\r
              <span class="invalid-feedback">\r
                {{'users.editor.InvalidEmail' | translate}}\r
              </span>\r
            }\r
          </div>\r
        }\r
        @else {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <p class="form-control-plaintext">{{user.email}}</p>\r
          </div>\r
        }\r
      </div>\r
      @if (isEditMode) {\r
        <div class="row">\r
          <div class="col-lg-12">\r
            <hr class="hr-separator" [class.info-separator]="!isEditMode" [class.edit-separator]="isEditMode" />\r
          </div>\r
        </div>\r
\r
        <div class="row">\r
          <label for="newPassword-{{uniqueId}}" class="col-form-label col-lg-2">\r
            {{'users.editor.Password' | translate}}\r
          </label>\r
          @if (!isChangePassword && !isNewUser) {\r
            <div class="col-lg-10">\r
              <button type="button" (click)="changePassword()" class="btn btn-link text-link">\r
                {{'users.editor.ChangePassword' | translate}}\r
              </button>\r
            </div>\r
          }\r
          @else {\r
            <div class="col-lg-10">\r
              <div class="password-well card card-body bg-light">\r
                @if (isEditingSelf) {\r
                  <div class="row">\r
                    <label class="col-form-label col-lg-3" for="currentPassword-{{uniqueId}}">\r
                      {{'users.editor.CurrentPassword' | translate}}\r
                    </label>\r
                    <div class="col-lg-9">\r
                      <input type="password" attr.id="currentPassword-{{uniqueId}}" name="currentPassword"\r
                             [attr.autocomplete]="isGeneralEditor ? 'new-password' : null"\r
                             placeholder="Enter current password" class="form-control"\r
                             [ngClass]="{'is-valid': f.submitted && currentPassword.valid, 'is-invalid' : f.submitted && !currentPassword.valid}"\r
                             [(ngModel)]="userEdit.currentPassword" #currentPassword="ngModel" required />\r
                      @if (showValidationErrors && f.submitted && !currentPassword.valid) {\r
                        <span class="invalid-feedback">\r
                          {{'users.editor.CurrentPasswordRequired' | translate}}\r
                        </span>\r
                      }\r
                    </div>\r
                  </div>\r
                }\r
                @if (!isNewUser) {\r
                  <div class="row">\r
                    <div class="col-lg-12">\r
                      <hr class="hr-password-separator" />\r
                    </div>\r
                  </div>\r
                }\r
                <div class="row">\r
                  <label class="col-form-label col-lg-3" for="newPassword-{{uniqueId}}">\r
                    {{'users.editor.NewPassword' | translate}}\r
                  </label>\r
                  <div class="col-lg-9">\r
                    <input type="password" attr.id="newPassword-{{uniqueId}}" name="newPassword"\r
                           [attr.autocomplete]="isGeneralEditor ? 'new-password' : null"\r
                           placeholder="Enter new password" class="form-control"\r
                           [ngClass]="{'is-valid': f.submitted && newPassword.valid, 'is-invalid' : f.submitted && !newPassword.valid}"\r
                           [(ngModel)]="userEdit.newPassword" #newPassword="ngModel"\r
                           required minlength="6" appValidateEqual="confirmPassword" reverse="true" />\r
                    @if (showValidationErrors && f.submitted && !newPassword.valid) {\r
                      <span class="invalid-feedback">\r
                        {{'users.editor.NewPasswordRequired' | translate}}\r
                      </span>\r
                    }\r
                  </div>\r
                </div>\r
                <div class="row">\r
                  <div class="col-lg-12">\r
                    <hr class="hr-password-separator" />\r
                  </div>\r
                </div>\r
                <div class="row">\r
                  <label class="col-form-label col-lg-3" for="confirmPassword-{{uniqueId}}">\r
                    {{'users.editor.ConfirmPassword' | translate}}\r
                  </label>\r
                  <div class="col-lg-9">\r
                    <input type="password" attr.id="confirmPassword-{{uniqueId}}" name="confirmPassword"\r
                           [attr.autocomplete]="isGeneralEditor ? 'new-password' : null" placeholder="Confirm new password"\r
                           class="form-control"\r
                           [ngClass]="{'is-valid': f.submitted && confirmPassword.valid, 'is-invalid' : f.submitted && !confirmPassword.valid}"\r
                           [(ngModel)]="userEdit.confirmPassword" #confirmPassword="ngModel"\r
                           required appValidateEqual="newPassword" />\r
                    @if (showValidationErrors && f.submitted && confirmPassword.errors?.['required']) {\r
                      <span class="invalid-feedback">\r
                        {{'users.editor.ConfirmationPasswordRequired' | translate}}\r
                      </span>\r
                    }\r
                    @else if (showValidationErrors && f.submitted && confirmPassword.errors?.['validateEqual']) {\r
                      <span class="invalid-feedback">\r
                        {{'users.editor.PasswordMismatch' | translate}}\r
                      </span>\r
                    }\r
                  </div>\r
                </div>\r
              </div>\r
            </div>\r
          }\r
        </div>\r
      }\r
      <!--******************************************************************************************************-->\r
      @if (!isEditMode || canAssignRoles) {\r
        <div class="row">\r
          <div class="col-lg-12">\r
            <hr class="hr-separator" [class.info-separator]="!isEditMode" [class.edit-separator]="isEditMode" />\r
          </div>\r
        </div>\r
\r
        <div class="row">\r
          <label [class.col-lg-3]="isViewOnly()" [class.col-lg-2]="!isViewOnly()" class="col-form-label" for="roles-user-info">\r
            {{'users.editor.Roles' | translate}}\r
          </label>\r
          @if (!isEditMode) {\r
            <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
              <p ngPreserveWhitespaces class="form-control-plaintext">\r
                @for (role of user.roles; track role) {\r
                  <span>\r
                    <span title='{{getRoleByName(role)?.description}}' class="badge rounded-pill bg-secondary">{{role}}</span>\r
                  </span>\r
                }\r
              </p>\r
            </div>\r
          }\r
          @if (isEditMode && canAssignRoles) {\r
            <div [ngClass]="{'is-valid': f.submitted && roles.valid, 'is-invalid' : f.submitted && !roles.valid}"\r
                 [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
              <ng-select id="roles-user-info" name="roles" [items]="allRoles" bindLabel="name" bindValue="name"\r
                         [multiple]="true" [closeOnSelect]="false" placeholder="Select Roles" [(ngModel)]="userEdit.roles"\r
                         #roles="ngModel" class="form-control left-status pill-items" required>\r
                <ng-template ng-label-tmp let-item="item" let-clear="clear">\r
                  <span title='{{item.description}}' class='badge rounded-pill bg-secondary'>\r
                    {{item.name}}<span class="ng-value-icon right" (click)="clear(item)" aria-hidden="true">\xD7</span>\r
                  </span>\r
                </ng-template>\r
                <ng-template ng-option-tmp let-item="item">\r
                  <span title='{{item.description}}' class='badge rounded-pill bg-secondary'>{{item.name}}</span>\r
                  <i class="fa fa-check d-none"></i>\r
                </ng-template>\r
              </ng-select>\r
              @if (showValidationErrors && f.submitted && !roles.valid) {\r
                <span class="invalid-feedback">\r
                  {{'users.editor.RoleRequired' | translate}}\r
                </span>\r
              }\r
            </div>\r
          }\r
        </div>\r
      }\r
      <!--******************************************************************************************************-->\r
      <div class="row">\r
        <div class="col-lg-12">\r
          <hr class="hr-separator" [class.info-separator]="!isEditMode" [class.edit-separator]="isEditMode" />\r
        </div>\r
      </div>\r
      <div class="row">\r
        <label [class.col-lg-3]="isViewOnly()" [class.col-lg-2]="!isViewOnly()" class="col-form-label" for="fullName-{{uniqueId}}">\r
          {{'users.editor.FullName' | translate}}\r
        </label>\r
        @if (isEditMode) {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <input type="text" attr.id="fullName-{{uniqueId}}" name="fullName" placeholder="Enter full name"\r
                   class="form-control" [(ngModel)]="userEdit.fullName" />\r
          </div>\r
        }\r
        @else {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <p class="form-control-plaintext">{{user.fullName}}</p>\r
          </div>\r
        }\r
      </div>\r
      <div class="row">\r
        <div class="col-lg-12">\r
          <hr class="hr-separator" [class.info-separator]="!isEditMode" [class.edit-separator]="isEditMode" />\r
        </div>\r
      </div>\r
      <div class="row">\r
        <label [class.col-lg-3]="isViewOnly()" [class.col-lg-2]="!isViewOnly()" class="col-form-label" for="phoneNumber-{{uniqueId}}">\r
          {{'users.editor.PhoneNumber' | translate}}\r
        </label>\r
        @if (isEditMode) {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <input type="text" attr.id="phoneNumber-{{uniqueId}}" name="phoneNumber" placeholder="Enter phone number"\r
                   class="form-control" [(ngModel)]="userEdit.phoneNumber" />\r
          </div>\r
        }\r
        @else {\r
          <div [class.col-lg-9]="isViewOnly()" [class.col-lg-10]="!isViewOnly()">\r
            <p class="form-control-plaintext">{{user.phoneNumber}}</p>\r
          </div>\r
        }\r
      </div>\r
      @if (!isViewOnly()) {\r
        <div class="row">\r
          <div class="col-lg-12">\r
            <hr class="hr-separator" [class.last-separator]="!isEditMode" [class.last-edit-separator]="isEditMode" />\r
          </div>\r
        </div>\r
\r
        <div class="row">\r
          <div class="col-sm-5">\r
            @if (isGeneralEditor && isEditMode) {\r
              <div class="float-start">\r
                <div class="form-check user-enabled">\r
                  <input class="form-check-input" type="checkbox" id="idEnabled" name="isEnabled" [(ngModel)]="userEdit.isEnabled">\r
                  <label for="idEnabled" class="form-check-label">{{'users.editor.Enabled' | translate}}</label>\r
                </div>\r
                @if (userEdit.isLockedOut) {\r
                  <button type="button" (click)="unlockUser()" class="btn btn-warning unblock-user" [disabled]="isSaving">\r
                    <i class='fa fa-unlock-alt'></i> {{'users.editor.Unblock' | translate}}\r
                  </button>\r
                }\r
              </div>\r
            }\r
          </div>\r
          <div class="col-sm-7">\r
            <div ngPreserveWhitespaces class="float-end">\r
              @if (!isEditMode && isGeneralEditor) {\r
                <button type="button" (click)="close()" class="btn btn-outline-secondary">\r
                  <i class='fa fa-close'></i> {{'users.editor.Close' | translate}}\r
                </button>\r
              }\r
              @if (!isEditMode && !isGeneralEditor) {\r
                <button type="button" (click)="edit()" class="btn btn-outline-secondary">\r
                  <i class='fa fa-edit'></i> {{'users.editor.Edit' | translate}}\r
                </button>\r
              }\r
              @if (isEditMode) {\r
                <button type="button" (click)="cancel()" class="btn btn-danger" [disabled]="isSaving">\r
                  <i class='fa fa-times'></i> {{'users.editor.Cancel' | translate}}\r
                </button>\r
\r
                <button type="submit" class="btn btn-primary" [disabled]="isSaving">\r
                  @if (isSaving) {\r
                    <i class='fa fa-circle-o-notch fa-spin'></i> {{'users.editor.Saving' | translate}}\r
                  }@else {\r
                    <i class='fa fa-save'></i> {{'users.editor.Save' | translate}}\r
                  }\r
                </button>\r
              }\r
            </div>\r
          </div>\r
        </div>\r
      }\r
      <div class="clearfix"></div>\r
    </form>\r
  }\r
</div>\r
`, styles: ["/* src/app/components/controls/user-info.component.scss */\n.row:not(:last-child) {\n}\n.info-separator {\n  margin: 0 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.edit-separator {\n  margin: 10px 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.hr-password-separator {\n  margin: 4px;\n  border-style: none;\n  height: 0;\n}\n.last-separator {\n  margin-top: 5px;\n}\n.last-edit-separator {\n  margin-top: 15px;\n}\ninput.form-control {\n  border-left-width: 5px;\n}\n.invalid-feedback {\n  display: block;\n}\n.password-well {\n  padding: 0.5rem;\n}\n.hint-sm {\n  display: block;\n}\n.form-check.user-enabled {\n  display: inline-block;\n}\n.unblock-user {\n  margin-left: 34px;\n}\n.send-confirm-email {\n  padding: 0;\n  vertical-align: inherit;\n  font-size: 80%;\n}\n@media (min-width: 992px) {\n  .user-enabled {\n    margin-left: 40px;\n  }\n}\n/*# sourceMappingURL=user-info.component.css.map */\n"] }]
  }], null, { isViewOnly: [{ type: Input, args: [{ isSignal: true, alias: "isViewOnly", required: false }] }], isGeneralEditor: [{
    type: Input
  }], afterOnInit: [{ type: Output, args: ["afterOnInit"] }], form: [{ type: ViewChild, args: ["f", { isSignal: true }] }], userName: [{ type: ViewChild, args: ["userName", { isSignal: true }] }], userPassword: [{ type: ViewChild, args: ["userPassword", { isSignal: true }] }], email: [{ type: ViewChild, args: ["email", { isSignal: true }] }], currentPassword: [{ type: ViewChild, args: ["currentPassword", { isSignal: true }] }], newPassword: [{ type: ViewChild, args: ["newPassword", { isSignal: true }] }], confirmPassword: [{ type: ViewChild, args: ["confirmPassword", { isSignal: true }] }], roles: [{ type: ViewChild, args: ["roles", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserInfoComponent, { className: "UserInfoComponent", filePath: "src/app/components/controls/user-info.component.ts", lineNumber: 33 });
})();

// src/app/components/controls/user-preferences.component.ts
function UserPreferencesComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ng-option", 11);
    \u0275\u0275element(1, "i", 37);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("value", "/customers");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "preferences.Customers"));
  }
}
function UserPreferencesComponent_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ng-option", 11);
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("value", "/products");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "preferences.Products"));
  }
}
function UserPreferencesComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ng-option", 11);
    \u0275\u0275element(1, "i", 39);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("value", "/orders");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "preferences.Orders"));
  }
}
function UserPreferencesComponent_For_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ng-option", 11)(1, "div", 40);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementStart(4, "span", 41);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const theme_r1 = ctx.$implicit;
    \u0275\u0275property("value", theme_r1.id);
    \u0275\u0275advance();
    \u0275\u0275styleMap(\u0275\u0275interpolate2("background-color: ", theme_r1.background, "; color: ", theme_r1.color));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 7, "preferences." + theme_r1.name + "Theme"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(theme_r1.isDark ? "(Dark)" : "");
  }
}
var UserPreferencesComponent = class _UserPreferencesComponent {
  alertService = inject(AlertService);
  accountService = inject(AccountService);
  themeManager = inject(ThemeManager);
  configurations = inject(ConfigurationService);
  reloadFromServer() {
    this.alertService.startLoadingMessage();
    this.accountService.getUserPreferences().subscribe({
      next: (results) => {
        this.alertService.stopLoadingMessage();
        this.configurations.import(results);
        this.alertService.showMessage("Defaults loaded!", "", MessageSeverity.info);
      },
      error: (error) => {
        this.alertService.stopLoadingMessage();
        this.alertService.showStickyMessage("Load Error", `Unable to retrieve user preferences from the server.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
      }
    });
  }
  setAsDefault() {
    this.alertService.showDialog("Are you sure you want to set the current configuration as your new defaults?", DialogType.confirm, () => this.setAsDefaultHelper(), () => this.alertService.showMessage("Operation Cancelled!", "", MessageSeverity.default));
  }
  setAsDefaultHelper() {
    this.alertService.startLoadingMessage("", "Saving new defaults");
    this.accountService.updateUserPreferences(this.configurations.export()).subscribe({
      next: () => {
        this.alertService.stopLoadingMessage();
        this.alertService.showMessage("New Defaults", "Account defaults updated successfully", MessageSeverity.success);
      },
      error: (error) => {
        this.alertService.stopLoadingMessage();
        this.alertService.showStickyMessage("Save Error", `An error occurred whilst saving configuration defaults.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
      }
    });
  }
  resetDefault() {
    this.alertService.showDialog("Are you sure you want to reset your defaults?", DialogType.confirm, () => this.resetDefaultHelper(), () => this.alertService.showMessage("Operation Cancelled!", "", MessageSeverity.default));
  }
  resetDefaultHelper() {
    this.alertService.startLoadingMessage("", "Resetting defaults");
    this.accountService.updateUserPreferences(null).subscribe({
      next: () => {
        this.alertService.stopLoadingMessage();
        this.configurations.import(null);
        this.alertService.showMessage("Defaults Reset", "Account defaults reset completed successfully", MessageSeverity.success);
      },
      error: (error) => {
        this.alertService.stopLoadingMessage();
        this.alertService.showStickyMessage("Save Error", `An error occurred whilst resetting configuration defaults.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
      }
    });
  }
  get canViewCustomers() {
    return this.accountService.userHasPermission(Permissions.viewUsers);
  }
  get canViewProducts() {
    return this.accountService.userHasPermission(Permissions.viewUsers);
  }
  get canViewOrders() {
    return true;
  }
  static \u0275fac = function UserPreferencesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserPreferencesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserPreferencesComponent, selectors: [["app-user-preferences"]], decls: 170, vars: 120, consts: [[1, "row"], ["for", "refreshButton", 1, "col-sm-3", "col-form-label"], [1, "col-sm-4"], ["id", "refreshButton", 1, "btn", "btn-outline-secondary", 3, "click"], [1, "fa", "fa-refresh"], [1, "col-sm-5"], [1, "form-control-plaintext", "text-muted", "small"], [1, "col-md-12"], [1, "hr-separator", "info-separator"], ["for", "language", 1, "col-sm-3", "col-form-label"], ["id", "language", 1, "form-control", 3, "ngModelChange", "ngModel", "searchable", "clearable"], [3, "value"], [1, "text-muted"], ["for", "homePage", 1, "col-sm-3", "col-form-label"], ["id", "homePage", 1, "form-control", 3, "ngModelChange", "ngModel", "searchable", "clearable"], [1, "fa", "fa-tachometer"], [1, "fa", "fa-info-circle"], [1, "fa", "fa-cog"], ["for", "defaultTheme", 1, "col-sm-3", "col-form-label"], ["id", "defaultTheme", 1, "form-control", "theme-picker", 3, "ngModelChange", "ngModel", "searchable", "clearable"], ["for", "dashboardStatistics", 1, "col-sm-3", "col-form-label"], [1, "form-check", "form-switch", "fs-5", "pt-sm-1"], ["name", "dashboardStatistics", "type", "checkbox", "id", "dashboardStatistics", 1, "form-check-input", 3, "ngModelChange", "ngModel"], [1, "hr-sub-separator"], ["for", "dashboardNotifications", 1, "col-sm-3", "col-form-label"], ["name", "dashboardNotifications", "type", "checkbox", "id", "dashboardNotifications", 1, "form-check-input", 3, "ngModelChange", "ngModel"], ["for", "dashboardTodo", 1, "col-sm-3", "col-form-label"], ["name", "dashboardTodo", "type", "checkbox", "id", "dashboardTodo", 1, "form-check-input", 3, "ngModelChange", "ngModel"], ["for", "dashboardBanner", 1, "col-sm-3", "col-form-label"], ["name", "dashboardBanner", "type", "checkbox", "id", "dashboardBanner", 1, "form-check-input", 3, "ngModelChange", "ngModel"], [1, "hr-separator", "hr-last-separator"], [1, "offset-sm-3", "col-sm-9"], [1, "d-flex", "flex-row", "flex-wrap"], ["type", "button", 1, "btn", "btn-success", "ms-auto", "ms-sm-0", "me-2", "mb-2", 3, "click"], [1, "fa", "fa-circle-o-notch"], ["type", "button", 1, "btn", "btn-primary", "mb-2", 3, "click"], [1, "fa", "fa-hdd-o"], [1, "fa", "fa-handshake-o"], [1, "fa", "fa-truck"], [1, "fa", "fa-shopping-cart"], [1, "theme-item"], [1, "small"]], template: function UserPreferencesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "label", 1);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 2)(6, "button", 3);
      \u0275\u0275listener("click", function UserPreferencesComponent_Template_button_click_6_listener() {
        return ctx.reloadFromServer();
      });
      \u0275\u0275element(7, "i", 4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 5)(9, "p", 6);
      \u0275\u0275text(10);
      \u0275\u0275pipe(11, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "div", 0)(13, "div", 7);
      \u0275\u0275element(14, "hr", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 0)(16, "label", 9);
      \u0275\u0275text(17);
      \u0275\u0275pipe(18, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 2)(20, "ng-select", 10);
      \u0275\u0275twoWayListener("ngModelChange", function UserPreferencesComponent_Template_ng_select_ngModelChange_20_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.configurations.language, $event) || (ctx.configurations.language = $event);
        return $event;
      });
      \u0275\u0275elementStart(21, "ng-option", 11);
      \u0275\u0275text(22);
      \u0275\u0275pipe(23, "translate");
      \u0275\u0275elementStart(24, "small", 12)(25, "i");
      \u0275\u0275text(26);
      \u0275\u0275pipe(27, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(28, "ng-option", 11);
      \u0275\u0275text(29);
      \u0275\u0275pipe(30, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "ng-option", 11);
      \u0275\u0275text(32);
      \u0275\u0275pipe(33, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "ng-option", 11);
      \u0275\u0275text(35);
      \u0275\u0275pipe(36, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "ng-option", 11);
      \u0275\u0275text(38);
      \u0275\u0275pipe(39, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "ng-option", 11);
      \u0275\u0275text(41);
      \u0275\u0275pipe(42, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "ng-option", 11);
      \u0275\u0275text(44);
      \u0275\u0275pipe(45, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "ng-option", 11);
      \u0275\u0275text(47);
      \u0275\u0275pipe(48, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(49, "div", 5)(50, "p", 6);
      \u0275\u0275text(51);
      \u0275\u0275pipe(52, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(53, "div", 0)(54, "div", 7);
      \u0275\u0275element(55, "hr", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 0)(57, "label", 13);
      \u0275\u0275text(58);
      \u0275\u0275pipe(59, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "div", 2)(61, "ng-select", 14);
      \u0275\u0275twoWayListener("ngModelChange", function UserPreferencesComponent_Template_ng_select_ngModelChange_61_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.configurations.homeUrl, $event) || (ctx.configurations.homeUrl = $event);
        return $event;
      });
      \u0275\u0275elementStart(62, "ng-option", 11);
      \u0275\u0275element(63, "i", 15);
      \u0275\u0275text(64);
      \u0275\u0275pipe(65, "translate");
      \u0275\u0275elementStart(66, "small", 12)(67, "i");
      \u0275\u0275text(68);
      \u0275\u0275pipe(69, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(70, UserPreferencesComponent_Conditional_70_Template, 4, 4, "ng-option", 11);
      \u0275\u0275conditionalCreate(71, UserPreferencesComponent_Conditional_71_Template, 4, 4, "ng-option", 11);
      \u0275\u0275conditionalCreate(72, UserPreferencesComponent_Conditional_72_Template, 4, 4, "ng-option", 11);
      \u0275\u0275elementStart(73, "ng-option", 11);
      \u0275\u0275element(74, "i", 16);
      \u0275\u0275text(75);
      \u0275\u0275pipe(76, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "ng-option", 11);
      \u0275\u0275element(78, "i", 17);
      \u0275\u0275text(79);
      \u0275\u0275pipe(80, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(81, "div", 5)(82, "p", 6);
      \u0275\u0275text(83);
      \u0275\u0275pipe(84, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(85, "div", 0)(86, "div", 7);
      \u0275\u0275element(87, "hr", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(88, "div", 0)(89, "label", 18);
      \u0275\u0275text(90);
      \u0275\u0275pipe(91, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "div", 2)(93, "ng-select", 19);
      \u0275\u0275twoWayListener("ngModelChange", function UserPreferencesComponent_Template_ng_select_ngModelChange_93_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.configurations.themeId, $event) || (ctx.configurations.themeId = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(94, UserPreferencesComponent_For_95_Template, 6, 9, "ng-option", 11, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(96, "div", 5)(97, "p", 6);
      \u0275\u0275text(98);
      \u0275\u0275pipe(99, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(100, "div", 0)(101, "div", 7);
      \u0275\u0275element(102, "hr", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(103, "div", 0)(104, "label", 20);
      \u0275\u0275text(105);
      \u0275\u0275pipe(106, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "div", 2)(108, "div", 21)(109, "input", 22);
      \u0275\u0275twoWayListener("ngModelChange", function UserPreferencesComponent_Template_input_ngModelChange_109_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.configurations.showDashboardStatistics, $event) || (ctx.configurations.showDashboardStatistics = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(110, "div", 5)(111, "p", 6);
      \u0275\u0275text(112);
      \u0275\u0275pipe(113, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(114, "div", 0)(115, "div", 7);
      \u0275\u0275element(116, "hr", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(117, "div", 0)(118, "label", 24);
      \u0275\u0275text(119);
      \u0275\u0275pipe(120, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(121, "div", 2)(122, "div", 21)(123, "input", 25);
      \u0275\u0275twoWayListener("ngModelChange", function UserPreferencesComponent_Template_input_ngModelChange_123_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.configurations.showDashboardNotifications, $event) || (ctx.configurations.showDashboardNotifications = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(124, "div", 5)(125, "p", 6);
      \u0275\u0275text(126);
      \u0275\u0275pipe(127, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(128, "div", 0)(129, "div", 7);
      \u0275\u0275element(130, "hr", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(131, "div", 0)(132, "label", 26);
      \u0275\u0275text(133);
      \u0275\u0275pipe(134, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(135, "div", 2)(136, "div", 21)(137, "input", 27);
      \u0275\u0275twoWayListener("ngModelChange", function UserPreferencesComponent_Template_input_ngModelChange_137_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.configurations.showDashboardTodo, $event) || (ctx.configurations.showDashboardTodo = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(138, "div", 5)(139, "p", 6);
      \u0275\u0275text(140);
      \u0275\u0275pipe(141, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(142, "div", 0)(143, "div", 7);
      \u0275\u0275element(144, "hr", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(145, "div", 0)(146, "label", 28);
      \u0275\u0275text(147);
      \u0275\u0275pipe(148, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(149, "div", 2)(150, "div", 21)(151, "input", 29);
      \u0275\u0275twoWayListener("ngModelChange", function UserPreferencesComponent_Template_input_ngModelChange_151_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.configurations.showDashboardBanner, $event) || (ctx.configurations.showDashboardBanner = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(152, "div", 5)(153, "p", 6);
      \u0275\u0275text(154);
      \u0275\u0275pipe(155, "translate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(156, "div", 0)(157, "div", 7);
      \u0275\u0275element(158, "hr", 30);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(159, "div", 0)(160, "div", 31)(161, "div", 32)(162, "button", 33);
      \u0275\u0275listener("click", function UserPreferencesComponent_Template_button_click_162_listener() {
        return ctx.resetDefault();
      });
      \u0275\u0275element(163, "i", 34);
      \u0275\u0275text(164);
      \u0275\u0275pipe(165, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(166, "button", 35);
      \u0275\u0275listener("click", function UserPreferencesComponent_Template_button_click_166_listener() {
        return ctx.setAsDefault();
      });
      \u0275\u0275element(167, "i", 36);
      \u0275\u0275text(168);
      \u0275\u0275pipe(169, "translate");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(4, 58, "preferences.ReloadPreferences"), " ");
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 60, "preferences.ReloadPreferencesHint"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(18, 62, "preferences.Language"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.configurations.language);
      \u0275\u0275property("searchable", false)("clearable", false);
      \u0275\u0275advance();
      \u0275\u0275property("value", "en");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(23, 64, "preferences.English"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind1(27, 66, "preferences.Default"), ")");
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "fr");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 68, "preferences.French"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "de");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(33, 70, "preferences.German"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "es");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(36, 72, "preferences.Spanish"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "pt");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(39, 74, "preferences.Portuguese"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "zh");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(42, 76, "preferences.Chinese"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "ko");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(45, 78, "preferences.Korean"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "ar");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(48, 80, "preferences.Arabic"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(52, 82, "preferences.LanguageHint"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(59, 84, "preferences.HomePage"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.configurations.homeUrl);
      \u0275\u0275property("searchable", false)("clearable", false);
      \u0275\u0275advance();
      \u0275\u0275property("value", "/");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(65, 86, "preferences.Dashboard"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("(", \u0275\u0275pipeBind1(69, 88, "preferences.Default"), ")");
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.canViewCustomers ? 70 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.canViewProducts ? 71 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.canViewOrders ? 72 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("value", "/about");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(76, 90, "preferences.About"));
      \u0275\u0275advance(2);
      \u0275\u0275property("value", "/settings");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(80, 92, "preferences.Settings"));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(84, 94, "preferences.HomePageHint"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(91, 96, "preferences.Theme"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.configurations.themeId);
      \u0275\u0275property("searchable", false)("clearable", false);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.themeManager.themes);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(99, 98, "preferences.ThemeHint"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(106, 100, "preferences.DashboardStatistics"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.configurations.showDashboardStatistics);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(113, 102, "preferences.DashboardStatisticsHint"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(120, 104, "preferences.DashboardNotifications"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.configurations.showDashboardNotifications);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(127, 106, "preferences.DashboardNotificationsHint"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(134, 108, "preferences.DashboardTodo"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.configurations.showDashboardTodo);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(141, 110, "preferences.DashboardTodoHint"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(148, 112, "preferences.DashboardBanner"));
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.configurations.showDashboardBanner);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(155, 114, "preferences.DashboardBannerHint"));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(165, 116, "preferences.ResetDefault"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(169, 118, "preferences.SetDefault"), " ");
    }
  }, dependencies: [NgSelectComponent, FormsModule, CheckboxControlValueAccessor, NgControlStatus, NgModel, NgOptionComponent, TranslateModule, TranslatePipe], styles: ["\n\n.info-separator[_ngcontent-%COMP%] {\n  margin: 7px 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.hr-sub-separator[_ngcontent-%COMP%] {\n  margin: 4px 5px;\n  border-top-style: none;\n  height: 0;\n}\n.hr-last-separator[_ngcontent-%COMP%] {\n  margin-top: 7px;\n}\n/*# sourceMappingURL=user-preferences.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserPreferencesComponent, [{
    type: Component,
    args: [{ selector: "app-user-preferences", imports: [NgSelectComponent, FormsModule, NgOptionComponent, TranslateModule], template: `<div>\r
  <div class="row">\r
    <label for="refreshButton" class="col-sm-3 col-form-label">{{'preferences.ReloadPreferences' | translate}} </label>\r
    <div class="col-sm-4">\r
      <button id="refreshButton" class="btn btn-outline-secondary" (click)="reloadFromServer()">\r
        <i class="fa fa-refresh"></i>\r
      </button>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.ReloadPreferencesHint' | translate}}</p>\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-separator info-separator" />\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <label for="language" class="col-sm-3 col-form-label">{{'preferences.Language' | translate}} </label>\r
    <div class="col-sm-4">\r
      <ng-select id="language" [(ngModel)]="configurations.language" [searchable]="false" [clearable]="false" class="form-control">\r
        <ng-option [value]="'en'">\r
          {{'preferences.English' | translate}} <small class="text-muted"><i>({{'preferences.Default' | translate}})</i></small>\r
        </ng-option>\r
        <ng-option [value]="'fr'">{{'preferences.French' | translate}}</ng-option>\r
        <ng-option [value]="'de'">{{'preferences.German' | translate}}</ng-option>\r
        <ng-option [value]="'es'">{{'preferences.Spanish' | translate}}</ng-option>\r
        <ng-option [value]="'pt'">{{'preferences.Portuguese' | translate}}</ng-option>\r
        <ng-option [value]="'zh'">{{'preferences.Chinese' | translate}}</ng-option>\r
        <ng-option [value]="'ko'">{{'preferences.Korean' | translate}}</ng-option>\r
        <ng-option [value]="'ar'">{{'preferences.Arabic' | translate}}</ng-option>\r
      </ng-select>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.LanguageHint' | translate}}</p>\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-separator info-separator" />\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <label for="homePage" class="col-sm-3 col-form-label">{{'preferences.HomePage' | translate}} </label>\r
    <div class="col-sm-4">\r
      <ng-select id="homePage" [(ngModel)]="configurations.homeUrl" [searchable]="false" [clearable]="false" class="form-control">\r
        <ng-option [value]="'/'">\r
          <i class=" fa fa-tachometer"></i> {{'preferences.Dashboard' | translate}}\r
          <small class="text-muted"><i>({{'preferences.Default' | translate}})</i></small>\r
        </ng-option>\r
        @if (canViewCustomers) {\r
          <ng-option [value]="'/customers'"><i class=" fa fa-handshake-o"></i> {{'preferences.Customers' | translate}}</ng-option>\r
        }\r
        @if (canViewProducts) {\r
          <ng-option [value]="'/products'"><i class=" fa fa-truck"></i> {{'preferences.Products' | translate}}</ng-option>\r
        }\r
        @if (canViewOrders) {\r
          <ng-option [value]="'/orders'"><i class=" fa fa-shopping-cart"></i> {{'preferences.Orders' | translate}}</ng-option>\r
        }\r
        <ng-option [value]="'/about'"><i class=" fa fa-info-circle"></i> {{'preferences.About' | translate}}</ng-option>\r
        <ng-option [value]="'/settings'"><i class=" fa fa-cog"></i> {{'preferences.Settings' | translate}}</ng-option>\r
      </ng-select>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.HomePageHint' | translate}}</p>\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-separator info-separator" />\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <label for="defaultTheme" class="col-sm-3 col-form-label">{{'preferences.Theme' | translate}} </label>\r
    <div class="col-sm-4">\r
      <ng-select id="defaultTheme" [(ngModel)]="configurations.themeId" [searchable]="false" [clearable]="false" class="form-control theme-picker">\r
        @for (theme of themeManager.themes; track theme) {\r
          <ng-option [value]="theme.id">\r
            <div class="theme-item" style="background-color: {{theme.background}}; color: {{theme.color}}">\r
              {{'preferences.' + theme.name + 'Theme' | translate}} <span class="small">{{theme.isDark ? '(Dark)' : ''}}</span>\r
            </div>\r
          </ng-option>\r
        }\r
      </ng-select>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.ThemeHint' | translate}}</p>\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-separator info-separator" />\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <label class="col-sm-3 col-form-label" for="dashboardStatistics">{{'preferences.DashboardStatistics' | translate}} </label>\r
    <div class="col-sm-4">\r
      <div class="form-check form-switch fs-5 pt-sm-1">\r
        <input name="dashboardStatistics" [(ngModel)]="configurations.showDashboardStatistics" class="form-check-input"\r
               type="checkbox" id="dashboardStatistics">\r
      </div>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.DashboardStatisticsHint' | translate}}</p>\r
    </div>\r
  </div>\r
  <!--  -->\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-sub-separator" />\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <label class="col-sm-3 col-form-label" for="dashboardNotifications">\r
      {{'preferences.DashboardNotifications' | translate}}\r
    </label>\r
    <div class="col-sm-4">\r
      <div class="form-check form-switch fs-5 pt-sm-1">\r
        <input name="dashboardNotifications" [(ngModel)]="configurations.showDashboardNotifications"\r
               class="form-check-input" type="checkbox" id="dashboardNotifications">\r
      </div>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.DashboardNotificationsHint' | translate}}</p>\r
    </div>\r
  </div>\r
  <!--  -->\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-sub-separator" />\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <label class="col-sm-3 col-form-label" for="dashboardTodo">{{'preferences.DashboardTodo' | translate}} </label>\r
    <div class="col-sm-4">\r
      <div class="form-check form-switch fs-5 pt-sm-1">\r
        <input name="dashboardTodo" [(ngModel)]="configurations.showDashboardTodo" class="form-check-input"\r
               type="checkbox" id="dashboardTodo">\r
      </div>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.DashboardTodoHint' | translate}}</p>\r
    </div>\r
  </div>\r
  <!--  -->\r
\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-sub-separator" />\r
    </div>\r
  </div>\r
\r
  <div class="row">\r
    <label class="col-sm-3 col-form-label" for="dashboardBanner">{{'preferences.DashboardBanner' | translate}}</label>\r
    <div class="col-sm-4">\r
      <div class="form-check form-switch fs-5 pt-sm-1">\r
        <input name="dashboardBanner" [(ngModel)]="configurations.showDashboardBanner" class="form-check-input"\r
               type="checkbox" id="dashboardBanner">\r
      </div>\r
    </div>\r
    <div class="col-sm-5">\r
      <p class="form-control-plaintext text-muted small">{{'preferences.DashboardBannerHint' | translate}}</p>\r
    </div>\r
  </div>\r
  <!--  -->\r
\r
\r
\r
  <div class="row">\r
    <div class="col-md-12">\r
      <hr class="hr-separator hr-last-separator" />\r
    </div>\r
  </div>\r
  <div class="row">\r
    <div class="offset-sm-3 col-sm-9">\r
      <div class="d-flex flex-row flex-wrap">\r
        <button type="button" (click)="resetDefault()" class="btn btn-success ms-auto ms-sm-0 me-2 mb-2">\r
          <i class='fa fa-circle-o-notch'></i> {{'preferences.ResetDefault' | translate}}\r
        </button>\r
        <button type="button" (click)="setAsDefault()" class="btn btn-primary mb-2">\r
          <i class='fa fa-hdd-o'></i> {{'preferences.SetDefault' | translate}}\r
        </button>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/components/controls/user-preferences.component.scss */\n.info-separator {\n  margin: 7px 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.hr-sub-separator {\n  margin: 4px 5px;\n  border-top-style: none;\n  height: 0;\n}\n.hr-last-separator {\n  margin-top: 7px;\n}\n/*# sourceMappingURL=user-preferences.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserPreferencesComponent, { className: "UserPreferencesComponent", filePath: "src/app/components/controls/user-preferences.component.ts", lineNumber: 25 });
})();

// src/app/components/controls/search-box.component.ts
var _c04 = ["searchInput"];
function SearchBoxComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 6);
    \u0275\u0275listener("click", function SearchBoxComponent_Conditional_5_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clear());
    });
    \u0275\u0275elementEnd();
  }
}
var SearchBoxComponent = class _SearchBoxComponent {
  placeholder = input("Search...", ...ngDevMode ? [{ debugName: "placeholder" }] : []);
  searchChange = output();
  searchInput = viewChild.required("searchInput");
  onValueChange(value) {
    setTimeout(() => this.searchChange.emit(value));
  }
  clear() {
    const searchInput = this.searchInput();
    searchInput.nativeElement.value = "";
    this.onValueChange(searchInput.nativeElement.value);
  }
  static \u0275fac = function SearchBoxComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SearchBoxComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SearchBoxComponent, selectors: [["app-search-box"]], viewQuery: function SearchBoxComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.searchInput, _c04, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, hostBindings: function SearchBoxComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown.escape", function SearchBoxComponent_keydown_escape_HostBindingHandler() {
        return ctx.clear();
      });
    }
  }, inputs: { placeholder: [1, "placeholder"] }, outputs: { searchChange: "searchChange" }, decls: 6, vars: 2, consts: [["searchInput", ""], [1, "icon-addon", "addon-sm"], ["for", "searchInput", "title", "Search"], [1, "fa", "fa-search", "left-icon", "search-icon"], ["id", "searchInput", "type", "search", "ngModel", "", 1, "form-control", "left-icon", "right-icon", 3, "ngModelChange"], ["href", "javascript:;", "title", "Clear", 1, "fa", "fa-times-circle", "clear-input", "right-icon"], ["href", "javascript:;", "title", "Clear", 1, "fa", "fa-times-circle", "clear-input", "right-icon", 3, "click"]], template: function SearchBoxComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "label", 2);
      \u0275\u0275element(2, "i", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "input", 4, 0);
      \u0275\u0275listener("ngModelChange", function SearchBoxComponent_Template_input_ngModelChange_3_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onValueChange($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, SearchBoxComponent_Conditional_5_Template, 1, 0, "a", 5);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const searchInput_r4 = \u0275\u0275reference(4);
      \u0275\u0275advance(3);
      \u0275\u0275attribute("placeholder", ctx.placeholder());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(searchInput_r4.value ? 5 : -1);
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.search-icon[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\ninput[type=text][_ngcontent-%COMP%]::-ms-clear {\n  display: none;\n  width: 0;\n  height: 0;\n}\ninput[type=text][_ngcontent-%COMP%]::-ms-reveal {\n  display: none;\n  width: 0;\n  height: 0;\n}\ninput[type=search][_ngcontent-%COMP%]::-webkit-search-decoration, \ninput[type=search][_ngcontent-%COMP%]::-webkit-search-cancel-button, \ninput[type=search][_ngcontent-%COMP%]::-webkit-search-results-button, \ninput[type=search][_ngcontent-%COMP%]::-webkit-search-results-decoration {\n  display: none;\n}\n/*# sourceMappingURL=search-box.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SearchBoxComponent, [{
    type: Component,
    args: [{ selector: "app-search-box", imports: [FormsModule], template: '<div class="icon-addon addon-sm">\r\n  <label for="searchInput" title="Search"><i class="fa fa-search left-icon search-icon"></i></label>\r\n  <input id="searchInput" #searchInput type="search" ngModel="" (ngModelChange)="onValueChange($event)" [attr.placeholder]="placeholder()" class="form-control left-icon right-icon">\r\n  @if (searchInput.value) {\r\n    <a href="javascript:;" title="Clear" (click)="clear()" class="fa fa-times-circle clear-input right-icon"></a>\r\n  }\r\n</div>\r\n', styles: ["/* src/app/components/controls/search-box.component.scss */\n.search-icon {\n  pointer-events: none;\n}\ninput[type=text]::-ms-clear {\n  display: none;\n  width: 0;\n  height: 0;\n}\ninput[type=text]::-ms-reveal {\n  display: none;\n  width: 0;\n  height: 0;\n}\ninput[type=search]::-webkit-search-decoration,\ninput[type=search]::-webkit-search-cancel-button,\ninput[type=search]::-webkit-search-results-button,\ninput[type=search]::-webkit-search-results-decoration {\n  display: none;\n}\n/*# sourceMappingURL=search-box.component.css.map */\n"] }]
  }], null, { placeholder: [{ type: Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], searchChange: [{ type: Output, args: ["searchChange"] }], searchInput: [{ type: ViewChild, args: ["searchInput", { isSignal: true }] }], clear: [{
    type: HostListener,
    args: ["keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SearchBoxComponent, { className: "SearchBoxComponent", filePath: "src/app/components/controls/search-box.component.ts", lineNumber: 16 });
})();

// src/app/components/controls/users-management.component.ts
var _c05 = ["indexTemplate"];
var _c14 = ["userNameTemplate"];
var _c23 = ["rolesTemplate"];
var _c33 = ["actionsTemplate"];
var _c43 = ["editorModal"];
function UsersManagementComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 12)(1, "a", 14);
    \u0275\u0275listener("click", function UsersManagementComponent_Conditional_8_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.newUser());
    });
    \u0275\u0275element(2, "i", 15);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "users.management.NewUser"), " ");
  }
}
function UsersManagementComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r4 = ctx.value;
    \u0275\u0275property("title", \u0275\u0275interpolate(value_r4));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(value_r4);
  }
}
function UsersManagementComponent_ng_template_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 17);
  }
}
function UsersManagementComponent_ng_template_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function UsersManagementComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275conditionalCreate(1, UsersManagementComponent_ng_template_12_Conditional_1_Template, 1, 0, "i", 17);
    \u0275\u0275conditionalCreate(2, UsersManagementComponent_ng_template_12_Conditional_2_Template, 1, 0, "i", 18);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.row;
    const value_r6 = ctx.value;
    \u0275\u0275classProp("locked-out", row_r5.isLockedOut)("user-disabled", !row_r5.isEnabled);
    \u0275\u0275property("title", \u0275\u0275interpolate(value_r6));
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r5.isLockedOut ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!row_r5.isEnabled ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", value_r6, " ");
  }
}
function UsersManagementComponent_ng_template_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(role_r7);
  }
}
function UsersManagementComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275repeaterCreate(1, UsersManagementComponent_ng_template_14_For_2_Template, 2, 1, "span", 19, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r8 = ctx.value;
    \u0275\u0275property("title", \u0275\u0275interpolate(value_r8 == null ? null : value_r8.join("\n")));
    \u0275\u0275advance();
    \u0275\u0275repeater(value_r8);
  }
}
function UsersManagementComponent_ng_template_16_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "a", 20);
    \u0275\u0275listener("click", function UsersManagementComponent_ng_template_16_Conditional_0_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const row_r10 = \u0275\u0275nextContext().row;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.editUser(row_r10));
    });
    \u0275\u0275element(2, "i", 21);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, "| ");
    \u0275\u0275elementStart(6, "a", 20);
    \u0275\u0275listener("click", function UsersManagementComponent_ng_template_16_Conditional_0_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const row_r10 = \u0275\u0275nextContext().row;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteUser(row_r10));
    });
    \u0275\u0275element(7, "i", 22);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "users.management.Edit"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, "users.management.Delete"), " ");
  }
}
function UsersManagementComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, UsersManagementComponent_ng_template_16_Conditional_0_Template, 10, 6, "div");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.canManageUsers ? 0 : -1);
  }
}
function UsersManagementComponent_ng_template_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4", 24);
    \u0275\u0275element(1, "i", 28);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "users.management.EditUser", ctx_r2.editingUserName));
  }
}
function UsersManagementComponent_ng_template_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4", 24);
    \u0275\u0275element(1, "i", 29);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "users.management.NewUser"));
  }
}
function UsersManagementComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275conditionalCreate(1, UsersManagementComponent_ng_template_18_Conditional_1_Template, 4, 4, "h4", 24)(2, UsersManagementComponent_ng_template_18_Conditional_2_Template, 4, 3, "h4", 24);
    \u0275\u0275elementStart(3, "button", 25);
    \u0275\u0275listener("click", function UsersManagementComponent_ng_template_18_Template_button_click_3_listener() {
      const modal_r12 = \u0275\u0275restoreView(_r11).$implicit;
      return \u0275\u0275resetView(modal_r12.close());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 26)(5, "app-user-info", 27, 5);
    \u0275\u0275listener("afterOnInit", function UsersManagementComponent_ng_template_18_Template_app_user_info_afterOnInit_5_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setUserEditorComponent($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.editingUserName ? 1 : 2);
    \u0275\u0275advance(4);
    \u0275\u0275property("isGeneralEditor", true);
  }
}
var UsersManagementComponent = class _UsersManagementComponent {
  alertService = inject(AlertService);
  translationService = inject(AppTranslationService);
  accountService = inject(AccountService);
  modalService = inject(NgbModal);
  columns = [];
  rows = [];
  rowsCache = [];
  editedUser = null;
  sourceUser = null;
  editingUserName = null;
  loadingIndicator = false;
  allRoles = [];
  indexTemplate = viewChild.required("indexTemplate");
  userNameTemplate = viewChild.required("userNameTemplate");
  rolesTemplate = viewChild.required("rolesTemplate");
  actionsTemplate = viewChild.required("actionsTemplate");
  editorModalTemplate = viewChild.required("editorModal");
  userEditor = null;
  ngOnInit() {
    const gT = (key) => this.translationService.getTranslation(key);
    this.columns = [
      { prop: "index", name: "#", width: 40, cellTemplate: this.indexTemplate(), canAutoResize: false },
      { prop: "jobTitle", name: gT("users.management.Title"), width: 50 },
      { prop: "userName", name: gT("users.management.UserName"), width: 90, cellTemplate: this.userNameTemplate() },
      { prop: "fullName", name: gT("users.management.FullName"), width: 120 },
      { prop: "email", name: gT("users.management.Email"), width: 140 },
      { prop: "roles", name: gT("users.management.Roles"), width: 120, cellTemplate: this.rolesTemplate() },
      { prop: "phoneNumber", name: gT("users.management.PhoneNumber"), width: 100 }
    ];
    if (this.canManageUsers) {
      this.columns.push({
        name: "",
        width: 160,
        cellTemplate: this.actionsTemplate(),
        resizeable: false,
        canAutoResize: false,
        sortable: false,
        draggable: false
      });
    }
    this.loadData();
  }
  setUserEditorComponent(userEditor) {
    this.userEditor = userEditor;
    if (this.sourceUser == null)
      this.editedUser = this.userEditor.newUser(this.allRoles);
    else
      this.editedUser = this.userEditor.editUser(this.sourceUser, this.allRoles);
  }
  addNewUserToList() {
    if (this.sourceUser) {
      Object.assign(this.sourceUser, this.editedUser);
      let sourceIndex = this.rowsCache.indexOf(this.sourceUser, 0);
      if (sourceIndex > -1) {
        Utilities.moveArrayItem(this.rowsCache, sourceIndex, 0);
      }
      sourceIndex = this.rows.indexOf(this.sourceUser, 0);
      if (sourceIndex > -1) {
        Utilities.moveArrayItem(this.rows, sourceIndex, 0);
      }
      this.editedUser = null;
      this.sourceUser = null;
    } else {
      const user = new User();
      Object.assign(user, this.editedUser);
      this.editedUser = null;
      let maxIndex = 0;
      for (const u of this.rowsCache) {
        if (u.index > maxIndex) {
          maxIndex = u.index;
        }
      }
      user.index = maxIndex + 1;
      this.rowsCache.splice(0, 0, user);
      this.rows.splice(0, 0, user);
      this.rows = [...this.rows];
    }
  }
  loadData() {
    this.alertService.startLoadingMessage();
    this.loadingIndicator = true;
    if (this.canViewRoles) {
      this.accountService.getUsersAndRoles().subscribe({
        next: (results) => this.onDataLoadSuccessful(results[0], results[1]),
        error: (error) => this.onDataLoadFailed(error)
      });
    } else {
      this.accountService.getUsers().subscribe({
        next: (users) => this.onDataLoadSuccessful(users, this.accountService.currentUser?.roles.map((x) => new Role(x)) ?? []),
        error: (error) => this.onDataLoadFailed(error)
      });
    }
  }
  onDataLoadSuccessful(users, roles) {
    this.alertService.stopLoadingMessage();
    this.loadingIndicator = false;
    users.forEach((user, index) => {
      user.index = index + 1;
    });
    this.rowsCache = [...users];
    this.rows = users;
    this.allRoles = roles;
  }
  onDataLoadFailed(error) {
    this.alertService.stopLoadingMessage();
    this.loadingIndicator = false;
    this.alertService.showStickyMessage("Load Error", `Unable to retrieve users from the server.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
  }
  onSearchChanged(value) {
    this.rows = this.rowsCache.filter((r) => Utilities.searchArray(value, false, r.userName, r.fullName, r.email, r.phoneNumber, r.jobTitle, r.roles));
  }
  newUser() {
    this.editingUserName = null;
    this.sourceUser = null;
    this.openUserEditor();
  }
  editUser(row) {
    this.editingUserName = { name: row.userName };
    this.sourceUser = row;
    this.openUserEditor();
  }
  openUserEditor() {
    const modalRef = this.modalService.open(this.editorModalTemplate(), {
      size: "lg",
      backdrop: "static"
    });
    modalRef.shown.subscribe(() => {
      if (!this.userEditor)
        throw new Error("The user editor component was not set.");
      this.userEditor.changesSavedCallback = () => {
        this.addNewUserToList();
        modalRef.close();
      };
      this.userEditor.changesCancelledCallback = () => {
        this.editedUser = null;
        this.sourceUser = null;
        modalRef.close();
      };
    });
    modalRef.hidden.subscribe(() => {
      if (!this.userEditor)
        throw new Error("The user editor component was not set.");
      this.editingUserName = null;
      this.userEditor.resetForm(true);
      this.userEditor = null;
    });
  }
  deleteUser(row) {
    this.alertService.showDialog(`Are you sure you want to delete "${row.userName}"?`, DialogType.confirm, () => this.deleteUserHelper(row));
  }
  deleteUserHelper(row) {
    this.alertService.startLoadingMessage("Deleting...");
    this.loadingIndicator = true;
    this.accountService.deleteUser(row).subscribe({
      next: () => {
        this.alertService.stopLoadingMessage();
        this.loadingIndicator = false;
        this.rowsCache = this.rowsCache.filter((item) => item !== row);
        this.rows = this.rows.filter((item) => item !== row);
      },
      error: (error) => {
        this.alertService.stopLoadingMessage();
        this.loadingIndicator = false;
        this.alertService.showStickyMessage("Delete Error", `An error occurred whilst deleting the user.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
      }
    });
  }
  get canAssignRoles() {
    return this.accountService.userHasPermission(Permissions.assignRoles);
  }
  get canViewRoles() {
    return this.accountService.userHasPermission(Permissions.viewRoles);
  }
  get canManageUsers() {
    return this.accountService.userHasPermission(Permissions.manageUsers);
  }
  static \u0275fac = function UsersManagementComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UsersManagementComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsersManagementComponent, selectors: [["app-users-management"]], viewQuery: function UsersManagementComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.indexTemplate, _c05, 5)(ctx.userNameTemplate, _c14, 5)(ctx.rolesTemplate, _c23, 5)(ctx.actionsTemplate, _c33, 5)(ctx.editorModalTemplate, _c43, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(5);
    }
  }, decls: 20, vars: 13, consts: [["indexTemplate", ""], ["userNameTemplate", ""], ["rolesTemplate", ""], ["actionsTemplate", ""], ["editorModal", ""], ["userEditor", ""], [1, "row", "control-box"], [1, "col-lg-8"], [1, "search-box"], [3, "searchChange", "placeholder"], [1, "col-lg-4", "pe-lg-5"], [1, "nav", "flex-column", "flex-lg-row", "justify-content-end"], [1, "nav-item", "toolbaritem"], [1, "material", "colored-header", "sm", "table-x", "table-striped", "table-hover", 3, "loadingIndicator", "rows", "rowHeight", "headerHeight", "footerHeight", "columns", "scrollbarV", "columnMode"], ["href", "javascript:;", 1, "nav-link", 3, "click"], [1, "fa", "fa-plus-circle"], [3, "title"], [1, "fa", "fa-exclamation-triangle"], [1, "fa", "fa-exclamation"], [1, "user-role", "badge", "rounded-pill", "bg-secondary"], ["href", "javascript:;", 1, "btn", "btn-link", "text-link", "btn-sm", 3, "click"], ["aria-hidden", "true", 1, "fa", "fa-pencil-square-o"], ["aria-hidden", "true", 1, "fa", "fa-trash-o"], [1, "modal-header"], [1, "modal-title"], ["type", "button", "title", "Close", "tabindex", "-1", 1, "btn-close", "fs-sm", 3, "click"], [1, "modal-body"], [3, "afterOnInit", "isGeneralEditor"], [1, "fa", "fa-user-circle-o"], [1, "fa", "fa-user-plus"]], template: function UsersManagementComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div")(1, "div", 6)(2, "div", 7)(3, "div", 8)(4, "app-search-box", 9);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275listener("searchChange", function UsersManagementComponent_Template_app_search_box_searchChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSearchChanged($event));
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(6, "div", 10)(7, "ul", 11);
      \u0275\u0275conditionalCreate(8, UsersManagementComponent_Conditional_8_Template, 5, 3, "li", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(9, "ngx-datatable", 13);
      \u0275\u0275template(10, UsersManagementComponent_ng_template_10_Template, 2, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, UsersManagementComponent_ng_template_12_Template, 4, 9, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(14, UsersManagementComponent_ng_template_14_Template, 3, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(16, UsersManagementComponent_ng_template_16_Template, 1, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(18, UsersManagementComponent_ng_template_18_Template, 7, 2, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("placeholder", \u0275\u0275interpolate(\u0275\u0275pipeBind1(5, 11, "users.management.Search")));
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.canManageUsers && ctx.canAssignRoles ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("loadingIndicator", ctx.loadingIndicator)("rows", ctx.rows)("rowHeight", 35)("headerHeight", 37)("footerHeight", 35)("columns", ctx.columns)("scrollbarV", true)("columnMode", "force");
    }
  }, dependencies: [SearchBoxComponent, NgxDatatableModule, DatatableComponent, UserInfoComponent, TranslateModule, TranslatePipe], styles: ["\n\n.user-role[_ngcontent-%COMP%] {\n  font-size: 0.7em !important;\n  margin-right: 1px;\n}\n.control-box[_ngcontent-%COMP%] {\n  margin-bottom: 5px;\n}\n.search-box[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.nav-item.toolbaritem[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  padding-top: 3px;\n  padding-bottom: 3px;\n  min-width: 100px;\n}\n.user-disabled[_ngcontent-%COMP%] {\n  color: #777;\n  font-style: italic;\n}\n.locked-out[_ngcontent-%COMP%] {\n  background-color: orangered;\n  color: whitesmoke;\n  width: 100%;\n  display: inline-block;\n  padding-left: 5px;\n}\n/*# sourceMappingURL=users-management.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsersManagementComponent, [{
    type: Component,
    args: [{ selector: "app-users-management", imports: [SearchBoxComponent, NgxDatatableModule, UserInfoComponent, TranslateModule], template: `<div>\r
  <div class="row control-box">\r
    <div class="col-lg-8">\r
      <div class="search-box">\r
        <app-search-box (searchChange)="onSearchChanged($event)" placeholder="{{'users.management.Search' | translate}}" />\r
      </div>\r
    </div>\r
    <div class="col-lg-4 pe-lg-5">\r
      <ul class="nav flex-column flex-lg-row justify-content-end">\r
        @if (canManageUsers && canAssignRoles) {\r
          <li class="nav-item toolbaritem">\r
            <a class="nav-link" href="javascript:;" (click)="newUser()">\r
              <i class="fa fa-plus-circle"></i> {{'users.management.NewUser' | translate}}\r
            </a>\r
          </li>\r
        }\r
      </ul>\r
    </div>\r
  </div>\r
\r
  <ngx-datatable class="material colored-header sm table-x table-striped table-hover"\r
                 [loadingIndicator]="loadingIndicator"\r
                 [rows]="rows"\r
                 [rowHeight]="35"\r
                 [headerHeight]="37"\r
                 [footerHeight]="35"\r
                 [columns]="columns"\r
                 [scrollbarV]="true"\r
                 [columnMode]="'force'">\r
  </ngx-datatable>\r
\r
  <ng-template #indexTemplate let-value="value">\r
    <strong title="{{value}}">{{value}}</strong>\r
  </ng-template>\r
\r
  <ng-template #userNameTemplate let-row="row" let-value="value">\r
    <span title="{{value}}" [class.locked-out]="row.isLockedOut" [class.user-disabled]="!row.isEnabled">\r
      @if (row.isLockedOut) {\r
        <i class="fa fa-exclamation-triangle"> </i>\r
      }\r
      @if (!row.isEnabled) {\r
        <i class="fa fa-exclamation"> </i>\r
      }\r
      {{value}}\r
    </span>\r
  </ng-template>\r
\r
  <ng-template #rolesTemplate let-row="row" let-value="value" let-i="index">\r
    <div title="{{value?.join('\\n')}}">\r
      @for (role of value; track $index) {\r
        <span class="user-role badge rounded-pill bg-secondary">{{role}}</span>\r
      }\r
    </div>\r
  </ng-template>\r
\r
  <ng-template #actionsTemplate let-row="row" let-value="value" let-i="index">\r
    @if (canManageUsers) {\r
      <div>\r
        <a class="btn btn-link text-link btn-sm" href="javascript:;" (click)="editUser(row)">\r
          <i class="fa fa-pencil-square-o" aria-hidden="true"></i> {{'users.management.Edit' | translate}}\r
        </a>|\r
        <a class="btn btn-link text-link btn-sm" href="javascript:;" (click)="deleteUser(row)">\r
          <i class="fa fa-trash-o" aria-hidden="true"></i> {{'users.management.Delete' | translate}}\r
        </a>\r
      </div>\r
    }\r
  </ng-template>\r
\r
  <ng-template #editorModal let-modal>\r
    <div class="modal-header">\r
      @if (editingUserName) {\r
        <h4 class="modal-title"><i class="fa fa-user-circle-o"></i> {{'users.management.EditUser' | translate:editingUserName}}</h4>\r
      }\r
      @else {\r
        <h4 class="modal-title"><i class="fa fa-user-plus"></i> {{'users.management.NewUser' | translate}}</h4>\r
      }\r
      <button type="button" class="btn-close fs-sm" title="Close" (click)="modal.close()" tabindex="-1"></button>\r
    </div>\r
    <div class="modal-body">\r
      <app-user-info #userEditor [isGeneralEditor]="true" (afterOnInit)="setUserEditorComponent($event)"></app-user-info>\r
    </div>\r
  </ng-template>\r
</div>\r
`, styles: ["/* src/app/components/controls/users-management.component.scss */\n.user-role {\n  font-size: 0.7em !important;\n  margin-right: 1px;\n}\n.control-box {\n  margin-bottom: 5px;\n}\n.search-box {\n  margin: 0;\n}\n.nav-item.toolbaritem a {\n  padding-top: 3px;\n  padding-bottom: 3px;\n  min-width: 100px;\n}\n.user-disabled {\n  color: #777;\n  font-style: italic;\n}\n.locked-out {\n  background-color: orangered;\n  color: whitesmoke;\n  width: 100%;\n  display: inline-block;\n  padding-left: 5px;\n}\n/*# sourceMappingURL=users-management.component.css.map */\n"] }]
  }], null, { indexTemplate: [{ type: ViewChild, args: ["indexTemplate", { isSignal: true }] }], userNameTemplate: [{ type: ViewChild, args: ["userNameTemplate", { isSignal: true }] }], rolesTemplate: [{ type: ViewChild, args: ["rolesTemplate", { isSignal: true }] }], actionsTemplate: [{ type: ViewChild, args: ["actionsTemplate", { isSignal: true }] }], editorModalTemplate: [{ type: ViewChild, args: ["editorModal", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsersManagementComponent, { className: "UsersManagementComponent", filePath: "src/app/components/controls/users-management.component.ts", lineNumber: 34 });
})();

// src/app/pipes/group-by.pipe.ts
var GroupByPipe = class _GroupByPipe {
  transform(collection, property) {
    if (!collection) {
      return null;
    }
    const groupedCollection = collection.reduce((previous, current) => {
      const groupKey = current[property];
      if (!previous[groupKey]) {
        previous[groupKey] = [current];
      } else {
        previous[groupKey].push(current);
      }
      return previous;
    }, {});
    return Object.keys(groupedCollection).map((key) => ({ key, value: groupedCollection[key] }));
  }
  static \u0275fac = function GroupByPipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GroupByPipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "groupBy", type: _GroupByPipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GroupByPipe, [{
    type: Pipe,
    args: [{
      name: "groupBy",
      standalone: true
    }]
  }], null, null);
})();

// src/app/components/controls/role-editor.component.ts
var _c06 = ["f"];
var _c15 = (a0, a1) => ({ "is-valid": a0, "is-invalid": a1 });
function RoleEditorComponent_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "roles.editor.RoleNameRequired"), " ");
  }
}
function RoleEditorComponent_Conditional_1_For_28_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24)(1, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function RoleEditorComponent_Conditional_1_For_28_For_5_Template_input_ngModelChange_1_listener($event) {
      const permission_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r3.selectedValues[permission_r8["value"]], $event) || (ctx_r3.selectedValues[permission_r8["value"]] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 27);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const permission_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("name", \u0275\u0275interpolate1("checkboxes-", permission_r8["value"]))("id", \u0275\u0275interpolate1("checkboxes-", permission_r8["value"]))("disabled", !ctx_r3.canManageRoles);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.selectedValues[permission_r8["value"]]);
    \u0275\u0275advance();
    \u0275\u0275property("ngbTooltip", \u0275\u0275interpolate(permission_r8["description"]))("for", \u0275\u0275interpolate1("checkboxes-", permission_r8["value"]));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(permission_r8["name"]);
  }
}
function RoleEditorComponent_Conditional_1_For_28_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 25);
  }
}
function RoleEditorComponent_Conditional_1_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "a", 22);
    \u0275\u0275listener("click", function RoleEditorComponent_Conditional_1_For_28_Template_a_click_1_listener() {
      const permissionGroup_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleGroup(permissionGroup_r6.key));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 23);
    \u0275\u0275repeaterCreate(4, RoleEditorComponent_Conditional_1_For_28_For_5_Template, 4, 11, "div", 24, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, RoleEditorComponent_Conditional_1_For_28_Conditional_6_Template, 1, 0, "div", 25);
  }
  if (rf & 2) {
    const permissionGroup_r6 = ctx.$implicit;
    const \u0275$index_53_r9 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(permissionGroup_r6.key);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(permissionGroup_r6.value);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((\u0275$index_53_r9 + 1) % 2 === 0 ? 6 : -1);
  }
}
function RoleEditorComponent_Conditional_1_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "a", 28);
    \u0275\u0275listener("click", function RoleEditorComponent_Conditional_1_Conditional_35_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selectAll());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, "|");
    \u0275\u0275elementStart(5, "a", 28);
    \u0275\u0275listener("click", function RoleEditorComponent_Conditional_1_Conditional_35_Template_a_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selectNone());
    });
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "roles.editor.SelectAll"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(7, 4, "roles.editor.SelectNone"), " ");
  }
}
function RoleEditorComponent_Conditional_1_Conditional_39_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "\n                  ");
    \u0275\u0275element(1, "i", 32);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "roles.editor.Saving"), "\n                ");
  }
}
function RoleEditorComponent_Conditional_1_Conditional_39_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "\n                  ");
    \u0275\u0275element(1, "i", 33);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "roles.editor.Save"), "\n                ");
  }
}
function RoleEditorComponent_Conditional_1_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275text(0, "\n              ");
    \u0275\u0275elementStart(1, "button", 29);
    \u0275\u0275listener("click", function RoleEditorComponent_Conditional_1_Conditional_39_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.cancel());
    });
    \u0275\u0275text(2, "\n                ");
    \u0275\u0275element(3, "i", 30);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, "\n\n              ");
    \u0275\u0275elementStart(7, "button", 31);
    \u0275\u0275text(8, "\n                ");
    \u0275\u0275conditionalCreate(9, RoleEditorComponent_Conditional_1_Conditional_39_Conditional_9_Template, 4, 3)(10, RoleEditorComponent_Conditional_1_Conditional_39_Conditional_10_Template, 4, 3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, "\n            ");
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isSaving);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 4, "roles.editor.Cancel"), "\n              ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r3.isSaving);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.isSaving ? 9 : 10);
  }
}
function RoleEditorComponent_Conditional_1_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275text(0, "\n              ");
    \u0275\u0275elementStart(1, "button", 34);
    \u0275\u0275listener("click", function RoleEditorComponent_Conditional_1_Conditional_40_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.cancel());
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, "\n            ");
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "roles.editor.Close"));
  }
}
function RoleEditorComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 3, 0);
    \u0275\u0275listener("ngSubmit", function RoleEditorComponent_Conditional_1_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const f_r2 = \u0275\u0275reference(1);
      const roleName_r3 = \u0275\u0275reference(10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(f_r2.form.valid ? ctx_r3.save() : !roleName_r3.valid && ctx_r3.showErrorAlert("Role name is required", "Please enter a role name (minimum of 2 and maximum of 200 characters)"));
    });
    \u0275\u0275elementStart(2, "div", 4)(3, "div", 5)(4, "div", 4)(5, "label", 6);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 7)(9, "input", 8, 1);
    \u0275\u0275twoWayListener("ngModelChange", function RoleEditorComponent_Conditional_1_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.roleEdit.name, $event) || (ctx_r3.roleEdit.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(11, "div", 9)(12, "div", 4)(13, "label", 10);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 7)(17, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function RoleEditorComponent_Conditional_1_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.roleEdit.description, $event) || (ctx_r3.roleEdit.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(18, "div", 4)(19, "div", 12);
    \u0275\u0275conditionalCreate(20, RoleEditorComponent_Conditional_1_Conditional_20_Template, 3, 3, "span", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 4)(22, "div", 12);
    \u0275\u0275element(23, "hr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 4)(25, "div", 15)(26, "div", 4);
    \u0275\u0275repeaterCreate(27, RoleEditorComponent_Conditional_1_For_28_Template, 7, 2, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(29, "groupBy");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 4)(31, "div", 12);
    \u0275\u0275element(32, "hr", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 4)(34, "div", 17);
    \u0275\u0275conditionalCreate(35, RoleEditorComponent_Conditional_1_Conditional_35_Template, 8, 6, "div", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 19)(37, "div", 20);
    \u0275\u0275text(38, "\n            ");
    \u0275\u0275conditionalCreate(39, RoleEditorComponent_Conditional_1_Conditional_39_Template, 12, 6)(40, RoleEditorComponent_Conditional_1_Conditional_40_Template, 5, 3);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const f_r2 = \u0275\u0275reference(1);
    const roleName_r3 = \u0275\u0275reference(10);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 10, "roles.editor.Name"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r3.canManageRoles)("ngClass", \u0275\u0275pureFunction2(17, _c15, f_r2.submitted && roleName_r3.valid, f_r2.submitted && !roleName_r3.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.roleEdit.name);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 12, "roles.editor.Description"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r3.canManageRoles);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.roleEdit.description);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r3.showValidationErrors && f_r2.submitted && !roleName_r3.valid ? 20 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(\u0275\u0275pipeBind2(29, 14, ctx_r3.allPermissions, "groupName"));
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r3.canManageRoles ? 35 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r3.canManageRoles ? 39 : 40);
  }
}
var RoleEditorComponent = class _RoleEditorComponent {
  alertService = inject(AlertService);
  accountService = inject(AccountService);
  isNewRole = false;
  isSaving = false;
  showValidationErrors = true;
  roleEdit = new Role();
  allPermissions = [];
  selectedValues = {};
  editingRoleName = null;
  formResetToggle = true;
  changesSavedCallback;
  changesFailedCallback;
  changesCancelledCallback;
  // Outupt to broadcast this instance so it can be accessible from within ng-bootstrap modal template
  afterOnInit = output();
  form = viewChild.required("f");
  ngOnInit() {
    this.afterOnInit.emit(this);
  }
  showErrorAlert(caption, message) {
    this.alertService.showMessage(caption, message, MessageSeverity.error);
  }
  save() {
    this.isSaving = true;
    this.alertService.startLoadingMessage("Saving changes...");
    this.roleEdit.permissions = this.getSelectedPermissions();
    if (this.isNewRole) {
      this.accountService.newRole(this.roleEdit).subscribe({ next: (role) => this.saveSuccessHelper(role), error: (error) => this.saveFailedHelper(error) });
    } else {
      this.accountService.updateRole(this.roleEdit).subscribe({ next: () => this.saveSuccessHelper(), error: (error) => this.saveFailedHelper(error) });
    }
  }
  saveSuccessHelper(role) {
    if (role) {
      Object.assign(this.roleEdit, role);
    }
    this.isSaving = false;
    this.alertService.stopLoadingMessage();
    this.showValidationErrors = false;
    if (this.isNewRole) {
      this.alertService.showMessage("Success", `Role "${this.roleEdit.name}" was created successfully`, MessageSeverity.success);
    } else {
      this.alertService.showMessage("Success", `Changes to role "${this.roleEdit.name}" was saved successfully`, MessageSeverity.success);
    }
    this.roleEdit = new Role();
    this.resetForm();
    if (!this.isNewRole && this.accountService.currentUser?.roles.some((r) => r === this.editingRoleName)) {
      this.refreshLoggedInUser();
    }
    if (this.changesSavedCallback) {
      this.changesSavedCallback();
    }
  }
  refreshLoggedInUser() {
    this.accountService.refreshLoggedInUser().subscribe({
      error: (error) => {
        this.alertService.resetStickyMessage();
        this.alertService.showStickyMessage("Refresh failed", "An error occurred whilst refreshing logged in user information from the server", MessageSeverity.error, error);
      }
    });
  }
  saveFailedHelper(error) {
    this.isSaving = false;
    this.alertService.stopLoadingMessage();
    this.alertService.showStickyMessage("Save Error", "The below errors occurred whilst saving your changes:", MessageSeverity.error, error);
    this.alertService.showStickyMessage(error, null, MessageSeverity.error);
    if (this.changesFailedCallback) {
      this.changesFailedCallback();
    }
  }
  cancel() {
    this.roleEdit = new Role();
    this.showValidationErrors = false;
    this.resetForm();
    this.alertService.showMessage("Cancelled", "Operation cancelled by user", MessageSeverity.default);
    this.alertService.resetStickyMessage();
    if (this.changesCancelledCallback) {
      this.changesCancelledCallback();
    }
  }
  selectAll() {
    this.allPermissions.forEach((p) => this.selectedValues[p.value] = true);
  }
  selectNone() {
    this.allPermissions.forEach((p) => this.selectedValues[p.value] = false);
  }
  toggleGroup(groupName) {
    let firstMemberValue;
    this.allPermissions.forEach((p) => {
      if (p.groupName !== groupName) {
        return;
      }
      if (firstMemberValue == null) {
        firstMemberValue = this.selectedValues[p.value] === true;
      }
      this.selectedValues[p.value] = !firstMemberValue;
    });
  }
  getSelectedPermissions() {
    return this.allPermissions.filter((p) => this.selectedValues[p.value] === true);
  }
  resetForm(replace = false) {
    if (!replace) {
      this.form().reset();
    } else {
      this.formResetToggle = false;
      setTimeout(() => {
        this.formResetToggle = true;
      });
    }
  }
  newRole(allPermissions) {
    this.isNewRole = true;
    this.showValidationErrors = true;
    this.editingRoleName = null;
    this.allPermissions = allPermissions;
    this.selectedValues = {};
    this.roleEdit = new Role();
    return this.roleEdit;
  }
  editRole(role, allPermissions) {
    if (role) {
      this.isNewRole = false;
      this.showValidationErrors = true;
      this.editingRoleName = role.name;
      this.allPermissions = allPermissions;
      this.selectedValues = {};
      role.permissions.forEach((p) => this.selectedValues[p.value] = true);
      this.roleEdit = new Role();
      Object.assign(this.roleEdit, role);
      return this.roleEdit;
    } else {
      return this.newRole(allPermissions);
    }
  }
  get canManageRoles() {
    return this.accountService.userHasPermission(Permissions.manageRoles);
  }
  static \u0275fac = function RoleEditorComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleEditorComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoleEditorComponent, selectors: [["app-role-editor"]], viewQuery: function RoleEditorComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.form, _c06, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, outputs: { afterOnInit: "afterOnInit" }, decls: 2, vars: 1, consts: [["f", "ngForm"], ["roleName", "ngModel"], ["name", "roleEditorForm", "novalidate", ""], ["name", "roleEditorForm", "novalidate", "", 3, "ngSubmit"], [1, "row"], [1, "col-sm-5"], ["for", "roleName", 1, "col-form-label", "col-lg-3"], [1, "col-lg-9"], ["type", "text", "id", "roleName", "name", "roleName", "placeholder", "Enter role name", "required", "", "minlength", "2", "maxlength", "200", 1, "form-control", 3, "ngModelChange", "disabled", "ngClass", "ngModel"], [1, "col-sm-7"], ["for", "roleDescription", 1, "col-form-label", "col-lg-3"], ["type", "text", "id", "roleDescription", "name", "roleDescription", "placeholder", "Enter role description", 1, "form-control", 3, "ngModelChange", "disabled", "ngModel"], [1, "col-12"], [1, "invalid-feedback"], [1, "hr-separator", "edit-separator"], [1, "col-12", "card", "card-body", "bg-light", "well-sm", "permissionsRow"], [1, "hr-separator", "last-edit-separator"], [1, "col-5"], [1, "float-start"], [1, "col-7"], [1, "float-end"], [1, "row", "col-sm-6", "permissionsColumn"], ["href", "javascript:;", 1, "col-lg-5", "col-form-label", "group-name", 3, "click"], [1, "col-lg-7"], [1, "form-check"], [1, "clearfix"], ["type", "checkbox", 1, "form-check-input", 3, "ngModelChange", "disabled", "name", "id", "ngModel"], [1, "form-check-label", 3, "ngbTooltip", "for"], ["href", "javascript:;", 1, "btn", "btn-link", "text-link", "px-1", 3, "click"], ["type", "button", 1, "btn", "btn-danger", 3, "click", "disabled"], [1, "fa", "fa-times"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "fa", "fa-circle-o-notch", "fa-spin"], [1, "fa", "fa-save"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"]], template: function RoleEditorComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div");
      \u0275\u0275conditionalCreate(1, RoleEditorComponent_Conditional_1_Template, 41, 20, "form", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.formResetToggle ? 1 : -1);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, NgModel, NgForm, NgClass, NgbTooltip, TranslateModule, TranslatePipe, GroupByPipe], styles: ["\n\n.row[_ngcontent-%COMP%]:not(:last-child) {\n}\n.edit-separator[_ngcontent-%COMP%] {\n  margin: 10px 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.last-edit-separator[_ngcontent-%COMP%] {\n  margin-top: 15px;\n}\ninput.form-control[_ngcontent-%COMP%] {\n  border-left-width: 5px;\n}\n.invalid-feedback[_ngcontent-%COMP%] {\n  display: block;\n}\n.group-name[_ngcontent-%COMP%] {\n  padding-top: 0;\n  font-weight: 500;\n  padding-right: 0;\n}\na.group-name[_ngcontent-%COMP%] {\n  color: inherit;\n  text-decoration: none;\n  align-self: start;\n}\n.permissionsColumn[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.permissionsRow[_ngcontent-%COMP%] {\n  margin: 0 15px;\n}\n.well-sm[_ngcontent-%COMP%] {\n  padding: 0.5rem;\n}\n@media (min-width: 992px) {\n  .user-enabled[_ngcontent-%COMP%] {\n    margin-left: 40px;\n  }\n}\n/*# sourceMappingURL=role-editor.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoleEditorComponent, [{
    type: Component,
    args: [{ selector: "app-role-editor", imports: [FormsModule, NgClass, NgbTooltip, TranslateModule, GroupByPipe], template: `<div>\r
  @if (formResetToggle) {\r
    <form name="roleEditorForm" #f="ngForm" novalidate\r
          (ngSubmit)="f.form.valid ? save() :\r
            (!roleName.valid && showErrorAlert('Role name is required', 'Please enter a role name (minimum of 2 and maximum of 200 characters)'));">\r
      <div class="row">\r
        <div class="col-sm-5">\r
          <div class="row">\r
            <label class="col-form-label col-lg-3" for="roleName">{{'roles.editor.Name' | translate}}</label>\r
            <div class="col-lg-9">\r
              <input [disabled]="!canManageRoles" type="text" id="roleName" name="roleName" placeholder="Enter role name" class="form-control"\r
                     [ngClass]="{'is-valid': f.submitted && roleName.valid, 'is-invalid' : f.submitted && !roleName.valid}"\r
                     [(ngModel)]="roleEdit.name" #roleName="ngModel" required minlength="2" maxlength="200" />\r
            </div>\r
          </div>\r
        </div>\r
        <div class="col-sm-7">\r
          <div class="row">\r
            <label class="col-form-label col-lg-3" for="roleDescription">{{'roles.editor.Description' | translate}}</label>\r
            <div class="col-lg-9">\r
              <input [disabled]="!canManageRoles" type="text" id="roleDescription" name="roleDescription"\r
                     placeholder="Enter role description" class="form-control" [(ngModel)]="roleEdit.description" />\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <div class="row">\r
        <div class="col-12">\r
          @if (showValidationErrors && f.submitted && !roleName.valid) {\r
            <span class="invalid-feedback">\r
              {{'roles.editor.RoleNameRequired' | translate}}\r
            </span>\r
          }\r
        </div>\r
      </div>\r
      <div class="row">\r
        <div class="col-12">\r
          <hr class="hr-separator edit-separator" />\r
        </div>\r
      </div>\r
      <div class="row">\r
        <div class="col-12 card card-body bg-light well-sm permissionsRow">\r
          <div class="row">\r
            @for (permissionGroup of allPermissions | groupBy: 'groupName'; track permissionGroup; let i = $index) {\r
              <div class="row col-sm-6 permissionsColumn">\r
                <a class="col-lg-5 col-form-label group-name" (click)="toggleGroup(permissionGroup.key)" href="javascript:;">{{permissionGroup.key}}</a>\r
                <div class="col-lg-7">\r
                  @for (permission of permissionGroup.value; track permission) {\r
                    <div class="form-check">\r
                      <input [disabled]="!canManageRoles" name="checkboxes-{{permission['value']}}" id="checkboxes-{{permission['value']}}" type="checkbox"\r
                             class="form-check-input" [(ngModel)]="selectedValues[permission['value']]">\r
                      <label class="form-check-label" ngbTooltip="{{permission['description']}}" for="checkboxes-{{permission['value']}}">{{permission['name']}}</label>\r
                    </div>\r
                  }\r
                </div>\r
              </div>\r
              @if ((i + 1) % 2 === 0) {\r
                <div class="clearfix"></div>\r
              }\r
            }\r
          </div>\r
        </div>\r
      </div>\r
      <div class="row">\r
        <div class="col-12">\r
          <hr class="hr-separator last-edit-separator" />\r
        </div>\r
      </div>\r
      <div class="row">\r
        <div class="col-5">\r
          @if (canManageRoles) {\r
            <div class="float-start">\r
              <a (click)="selectAll()" href="javascript:;" class="btn btn-link text-link px-1">\r
                {{'roles.editor.SelectAll' | translate}}\r
              </a>|<a (click)="selectNone()" href="javascript:;" class="btn btn-link text-link px-1">\r
                {{'roles.editor.SelectNone' | translate}}\r
              </a>\r
            </div>\r
          }\r
        </div>\r
        <div class="col-7">\r
          <div ngPreserveWhitespaces class="float-end">\r
            @if (canManageRoles) {\r
              <button type="button" (click)="cancel()" class="btn btn-danger" [disabled]="isSaving">\r
                <i class='fa fa-times'></i> {{'roles.editor.Cancel' | translate}}\r
              </button>\r
\r
              <button type="submit" class="btn btn-primary" [disabled]="isSaving">\r
                @if (isSaving) {\r
                  <i class='fa fa-circle-o-notch fa-spin'></i> {{'roles.editor.Saving' | translate}}\r
                }@else {\r
                  <i class='fa fa-save'></i> {{'roles.editor.Save' | translate}}\r
                }\r
              </button>\r
            }\r
            @else {\r
              <button type="button" (click)="cancel()" class="btn btn-outline-secondary">{{'roles.editor.Close' | translate}}</button>\r
            }\r
          </div>\r
        </div>\r
      </div>\r
    </form>\r
  }\r
</div>\r
`, styles: ["/* src/app/components/controls/role-editor.component.scss */\n.row:not(:last-child) {\n}\n.edit-separator {\n  margin: 10px 5px;\n  border-top: 1px dashed currentColor;\n  background-color: inherit;\n}\n.last-edit-separator {\n  margin-top: 15px;\n}\ninput.form-control {\n  border-left-width: 5px;\n}\n.invalid-feedback {\n  display: block;\n}\n.group-name {\n  padding-top: 0;\n  font-weight: 500;\n  padding-right: 0;\n}\na.group-name {\n  color: inherit;\n  text-decoration: none;\n  align-self: start;\n}\n.permissionsColumn {\n  margin-bottom: 20px;\n}\n.permissionsRow {\n  margin: 0 15px;\n}\n.well-sm {\n  padding: 0.5rem;\n}\n@media (min-width: 992px) {\n  .user-enabled {\n    margin-left: 40px;\n  }\n}\n/*# sourceMappingURL=role-editor.component.css.map */\n"] }]
  }], null, { afterOnInit: [{ type: Output, args: ["afterOnInit"] }], form: [{ type: ViewChild, args: ["f", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoleEditorComponent, { className: "RoleEditorComponent", filePath: "src/app/components/controls/role-editor.component.ts", lineNumber: 26 });
})();

// src/app/components/controls/roles-management.component.ts
var _c07 = ["indexTemplate"];
var _c16 = ["actionsTemplate"];
var _c24 = ["editorModal"];
function RolesManagementComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 10)(1, "a", 12);
    \u0275\u0275listener("click", function RolesManagementComponent_Conditional_8_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.newRole());
    });
    \u0275\u0275element(2, "i", 13);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 1, "roles.management.NewRole"), " ");
  }
}
function RolesManagementComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const value_r4 = ctx.value;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(value_r4);
  }
}
function RolesManagementComponent_ng_template_12_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 15);
    \u0275\u0275listener("click", function RolesManagementComponent_ng_template_12_Conditional_0_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const row_r6 = \u0275\u0275nextContext().row;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.editRole(row_r6));
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " | ");
    \u0275\u0275elementStart(5, "a", 15);
    \u0275\u0275listener("click", function RolesManagementComponent_ng_template_12_Conditional_0_Template_a_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const row_r6 = \u0275\u0275nextContext().row;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteRole(row_r6));
    });
    \u0275\u0275element(6, "i", 17);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "roles.management.Edit"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 4, "roles.management.Delete"), " ");
  }
}
function RolesManagementComponent_ng_template_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 15);
    \u0275\u0275listener("click", function RolesManagementComponent_ng_template_12_Conditional_1_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const row_r6 = \u0275\u0275nextContext().row;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.editRole(row_r6));
    });
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "roles.management.Details"), " ");
  }
}
function RolesManagementComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, RolesManagementComponent_ng_template_12_Conditional_0_Template, 9, 6)(1, RolesManagementComponent_ng_template_12_Conditional_1_Template, 4, 3, "a", 14);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r2.canManageRoles ? 0 : 1);
  }
}
function RolesManagementComponent_ng_template_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4", 20);
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r2.editingRoleName ? \u0275\u0275pipeBind2(3, 1, "roles.management.EditRole", ctx_r2.editingRoleName) : \u0275\u0275pipeBind1(4, 4, "roles.management.NewRole"), " ");
  }
}
function RolesManagementComponent_ng_template_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4", 20);
    \u0275\u0275element(1, "i", 24);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(3, 1, "roles.management.RoleDetails", ctx_r2.editingRoleName), " ");
  }
}
function RolesManagementComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275conditionalCreate(1, RolesManagementComponent_ng_template_14_Conditional_1_Template, 5, 6, "h4", 20)(2, RolesManagementComponent_ng_template_14_Conditional_2_Template, 4, 4, "h4", 20);
    \u0275\u0275elementStart(3, "button", 21);
    \u0275\u0275listener("click", function RolesManagementComponent_ng_template_14_Template_button_click_3_listener() {
      const modal_r9 = \u0275\u0275restoreView(_r8).$implicit;
      return \u0275\u0275resetView(modal_r9.close());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 22)(5, "app-role-editor", 23, 3);
    \u0275\u0275listener("afterOnInit", function RolesManagementComponent_ng_template_14_Template_app_role_editor_afterOnInit_5_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setRoleEditorComponent($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.canManageRoles ? 1 : 2);
  }
}
var RolesManagementComponent = class _RolesManagementComponent {
  alertService = inject(AlertService);
  translationService = inject(AppTranslationService);
  accountService = inject(AccountService);
  modalService = inject(NgbModal);
  columns = [];
  rows = [];
  rowsCache = [];
  allPermissions = [];
  editedRole = null;
  sourceRole = null;
  editingRoleName = null;
  loadingIndicator = false;
  indexTemplate = viewChild.required("indexTemplate");
  actionsTemplate = viewChild.required("actionsTemplate");
  editorModalTemplate = viewChild.required("editorModal");
  roleEditor = null;
  ngOnInit() {
    const gT = (key) => this.translationService.getTranslation(key);
    this.columns = [
      { prop: "index", name: "#", width: 50, cellTemplate: this.indexTemplate(), canAutoResize: false },
      { prop: "name", name: gT("roles.management.Name"), width: 180 },
      { prop: "description", name: gT("roles.management.Description"), width: 320 },
      { prop: "usersCount", name: gT("roles.management.Users"), width: 50 },
      { name: "", width: 160, cellTemplate: this.actionsTemplate(), resizeable: false, canAutoResize: false, sortable: false, draggable: false }
    ];
    this.loadData();
  }
  setRoleEditorComponent(roleEditor) {
    this.roleEditor = roleEditor;
    if (this.sourceRole == null)
      this.editedRole = this.roleEditor.newRole(this.allPermissions);
    else
      this.editedRole = this.roleEditor.editRole(this.sourceRole, this.allPermissions);
  }
  addNewRoleToList() {
    if (this.sourceRole) {
      Object.assign(this.sourceRole, this.editedRole);
      let sourceIndex = this.rowsCache.indexOf(this.sourceRole, 0);
      if (sourceIndex > -1) {
        Utilities.moveArrayItem(this.rowsCache, sourceIndex, 0);
      }
      sourceIndex = this.rows.indexOf(this.sourceRole, 0);
      if (sourceIndex > -1) {
        Utilities.moveArrayItem(this.rows, sourceIndex, 0);
      }
      this.editedRole = null;
      this.sourceRole = null;
    } else {
      const role = new Role();
      Object.assign(role, this.editedRole);
      this.editedRole = null;
      let maxIndex = 0;
      for (const r of this.rowsCache) {
        if (r.index > maxIndex) {
          maxIndex = r.index;
        }
      }
      role.index = maxIndex + 1;
      this.rowsCache.splice(0, 0, role);
      this.rows.splice(0, 0, role);
      this.rows = [...this.rows];
    }
  }
  loadData() {
    this.alertService.startLoadingMessage();
    this.loadingIndicator = true;
    this.accountService.getRolesAndPermissions().subscribe({
      next: (results) => {
        this.alertService.stopLoadingMessage();
        this.loadingIndicator = false;
        const roles = results[0];
        const permissions = results[1];
        roles.forEach((role, index) => {
          role.index = index + 1;
        });
        this.rowsCache = [...roles];
        this.rows = roles;
        this.allPermissions = permissions;
      },
      error: (error) => {
        this.alertService.stopLoadingMessage();
        this.loadingIndicator = false;
        this.alertService.showStickyMessage("Load Error", `Unable to retrieve roles from the server.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
      }
    });
  }
  onSearchChanged(value) {
    this.rows = this.rowsCache.filter((r) => Utilities.searchArray(value, false, r.name, r.description));
  }
  newRole() {
    this.editingRoleName = null;
    this.sourceRole = null;
    this.openRoleEditor();
  }
  editRole(row) {
    this.editingRoleName = { name: row.name };
    this.sourceRole = row;
    this.openRoleEditor();
  }
  openRoleEditor() {
    const modalRef = this.modalService.open(this.editorModalTemplate(), {
      size: "lg",
      backdrop: "static"
    });
    modalRef.shown.subscribe(() => {
      if (!this.roleEditor)
        throw new Error("The role editor component was not set.");
      this.roleEditor.changesSavedCallback = () => {
        this.addNewRoleToList();
        modalRef.close();
      };
      this.roleEditor.changesCancelledCallback = () => {
        this.editedRole = null;
        this.sourceRole = null;
        modalRef.close();
      };
    });
    modalRef.hidden.subscribe(() => {
      if (!this.roleEditor)
        throw new Error("The role editor component was not set.");
      this.editingRoleName = null;
      this.roleEditor.resetForm(true);
      this.roleEditor = null;
    });
  }
  deleteRole(row) {
    this.alertService.showDialog(`Are you sure you want to delete the "${row.name}" role?`, DialogType.confirm, () => this.deleteRoleHelper(row));
  }
  deleteRoleHelper(row) {
    this.alertService.startLoadingMessage("Deleting...");
    this.loadingIndicator = true;
    this.accountService.deleteRole(row).subscribe({
      next: () => {
        this.alertService.stopLoadingMessage();
        this.loadingIndicator = false;
        this.rowsCache = this.rowsCache.filter((item) => item !== row);
        this.rows = this.rows.filter((item) => item !== row);
      },
      error: (error) => {
        this.alertService.stopLoadingMessage();
        this.loadingIndicator = false;
        this.alertService.showStickyMessage("Delete Error", `An error occurred whilst deleting the role.\r
Error: "${Utilities.getHttpResponseMessage(error)}"`, MessageSeverity.error, error);
      }
    });
  }
  get canManageRoles() {
    return this.accountService.userHasPermission(Permissions.manageRoles);
  }
  static \u0275fac = function RolesManagementComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RolesManagementComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RolesManagementComponent, selectors: [["app-roles-management"]], viewQuery: function RolesManagementComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.indexTemplate, _c07, 5)(ctx.actionsTemplate, _c16, 5)(ctx.editorModalTemplate, _c24, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(3);
    }
  }, decls: 16, vars: 13, consts: [["indexTemplate", ""], ["actionsTemplate", ""], ["editorModal", ""], ["roleEditor", ""], [1, "row", "control-box"], [1, "col-lg-8"], [1, "search-box"], [3, "searchChange", "placeholder"], [1, "col-lg-4", "pe-lg-5"], [1, "nav", "flex-column", "flex-lg-row", "justify-content-end"], [1, "nav-item", "toolbaritem"], [1, "material", "colored-header", "sm", "table-x", "table-striped", "table-hover", 3, "loadingIndicator", "rows", "rowHeight", "headerHeight", "footerHeight", "columns", "scrollbarV", "columnMode"], ["href", "javascript:;", 1, "nav-link", 3, "click"], [1, "fa", "fa-plus-circle"], ["href", "javascript:;", 1, "btn", "btn-link", "text-link", "btn-sm"], ["href", "javascript:;", 1, "btn", "btn-link", "text-link", "btn-sm", 3, "click"], ["aria-hidden", "true", 1, "fa", "fa-pencil-square-o"], ["aria-hidden", "true", 1, "fa", "fa-trash-o"], ["aria-hidden", "true", 1, "fa", "fa-eye"], [1, "modal-header"], [1, "modal-title"], ["type", "button", "title", "Close", "tabindex", "-1", 1, "btn-close", "fs-sm", 3, "click"], [1, "modal-body"], [3, "afterOnInit"], [1, "fa", "fa-shield"]], template: function RolesManagementComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div")(1, "div", 4)(2, "div", 5)(3, "div", 6)(4, "app-search-box", 7);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275listener("searchChange", function RolesManagementComponent_Template_app_search_box_searchChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSearchChanged($event));
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(6, "div", 8)(7, "ul", 9);
      \u0275\u0275conditionalCreate(8, RolesManagementComponent_Conditional_8_Template, 5, 3, "li", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(9, "ngx-datatable", 11);
      \u0275\u0275template(10, RolesManagementComponent_ng_template_10_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, RolesManagementComponent_ng_template_12_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(14, RolesManagementComponent_ng_template_14_Template, 7, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("placeholder", \u0275\u0275interpolate(\u0275\u0275pipeBind1(5, 11, "roles.management.Search")));
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.canManageRoles ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("loadingIndicator", ctx.loadingIndicator)("rows", ctx.rows)("rowHeight", 35)("headerHeight", 37)("footerHeight", 35)("columns", ctx.columns)("scrollbarV", true)("columnMode", "force");
    }
  }, dependencies: [SearchBoxComponent, NgxDatatableModule, DatatableComponent, RoleEditorComponent, TranslateModule, TranslatePipe], styles: ["\n\n.control-box[_ngcontent-%COMP%] {\n  margin-bottom: 5px;\n}\n.search-box[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.nav-item.toolbaritem[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  padding-top: 3px;\n  padding-bottom: 3px;\n  min-width: 100px;\n}\n/*# sourceMappingURL=roles-management.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RolesManagementComponent, [{
    type: Component,
    args: [{ selector: "app-roles-management", imports: [SearchBoxComponent, NgxDatatableModule, RoleEditorComponent, TranslateModule], template: `<div>\r
  <div class="row control-box">\r
    <div class="col-lg-8">\r
      <div class="search-box">\r
        <app-search-box (searchChange)="onSearchChanged($event)" placeholder="{{'roles.management.Search' | translate}}" />\r
      </div>\r
    </div>\r
    <div class="col-lg-4 pe-lg-5">\r
      <ul class="nav flex-column flex-lg-row justify-content-end">\r
        @if (canManageRoles) {\r
          <li class="nav-item toolbaritem">\r
            <a class="nav-link" href="javascript:;" (click)="newRole()">\r
              <i class="fa fa-plus-circle"></i> {{'roles.management.NewRole' | translate}}\r
            </a>\r
          </li>\r
        }\r
      </ul>\r
    </div>\r
  </div>\r
\r
  <ngx-datatable class="material colored-header sm table-x table-striped table-hover"\r
                 [loadingIndicator]="loadingIndicator"\r
                 [rows]="rows"\r
                 [rowHeight]="35"\r
                 [headerHeight]="37"\r
                 [footerHeight]="35"\r
                 [columns]="columns"\r
                 [scrollbarV]="true"\r
                 [columnMode]="'force'">\r
  </ngx-datatable>\r
\r
  <ng-template #indexTemplate let-value="value">\r
    <strong>{{value}}</strong>\r
  </ng-template>\r
\r
\r
  <ng-template #actionsTemplate let-row="row" let-value="value" let-i="index">\r
    @if (canManageRoles) {\r
      <a class="btn btn-link text-link btn-sm" href="javascript:;" (click)="editRole(row)">\r
        <i class="fa fa-pencil-square-o" aria-hidden="true"></i> {{'roles.management.Edit' | translate}}\r
      </a>\r
      |\r
      <a class="btn btn-link text-link btn-sm" href="javascript:;" (click)="deleteRole(row)">\r
        <i class="fa fa-trash-o" aria-hidden="true"></i> {{'roles.management.Delete' | translate}}\r
      </a>\r
    }\r
    @else {\r
      <a class="btn btn-link text-link btn-sm" href="javascript:;" (click)="editRole(row)">\r
        <i class="fa fa-eye" aria-hidden="true"></i> {{'roles.management.Details' | translate}}\r
      </a>\r
    }\r
  </ng-template>\r
\r
  <ng-template #editorModal let-modal>\r
    <div class="modal-header">\r
      @if (canManageRoles) {\r
        <h4 class="modal-title">\r
          <i class="fa fa-shield"></i>\r
          {{editingRoleName ? ('roles.management.EditRole' | translate:editingRoleName) : ('roles.management.NewRole' | translate)}}\r
        </h4>\r
      }\r
      @else {\r
        <h4 class="modal-title">\r
          <i class="fa fa-shield"></i> {{'roles.management.RoleDetails' | translate:editingRoleName}}\r
        </h4>\r
      }\r
      <button type="button" class="btn-close fs-sm" title="Close" (click)="modal.close()" tabindex="-1"></button>\r
    </div>\r
    <div class="modal-body">\r
      <app-role-editor #roleEditor (afterOnInit)="setRoleEditorComponent($event)" />\r
    </div>\r
  </ng-template>\r
</div>\r
`, styles: ["/* src/app/components/controls/roles-management.component.scss */\n.control-box {\n  margin-bottom: 5px;\n}\n.search-box {\n  margin: 0;\n}\n.nav-item.toolbaritem a {\n  padding-top: 3px;\n  padding-bottom: 3px;\n  min-width: 100px;\n}\n/*# sourceMappingURL=roles-management.component.css.map */\n"] }]
  }], null, { indexTemplate: [{ type: ViewChild, args: ["indexTemplate", { isSignal: true }] }], actionsTemplate: [{ type: ViewChild, args: ["actionsTemplate", { isSignal: true }] }], editorModalTemplate: [{ type: ViewChild, args: ["editorModal", { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RolesManagementComponent, { className: "RolesManagementComponent", filePath: "src/app/components/controls/roles-management.component.ts", lineNumber: 31 });
})();

// src/app/components/settings/settings.component.ts
function SettingsComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "hr", 11);
    \u0275\u0275elementStart(4, "div", 12);
    \u0275\u0275element(5, "app-user-info");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "settings.header.UserProfile"));
    \u0275\u0275advance(3);
    \u0275\u0275property("@fadeInOut", void 0);
  }
}
function SettingsComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "hr", 11);
    \u0275\u0275elementStart(4, "div", 12);
    \u0275\u0275element(5, "app-user-preferences");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "settings.header.UserPreferences"));
    \u0275\u0275advance(3);
    \u0275\u0275property("@fadeInOut", void 0);
  }
}
function SettingsComponent_Conditional_21_ng_template_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "app-users-management");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("@fadeInOut", void 0);
  }
}
function SettingsComponent_Conditional_21_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "hr", 11);
    \u0275\u0275conditionalCreate(4, SettingsComponent_Conditional_21_ng_template_5_Conditional_4_Template, 2, 1, "div", 14);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "settings.header.UsersManagements"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.showDatatable ? 4 : -1);
  }
}
function SettingsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 5)(1, "a", 6);
    \u0275\u0275element(2, "i", 13);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SettingsComponent_Conditional_21_ng_template_5_Template, 5, 4, "ng-template", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngbNavItem", ctx_r1.usersTab);
    \u0275\u0275advance();
    \u0275\u0275property("fragment", ctx_r1.usersTab);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "settings.tab.Users"), " ");
  }
}
function SettingsComponent_Conditional_22_ng_template_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "app-roles-management");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("@fadeInOut", void 0);
  }
}
function SettingsComponent_Conditional_22_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h4");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "hr", 11);
    \u0275\u0275conditionalCreate(4, SettingsComponent_Conditional_22_ng_template_5_Conditional_4_Template, 2, 1, "div", 14);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "settings.header.RolesManagement"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.showDatatable ? 4 : -1);
  }
}
function SettingsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 5)(1, "a", 6);
    \u0275\u0275element(2, "i", 15);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SettingsComponent_Conditional_22_ng_template_5_Template, 5, 4, "ng-template", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngbNavItem", ctx_r1.rolesTab);
    \u0275\u0275advance();
    \u0275\u0275property("fragment", ctx_r1.rolesTab);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 3, "settings.tab.Roles"), " ");
  }
}
var SettingsComponent = class _SettingsComponent {
  router = inject(Router);
  route = inject(ActivatedRoute);
  accountService = inject(AccountService);
  profileTab = "profile";
  preferencesTab = "preferences";
  usersTab = "users";
  rolesTab = "roles";
  activeTab = "";
  showDatatable = false;
  // Delays showing the table until tab is shown so column widths are calculated correctly
  fragmentSubscription;
  ngOnInit() {
    this.fragmentSubscription = this.route.fragment.subscribe((fragment) => this.setActiveTab(fragment));
  }
  ngAfterViewInit() {
    setTimeout(() => this.showDatatable = true);
  }
  ngOnDestroy() {
    this.fragmentSubscription?.unsubscribe();
  }
  setActiveTab(fragment) {
    fragment = fragment?.toLowerCase() ?? this.profileTab;
    const canViewTab = fragment === this.profileTab || fragment === this.preferencesTab || fragment === this.usersTab && this.canViewUsers || fragment === this.rolesTab && this.canViewRoles;
    if (canViewTab)
      this.activeTab = fragment;
    else
      this.router.navigate([], { fragment: this.profileTab });
  }
  get canViewUsers() {
    return this.accountService.userHasPermission(Permissions.viewUsers);
  }
  get canViewRoles() {
    return this.accountService.userHasPermission(Permissions.viewRoles);
  }
  static \u0275fac = function SettingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsComponent, selectors: [["app-settings"]], decls: 24, vars: 20, consts: [["tab", "ngbNav"], [1, "pageHeader"], ["aria-hidden", "true", 1, "fa", "fa-cog", "fa-lg", "page-caption"], [1, "d-sm-flex", "flex-row", "mb-2"], ["ngbNav", "", 1, "nav", "nav-tabs", "nav-tabs--vertical", "nav-tabs--left", 3, "activeIdChange", "shown", "activeId", "orientation", "animation"], [3, "ngbNavItem"], ["ngbNavLink", "", "routerLink", ".", 3, "fragment"], ["aria-hidden", "true", 1, "fa", "fa-user-circle-o", "fa-fw"], ["ngbNavContent", ""], ["aria-hidden", "true", 1, "fa", "fa-sliders", "fa-fw"], [1, "w-100", 3, "ngbNavOutlet"], [1, "hr-separator"], [1, "content-container", "ps-lg-2"], ["aria-hidden", "true", 1, "fa", "fa-users", "fa-fw"], [1, "content-container", "ps-lg-1"], ["aria-hidden", "true", 1, "fa", "fa-shield", "fa-fw"]], template: function SettingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "header", 1)(1, "h3");
      \u0275\u0275element(2, "i", 2);
      \u0275\u0275text(3);
      \u0275\u0275pipe(4, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div")(6, "div", 3)(7, "ul", 4, 0);
      \u0275\u0275listener("activeIdChange", function SettingsComponent_Template_ul_activeIdChange_7_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.showDatatable = false);
      })("shown", function SettingsComponent_Template_ul_shown_7_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.showDatatable = true);
      });
      \u0275\u0275elementStart(9, "li", 5)(10, "a", 6);
      \u0275\u0275element(11, "i", 7);
      \u0275\u0275text(12);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275template(14, SettingsComponent_ng_template_14_Template, 6, 4, "ng-template", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "li", 5)(16, "a", 6);
      \u0275\u0275element(17, "i", 9);
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275template(20, SettingsComponent_ng_template_20_Template, 6, 4, "ng-template", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(21, SettingsComponent_Conditional_21_Template, 6, 5, "li", 5);
      \u0275\u0275conditionalCreate(22, SettingsComponent_Conditional_22_Template, 6, 5, "li", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275element(23, "div", 10);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const tab_r3 = \u0275\u0275reference(8);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 14, "pageHeader.Settings"));
      \u0275\u0275advance(2);
      \u0275\u0275property("@fadeInOut", void 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("activeId", ctx.activeTab)("orientation", "vertical")("animation", false);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngbNavItem", ctx.profileTab);
      \u0275\u0275advance();
      \u0275\u0275property("fragment", ctx.profileTab);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(13, 16, "settings.tab.Profile"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngbNavItem", ctx.preferencesTab);
      \u0275\u0275advance();
      \u0275\u0275property("fragment", ctx.preferencesTab);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 18, "settings.tab.Preferences"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.canViewUsers ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.canViewRoles ? 22 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("ngbNavOutlet", tab_r3);
    }
  }, dependencies: [RouterLink, TranslateModule, NgbNavModule, NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole, NgbNavLink, NgbNavLinkBase, NgbNavOutlet, UserInfoComponent, UserPreferencesComponent, UsersManagementComponent, RolesManagementComponent, TranslatePipe], styles: ["\n\n.hr-separator[_ngcontent-%COMP%] {\n  margin-top: 0;\n  margin-bottom: 10px;\n}\n/*# sourceMappingURL=settings.component.css.map */"], data: { animation: [fadeInOut] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettingsComponent, [{
    type: Component,
    args: [{ selector: "app-settings", animations: [fadeInOut], imports: [
      RouterLink,
      TranslateModule,
      NgbNavModule,
      UserInfoComponent,
      UserPreferencesComponent,
      UsersManagementComponent,
      RolesManagementComponent
    ], template: `<header class="pageHeader">\r
  <h3><i class="fa fa-cog fa-lg page-caption" aria-hidden="true"></i> {{'pageHeader.Settings' | translate}}</h3>\r
</header>\r
\r
<div [@fadeInOut]>\r
  <div class="d-sm-flex flex-row mb-2">\r
    <ul ngbNav #tab="ngbNav" class="nav nav-tabs nav-tabs--vertical nav-tabs--left"\r
        [activeId]="activeTab" [orientation]="'vertical'" [animation]="false"\r
        (activeIdChange)="showDatatable = false" (shown)="showDatatable = true">\r
      <li [ngbNavItem]="profileTab">\r
        <a ngbNavLink routerLink="." [fragment]="profileTab">\r
          <i class="fa fa-user-circle-o fa-fw" aria-hidden="true"></i> {{'settings.tab.Profile' | translate}}\r
        </a>\r
        <ng-template ngbNavContent>\r
          <h4>{{'settings.header.UserProfile' | translate}}</h4>\r
          <hr class="hr-separator" />\r
          <div [@fadeInOut] class="content-container ps-lg-2">\r
            <app-user-info></app-user-info>\r
          </div>\r
        </ng-template>\r
      </li>\r
      <li [ngbNavItem]="preferencesTab">\r
        <a ngbNavLink routerLink="." [fragment]="preferencesTab">\r
          <i class="fa fa-sliders fa-fw" aria-hidden="true"></i> {{'settings.tab.Preferences' | translate}}\r
        </a>\r
        <ng-template ngbNavContent>\r
          <h4>{{'settings.header.UserPreferences' | translate}}</h4>\r
          <hr class="hr-separator" />\r
          <div [@fadeInOut] class="content-container ps-lg-2">\r
            <app-user-preferences></app-user-preferences>\r
          </div>\r
        </ng-template>\r
      </li>\r
      @if (canViewUsers) {\r
        <li [ngbNavItem]="usersTab">\r
          <a ngbNavLink routerLink="." [fragment]="usersTab">\r
            <i class="fa fa-users fa-fw" aria-hidden="true"></i> {{'settings.tab.Users' | translate}}\r
          </a>\r
          <ng-template ngbNavContent>\r
            <h4>{{'settings.header.UsersManagements' | translate}}</h4>\r
            <hr class="hr-separator" />\r
            @if (showDatatable){\r
              <div [@fadeInOut] class="content-container ps-lg-1">\r
                <app-users-management></app-users-management>\r
              </div>\r
            }\r
          </ng-template>\r
        </li>\r
      }\r
      @if (canViewRoles) {\r
        <li [ngbNavItem]="rolesTab">\r
          <a ngbNavLink routerLink="." [fragment]="rolesTab">\r
            <i class="fa fa-shield fa-fw" aria-hidden="true"></i> {{'settings.tab.Roles' | translate}}\r
          </a>\r
          <ng-template ngbNavContent>\r
            <h4>{{'settings.header.RolesManagement' | translate}}</h4>\r
            <hr class="hr-separator" />\r
            @if (showDatatable){\r
              <div [@fadeInOut] class="content-container ps-lg-1">\r
                <app-roles-management></app-roles-management>\r
              </div>\r
            }\r
          </ng-template>\r
        </li>\r
      }\r
    </ul>\r
    <div [ngbNavOutlet]="tab" class="w-100"></div>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/components/settings/settings.component.scss */\n.hr-separator {\n  margin-top: 0;\n  margin-bottom: 10px;\n}\n/*# sourceMappingURL=settings.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "src/app/components/settings/settings.component.ts", lineNumber: 31 });
})();
export {
  SettingsComponent
};
//# sourceMappingURL=chunk-NZXK35EW.js.map
