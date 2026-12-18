import {
  AuthService,
  ConfigurationService
} from "./chunk-X7XS6XI7.js";
import {
  NgClass,
  NgStyle,
  NgTemplateOutlet
} from "./chunk-2K2KGLE4.js";
import {
  HttpClient,
  HttpHeaders
} from "./chunk-VNUJVXTI.js";
import {
  ApplicationRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  DOCUMENT,
  DestroyRef,
  Directive,
  EMPTY,
  ElementRef,
  EnvironmentInjector,
  EventEmitter,
  HostBinding,
  HostListener,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  IterableDiffers,
  KeyValueDiffers,
  NgModule,
  NgZone,
  Observable,
  Output,
  Renderer2,
  Subject,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
  __decorate,
  afterEveryRender,
  afterNextRender,
  booleanAttribute,
  catchError,
  computed,
  contentChild,
  contentChildren,
  createComponent,
  delay,
  effect,
  endWith,
  filter,
  forkJoin,
  forwardRef,
  from,
  fromEvent,
  inject,
  input,
  linkedSignal,
  map,
  mergeMap,
  model,
  numberAttribute,
  of,
  output,
  race,
  setClassMetadata,
  signal,
  startWith,
  switchMap,
  take,
  takeUntil,
  tap,
  throwError,
  timer,
  untracked,
  viewChild,
  withLatestFrom,
  zip,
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
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵpureFunction5,
  ɵɵqueryAdvance,
  ɵɵqueryRefresh,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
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

// src/app/services/endpoint-base.service.ts
var EndpointBase = class _EndpointBase {
  authService = inject(AuthService);
  taskPauser = null;
  isRefreshingLogin = false;
  get requestHeaders() {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.authService.accessToken}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/plain, */*"
    });
    return { headers };
  }
  refreshLogin() {
    return this.authService.refreshLogin().pipe(catchError((error) => {
      return this.handleError(error, () => this.refreshLogin());
    }));
  }
  handleError(error, continuation) {
    if (error.status === 401) {
      if (this.isRefreshingLogin) {
        return this.pauseTask(continuation);
      }
      this.isRefreshingLogin = true;
      return from(this.authService.refreshLogin()).pipe(mergeMap(() => {
        this.isRefreshingLogin = false;
        this.resumeTasks(true);
        return continuation();
      }), catchError((refreshLoginError) => {
        this.isRefreshingLogin = false;
        this.resumeTasks(false);
        this.authService.reLogin();
        if (refreshLoginError.status === 401 || refreshLoginError.error && refreshLoginError.error.error === "invalid_grant") {
          return throwError(() => new Error("session expired"));
        } else {
          return throwError(() => refreshLoginError || new Error("server error"));
        }
      }));
    }
    if (error.error && error.error.error === "invalid_grant") {
      this.authService.reLogin();
      return throwError(() => error.error && error.error.error_description ? `session expired (${error.error.error_description})` : "session expired");
    } else {
      return throwError(() => error);
    }
  }
  pauseTask(continuation) {
    if (!this.taskPauser) {
      this.taskPauser = new Subject();
    }
    return this.taskPauser.pipe(switchMap((continueOp) => {
      return continueOp ? continuation() : throwError(() => new Error("session expired"));
    }));
  }
  resumeTasks(continueOp) {
    setTimeout(() => {
      if (this.taskPauser) {
        this.taskPauser.next(continueOp);
        this.taskPauser.complete();
        this.taskPauser = null;
      }
    });
  }
  static \u0275fac = function EndpointBase_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EndpointBase)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EndpointBase, factory: _EndpointBase.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EndpointBase, [{
    type: Injectable
  }], null, null);
})();

// src/app/services/account-endpoint.service.ts
var AccountEndpoint = class _AccountEndpoint extends EndpointBase {
  http = inject(HttpClient);
  configurations = inject(ConfigurationService);
  get usersUrl() {
    return this.configurations.baseUrl + "/api/account/users";
  }
  get userByUserNameUrl() {
    return this.configurations.baseUrl + "/api/account/users/username";
  }
  get currentUserUrl() {
    return this.configurations.baseUrl + "/api/account/users/me";
  }
  get currentUserPreferencesUrl() {
    return this.configurations.baseUrl + "/api/account/users/me/preferences";
  }
  get unblockUserUrl() {
    return this.configurations.baseUrl + "/api/account/users/unblock";
  }
  get rolesUrl() {
    return this.configurations.baseUrl + "/api/account/roles";
  }
  get roleByRoleNameUrl() {
    return this.configurations.baseUrl + "/api/account/roles/name";
  }
  get permissionsUrl() {
    return this.configurations.baseUrl + "/api/account/permissions";
  }
  getUserEndpoint(userId) {
    const endpointUrl = userId ? `${this.usersUrl}/${userId}` : this.currentUserUrl;
    return this.http.get(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUserEndpoint(userId));
    }));
  }
  getUserByUserNameEndpoint(userName) {
    const endpointUrl = `${this.userByUserNameUrl}/${userName}`;
    return this.http.get(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUserByUserNameEndpoint(userName));
    }));
  }
  getUsersEndpoint(page, pageSize) {
    const endpointUrl = page && pageSize ? `${this.usersUrl}/${page}/${pageSize}` : this.usersUrl;
    return this.http.get(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUsersEndpoint(page, pageSize));
    }));
  }
  getNewUserEndpoint(user) {
    return this.http.post(this.usersUrl, JSON.stringify(user), this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getNewUserEndpoint(user));
    }));
  }
  getUpdateUserEndpoint(user, userId) {
    const endpointUrl = userId ? `${this.usersUrl}/${userId}` : this.currentUserUrl;
    return this.http.put(endpointUrl, JSON.stringify(user), this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUpdateUserEndpoint(user, userId));
    }));
  }
  getPatchUpdateUserEndpoint(valueOrPatch, opOrUserId, path, from2, userId) {
    let endpointUrl;
    let patchDocument;
    if (path) {
      endpointUrl = userId ? `${this.usersUrl}/${userId}` : this.currentUserUrl;
      patchDocument = from2 ? [{ op: opOrUserId, from: from2, path }] : [{ op: opOrUserId, path, value: valueOrPatch }];
    } else {
      endpointUrl = opOrUserId ? `${this.usersUrl}/${opOrUserId}` : this.currentUserUrl;
      patchDocument = valueOrPatch;
    }
    return this.http.patch(endpointUrl, JSON.stringify(patchDocument), this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getPatchUpdateUserEndpoint(valueOrPatch, opOrUserId, path, from2, userId));
    }));
  }
  getUserPreferencesEndpoint() {
    return this.http.get(this.currentUserPreferencesUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUserPreferencesEndpoint());
    }));
  }
  getUpdateUserPreferencesEndpoint(configuration) {
    return this.http.put(this.currentUserPreferencesUrl, JSON.stringify(configuration), this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUpdateUserPreferencesEndpoint(configuration));
    }));
  }
  getUnblockUserEndpoint(userId) {
    const endpointUrl = `${this.unblockUserUrl}/${userId}`;
    return this.http.put(endpointUrl, null, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUnblockUserEndpoint(userId));
    }));
  }
  getDeleteUserEndpoint(userId) {
    const endpointUrl = `${this.usersUrl}/${userId}`;
    return this.http.delete(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getDeleteUserEndpoint(userId));
    }));
  }
  getRoleEndpoint(roleId) {
    const endpointUrl = `${this.rolesUrl}/${roleId}`;
    return this.http.get(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getRoleEndpoint(roleId));
    }));
  }
  getRoleByRoleNameEndpoint(roleName) {
    const endpointUrl = `${this.roleByRoleNameUrl}/${roleName}`;
    return this.http.get(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getRoleByRoleNameEndpoint(roleName));
    }));
  }
  getRolesEndpoint(page, pageSize) {
    const endpointUrl = page && pageSize ? `${this.rolesUrl}/${page}/${pageSize}` : this.rolesUrl;
    return this.http.get(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getRolesEndpoint(page, pageSize));
    }));
  }
  getNewRoleEndpoint(role) {
    return this.http.post(this.rolesUrl, JSON.stringify(role), this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getNewRoleEndpoint(role));
    }));
  }
  getUpdateRoleEndpoint(role, roleId) {
    const endpointUrl = `${this.rolesUrl}/${roleId}`;
    return this.http.put(endpointUrl, JSON.stringify(role), this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getUpdateRoleEndpoint(role, roleId));
    }));
  }
  getDeleteRoleEndpoint(roleId) {
    const endpointUrl = `${this.rolesUrl}/${roleId}`;
    return this.http.delete(endpointUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getDeleteRoleEndpoint(roleId));
    }));
  }
  getPermissionsEndpoint() {
    return this.http.get(this.permissionsUrl, this.requestHeaders).pipe(catchError((error) => {
      return this.handleError(error, () => this.getPermissionsEndpoint());
    }));
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275AccountEndpoint_BaseFactory;
    return function AccountEndpoint_Factory(__ngFactoryType__) {
      return (\u0275AccountEndpoint_BaseFactory || (\u0275AccountEndpoint_BaseFactory = \u0275\u0275getInheritedFactory(_AccountEndpoint)))(__ngFactoryType__ || _AccountEndpoint);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AccountEndpoint, factory: _AccountEndpoint.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountEndpoint, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/services/account.service.ts
var AccountService = class _AccountService {
  authService = inject(AuthService);
  accountEndpoint = inject(AccountEndpoint);
  static roleAddedOperation = "add";
  static roleDeletedOperation = "delete";
  static roleModifiedOperation = "modify";
  rolesChanged = new Subject();
  getUser(userId) {
    return this.accountEndpoint.getUserEndpoint(userId);
  }
  getUserAndRoles(userId) {
    return forkJoin([
      this.accountEndpoint.getUserEndpoint(userId),
      this.accountEndpoint.getRolesEndpoint()
    ]);
  }
  getUsers(page, pageSize) {
    return this.accountEndpoint.getUsersEndpoint(page, pageSize);
  }
  getUsersAndRoles(page, pageSize) {
    return forkJoin([
      this.accountEndpoint.getUsersEndpoint(page, pageSize),
      this.accountEndpoint.getRolesEndpoint()
    ]);
  }
  updateUser(user) {
    if (user.id) {
      return this.accountEndpoint.getUpdateUserEndpoint(user, user.id);
    } else {
      return this.accountEndpoint.getUserByUserNameEndpoint(user.userName).pipe(mergeMap((foundUser) => {
        user.id = foundUser.id;
        return this.accountEndpoint.getUpdateUserEndpoint(user, user.id);
      }));
    }
  }
  newUser(user) {
    return this.accountEndpoint.getNewUserEndpoint(user);
  }
  getUserPreferences() {
    return this.accountEndpoint.getUserPreferencesEndpoint();
  }
  updateUserPreferences(configuration) {
    return this.accountEndpoint.getUpdateUserPreferencesEndpoint(configuration);
  }
  deleteUser(userOrUserId) {
    if (typeof userOrUserId === "string") {
      return this.accountEndpoint.getDeleteUserEndpoint(userOrUserId).pipe(tap((user) => this.onRolesUserCountChanged(user.roles)));
    } else {
      if (userOrUserId.id) {
        return this.deleteUser(userOrUserId.id);
      } else {
        return this.accountEndpoint.getUserByUserNameEndpoint(userOrUserId.userName).pipe(mergeMap((user) => this.deleteUser(user.id)));
      }
    }
  }
  unblockUser(userId) {
    return this.accountEndpoint.getUnblockUserEndpoint(userId);
  }
  userHasPermission(permissionValue) {
    return this.permissions.some((p) => p === permissionValue);
  }
  refreshLoggedInUser() {
    return this.accountEndpoint.refreshLogin();
  }
  getRoles(page, pageSize) {
    return this.accountEndpoint.getRolesEndpoint(page, pageSize);
  }
  getRolesAndPermissions(page, pageSize) {
    return forkJoin([
      this.accountEndpoint.getRolesEndpoint(page, pageSize),
      this.accountEndpoint.getPermissionsEndpoint()
    ]);
  }
  updateRole(role) {
    if (role.id) {
      return this.accountEndpoint.getUpdateRoleEndpoint(role, role.id).pipe(tap(() => this.onRolesChanged([role], _AccountService.roleModifiedOperation)));
    } else {
      return this.accountEndpoint.getRoleByRoleNameEndpoint(role.name).pipe(mergeMap((foundRole) => {
        role.id = foundRole.id;
        return this.accountEndpoint.getUpdateRoleEndpoint(role, role.id);
      }), tap(() => this.onRolesChanged([role], _AccountService.roleModifiedOperation)));
    }
  }
  newRole(role) {
    return this.accountEndpoint.getNewRoleEndpoint(role).pipe(tap(() => this.onRolesChanged([role], _AccountService.roleAddedOperation)));
  }
  deleteRole(roleOrRoleId) {
    if (typeof roleOrRoleId === "string") {
      return this.accountEndpoint.getDeleteRoleEndpoint(roleOrRoleId).pipe(tap((data) => this.onRolesChanged([data], _AccountService.roleDeletedOperation)));
    } else {
      if (roleOrRoleId.id) {
        return this.deleteRole(roleOrRoleId.id);
      } else {
        return this.accountEndpoint.getRoleByRoleNameEndpoint(roleOrRoleId.name).pipe(mergeMap((role) => this.deleteRole(role.id)));
      }
    }
  }
  getPermissions() {
    return this.accountEndpoint.getPermissionsEndpoint();
  }
  onRolesChanged(roles, op) {
    this.rolesChanged.next({ roles, operation: op });
  }
  onRolesUserCountChanged(roles) {
    return this.onRolesChanged(roles, _AccountService.roleModifiedOperation);
  }
  getRolesChangedEvent() {
    return this.rolesChanged.asObservable();
  }
  get permissions() {
    return this.authService.userPermissions;
  }
  get currentUser() {
    return this.authService.currentUser;
  }
  static \u0275fac = function AccountService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccountService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AccountService, factory: _AccountService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/models/permission.model.ts
var Permissions = class {
  static viewUsers = "users.view";
  static manageUsers = "users.manage";
  static viewRoles = "roles.view";
  static manageRoles = "roles.manage";
  static assignRoles = "roles.assign";
};

// node_modules/@ng-bootstrap/ng-bootstrap/fesm2022/ng-bootstrap-ng-bootstrap-config.mjs
var NgbConfig = class _NgbConfig {
  constructor() {
    this.animation = true;
  }
  static {
    this.\u0275fac = function NgbConfig_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbConfig)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgbConfig,
      factory: _NgbConfig.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbConfig, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// node_modules/@popperjs/core/lib/enums.js
var top = "top";
var bottom = "bottom";
var right = "right";
var left = "left";
var auto = "auto";
var basePlacements = [top, bottom, right, left];
var start = "start";
var end = "end";
var clippingParents = "clippingParents";
var viewport = "viewport";
var popper = "popper";
var reference = "reference";
var variationPlacements = /* @__PURE__ */ basePlacements.reduce(function(acc, placement) {
  return acc.concat([placement + "-" + start, placement + "-" + end]);
}, []);
var placements = /* @__PURE__ */ [].concat(basePlacements, [auto]).reduce(function(acc, placement) {
  return acc.concat([placement, placement + "-" + start, placement + "-" + end]);
}, []);
var beforeRead = "beforeRead";
var read = "read";
var afterRead = "afterRead";
var beforeMain = "beforeMain";
var main = "main";
var afterMain = "afterMain";
var beforeWrite = "beforeWrite";
var write = "write";
var afterWrite = "afterWrite";
var modifierPhases = [beforeRead, read, afterRead, beforeMain, main, afterMain, beforeWrite, write, afterWrite];

// node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
function getNodeName(element) {
  return element ? (element.nodeName || "").toLowerCase() : null;
}

// node_modules/@popperjs/core/lib/dom-utils/getWindow.js
function getWindow(node) {
  if (node == null) {
    return window;
  }
  if (node.toString() !== "[object Window]") {
    var ownerDocument = node.ownerDocument;
    return ownerDocument ? ownerDocument.defaultView || window : window;
  }
  return node;
}

// node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
function isElement(node) {
  var OwnElement = getWindow(node).Element;
  return node instanceof OwnElement || node instanceof Element;
}
function isHTMLElement(node) {
  var OwnElement = getWindow(node).HTMLElement;
  return node instanceof OwnElement || node instanceof HTMLElement;
}
function isShadowRoot(node) {
  if (typeof ShadowRoot === "undefined") {
    return false;
  }
  var OwnElement = getWindow(node).ShadowRoot;
  return node instanceof OwnElement || node instanceof ShadowRoot;
}

// node_modules/@popperjs/core/lib/modifiers/applyStyles.js
function applyStyles(_ref) {
  var state = _ref.state;
  Object.keys(state.elements).forEach(function(name) {
    var style = state.styles[name] || {};
    var attributes = state.attributes[name] || {};
    var element = state.elements[name];
    if (!isHTMLElement(element) || !getNodeName(element)) {
      return;
    }
    Object.assign(element.style, style);
    Object.keys(attributes).forEach(function(name2) {
      var value = attributes[name2];
      if (value === false) {
        element.removeAttribute(name2);
      } else {
        element.setAttribute(name2, value === true ? "" : value);
      }
    });
  });
}
function effect2(_ref2) {
  var state = _ref2.state;
  var initialStyles = {
    popper: {
      position: state.options.strategy,
      left: "0",
      top: "0",
      margin: "0"
    },
    arrow: {
      position: "absolute"
    },
    reference: {}
  };
  Object.assign(state.elements.popper.style, initialStyles.popper);
  state.styles = initialStyles;
  if (state.elements.arrow) {
    Object.assign(state.elements.arrow.style, initialStyles.arrow);
  }
  return function() {
    Object.keys(state.elements).forEach(function(name) {
      var element = state.elements[name];
      var attributes = state.attributes[name] || {};
      var styleProperties = Object.keys(state.styles.hasOwnProperty(name) ? state.styles[name] : initialStyles[name]);
      var style = styleProperties.reduce(function(style2, property) {
        style2[property] = "";
        return style2;
      }, {});
      if (!isHTMLElement(element) || !getNodeName(element)) {
        return;
      }
      Object.assign(element.style, style);
      Object.keys(attributes).forEach(function(attribute) {
        element.removeAttribute(attribute);
      });
    });
  };
}
var applyStyles_default = {
  name: "applyStyles",
  enabled: true,
  phase: "write",
  fn: applyStyles,
  effect: effect2,
  requires: ["computeStyles"]
};

// node_modules/@popperjs/core/lib/utils/getBasePlacement.js
function getBasePlacement(placement) {
  return placement.split("-")[0];
}

// node_modules/@popperjs/core/lib/utils/math.js
var max = Math.max;
var min = Math.min;
var round = Math.round;

// node_modules/@popperjs/core/lib/utils/userAgent.js
function getUAString() {
  var uaData = navigator.userAgentData;
  if (uaData != null && uaData.brands && Array.isArray(uaData.brands)) {
    return uaData.brands.map(function(item) {
      return item.brand + "/" + item.version;
    }).join(" ");
  }
  return navigator.userAgent;
}

// node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
function isLayoutViewport() {
  return !/^((?!chrome|android).)*safari/i.test(getUAString());
}

// node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
function getBoundingClientRect(element, includeScale, isFixedStrategy) {
  if (includeScale === void 0) {
    includeScale = false;
  }
  if (isFixedStrategy === void 0) {
    isFixedStrategy = false;
  }
  var clientRect = element.getBoundingClientRect();
  var scaleX = 1;
  var scaleY = 1;
  if (includeScale && isHTMLElement(element)) {
    scaleX = element.offsetWidth > 0 ? round(clientRect.width) / element.offsetWidth || 1 : 1;
    scaleY = element.offsetHeight > 0 ? round(clientRect.height) / element.offsetHeight || 1 : 1;
  }
  var _ref = isElement(element) ? getWindow(element) : window, visualViewport = _ref.visualViewport;
  var addVisualOffsets = !isLayoutViewport() && isFixedStrategy;
  var x = (clientRect.left + (addVisualOffsets && visualViewport ? visualViewport.offsetLeft : 0)) / scaleX;
  var y = (clientRect.top + (addVisualOffsets && visualViewport ? visualViewport.offsetTop : 0)) / scaleY;
  var width = clientRect.width / scaleX;
  var height = clientRect.height / scaleY;
  return {
    width,
    height,
    top: y,
    right: x + width,
    bottom: y + height,
    left: x,
    x,
    y
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
function getLayoutRect(element) {
  var clientRect = getBoundingClientRect(element);
  var width = element.offsetWidth;
  var height = element.offsetHeight;
  if (Math.abs(clientRect.width - width) <= 1) {
    width = clientRect.width;
  }
  if (Math.abs(clientRect.height - height) <= 1) {
    height = clientRect.height;
  }
  return {
    x: element.offsetLeft,
    y: element.offsetTop,
    width,
    height
  };
}

// node_modules/@popperjs/core/lib/dom-utils/contains.js
function contains(parent, child) {
  var rootNode = child.getRootNode && child.getRootNode();
  if (parent.contains(child)) {
    return true;
  } else if (rootNode && isShadowRoot(rootNode)) {
    var next = child;
    do {
      if (next && parent.isSameNode(next)) {
        return true;
      }
      next = next.parentNode || next.host;
    } while (next);
  }
  return false;
}

// node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
function getComputedStyle(element) {
  return getWindow(element).getComputedStyle(element);
}

// node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
function isTableElement(element) {
  return ["table", "td", "th"].indexOf(getNodeName(element)) >= 0;
}

// node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
function getDocumentElement(element) {
  return ((isElement(element) ? element.ownerDocument : (
    // $FlowFixMe[prop-missing]
    element.document
  )) || window.document).documentElement;
}

// node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
function getParentNode(element) {
  if (getNodeName(element) === "html") {
    return element;
  }
  return (
    // this is a quicker (but less type safe) way to save quite some bytes from the bundle
    // $FlowFixMe[incompatible-return]
    // $FlowFixMe[prop-missing]
    element.assignedSlot || // step into the shadow DOM of the parent of a slotted node
    element.parentNode || // DOM Element detected
    (isShadowRoot(element) ? element.host : null) || // ShadowRoot detected
    // $FlowFixMe[incompatible-call]: HTMLElement is a Node
    getDocumentElement(element)
  );
}

// node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
function getTrueOffsetParent(element) {
  if (!isHTMLElement(element) || // https://github.com/popperjs/popper-core/issues/837
  getComputedStyle(element).position === "fixed") {
    return null;
  }
  return element.offsetParent;
}
function getContainingBlock(element) {
  var isFirefox = /firefox/i.test(getUAString());
  var isIE = /Trident/i.test(getUAString());
  if (isIE && isHTMLElement(element)) {
    var elementCss = getComputedStyle(element);
    if (elementCss.position === "fixed") {
      return null;
    }
  }
  var currentNode = getParentNode(element);
  if (isShadowRoot(currentNode)) {
    currentNode = currentNode.host;
  }
  while (isHTMLElement(currentNode) && ["html", "body"].indexOf(getNodeName(currentNode)) < 0) {
    var css = getComputedStyle(currentNode);
    if (css.transform !== "none" || css.perspective !== "none" || css.contain === "paint" || ["transform", "perspective"].indexOf(css.willChange) !== -1 || isFirefox && css.willChange === "filter" || isFirefox && css.filter && css.filter !== "none") {
      return currentNode;
    } else {
      currentNode = currentNode.parentNode;
    }
  }
  return null;
}
function getOffsetParent(element) {
  var window2 = getWindow(element);
  var offsetParent = getTrueOffsetParent(element);
  while (offsetParent && isTableElement(offsetParent) && getComputedStyle(offsetParent).position === "static") {
    offsetParent = getTrueOffsetParent(offsetParent);
  }
  if (offsetParent && (getNodeName(offsetParent) === "html" || getNodeName(offsetParent) === "body" && getComputedStyle(offsetParent).position === "static")) {
    return window2;
  }
  return offsetParent || getContainingBlock(element) || window2;
}

// node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
function getMainAxisFromPlacement(placement) {
  return ["top", "bottom"].indexOf(placement) >= 0 ? "x" : "y";
}

// node_modules/@popperjs/core/lib/utils/within.js
function within(min2, value, max2) {
  return max(min2, min(value, max2));
}
function withinMaxClamp(min2, value, max2) {
  var v = within(min2, value, max2);
  return v > max2 ? max2 : v;
}

// node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
function getFreshSideObject() {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
}

// node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
function mergePaddingObject(paddingObject) {
  return Object.assign({}, getFreshSideObject(), paddingObject);
}

// node_modules/@popperjs/core/lib/utils/expandToHashMap.js
function expandToHashMap(value, keys) {
  return keys.reduce(function(hashMap, key) {
    hashMap[key] = value;
    return hashMap;
  }, {});
}

// node_modules/@popperjs/core/lib/modifiers/arrow.js
var toPaddingObject = function toPaddingObject2(padding, state) {
  padding = typeof padding === "function" ? padding(Object.assign({}, state.rects, {
    placement: state.placement
  })) : padding;
  return mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
};
function arrow(_ref) {
  var _state$modifiersData$;
  var state = _ref.state, name = _ref.name, options = _ref.options;
  var arrowElement = state.elements.arrow;
  var popperOffsets2 = state.modifiersData.popperOffsets;
  var basePlacement = getBasePlacement(state.placement);
  var axis = getMainAxisFromPlacement(basePlacement);
  var isVertical = [left, right].indexOf(basePlacement) >= 0;
  var len = isVertical ? "height" : "width";
  if (!arrowElement || !popperOffsets2) {
    return;
  }
  var paddingObject = toPaddingObject(options.padding, state);
  var arrowRect = getLayoutRect(arrowElement);
  var minProp = axis === "y" ? top : left;
  var maxProp = axis === "y" ? bottom : right;
  var endDiff = state.rects.reference[len] + state.rects.reference[axis] - popperOffsets2[axis] - state.rects.popper[len];
  var startDiff = popperOffsets2[axis] - state.rects.reference[axis];
  var arrowOffsetParent = getOffsetParent(arrowElement);
  var clientSize = arrowOffsetParent ? axis === "y" ? arrowOffsetParent.clientHeight || 0 : arrowOffsetParent.clientWidth || 0 : 0;
  var centerToReference = endDiff / 2 - startDiff / 2;
  var min2 = paddingObject[minProp];
  var max2 = clientSize - arrowRect[len] - paddingObject[maxProp];
  var center = clientSize / 2 - arrowRect[len] / 2 + centerToReference;
  var offset2 = within(min2, center, max2);
  var axisProp = axis;
  state.modifiersData[name] = (_state$modifiersData$ = {}, _state$modifiersData$[axisProp] = offset2, _state$modifiersData$.centerOffset = offset2 - center, _state$modifiersData$);
}
function effect3(_ref2) {
  var state = _ref2.state, options = _ref2.options;
  var _options$element = options.element, arrowElement = _options$element === void 0 ? "[data-popper-arrow]" : _options$element;
  if (arrowElement == null) {
    return;
  }
  if (typeof arrowElement === "string") {
    arrowElement = state.elements.popper.querySelector(arrowElement);
    if (!arrowElement) {
      return;
    }
  }
  if (!contains(state.elements.popper, arrowElement)) {
    return;
  }
  state.elements.arrow = arrowElement;
}
var arrow_default = {
  name: "arrow",
  enabled: true,
  phase: "main",
  fn: arrow,
  effect: effect3,
  requires: ["popperOffsets"],
  requiresIfExists: ["preventOverflow"]
};

// node_modules/@popperjs/core/lib/utils/getVariation.js
function getVariation(placement) {
  return placement.split("-")[1];
}

// node_modules/@popperjs/core/lib/modifiers/computeStyles.js
var unsetSides = {
  top: "auto",
  right: "auto",
  bottom: "auto",
  left: "auto"
};
function roundOffsetsByDPR(_ref, win) {
  var x = _ref.x, y = _ref.y;
  var dpr = win.devicePixelRatio || 1;
  return {
    x: round(x * dpr) / dpr || 0,
    y: round(y * dpr) / dpr || 0
  };
}
function mapToStyles(_ref2) {
  var _Object$assign2;
  var popper2 = _ref2.popper, popperRect = _ref2.popperRect, placement = _ref2.placement, variation = _ref2.variation, offsets = _ref2.offsets, position = _ref2.position, gpuAcceleration = _ref2.gpuAcceleration, adaptive = _ref2.adaptive, roundOffsets = _ref2.roundOffsets, isFixed = _ref2.isFixed;
  var _offsets$x = offsets.x, x = _offsets$x === void 0 ? 0 : _offsets$x, _offsets$y = offsets.y, y = _offsets$y === void 0 ? 0 : _offsets$y;
  var _ref3 = typeof roundOffsets === "function" ? roundOffsets({
    x,
    y
  }) : {
    x,
    y
  };
  x = _ref3.x;
  y = _ref3.y;
  var hasX = offsets.hasOwnProperty("x");
  var hasY = offsets.hasOwnProperty("y");
  var sideX = left;
  var sideY = top;
  var win = window;
  if (adaptive) {
    var offsetParent = getOffsetParent(popper2);
    var heightProp = "clientHeight";
    var widthProp = "clientWidth";
    if (offsetParent === getWindow(popper2)) {
      offsetParent = getDocumentElement(popper2);
      if (getComputedStyle(offsetParent).position !== "static" && position === "absolute") {
        heightProp = "scrollHeight";
        widthProp = "scrollWidth";
      }
    }
    offsetParent = offsetParent;
    if (placement === top || (placement === left || placement === right) && variation === end) {
      sideY = bottom;
      var offsetY = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.height : (
        // $FlowFixMe[prop-missing]
        offsetParent[heightProp]
      );
      y -= offsetY - popperRect.height;
      y *= gpuAcceleration ? 1 : -1;
    }
    if (placement === left || (placement === top || placement === bottom) && variation === end) {
      sideX = right;
      var offsetX = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.width : (
        // $FlowFixMe[prop-missing]
        offsetParent[widthProp]
      );
      x -= offsetX - popperRect.width;
      x *= gpuAcceleration ? 1 : -1;
    }
  }
  var commonStyles = Object.assign({
    position
  }, adaptive && unsetSides);
  var _ref4 = roundOffsets === true ? roundOffsetsByDPR({
    x,
    y
  }, getWindow(popper2)) : {
    x,
    y
  };
  x = _ref4.x;
  y = _ref4.y;
  if (gpuAcceleration) {
    var _Object$assign;
    return Object.assign({}, commonStyles, (_Object$assign = {}, _Object$assign[sideY] = hasY ? "0" : "", _Object$assign[sideX] = hasX ? "0" : "", _Object$assign.transform = (win.devicePixelRatio || 1) <= 1 ? "translate(" + x + "px, " + y + "px)" : "translate3d(" + x + "px, " + y + "px, 0)", _Object$assign));
  }
  return Object.assign({}, commonStyles, (_Object$assign2 = {}, _Object$assign2[sideY] = hasY ? y + "px" : "", _Object$assign2[sideX] = hasX ? x + "px" : "", _Object$assign2.transform = "", _Object$assign2));
}
function computeStyles(_ref5) {
  var state = _ref5.state, options = _ref5.options;
  var _options$gpuAccelerat = options.gpuAcceleration, gpuAcceleration = _options$gpuAccelerat === void 0 ? true : _options$gpuAccelerat, _options$adaptive = options.adaptive, adaptive = _options$adaptive === void 0 ? true : _options$adaptive, _options$roundOffsets = options.roundOffsets, roundOffsets = _options$roundOffsets === void 0 ? true : _options$roundOffsets;
  var commonStyles = {
    placement: getBasePlacement(state.placement),
    variation: getVariation(state.placement),
    popper: state.elements.popper,
    popperRect: state.rects.popper,
    gpuAcceleration,
    isFixed: state.options.strategy === "fixed"
  };
  if (state.modifiersData.popperOffsets != null) {
    state.styles.popper = Object.assign({}, state.styles.popper, mapToStyles(Object.assign({}, commonStyles, {
      offsets: state.modifiersData.popperOffsets,
      position: state.options.strategy,
      adaptive,
      roundOffsets
    })));
  }
  if (state.modifiersData.arrow != null) {
    state.styles.arrow = Object.assign({}, state.styles.arrow, mapToStyles(Object.assign({}, commonStyles, {
      offsets: state.modifiersData.arrow,
      position: "absolute",
      adaptive: false,
      roundOffsets
    })));
  }
  state.attributes.popper = Object.assign({}, state.attributes.popper, {
    "data-popper-placement": state.placement
  });
}
var computeStyles_default = {
  name: "computeStyles",
  enabled: true,
  phase: "beforeWrite",
  fn: computeStyles,
  data: {}
};

// node_modules/@popperjs/core/lib/modifiers/eventListeners.js
var passive = {
  passive: true
};
function effect4(_ref) {
  var state = _ref.state, instance = _ref.instance, options = _ref.options;
  var _options$scroll = options.scroll, scroll = _options$scroll === void 0 ? true : _options$scroll, _options$resize = options.resize, resize = _options$resize === void 0 ? true : _options$resize;
  var window2 = getWindow(state.elements.popper);
  var scrollParents = [].concat(state.scrollParents.reference, state.scrollParents.popper);
  if (scroll) {
    scrollParents.forEach(function(scrollParent) {
      scrollParent.addEventListener("scroll", instance.update, passive);
    });
  }
  if (resize) {
    window2.addEventListener("resize", instance.update, passive);
  }
  return function() {
    if (scroll) {
      scrollParents.forEach(function(scrollParent) {
        scrollParent.removeEventListener("scroll", instance.update, passive);
      });
    }
    if (resize) {
      window2.removeEventListener("resize", instance.update, passive);
    }
  };
}
var eventListeners_default = {
  name: "eventListeners",
  enabled: true,
  phase: "write",
  fn: function fn() {
  },
  effect: effect4,
  data: {}
};

// node_modules/@popperjs/core/lib/utils/getOppositePlacement.js
var hash = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function getOppositePlacement(placement) {
  return placement.replace(/left|right|bottom|top/g, function(matched) {
    return hash[matched];
  });
}

// node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
var hash2 = {
  start: "end",
  end: "start"
};
function getOppositeVariationPlacement(placement) {
  return placement.replace(/start|end/g, function(matched) {
    return hash2[matched];
  });
}

// node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
function getWindowScroll(node) {
  var win = getWindow(node);
  var scrollLeft = win.pageXOffset;
  var scrollTop = win.pageYOffset;
  return {
    scrollLeft,
    scrollTop
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
function getWindowScrollBarX(element) {
  return getBoundingClientRect(getDocumentElement(element)).left + getWindowScroll(element).scrollLeft;
}

// node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
function getViewportRect(element, strategy) {
  var win = getWindow(element);
  var html = getDocumentElement(element);
  var visualViewport = win.visualViewport;
  var width = html.clientWidth;
  var height = html.clientHeight;
  var x = 0;
  var y = 0;
  if (visualViewport) {
    width = visualViewport.width;
    height = visualViewport.height;
    var layoutViewport = isLayoutViewport();
    if (layoutViewport || !layoutViewport && strategy === "fixed") {
      x = visualViewport.offsetLeft;
      y = visualViewport.offsetTop;
    }
  }
  return {
    width,
    height,
    x: x + getWindowScrollBarX(element),
    y
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
function getDocumentRect(element) {
  var _element$ownerDocumen;
  var html = getDocumentElement(element);
  var winScroll = getWindowScroll(element);
  var body = (_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body;
  var width = max(html.scrollWidth, html.clientWidth, body ? body.scrollWidth : 0, body ? body.clientWidth : 0);
  var height = max(html.scrollHeight, html.clientHeight, body ? body.scrollHeight : 0, body ? body.clientHeight : 0);
  var x = -winScroll.scrollLeft + getWindowScrollBarX(element);
  var y = -winScroll.scrollTop;
  if (getComputedStyle(body || html).direction === "rtl") {
    x += max(html.clientWidth, body ? body.clientWidth : 0) - width;
  }
  return {
    width,
    height,
    x,
    y
  };
}

// node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
function isScrollParent(element) {
  var _getComputedStyle = getComputedStyle(element), overflow = _getComputedStyle.overflow, overflowX = _getComputedStyle.overflowX, overflowY = _getComputedStyle.overflowY;
  return /auto|scroll|overlay|hidden/.test(overflow + overflowY + overflowX);
}

// node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
function getScrollParent(node) {
  if (["html", "body", "#document"].indexOf(getNodeName(node)) >= 0) {
    return node.ownerDocument.body;
  }
  if (isHTMLElement(node) && isScrollParent(node)) {
    return node;
  }
  return getScrollParent(getParentNode(node));
}

// node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
function listScrollParents(element, list) {
  var _element$ownerDocumen;
  if (list === void 0) {
    list = [];
  }
  var scrollParent = getScrollParent(element);
  var isBody = scrollParent === ((_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body);
  var win = getWindow(scrollParent);
  var target = isBody ? [win].concat(win.visualViewport || [], isScrollParent(scrollParent) ? scrollParent : []) : scrollParent;
  var updatedList = list.concat(target);
  return isBody ? updatedList : (
    // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
    updatedList.concat(listScrollParents(getParentNode(target)))
  );
}

// node_modules/@popperjs/core/lib/utils/rectToClientRect.js
function rectToClientRect(rect) {
  return Object.assign({}, rect, {
    left: rect.x,
    top: rect.y,
    right: rect.x + rect.width,
    bottom: rect.y + rect.height
  });
}

// node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
function getInnerBoundingClientRect(element, strategy) {
  var rect = getBoundingClientRect(element, false, strategy === "fixed");
  rect.top = rect.top + element.clientTop;
  rect.left = rect.left + element.clientLeft;
  rect.bottom = rect.top + element.clientHeight;
  rect.right = rect.left + element.clientWidth;
  rect.width = element.clientWidth;
  rect.height = element.clientHeight;
  rect.x = rect.left;
  rect.y = rect.top;
  return rect;
}
function getClientRectFromMixedType(element, clippingParent, strategy) {
  return clippingParent === viewport ? rectToClientRect(getViewportRect(element, strategy)) : isElement(clippingParent) ? getInnerBoundingClientRect(clippingParent, strategy) : rectToClientRect(getDocumentRect(getDocumentElement(element)));
}
function getClippingParents(element) {
  var clippingParents2 = listScrollParents(getParentNode(element));
  var canEscapeClipping = ["absolute", "fixed"].indexOf(getComputedStyle(element).position) >= 0;
  var clipperElement = canEscapeClipping && isHTMLElement(element) ? getOffsetParent(element) : element;
  if (!isElement(clipperElement)) {
    return [];
  }
  return clippingParents2.filter(function(clippingParent) {
    return isElement(clippingParent) && contains(clippingParent, clipperElement) && getNodeName(clippingParent) !== "body";
  });
}
function getClippingRect(element, boundary, rootBoundary, strategy) {
  var mainClippingParents = boundary === "clippingParents" ? getClippingParents(element) : [].concat(boundary);
  var clippingParents2 = [].concat(mainClippingParents, [rootBoundary]);
  var firstClippingParent = clippingParents2[0];
  var clippingRect = clippingParents2.reduce(function(accRect, clippingParent) {
    var rect = getClientRectFromMixedType(element, clippingParent, strategy);
    accRect.top = max(rect.top, accRect.top);
    accRect.right = min(rect.right, accRect.right);
    accRect.bottom = min(rect.bottom, accRect.bottom);
    accRect.left = max(rect.left, accRect.left);
    return accRect;
  }, getClientRectFromMixedType(element, firstClippingParent, strategy));
  clippingRect.width = clippingRect.right - clippingRect.left;
  clippingRect.height = clippingRect.bottom - clippingRect.top;
  clippingRect.x = clippingRect.left;
  clippingRect.y = clippingRect.top;
  return clippingRect;
}

// node_modules/@popperjs/core/lib/utils/computeOffsets.js
function computeOffsets(_ref) {
  var reference2 = _ref.reference, element = _ref.element, placement = _ref.placement;
  var basePlacement = placement ? getBasePlacement(placement) : null;
  var variation = placement ? getVariation(placement) : null;
  var commonX = reference2.x + reference2.width / 2 - element.width / 2;
  var commonY = reference2.y + reference2.height / 2 - element.height / 2;
  var offsets;
  switch (basePlacement) {
    case top:
      offsets = {
        x: commonX,
        y: reference2.y - element.height
      };
      break;
    case bottom:
      offsets = {
        x: commonX,
        y: reference2.y + reference2.height
      };
      break;
    case right:
      offsets = {
        x: reference2.x + reference2.width,
        y: commonY
      };
      break;
    case left:
      offsets = {
        x: reference2.x - element.width,
        y: commonY
      };
      break;
    default:
      offsets = {
        x: reference2.x,
        y: reference2.y
      };
  }
  var mainAxis = basePlacement ? getMainAxisFromPlacement(basePlacement) : null;
  if (mainAxis != null) {
    var len = mainAxis === "y" ? "height" : "width";
    switch (variation) {
      case start:
        offsets[mainAxis] = offsets[mainAxis] - (reference2[len] / 2 - element[len] / 2);
        break;
      case end:
        offsets[mainAxis] = offsets[mainAxis] + (reference2[len] / 2 - element[len] / 2);
        break;
      default:
    }
  }
  return offsets;
}

// node_modules/@popperjs/core/lib/utils/detectOverflow.js
function detectOverflow(state, options) {
  if (options === void 0) {
    options = {};
  }
  var _options = options, _options$placement = _options.placement, placement = _options$placement === void 0 ? state.placement : _options$placement, _options$strategy = _options.strategy, strategy = _options$strategy === void 0 ? state.strategy : _options$strategy, _options$boundary = _options.boundary, boundary = _options$boundary === void 0 ? clippingParents : _options$boundary, _options$rootBoundary = _options.rootBoundary, rootBoundary = _options$rootBoundary === void 0 ? viewport : _options$rootBoundary, _options$elementConte = _options.elementContext, elementContext = _options$elementConte === void 0 ? popper : _options$elementConte, _options$altBoundary = _options.altBoundary, altBoundary = _options$altBoundary === void 0 ? false : _options$altBoundary, _options$padding = _options.padding, padding = _options$padding === void 0 ? 0 : _options$padding;
  var paddingObject = mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
  var altContext = elementContext === popper ? reference : popper;
  var popperRect = state.rects.popper;
  var element = state.elements[altBoundary ? altContext : elementContext];
  var clippingClientRect = getClippingRect(isElement(element) ? element : element.contextElement || getDocumentElement(state.elements.popper), boundary, rootBoundary, strategy);
  var referenceClientRect = getBoundingClientRect(state.elements.reference);
  var popperOffsets2 = computeOffsets({
    reference: referenceClientRect,
    element: popperRect,
    strategy: "absolute",
    placement
  });
  var popperClientRect = rectToClientRect(Object.assign({}, popperRect, popperOffsets2));
  var elementClientRect = elementContext === popper ? popperClientRect : referenceClientRect;
  var overflowOffsets = {
    top: clippingClientRect.top - elementClientRect.top + paddingObject.top,
    bottom: elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom,
    left: clippingClientRect.left - elementClientRect.left + paddingObject.left,
    right: elementClientRect.right - clippingClientRect.right + paddingObject.right
  };
  var offsetData = state.modifiersData.offset;
  if (elementContext === popper && offsetData) {
    var offset2 = offsetData[placement];
    Object.keys(overflowOffsets).forEach(function(key) {
      var multiply = [right, bottom].indexOf(key) >= 0 ? 1 : -1;
      var axis = [top, bottom].indexOf(key) >= 0 ? "y" : "x";
      overflowOffsets[key] += offset2[axis] * multiply;
    });
  }
  return overflowOffsets;
}

// node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
function computeAutoPlacement(state, options) {
  if (options === void 0) {
    options = {};
  }
  var _options = options, placement = _options.placement, boundary = _options.boundary, rootBoundary = _options.rootBoundary, padding = _options.padding, flipVariations = _options.flipVariations, _options$allowedAutoP = _options.allowedAutoPlacements, allowedAutoPlacements = _options$allowedAutoP === void 0 ? placements : _options$allowedAutoP;
  var variation = getVariation(placement);
  var placements2 = variation ? flipVariations ? variationPlacements : variationPlacements.filter(function(placement2) {
    return getVariation(placement2) === variation;
  }) : basePlacements;
  var allowedPlacements = placements2.filter(function(placement2) {
    return allowedAutoPlacements.indexOf(placement2) >= 0;
  });
  if (allowedPlacements.length === 0) {
    allowedPlacements = placements2;
  }
  var overflows = allowedPlacements.reduce(function(acc, placement2) {
    acc[placement2] = detectOverflow(state, {
      placement: placement2,
      boundary,
      rootBoundary,
      padding
    })[getBasePlacement(placement2)];
    return acc;
  }, {});
  return Object.keys(overflows).sort(function(a, b) {
    return overflows[a] - overflows[b];
  });
}

// node_modules/@popperjs/core/lib/modifiers/flip.js
function getExpandedFallbackPlacements(placement) {
  if (getBasePlacement(placement) === auto) {
    return [];
  }
  var oppositePlacement = getOppositePlacement(placement);
  return [getOppositeVariationPlacement(placement), oppositePlacement, getOppositeVariationPlacement(oppositePlacement)];
}
function flip(_ref) {
  var state = _ref.state, options = _ref.options, name = _ref.name;
  if (state.modifiersData[name]._skip) {
    return;
  }
  var _options$mainAxis = options.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options.altAxis, checkAltAxis = _options$altAxis === void 0 ? true : _options$altAxis, specifiedFallbackPlacements = options.fallbackPlacements, padding = options.padding, boundary = options.boundary, rootBoundary = options.rootBoundary, altBoundary = options.altBoundary, _options$flipVariatio = options.flipVariations, flipVariations = _options$flipVariatio === void 0 ? true : _options$flipVariatio, allowedAutoPlacements = options.allowedAutoPlacements;
  var preferredPlacement = state.options.placement;
  var basePlacement = getBasePlacement(preferredPlacement);
  var isBasePlacement = basePlacement === preferredPlacement;
  var fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipVariations ? [getOppositePlacement(preferredPlacement)] : getExpandedFallbackPlacements(preferredPlacement));
  var placements2 = [preferredPlacement].concat(fallbackPlacements).reduce(function(acc, placement2) {
    return acc.concat(getBasePlacement(placement2) === auto ? computeAutoPlacement(state, {
      placement: placement2,
      boundary,
      rootBoundary,
      padding,
      flipVariations,
      allowedAutoPlacements
    }) : placement2);
  }, []);
  var referenceRect = state.rects.reference;
  var popperRect = state.rects.popper;
  var checksMap = /* @__PURE__ */ new Map();
  var makeFallbackChecks = true;
  var firstFittingPlacement = placements2[0];
  for (var i = 0; i < placements2.length; i++) {
    var placement = placements2[i];
    var _basePlacement = getBasePlacement(placement);
    var isStartVariation = getVariation(placement) === start;
    var isVertical = [top, bottom].indexOf(_basePlacement) >= 0;
    var len = isVertical ? "width" : "height";
    var overflow = detectOverflow(state, {
      placement,
      boundary,
      rootBoundary,
      altBoundary,
      padding
    });
    var mainVariationSide = isVertical ? isStartVariation ? right : left : isStartVariation ? bottom : top;
    if (referenceRect[len] > popperRect[len]) {
      mainVariationSide = getOppositePlacement(mainVariationSide);
    }
    var altVariationSide = getOppositePlacement(mainVariationSide);
    var checks = [];
    if (checkMainAxis) {
      checks.push(overflow[_basePlacement] <= 0);
    }
    if (checkAltAxis) {
      checks.push(overflow[mainVariationSide] <= 0, overflow[altVariationSide] <= 0);
    }
    if (checks.every(function(check) {
      return check;
    })) {
      firstFittingPlacement = placement;
      makeFallbackChecks = false;
      break;
    }
    checksMap.set(placement, checks);
  }
  if (makeFallbackChecks) {
    var numberOfChecks = flipVariations ? 3 : 1;
    var _loop = function _loop2(_i2) {
      var fittingPlacement = placements2.find(function(placement2) {
        var checks2 = checksMap.get(placement2);
        if (checks2) {
          return checks2.slice(0, _i2).every(function(check) {
            return check;
          });
        }
      });
      if (fittingPlacement) {
        firstFittingPlacement = fittingPlacement;
        return "break";
      }
    };
    for (var _i = numberOfChecks; _i > 0; _i--) {
      var _ret = _loop(_i);
      if (_ret === "break") break;
    }
  }
  if (state.placement !== firstFittingPlacement) {
    state.modifiersData[name]._skip = true;
    state.placement = firstFittingPlacement;
    state.reset = true;
  }
}
var flip_default = {
  name: "flip",
  enabled: true,
  phase: "main",
  fn: flip,
  requiresIfExists: ["offset"],
  data: {
    _skip: false
  }
};

// node_modules/@popperjs/core/lib/modifiers/offset.js
function distanceAndSkiddingToXY(placement, rects, offset2) {
  var basePlacement = getBasePlacement(placement);
  var invertDistance = [left, top].indexOf(basePlacement) >= 0 ? -1 : 1;
  var _ref = typeof offset2 === "function" ? offset2(Object.assign({}, rects, {
    placement
  })) : offset2, skidding = _ref[0], distance = _ref[1];
  skidding = skidding || 0;
  distance = (distance || 0) * invertDistance;
  return [left, right].indexOf(basePlacement) >= 0 ? {
    x: distance,
    y: skidding
  } : {
    x: skidding,
    y: distance
  };
}
function offset(_ref2) {
  var state = _ref2.state, options = _ref2.options, name = _ref2.name;
  var _options$offset = options.offset, offset2 = _options$offset === void 0 ? [0, 0] : _options$offset;
  var data = placements.reduce(function(acc, placement) {
    acc[placement] = distanceAndSkiddingToXY(placement, state.rects, offset2);
    return acc;
  }, {});
  var _data$state$placement = data[state.placement], x = _data$state$placement.x, y = _data$state$placement.y;
  if (state.modifiersData.popperOffsets != null) {
    state.modifiersData.popperOffsets.x += x;
    state.modifiersData.popperOffsets.y += y;
  }
  state.modifiersData[name] = data;
}
var offset_default = {
  name: "offset",
  enabled: true,
  phase: "main",
  requires: ["popperOffsets"],
  fn: offset
};

// node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
function popperOffsets(_ref) {
  var state = _ref.state, name = _ref.name;
  state.modifiersData[name] = computeOffsets({
    reference: state.rects.reference,
    element: state.rects.popper,
    strategy: "absolute",
    placement: state.placement
  });
}
var popperOffsets_default = {
  name: "popperOffsets",
  enabled: true,
  phase: "read",
  fn: popperOffsets,
  data: {}
};

// node_modules/@popperjs/core/lib/utils/getAltAxis.js
function getAltAxis(axis) {
  return axis === "x" ? "y" : "x";
}

// node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
function preventOverflow(_ref) {
  var state = _ref.state, options = _ref.options, name = _ref.name;
  var _options$mainAxis = options.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options.altAxis, checkAltAxis = _options$altAxis === void 0 ? false : _options$altAxis, boundary = options.boundary, rootBoundary = options.rootBoundary, altBoundary = options.altBoundary, padding = options.padding, _options$tether = options.tether, tether = _options$tether === void 0 ? true : _options$tether, _options$tetherOffset = options.tetherOffset, tetherOffset = _options$tetherOffset === void 0 ? 0 : _options$tetherOffset;
  var overflow = detectOverflow(state, {
    boundary,
    rootBoundary,
    padding,
    altBoundary
  });
  var basePlacement = getBasePlacement(state.placement);
  var variation = getVariation(state.placement);
  var isBasePlacement = !variation;
  var mainAxis = getMainAxisFromPlacement(basePlacement);
  var altAxis = getAltAxis(mainAxis);
  var popperOffsets2 = state.modifiersData.popperOffsets;
  var referenceRect = state.rects.reference;
  var popperRect = state.rects.popper;
  var tetherOffsetValue = typeof tetherOffset === "function" ? tetherOffset(Object.assign({}, state.rects, {
    placement: state.placement
  })) : tetherOffset;
  var normalizedTetherOffsetValue = typeof tetherOffsetValue === "number" ? {
    mainAxis: tetherOffsetValue,
    altAxis: tetherOffsetValue
  } : Object.assign({
    mainAxis: 0,
    altAxis: 0
  }, tetherOffsetValue);
  var offsetModifierState = state.modifiersData.offset ? state.modifiersData.offset[state.placement] : null;
  var data = {
    x: 0,
    y: 0
  };
  if (!popperOffsets2) {
    return;
  }
  if (checkMainAxis) {
    var _offsetModifierState$;
    var mainSide = mainAxis === "y" ? top : left;
    var altSide = mainAxis === "y" ? bottom : right;
    var len = mainAxis === "y" ? "height" : "width";
    var offset2 = popperOffsets2[mainAxis];
    var min2 = offset2 + overflow[mainSide];
    var max2 = offset2 - overflow[altSide];
    var additive = tether ? -popperRect[len] / 2 : 0;
    var minLen = variation === start ? referenceRect[len] : popperRect[len];
    var maxLen = variation === start ? -popperRect[len] : -referenceRect[len];
    var arrowElement = state.elements.arrow;
    var arrowRect = tether && arrowElement ? getLayoutRect(arrowElement) : {
      width: 0,
      height: 0
    };
    var arrowPaddingObject = state.modifiersData["arrow#persistent"] ? state.modifiersData["arrow#persistent"].padding : getFreshSideObject();
    var arrowPaddingMin = arrowPaddingObject[mainSide];
    var arrowPaddingMax = arrowPaddingObject[altSide];
    var arrowLen = within(0, referenceRect[len], arrowRect[len]);
    var minOffset = isBasePlacement ? referenceRect[len] / 2 - additive - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis : minLen - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis;
    var maxOffset = isBasePlacement ? -referenceRect[len] / 2 + additive + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis : maxLen + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis;
    var arrowOffsetParent = state.elements.arrow && getOffsetParent(state.elements.arrow);
    var clientOffset = arrowOffsetParent ? mainAxis === "y" ? arrowOffsetParent.clientTop || 0 : arrowOffsetParent.clientLeft || 0 : 0;
    var offsetModifierValue = (_offsetModifierState$ = offsetModifierState == null ? void 0 : offsetModifierState[mainAxis]) != null ? _offsetModifierState$ : 0;
    var tetherMin = offset2 + minOffset - offsetModifierValue - clientOffset;
    var tetherMax = offset2 + maxOffset - offsetModifierValue;
    var preventedOffset = within(tether ? min(min2, tetherMin) : min2, offset2, tether ? max(max2, tetherMax) : max2);
    popperOffsets2[mainAxis] = preventedOffset;
    data[mainAxis] = preventedOffset - offset2;
  }
  if (checkAltAxis) {
    var _offsetModifierState$2;
    var _mainSide = mainAxis === "x" ? top : left;
    var _altSide = mainAxis === "x" ? bottom : right;
    var _offset = popperOffsets2[altAxis];
    var _len = altAxis === "y" ? "height" : "width";
    var _min = _offset + overflow[_mainSide];
    var _max = _offset - overflow[_altSide];
    var isOriginSide = [top, left].indexOf(basePlacement) !== -1;
    var _offsetModifierValue = (_offsetModifierState$2 = offsetModifierState == null ? void 0 : offsetModifierState[altAxis]) != null ? _offsetModifierState$2 : 0;
    var _tetherMin = isOriginSide ? _min : _offset - referenceRect[_len] - popperRect[_len] - _offsetModifierValue + normalizedTetherOffsetValue.altAxis;
    var _tetherMax = isOriginSide ? _offset + referenceRect[_len] + popperRect[_len] - _offsetModifierValue - normalizedTetherOffsetValue.altAxis : _max;
    var _preventedOffset = tether && isOriginSide ? withinMaxClamp(_tetherMin, _offset, _tetherMax) : within(tether ? _tetherMin : _min, _offset, tether ? _tetherMax : _max);
    popperOffsets2[altAxis] = _preventedOffset;
    data[altAxis] = _preventedOffset - _offset;
  }
  state.modifiersData[name] = data;
}
var preventOverflow_default = {
  name: "preventOverflow",
  enabled: true,
  phase: "main",
  fn: preventOverflow,
  requiresIfExists: ["offset"]
};

// node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
function getHTMLElementScroll(element) {
  return {
    scrollLeft: element.scrollLeft,
    scrollTop: element.scrollTop
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
function getNodeScroll(node) {
  if (node === getWindow(node) || !isHTMLElement(node)) {
    return getWindowScroll(node);
  } else {
    return getHTMLElementScroll(node);
  }
}

// node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
function isElementScaled(element) {
  var rect = element.getBoundingClientRect();
  var scaleX = round(rect.width) / element.offsetWidth || 1;
  var scaleY = round(rect.height) / element.offsetHeight || 1;
  return scaleX !== 1 || scaleY !== 1;
}
function getCompositeRect(elementOrVirtualElement, offsetParent, isFixed) {
  if (isFixed === void 0) {
    isFixed = false;
  }
  var isOffsetParentAnElement = isHTMLElement(offsetParent);
  var offsetParentIsScaled = isHTMLElement(offsetParent) && isElementScaled(offsetParent);
  var documentElement = getDocumentElement(offsetParent);
  var rect = getBoundingClientRect(elementOrVirtualElement, offsetParentIsScaled, isFixed);
  var scroll = {
    scrollLeft: 0,
    scrollTop: 0
  };
  var offsets = {
    x: 0,
    y: 0
  };
  if (isOffsetParentAnElement || !isOffsetParentAnElement && !isFixed) {
    if (getNodeName(offsetParent) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
    isScrollParent(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isHTMLElement(offsetParent)) {
      offsets = getBoundingClientRect(offsetParent, true);
      offsets.x += offsetParent.clientLeft;
      offsets.y += offsetParent.clientTop;
    } else if (documentElement) {
      offsets.x = getWindowScrollBarX(documentElement);
    }
  }
  return {
    x: rect.left + scroll.scrollLeft - offsets.x,
    y: rect.top + scroll.scrollTop - offsets.y,
    width: rect.width,
    height: rect.height
  };
}

// node_modules/@popperjs/core/lib/utils/orderModifiers.js
function order(modifiers) {
  var map2 = /* @__PURE__ */ new Map();
  var visited = /* @__PURE__ */ new Set();
  var result = [];
  modifiers.forEach(function(modifier) {
    map2.set(modifier.name, modifier);
  });
  function sort(modifier) {
    visited.add(modifier.name);
    var requires = [].concat(modifier.requires || [], modifier.requiresIfExists || []);
    requires.forEach(function(dep) {
      if (!visited.has(dep)) {
        var depModifier = map2.get(dep);
        if (depModifier) {
          sort(depModifier);
        }
      }
    });
    result.push(modifier);
  }
  modifiers.forEach(function(modifier) {
    if (!visited.has(modifier.name)) {
      sort(modifier);
    }
  });
  return result;
}
function orderModifiers(modifiers) {
  var orderedModifiers = order(modifiers);
  return modifierPhases.reduce(function(acc, phase) {
    return acc.concat(orderedModifiers.filter(function(modifier) {
      return modifier.phase === phase;
    }));
  }, []);
}

// node_modules/@popperjs/core/lib/utils/debounce.js
function debounce(fn2) {
  var pending;
  return function() {
    if (!pending) {
      pending = new Promise(function(resolve) {
        Promise.resolve().then(function() {
          pending = void 0;
          resolve(fn2());
        });
      });
    }
    return pending;
  };
}

// node_modules/@popperjs/core/lib/utils/mergeByName.js
function mergeByName(modifiers) {
  var merged = modifiers.reduce(function(merged2, current) {
    var existing = merged2[current.name];
    merged2[current.name] = existing ? Object.assign({}, existing, current, {
      options: Object.assign({}, existing.options, current.options),
      data: Object.assign({}, existing.data, current.data)
    }) : current;
    return merged2;
  }, {});
  return Object.keys(merged).map(function(key) {
    return merged[key];
  });
}

// node_modules/@popperjs/core/lib/createPopper.js
var DEFAULT_OPTIONS = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function areValidElements() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  return !args.some(function(element) {
    return !(element && typeof element.getBoundingClientRect === "function");
  });
}
function popperGenerator(generatorOptions) {
  if (generatorOptions === void 0) {
    generatorOptions = {};
  }
  var _generatorOptions = generatorOptions, _generatorOptions$def = _generatorOptions.defaultModifiers, defaultModifiers2 = _generatorOptions$def === void 0 ? [] : _generatorOptions$def, _generatorOptions$def2 = _generatorOptions.defaultOptions, defaultOptions = _generatorOptions$def2 === void 0 ? DEFAULT_OPTIONS : _generatorOptions$def2;
  return function createPopper2(reference2, popper2, options) {
    if (options === void 0) {
      options = defaultOptions;
    }
    var state = {
      placement: "bottom",
      orderedModifiers: [],
      options: Object.assign({}, DEFAULT_OPTIONS, defaultOptions),
      modifiersData: {},
      elements: {
        reference: reference2,
        popper: popper2
      },
      attributes: {},
      styles: {}
    };
    var effectCleanupFns = [];
    var isDestroyed = false;
    var instance = {
      state,
      setOptions: function setOptions(setOptionsAction) {
        var options2 = typeof setOptionsAction === "function" ? setOptionsAction(state.options) : setOptionsAction;
        cleanupModifierEffects();
        state.options = Object.assign({}, defaultOptions, state.options, options2);
        state.scrollParents = {
          reference: isElement(reference2) ? listScrollParents(reference2) : reference2.contextElement ? listScrollParents(reference2.contextElement) : [],
          popper: listScrollParents(popper2)
        };
        var orderedModifiers = orderModifiers(mergeByName([].concat(defaultModifiers2, state.options.modifiers)));
        state.orderedModifiers = orderedModifiers.filter(function(m) {
          return m.enabled;
        });
        runModifierEffects();
        return instance.update();
      },
      // Sync update – it will always be executed, even if not necessary. This
      // is useful for low frequency updates where sync behavior simplifies the
      // logic.
      // For high frequency updates (e.g. `resize` and `scroll` events), always
      // prefer the async Popper#update method
      forceUpdate: function forceUpdate() {
        if (isDestroyed) {
          return;
        }
        var _state$elements = state.elements, reference3 = _state$elements.reference, popper3 = _state$elements.popper;
        if (!areValidElements(reference3, popper3)) {
          return;
        }
        state.rects = {
          reference: getCompositeRect(reference3, getOffsetParent(popper3), state.options.strategy === "fixed"),
          popper: getLayoutRect(popper3)
        };
        state.reset = false;
        state.placement = state.options.placement;
        state.orderedModifiers.forEach(function(modifier) {
          return state.modifiersData[modifier.name] = Object.assign({}, modifier.data);
        });
        for (var index = 0; index < state.orderedModifiers.length; index++) {
          if (state.reset === true) {
            state.reset = false;
            index = -1;
            continue;
          }
          var _state$orderedModifie = state.orderedModifiers[index], fn2 = _state$orderedModifie.fn, _state$orderedModifie2 = _state$orderedModifie.options, _options = _state$orderedModifie2 === void 0 ? {} : _state$orderedModifie2, name = _state$orderedModifie.name;
          if (typeof fn2 === "function") {
            state = fn2({
              state,
              options: _options,
              name,
              instance
            }) || state;
          }
        }
      },
      // Async and optimistically optimized update – it will not be executed if
      // not necessary (debounced to run at most once-per-tick)
      update: debounce(function() {
        return new Promise(function(resolve) {
          instance.forceUpdate();
          resolve(state);
        });
      }),
      destroy: function destroy() {
        cleanupModifierEffects();
        isDestroyed = true;
      }
    };
    if (!areValidElements(reference2, popper2)) {
      return instance;
    }
    instance.setOptions(options).then(function(state2) {
      if (!isDestroyed && options.onFirstUpdate) {
        options.onFirstUpdate(state2);
      }
    });
    function runModifierEffects() {
      state.orderedModifiers.forEach(function(_ref) {
        var name = _ref.name, _ref$options = _ref.options, options2 = _ref$options === void 0 ? {} : _ref$options, effect5 = _ref.effect;
        if (typeof effect5 === "function") {
          var cleanupFn = effect5({
            state,
            name,
            instance,
            options: options2
          });
          var noopFn2 = function noopFn3() {
          };
          effectCleanupFns.push(cleanupFn || noopFn2);
        }
      });
    }
    function cleanupModifierEffects() {
      effectCleanupFns.forEach(function(fn2) {
        return fn2();
      });
      effectCleanupFns = [];
    }
    return instance;
  };
}

// node_modules/@popperjs/core/lib/popper-lite.js
var defaultModifiers = [eventListeners_default, popperOffsets_default, computeStyles_default, applyStyles_default];
var createPopper = /* @__PURE__ */ popperGenerator({
  defaultModifiers
});

// node_modules/@ng-bootstrap/ng-bootstrap/fesm2022/_ngb-ngbootstrap-utilities.mjs
var NgbRTL = class _NgbRTL {
  constructor() {
    this._element = inject(DOCUMENT).documentElement;
  }
  isRTL() {
    return (this._element.getAttribute("dir") || "").toLowerCase() === "rtl";
  }
  static {
    this.\u0275fac = function NgbRTL_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbRTL)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgbRTL,
      factory: _NgbRTL.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbRTL, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var placementSeparator = /\s+/;
var spacesRegExp = /  +/gi;
var bootstrapPopperMatches = {
  top: ["top"],
  bottom: ["bottom"],
  start: ["left", "right"],
  left: ["left"],
  end: ["right", "left"],
  right: ["right"],
  "top-start": ["top-start", "top-end"],
  "top-left": ["top-start"],
  "top-end": ["top-end", "top-start"],
  "top-right": ["top-end"],
  "bottom-start": ["bottom-start", "bottom-end"],
  "bottom-left": ["bottom-start"],
  "bottom-end": ["bottom-end", "bottom-start"],
  "bottom-right": ["bottom-end"],
  "start-top": ["left-start", "right-start"],
  "left-top": ["left-start"],
  "start-bottom": ["left-end", "right-end"],
  "left-bottom": ["left-end"],
  "end-top": ["right-start", "left-start"],
  "right-top": ["right-start"],
  "end-bottom": ["right-end", "left-end"],
  "right-bottom": ["right-end"]
};
function getPopperClassPlacement(placement, isRTL) {
  const [leftClass, rightClass] = bootstrapPopperMatches[placement];
  return isRTL ? rightClass || leftClass : leftClass;
}
var popperStartPrimaryPlacement = /^left/;
var popperEndPrimaryPlacement = /^right/;
var popperStartSecondaryPlacement = /^start/;
var popperEndSecondaryPlacement = /^end/;
function getBootstrapBaseClassPlacement(baseClass, placement) {
  let [primary, secondary] = placement.split("-");
  const newPrimary = primary.replace(popperStartPrimaryPlacement, "start").replace(popperEndPrimaryPlacement, "end");
  let classnames = [newPrimary];
  if (secondary) {
    let newSecondary = secondary;
    if (primary === "left" || primary === "right") {
      newSecondary = newSecondary.replace(popperStartSecondaryPlacement, "top").replace(popperEndSecondaryPlacement, "bottom");
    }
    classnames.push(`${newPrimary}-${newSecondary}`);
  }
  if (baseClass) {
    classnames = classnames.map((classname) => `${baseClass}-${classname}`);
  }
  return classnames.join(" ");
}
function getPopperOptions({
  placement,
  baseClass
}, rtl) {
  let placementVals = Array.isArray(placement) ? placement : placement.split(placementSeparator);
  const allowedPlacements = ["top", "bottom", "start", "end", "top-start", "top-end", "bottom-start", "bottom-end", "start-top", "start-bottom", "end-top", "end-bottom"];
  let hasAuto = placementVals.findIndex((val) => val === "auto");
  if (hasAuto >= 0) {
    allowedPlacements.forEach(function(obj) {
      if (placementVals.find((val) => val.search("^" + obj) !== -1) == null) {
        placementVals.splice(hasAuto++, 1, obj);
      }
    });
  }
  const popperPlacements = placementVals.map((_placement) => {
    return getPopperClassPlacement(_placement, rtl.isRTL());
  });
  let mainPlacement = popperPlacements.shift();
  const bsModifier = {
    name: "bootstrapClasses",
    enabled: !!baseClass,
    phase: "write",
    fn({
      state
    }) {
      const bsClassRegExp = new RegExp(baseClass + "(-[a-z]+)*", "gi");
      const popperElement = state.elements.popper;
      const popperPlacement = state.placement;
      let className = popperElement.className;
      className = className.replace(bsClassRegExp, "");
      className += ` ${getBootstrapBaseClassPlacement(baseClass, popperPlacement)}`;
      className = className.trim().replace(spacesRegExp, " ");
      popperElement.className = className;
    }
  };
  return {
    placement: mainPlacement,
    modifiers: [bsModifier, flip_default, preventOverflow_default, arrow_default, {
      enabled: true,
      name: "flip",
      options: {
        fallbackPlacements: popperPlacements
      }
    }]
  };
}
function noop(arg) {
  return arg;
}
function ngbPositioning() {
  const rtl = inject(NgbRTL);
  let popperInstance = null;
  return {
    createPopper(positioningOption) {
      if (!popperInstance) {
        const updatePopperOptions = positioningOption.updatePopperOptions || noop;
        let popperOptions = updatePopperOptions(getPopperOptions(positioningOption, rtl));
        popperInstance = createPopper(positioningOption.hostElement, positioningOption.targetElement, popperOptions);
      }
    },
    update() {
      if (popperInstance) {
        popperInstance.update();
      }
    },
    setOptions(positioningOption) {
      if (popperInstance) {
        const updatePopperOptions = positioningOption.updatePopperOptions || noop;
        let popperOptions = updatePopperOptions(getPopperOptions(positioningOption, rtl));
        popperInstance.setOptions(popperOptions);
      }
    },
    destroy() {
      if (popperInstance) {
        popperInstance.destroy();
        popperInstance = null;
      }
    }
  };
}
function isString(value) {
  return typeof value === "string";
}
function isDefined(value) {
  return value !== void 0 && value !== null;
}
function isPromise(v) {
  return v && v.then;
}
function closest(element, selector) {
  if (!selector) {
    return null;
  }
  if (typeof element.closest === "undefined") {
    return null;
  }
  return element.closest(selector);
}
function reflow(element) {
  return (element || document.body).getBoundingClientRect();
}
function runInZone(zone) {
  return (source) => {
    return new Observable((observer) => {
      const next = (value) => zone.run(() => observer.next(value));
      const error = (e) => zone.run(() => observer.error(e));
      const complete = () => zone.run(() => observer.complete());
      return source.subscribe({
        next,
        error,
        complete
      });
    });
  };
}
function getTransitionDurationMs(element) {
  const {
    transitionDelay,
    transitionDuration
  } = window.getComputedStyle(element);
  const transitionDelaySec = parseFloat(transitionDelay);
  const transitionDurationSec = parseFloat(transitionDuration);
  return (transitionDelaySec + transitionDurationSec) * 1e3;
}
var noopFn = () => {
};
var environment = {
  getTransitionTimerDelayMs: () => 5
};
var runningTransitions = /* @__PURE__ */ new Map();
var ngbRunTransition = (zone, element, startFn, options) => {
  let context = options.context || {};
  const running = runningTransitions.get(element);
  if (running) {
    switch (options.runningTransition) {
      // If there is one running and we want for it to 'continue' to run, we have to cancel the new one.
      // We're not emitting any values, but simply completing the observable (EMPTY).
      case "continue":
        return EMPTY;
      // If there is one running and we want for it to 'stop', we have to complete the running one.
      // We're simply completing the running one and not emitting any values and merging newly provided context
      // with the one coming from currently running transition.
      case "stop":
        zone.run(() => running.transition$.complete());
        context = Object.assign(running.context, context);
        runningTransitions.delete(element);
    }
  }
  const endFn = startFn(element, options.animation, context) || noopFn;
  if (!options.animation || window.getComputedStyle(element).transitionProperty === "none") {
    zone.run(() => endFn());
    return of(void 0).pipe(runInZone(zone));
  }
  const transition$ = new Subject();
  const finishTransition$ = new Subject();
  const stop$ = transition$.pipe(endWith(true));
  runningTransitions.set(element, {
    transition$,
    complete: () => {
      finishTransition$.next();
      finishTransition$.complete();
    },
    context
  });
  const transitionDurationMs = getTransitionDurationMs(element);
  zone.runOutsideAngular(() => {
    const transitionEnd$ = fromEvent(element, "transitionend").pipe(takeUntil(stop$), filter(({
      target
    }) => target === element));
    const timer$ = timer(transitionDurationMs + environment.getTransitionTimerDelayMs()).pipe(takeUntil(stop$));
    race(timer$, transitionEnd$, finishTransition$).pipe(takeUntil(stop$)).subscribe(() => {
      runningTransitions.delete(element);
      zone.run(() => {
        endFn();
        transition$.next();
        transition$.complete();
      });
    });
  });
  return transition$.asObservable();
};
var ngbCompleteTransition = (element) => {
  runningTransitions.get(element)?.complete();
};
function measureCollapsingElementDimensionPx(element, dimension) {
  if (typeof navigator === "undefined") {
    return "0px";
  }
  const {
    classList
  } = element;
  const hasShownClass = classList.contains("show");
  if (!hasShownClass) {
    classList.add("show");
  }
  element.style[dimension] = "";
  const dimensionSize = element.getBoundingClientRect()[dimension] + "px";
  if (!hasShownClass) {
    classList.remove("show");
  }
  return dimensionSize;
}
var ngbCollapsingTransition = (element, animation, context) => {
  let {
    direction,
    maxSize,
    dimension
  } = context;
  const {
    classList
  } = element;
  function setInitialClasses() {
    classList.add("collapse");
    if (direction === "show") {
      classList.add("show");
    } else {
      classList.remove("show");
    }
  }
  if (!animation) {
    setInitialClasses();
    return;
  }
  if (!maxSize) {
    maxSize = measureCollapsingElementDimensionPx(element, dimension);
    context.maxSize = maxSize;
    element.style[dimension] = direction !== "show" ? maxSize : "0px";
    classList.remove("collapse", "collapsing", "show");
    reflow(element);
    classList.add("collapsing");
  }
  element.style[dimension] = direction === "show" ? maxSize : "0px";
  return () => {
    setInitialClasses();
    classList.remove("collapsing");
    element.style[dimension] = "";
  };
};
var isContainedIn = (element, array) => array ? array.some((item) => item.contains(element)) : false;
var matchesSelectorIfAny = (element, selector) => !selector || closest(element, selector) != null;
var isMobile = (() => {
  const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints && navigator.maxTouchPoints > 2;
  const isAndroid = () => /Android/.test(navigator.userAgent);
  return typeof navigator !== "undefined" ? !!navigator.userAgent && (isIOS() || isAndroid()) : false;
})();
var wrapAsyncForMobile = (fn2) => isMobile ? () => setTimeout(() => fn2(), 100) : fn2;
function ngbAutoClose(zone, document2, type, close, closed$, insideElements, ignoreElements, insideSelector) {
  if (type) {
    zone.runOutsideAngular(wrapAsyncForMobile(() => {
      const shouldCloseOnClick = (event) => {
        const element = event.target;
        if (event.button === 2 || isContainedIn(element, ignoreElements)) {
          return false;
        }
        if (type === "inside") {
          return isContainedIn(element, insideElements) && matchesSelectorIfAny(element, insideSelector);
        } else if (type === "outside") {
          return !isContainedIn(element, insideElements);
        } else {
          return matchesSelectorIfAny(element, insideSelector) || !isContainedIn(element, insideElements);
        }
      };
      const escapes$ = fromEvent(document2, "keydown").pipe(takeUntil(closed$), filter((e) => e.key === "Escape"), tap((e) => e.preventDefault()));
      const mouseDowns$ = fromEvent(document2, "mousedown").pipe(map(shouldCloseOnClick), takeUntil(closed$));
      const closeableClicks$ = fromEvent(document2, "mouseup").pipe(withLatestFrom(mouseDowns$), filter(([_, shouldClose]) => shouldClose), delay(0), takeUntil(closed$));
      race([escapes$.pipe(map(
        (_) => 0
        /* SOURCE.ESCAPE */
      )), closeableClicks$.pipe(map(
        (_) => 1
        /* SOURCE.CLICK */
      ))]).subscribe((source) => zone.run(() => close(source)));
    }));
  }
}
var FOCUSABLE_ELEMENTS_SELECTOR = ["a[href]", "button:not([disabled])", 'input:not([disabled]):not([type="hidden"])', "select:not([disabled])", "textarea:not([disabled])", "[contenteditable]", '[tabindex]:not([tabindex="-1"])'].join(", ");
function getFocusableBoundaryElements(element) {
  const list = Array.from(element.querySelectorAll(FOCUSABLE_ELEMENTS_SELECTOR)).filter((el) => el.tabIndex !== -1);
  return [list[0], list[list.length - 1]];
}
var ngbFocusTrap = (zone, element, stopFocusTrap$, refocusOnClick = false) => {
  zone.runOutsideAngular(() => {
    const lastFocusedElement$ = fromEvent(element, "focusin").pipe(takeUntil(stopFocusTrap$), map((e) => e.target));
    fromEvent(element, "keydown").pipe(takeUntil(stopFocusTrap$), filter((e) => e.key === "Tab"), withLatestFrom(lastFocusedElement$)).subscribe(([tabEvent, focusedElement]) => {
      const [first, last] = getFocusableBoundaryElements(element);
      if ((focusedElement === first || focusedElement === element) && tabEvent.shiftKey) {
        last.focus();
        tabEvent.preventDefault();
      }
      if (focusedElement === last && !tabEvent.shiftKey) {
        first.focus();
        tabEvent.preventDefault();
      }
    });
    if (refocusOnClick) {
      fromEvent(element, "click").pipe(takeUntil(stopFocusTrap$), withLatestFrom(lastFocusedElement$), map((arr) => arr[1])).subscribe((lastFocusedElement) => lastFocusedElement.focus());
    }
  });
};
function addPopperOffset(offset$1) {
  return (options) => {
    options.modifiers.push(offset_default, {
      name: "offset",
      options: {
        offset: () => offset$1
      }
    });
    return options;
  };
}
var ContentRef = class {
  constructor(nodes, viewRef, componentRef) {
    this.nodes = nodes;
    this.viewRef = viewRef;
    this.componentRef = componentRef;
  }
};
var PopupService = class {
  constructor(_componentType) {
    this._componentType = _componentType;
    this._windowRef = null;
    this._contentRef = null;
    this._document = inject(DOCUMENT);
    this._applicationRef = inject(ApplicationRef);
    this._injector = inject(Injector);
    this._viewContainerRef = inject(ViewContainerRef);
    this._ngZone = inject(NgZone);
  }
  open(content, templateContext, animation = false) {
    if (!this._windowRef) {
      this._contentRef = this._getContentRef(content, templateContext);
      this._windowRef = this._viewContainerRef.createComponent(this._componentType, {
        injector: this._injector,
        projectableNodes: this._contentRef.nodes
      });
    }
    const {
      nativeElement
    } = this._windowRef.location;
    const nextRenderSubject = new Subject();
    afterNextRender({
      mixedReadWrite: () => {
        nextRenderSubject.next();
        nextRenderSubject.complete();
      }
    }, {
      injector: this._injector
    });
    const transition$ = nextRenderSubject.pipe(mergeMap(() => ngbRunTransition(this._ngZone, nativeElement, ({
      classList
    }) => classList.add("show"), {
      animation,
      runningTransition: "continue"
    })));
    return {
      windowRef: this._windowRef,
      transition$
    };
  }
  close(animation = false) {
    if (!this._windowRef) {
      return of(void 0);
    }
    return ngbRunTransition(this._ngZone, this._windowRef.location.nativeElement, ({
      classList
    }) => classList.remove("show"), {
      animation,
      runningTransition: "stop"
    }).pipe(tap(() => {
      this._windowRef?.destroy();
      this._contentRef?.viewRef?.destroy();
      this._windowRef = null;
      this._contentRef = null;
    }));
  }
  _getContentRef(content, templateContext) {
    if (!content) {
      return new ContentRef([]);
    } else if (content instanceof TemplateRef) {
      const viewRef = content.createEmbeddedView(templateContext);
      this._applicationRef.attachView(viewRef);
      return new ContentRef([viewRef.rootNodes], viewRef);
    } else {
      return new ContentRef([[this._document.createTextNode(`${content}`)]]);
    }
  }
};
var ScrollBar = class _ScrollBar {
  constructor() {
    this._document = inject(DOCUMENT);
  }
  /**
   * To be called to hide a potential vertical scrollbar:
   * - if a scrollbar is there and has a width greater than 0, adds some compensation
   * padding to the body to keep the same layout as when the scrollbar is there
   * - adds overflow: hidden
   *
   * @return a callback used to revert the change
   */
  hide() {
    const scrollbarWidth = Math.abs(window.innerWidth - this._document.documentElement.clientWidth);
    const body = this._document.body;
    const bodyStyle = body.style;
    const {
      overflow,
      paddingRight
    } = bodyStyle;
    if (scrollbarWidth > 0) {
      const actualPadding = parseFloat(window.getComputedStyle(body).paddingRight);
      bodyStyle.paddingRight = `${actualPadding + scrollbarWidth}px`;
    }
    bodyStyle.overflow = "hidden";
    return () => {
      if (scrollbarWidth > 0) {
        bodyStyle.paddingRight = paddingRight;
      }
      bodyStyle.overflow = overflow;
    };
  }
  static {
    this.\u0275fac = function ScrollBar_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScrollBar)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _ScrollBar,
      factory: _ScrollBar.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScrollBar, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ALIASES = {
  hover: ["mouseenter", "mouseleave"],
  focus: ["focusin", "focusout"]
};
function parseTriggers(triggers) {
  const trimmedTriggers = (triggers || "").trim();
  if (trimmedTriggers.length === 0) {
    return [];
  }
  const parsedTriggers = trimmedTriggers.split(/\s+/).map((trigger) => trigger.split(":")).map((triggerPair) => ALIASES[triggerPair[0]] || triggerPair);
  const manualTriggers = parsedTriggers.filter((triggerPair) => triggerPair.includes("manual"));
  if (manualTriggers.length > 1) {
    throw `Triggers parse error: only one manual trigger is allowed`;
  }
  if (manualTriggers.length === 1 && parsedTriggers.length > 1) {
    throw `Triggers parse error: manual trigger can't be mixed with other triggers`;
  }
  return manualTriggers.length ? [] : parsedTriggers;
}
function listenToTriggers(element, triggers, isOpenedFn, openFn, closeFn, openDelayMs = 0, closeDelayMs = 0, enterContent = EMPTY, leaveContent = EMPTY) {
  const parsedTriggers = parseTriggers(triggers);
  if (parsedTriggers.length === 0) {
    return () => {
    };
  }
  const activeOpenTriggers = /* @__PURE__ */ new Set();
  const cleanupFns = [];
  let timeout;
  function addEventListener(name, listener) {
    element.addEventListener(name, listener);
    cleanupFns.push(() => element.removeEventListener(name, listener));
  }
  function withDelay(fn2, delayMs) {
    clearTimeout(timeout);
    if (delayMs > 0) {
      timeout = setTimeout(fn2, delayMs);
    } else {
      fn2();
    }
  }
  for (const [openTrigger, closeTrigger] of parsedTriggers) {
    if (!closeTrigger) {
      addEventListener(openTrigger, () => isOpenedFn() ? withDelay(closeFn, closeDelayMs) : withDelay(openFn, openDelayMs));
    } else {
      addEventListener(openTrigger, () => {
        activeOpenTriggers.add(openTrigger);
        withDelay(() => activeOpenTriggers.size > 0 && openFn(), openDelayMs);
      });
      addEventListener(closeTrigger, () => {
        activeOpenTriggers.delete(openTrigger);
        withDelay(() => activeOpenTriggers.size === 0 && closeFn(), closeDelayMs);
      });
    }
    if (openTrigger === "mouseenter" && closeTrigger === "mouseleave" && closeDelayMs > 0) {
      const enterContentSub = enterContent.subscribe(() => {
        activeOpenTriggers.delete(openTrigger);
        clearTimeout(timeout);
      });
      const leaveContentSub = leaveContent.subscribe(() => {
        activeOpenTriggers.delete(openTrigger);
        withDelay(() => activeOpenTriggers.size === 0 && closeFn(), closeDelayMs);
      });
      cleanupFns.push(() => enterContentSub.unsubscribe(), () => leaveContentSub.unsubscribe());
    }
  }
  cleanupFns.push(() => clearTimeout(timeout));
  return () => cleanupFns.forEach((cleanupFn) => cleanupFn());
}
var ARIA_LIVE_DELAY = new InjectionToken("live announcer delay", {
  providedIn: "root",
  factory: () => 100
});
function getLiveElement(document2, lazyCreate = false) {
  let element = document2.body.querySelector("#ngb-live");
  if (element == null && lazyCreate) {
    element = document2.createElement("div");
    element.setAttribute("id", "ngb-live");
    element.setAttribute("aria-live", "polite");
    element.setAttribute("aria-atomic", "true");
    element.classList.add("visually-hidden");
    document2.body.appendChild(element);
  }
  return element;
}
var Live = class _Live {
  constructor() {
    this._document = inject(DOCUMENT);
    this._delay = inject(ARIA_LIVE_DELAY);
  }
  ngOnDestroy() {
    const element = getLiveElement(this._document);
    if (element) {
      element.parentElement.removeChild(element);
    }
  }
  say(message) {
    const element = getLiveElement(this._document, true);
    const delay2 = this._delay;
    if (element != null) {
      element.textContent = "";
      const setText = () => element.textContent = message;
      if (delay2 === null) {
        setText();
      } else {
        setTimeout(setText, delay2);
      }
    }
  }
  static {
    this.\u0275fac = function Live_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _Live)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _Live,
      factory: _Live.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Live, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// node_modules/@ng-bootstrap/ng-bootstrap/fesm2022/ng-bootstrap-ng-bootstrap-modal.mjs
var _c0 = ["dialog"];
var _c1 = ["*"];
var NgbModalConfig = class _NgbModalConfig {
  constructor() {
    this._ngbConfig = inject(NgbConfig);
    this.backdrop = true;
    this.fullscreen = false;
    this.keyboard = true;
    this.role = "dialog";
  }
  get animation() {
    return this._animation ?? this._ngbConfig.animation;
  }
  set animation(animation) {
    this._animation = animation;
  }
  static {
    this.\u0275fac = function NgbModalConfig_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbModalConfig)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgbModalConfig,
      factory: _NgbModalConfig.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbModalConfig, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var BACKDROP_ATTRIBUTES = ["animation", "backdropClass"];
var NgbModalBackdrop = class _NgbModalBackdrop {
  constructor() {
    this._nativeElement = inject(ElementRef).nativeElement;
    this._zone = inject(NgZone);
    this._injector = inject(Injector);
    this._cdRef = inject(ChangeDetectorRef);
  }
  ngOnInit() {
    afterNextRender({
      mixedReadWrite: () => ngbRunTransition(this._zone, this._nativeElement, (element, animation) => {
        if (animation) {
          reflow(element);
        }
        element.classList.add("show");
      }, {
        animation: this.animation,
        runningTransition: "continue"
      })
    }, {
      injector: this._injector
    });
  }
  hide() {
    return ngbRunTransition(this._zone, this._nativeElement, ({
      classList
    }) => classList.remove("show"), {
      animation: this.animation,
      runningTransition: "stop"
    });
  }
  updateOptions(options) {
    BACKDROP_ATTRIBUTES.forEach((optionName) => {
      if (isDefined(options[optionName])) {
        this[optionName] = options[optionName];
      }
    });
    this._cdRef.markForCheck();
  }
  static {
    this.\u0275fac = function NgbModalBackdrop_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbModalBackdrop)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NgbModalBackdrop,
      selectors: [["ngb-modal-backdrop"]],
      hostAttrs: [2, "z-index", "1055"],
      hostVars: 6,
      hostBindings: function NgbModalBackdrop_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275classMap("modal-backdrop" + (ctx.backdropClass ? " " + ctx.backdropClass : ""));
          \u0275\u0275classProp("show", !ctx.animation)("fade", ctx.animation);
        }
      },
      inputs: {
        animation: "animation",
        backdropClass: "backdropClass"
      },
      decls: 0,
      vars: 0,
      template: function NgbModalBackdrop_Template(rf, ctx) {
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbModalBackdrop, [{
    type: Component,
    args: [{
      selector: "ngb-modal-backdrop",
      encapsulation: ViewEncapsulation.None,
      template: "",
      host: {
        "[class]": '"modal-backdrop" + (backdropClass ? " " + backdropClass : "")',
        "[class.show]": "!animation",
        "[class.fade]": "animation",
        style: "z-index: 1055"
      }
    }]
  }], null, {
    animation: [{
      type: Input
    }],
    backdropClass: [{
      type: Input
    }]
  });
})();
var NgbActiveModal = class {
  /**
   * Updates options of an opened modal.
   *
   * @since 14.2.0
   */
  update(options) {
  }
  /**
   * Closes the modal with an optional `result` value.
   *
   * The `NgbModalRef.result` promise will be resolved with the provided value.
   */
  close(result) {
  }
  /**
   * Dismisses the modal with an optional `reason` value.
   *
   * The `NgbModalRef.result` promise will be rejected with the provided value.
   */
  dismiss(reason) {
  }
};
var NgbModalRef = class {
  /**
   * Updates options of an opened modal.
   *
   * @since 14.2.0
   */
  update(options) {
    this._windowCmptRef.instance.updateOptions(options);
    if (this._backdropCmptRef && this._backdropCmptRef.instance) {
      this._backdropCmptRef.instance.updateOptions(options);
    }
  }
  /**
   * The instance of a component used for the modal content.
   *
   * When a `TemplateRef` is used as the content or when the modal is closed, will return `undefined`.
   */
  get componentInstance() {
    if (this._contentRef && this._contentRef.componentRef) {
      return this._contentRef.componentRef.instance;
    }
  }
  /**
   * The observable that emits when the modal is closed via the `.close()` method.
   *
   * It will emit the result passed to the `.close()` method.
   *
   * @since 8.0.0
   */
  get closed() {
    return this._closed.asObservable().pipe(takeUntil(this._hidden));
  }
  /**
   * The observable that emits when the modal is dismissed via the `.dismiss()` method.
   *
   * It will emit the reason passed to the `.dismissed()` method by the user, or one of the internal
   * reasons like backdrop click or ESC key press.
   *
   * @since 8.0.0
   */
  get dismissed() {
    return this._dismissed.asObservable().pipe(takeUntil(this._hidden));
  }
  /**
   * The observable that emits when both modal window and backdrop are closed and animations were finished.
   * At this point modal and backdrop elements will be removed from the DOM tree.
   *
   * This observable will be completed after emitting.
   *
   * @since 8.0.0
   */
  get hidden() {
    return this._hidden.asObservable();
  }
  /**
   * The observable that emits when modal is fully visible and animation was finished.
   * Modal DOM element is always available synchronously after calling 'modal.open()' service.
   *
   * This observable will be completed after emitting.
   * It will not emit, if modal is closed before open animation is finished.
   *
   * @since 8.0.0
   */
  get shown() {
    return this._windowCmptRef.instance.shown.asObservable();
  }
  constructor(_windowCmptRef, _contentRef, _backdropCmptRef, _beforeDismiss) {
    this._windowCmptRef = _windowCmptRef;
    this._contentRef = _contentRef;
    this._backdropCmptRef = _backdropCmptRef;
    this._beforeDismiss = _beforeDismiss;
    this._closed = new Subject();
    this._dismissed = new Subject();
    this._hidden = new Subject();
    _windowCmptRef.instance.dismissEvent.subscribe((reason) => {
      this.dismiss(reason);
    });
    this.result = new Promise((resolve, reject) => {
      this._resolve = resolve;
      this._reject = reject;
    });
    this.result.then(null, () => {
    });
  }
  /**
   * Closes the modal with an optional `result` value.
   *
   * The `NgbMobalRef.result` promise will be resolved with the provided value.
   */
  close(result) {
    if (this._windowCmptRef) {
      this._closed.next(result);
      this._resolve(result);
      this._removeModalElements();
    }
  }
  _dismiss(reason) {
    this._dismissed.next(reason);
    this._reject(reason);
    this._removeModalElements();
  }
  /**
   * Dismisses the modal with an optional `reason` value.
   *
   * The `NgbModalRef.result` promise will be rejected with the provided value.
   */
  dismiss(reason) {
    if (this._windowCmptRef) {
      if (!this._beforeDismiss) {
        this._dismiss(reason);
      } else {
        const dismiss = this._beforeDismiss();
        if (isPromise(dismiss)) {
          dismiss.then((result) => {
            if (result !== false) {
              this._dismiss(reason);
            }
          }, () => {
          });
        } else if (dismiss !== false) {
          this._dismiss(reason);
        }
      }
    }
  }
  _removeModalElements() {
    const windowTransition$ = this._windowCmptRef.instance.hide();
    const backdropTransition$ = this._backdropCmptRef ? this._backdropCmptRef.instance.hide() : of(void 0);
    windowTransition$.subscribe(() => {
      const {
        nativeElement
      } = this._windowCmptRef.location;
      nativeElement.parentNode.removeChild(nativeElement);
      this._windowCmptRef.destroy();
      this._contentRef?.viewRef?.destroy();
      this._windowCmptRef = null;
      this._contentRef = null;
    });
    backdropTransition$.subscribe(() => {
      if (this._backdropCmptRef) {
        const {
          nativeElement
        } = this._backdropCmptRef.location;
        nativeElement.parentNode.removeChild(nativeElement);
        this._backdropCmptRef.destroy();
        this._backdropCmptRef = null;
      }
    });
    zip(windowTransition$, backdropTransition$).subscribe(() => {
      this._hidden.next();
      this._hidden.complete();
    });
  }
};
var ModalDismissReasons;
(function(ModalDismissReasons2) {
  ModalDismissReasons2[ModalDismissReasons2["BACKDROP_CLICK"] = 0] = "BACKDROP_CLICK";
  ModalDismissReasons2[ModalDismissReasons2["ESC"] = 1] = "ESC";
})(ModalDismissReasons || (ModalDismissReasons = {}));
var WINDOW_ATTRIBUTES = ["animation", "ariaLabelledBy", "ariaDescribedBy", "backdrop", "centered", "fullscreen", "keyboard", "role", "scrollable", "size", "windowClass", "modalDialogClass"];
var NgbModalWindow = class _NgbModalWindow {
  constructor() {
    this._document = inject(DOCUMENT);
    this._elRef = inject(ElementRef);
    this._zone = inject(NgZone);
    this._injector = inject(Injector);
    this._cdRef = inject(ChangeDetectorRef);
    this._closed$ = new Subject();
    this._elWithFocus = null;
    this.backdrop = true;
    this.keyboard = true;
    this.role = "dialog";
    this.dismissEvent = new EventEmitter();
    this.shown = new Subject();
    this.hidden = new Subject();
  }
  get fullscreenClass() {
    return this.fullscreen === true ? " modal-fullscreen" : isString(this.fullscreen) ? ` modal-fullscreen-${this.fullscreen}-down` : "";
  }
  dismiss(reason) {
    this.dismissEvent.emit(reason);
  }
  ngOnInit() {
    this._elWithFocus = this._document.activeElement;
    afterNextRender({
      mixedReadWrite: () => this._show()
    }, {
      injector: this._injector
    });
  }
  ngOnDestroy() {
    this._disableEventHandling();
  }
  hide() {
    const {
      nativeElement
    } = this._elRef;
    const context = {
      animation: this.animation,
      runningTransition: "stop"
    };
    const windowTransition$ = ngbRunTransition(this._zone, nativeElement, () => nativeElement.classList.remove("show"), context);
    const dialogTransition$ = ngbRunTransition(this._zone, this._dialogEl.nativeElement, () => {
    }, context);
    const transitions$ = zip(windowTransition$, dialogTransition$);
    transitions$.subscribe(() => {
      this.hidden.next();
      this.hidden.complete();
    });
    this._disableEventHandling();
    this._restoreFocus();
    return transitions$;
  }
  updateOptions(options) {
    WINDOW_ATTRIBUTES.forEach((optionName) => {
      if (isDefined(options[optionName])) {
        this[optionName] = options[optionName];
      }
    });
    this._cdRef.markForCheck();
  }
  _show() {
    const context = {
      animation: this.animation,
      runningTransition: "continue"
    };
    const windowTransition$ = ngbRunTransition(this._zone, this._elRef.nativeElement, (element, animation) => {
      if (animation) {
        reflow(element);
      }
      element.classList.add("show");
    }, context);
    const dialogTransition$ = ngbRunTransition(this._zone, this._dialogEl.nativeElement, () => {
    }, context);
    zip(windowTransition$, dialogTransition$).subscribe(() => {
      this.shown.next();
      this.shown.complete();
    });
    this._enableEventHandling();
    this._setFocus();
  }
  _enableEventHandling() {
    const {
      nativeElement
    } = this._elRef;
    this._zone.runOutsideAngular(() => {
      fromEvent(nativeElement, "keydown").pipe(takeUntil(this._closed$), filter((e) => e.key === "Escape")).subscribe((event) => {
        if (this.keyboard) {
          requestAnimationFrame(() => {
            if (!event.defaultPrevented) {
              this._zone.run(() => this.dismiss(ModalDismissReasons.ESC));
            }
          });
        } else if (this.backdrop === "static") {
          this._bumpBackdrop();
        }
      });
      let preventClose = false;
      fromEvent(this._dialogEl.nativeElement, "mousedown").pipe(takeUntil(this._closed$), tap(() => preventClose = false), switchMap(() => fromEvent(nativeElement, "mouseup").pipe(takeUntil(this._closed$), take(1))), filter(({
        target
      }) => nativeElement === target)).subscribe(() => {
        preventClose = true;
      });
      fromEvent(nativeElement, "click").pipe(takeUntil(this._closed$)).subscribe(({
        target
      }) => {
        if (nativeElement === target) {
          if (this.backdrop === "static") {
            this._bumpBackdrop();
          } else if (this.backdrop === true && !preventClose) {
            this._zone.run(() => this.dismiss(ModalDismissReasons.BACKDROP_CLICK));
          }
        }
        preventClose = false;
      });
    });
  }
  _disableEventHandling() {
    this._closed$.next();
  }
  _setFocus() {
    const {
      nativeElement
    } = this._elRef;
    if (!nativeElement.contains(document.activeElement)) {
      const autoFocusable = nativeElement.querySelector(`[ngbAutofocus]`);
      const firstFocusable = getFocusableBoundaryElements(nativeElement)[0];
      const elementToFocus = autoFocusable || firstFocusable || nativeElement;
      elementToFocus.focus();
    }
  }
  _restoreFocus() {
    const body = this._document.body;
    const elWithFocus = this._elWithFocus;
    let elementToFocus;
    if (elWithFocus && elWithFocus["focus"] && body.contains(elWithFocus)) {
      elementToFocus = elWithFocus;
    } else {
      elementToFocus = body;
    }
    this._zone.runOutsideAngular(() => {
      setTimeout(() => elementToFocus.focus());
      this._elWithFocus = null;
    });
  }
  _bumpBackdrop() {
    if (this.backdrop === "static") {
      ngbRunTransition(this._zone, this._elRef.nativeElement, ({
        classList
      }) => {
        classList.add("modal-static");
        return () => classList.remove("modal-static");
      }, {
        animation: this.animation,
        runningTransition: "continue"
      });
    }
  }
  static {
    this.\u0275fac = function NgbModalWindow_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbModalWindow)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NgbModalWindow,
      selectors: [["ngb-modal-window"]],
      viewQuery: function NgbModalWindow_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(_c0, 7);
        }
        if (rf & 2) {
          let _t;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._dialogEl = _t.first);
        }
      },
      hostAttrs: ["tabindex", "-1"],
      hostVars: 8,
      hostBindings: function NgbModalWindow_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275attribute("aria-modal", true)("aria-labelledby", ctx.ariaLabelledBy)("aria-describedby", ctx.ariaDescribedBy)("role", ctx.role);
          \u0275\u0275classMap("modal d-block" + (ctx.windowClass ? " " + ctx.windowClass : ""));
          \u0275\u0275classProp("fade", ctx.animation);
        }
      },
      inputs: {
        animation: "animation",
        ariaLabelledBy: "ariaLabelledBy",
        ariaDescribedBy: "ariaDescribedBy",
        backdrop: "backdrop",
        centered: "centered",
        fullscreen: "fullscreen",
        keyboard: "keyboard",
        role: "role",
        scrollable: "scrollable",
        size: "size",
        windowClass: "windowClass",
        modalDialogClass: "modalDialogClass"
      },
      outputs: {
        dismissEvent: "dismiss"
      },
      ngContentSelectors: _c1,
      decls: 4,
      vars: 2,
      consts: [["dialog", ""], ["role", "document"], [1, "modal-content"]],
      template: function NgbModalWindow_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275domElementStart(0, "div", 1, 0)(2, "div", 2);
          \u0275\u0275projection(3);
          \u0275\u0275domElementEnd()();
        }
        if (rf & 2) {
          \u0275\u0275classMap("modal-dialog" + (ctx.size ? " modal-" + ctx.size : "") + (ctx.centered ? " modal-dialog-centered" : "") + ctx.fullscreenClass + (ctx.scrollable ? " modal-dialog-scrollable" : "") + (ctx.modalDialogClass ? " " + ctx.modalDialogClass : ""));
        }
      },
      styles: ["ngb-modal-window .component-host-scrollable{display:flex;flex-direction:column;overflow:hidden}\n"],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbModalWindow, [{
    type: Component,
    args: [{
      selector: "ngb-modal-window",
      host: {
        "[class]": '"modal d-block" + (windowClass ? " " + windowClass : "")',
        "[class.fade]": "animation",
        tabindex: "-1",
        "[attr.aria-modal]": "true",
        "[attr.aria-labelledby]": "ariaLabelledBy",
        "[attr.aria-describedby]": "ariaDescribedBy",
        "[attr.role]": "role"
      },
      template: `
		<div
			#dialog
			[class]="
				'modal-dialog' +
				(size ? ' modal-' + size : '') +
				(centered ? ' modal-dialog-centered' : '') +
				fullscreenClass +
				(scrollable ? ' modal-dialog-scrollable' : '') +
				(modalDialogClass ? ' ' + modalDialogClass : '')
			"
			role="document"
		>
			<div class="modal-content"><ng-content /></div>
		</div>
	`,
      encapsulation: ViewEncapsulation.None,
      styles: ["ngb-modal-window .component-host-scrollable{display:flex;flex-direction:column;overflow:hidden}\n"]
    }]
  }], null, {
    _dialogEl: [{
      type: ViewChild,
      args: ["dialog", {
        static: true
      }]
    }],
    animation: [{
      type: Input
    }],
    ariaLabelledBy: [{
      type: Input
    }],
    ariaDescribedBy: [{
      type: Input
    }],
    backdrop: [{
      type: Input
    }],
    centered: [{
      type: Input
    }],
    fullscreen: [{
      type: Input
    }],
    keyboard: [{
      type: Input
    }],
    role: [{
      type: Input
    }],
    scrollable: [{
      type: Input
    }],
    size: [{
      type: Input
    }],
    windowClass: [{
      type: Input
    }],
    modalDialogClass: [{
      type: Input
    }],
    dismissEvent: [{
      type: Output,
      args: ["dismiss"]
    }]
  });
})();
var NgbModalStack = class _NgbModalStack {
  constructor() {
    this._applicationRef = inject(ApplicationRef);
    this._injector = inject(Injector);
    this._environmentInjector = inject(EnvironmentInjector);
    this._document = inject(DOCUMENT);
    this._scrollBar = inject(ScrollBar);
    this._activeWindowCmptHasChanged = new Subject();
    this._ariaHiddenValues = /* @__PURE__ */ new Map();
    this._scrollBarRestoreFn = null;
    this._modalRefs = [];
    this._windowCmpts = [];
    this._activeInstances = new EventEmitter();
    const ngZone = inject(NgZone);
    this._activeWindowCmptHasChanged.subscribe(() => {
      if (this._windowCmpts.length) {
        const activeWindowCmpt = this._windowCmpts[this._windowCmpts.length - 1];
        ngbFocusTrap(ngZone, activeWindowCmpt.location.nativeElement, this._activeWindowCmptHasChanged);
        this._revertAriaHidden();
        this._setAriaHidden(activeWindowCmpt.location.nativeElement);
      }
    });
  }
  _restoreScrollBar() {
    const scrollBarRestoreFn = this._scrollBarRestoreFn;
    if (scrollBarRestoreFn) {
      this._scrollBarRestoreFn = null;
      scrollBarRestoreFn();
    }
  }
  _hideScrollBar() {
    if (!this._scrollBarRestoreFn) {
      this._scrollBarRestoreFn = this._scrollBar.hide();
    }
  }
  open(contentInjector, content, options) {
    const containerEl = options.container instanceof HTMLElement ? options.container : isDefined(options.container) ? this._document.querySelector(options.container) : this._document.body;
    if (!containerEl) {
      throw new Error(`The specified modal container "${options.container || "body"}" was not found in the DOM.`);
    }
    this._hideScrollBar();
    const activeModal = new NgbActiveModal();
    contentInjector = options.injector || contentInjector;
    const environmentInjector = contentInjector.get(EnvironmentInjector, null) || this._environmentInjector;
    const contentRef = this._getContentRef(contentInjector, environmentInjector, content, activeModal, options);
    let backdropCmptRef = options.backdrop !== false ? this._attachBackdrop(containerEl) : void 0;
    let windowCmptRef = this._attachWindowComponent(containerEl, contentRef.nodes);
    let ngbModalRef = new NgbModalRef(windowCmptRef, contentRef, backdropCmptRef, options.beforeDismiss);
    this._registerModalRef(ngbModalRef);
    this._registerWindowCmpt(windowCmptRef);
    ngbModalRef.hidden.pipe(take(1)).subscribe(() => Promise.resolve(true).then(() => {
      if (!this._modalRefs.length) {
        this._document.body.classList.remove("modal-open");
        this._restoreScrollBar();
        this._revertAriaHidden();
      }
    }));
    activeModal.close = (result) => {
      ngbModalRef.close(result);
    };
    activeModal.dismiss = (reason) => {
      ngbModalRef.dismiss(reason);
    };
    activeModal.update = (options2) => {
      ngbModalRef.update(options2);
    };
    ngbModalRef.update(options);
    if (this._modalRefs.length === 1) {
      this._document.body.classList.add("modal-open");
    }
    if (backdropCmptRef && backdropCmptRef.instance) {
      backdropCmptRef.changeDetectorRef.detectChanges();
    }
    windowCmptRef.changeDetectorRef.detectChanges();
    return ngbModalRef;
  }
  get activeInstances() {
    return this._activeInstances;
  }
  dismissAll(reason) {
    this._modalRefs.forEach((ngbModalRef) => ngbModalRef.dismiss(reason));
  }
  hasOpenModals() {
    return this._modalRefs.length > 0;
  }
  _attachBackdrop(containerEl) {
    let backdropCmptRef = createComponent(NgbModalBackdrop, {
      environmentInjector: this._applicationRef.injector,
      elementInjector: this._injector
    });
    this._applicationRef.attachView(backdropCmptRef.hostView);
    containerEl.appendChild(backdropCmptRef.location.nativeElement);
    return backdropCmptRef;
  }
  _attachWindowComponent(containerEl, projectableNodes) {
    let windowCmptRef = createComponent(NgbModalWindow, {
      environmentInjector: this._applicationRef.injector,
      elementInjector: this._injector,
      projectableNodes
    });
    this._applicationRef.attachView(windowCmptRef.hostView);
    containerEl.appendChild(windowCmptRef.location.nativeElement);
    return windowCmptRef;
  }
  _getContentRef(contentInjector, environmentInjector, content, activeModal, options) {
    if (!content) {
      return new ContentRef([]);
    } else if (content instanceof TemplateRef) {
      return this._createFromTemplateRef(content, activeModal);
    } else if (isString(content)) {
      return this._createFromString(content);
    } else {
      return this._createFromComponent(contentInjector, environmentInjector, content, activeModal, options);
    }
  }
  _createFromTemplateRef(templateRef, activeModal) {
    const context = {
      $implicit: activeModal,
      close(result) {
        activeModal.close(result);
      },
      dismiss(reason) {
        activeModal.dismiss(reason);
      }
    };
    const viewRef = templateRef.createEmbeddedView(context);
    this._applicationRef.attachView(viewRef);
    return new ContentRef([viewRef.rootNodes], viewRef);
  }
  _createFromString(content) {
    const component = this._document.createTextNode(`${content}`);
    return new ContentRef([[component]]);
  }
  _createFromComponent(contentInjector, environmentInjector, componentType, context, options) {
    const elementInjector = Injector.create({
      providers: [{
        provide: NgbActiveModal,
        useValue: context
      }],
      parent: contentInjector
    });
    const componentRef = createComponent(componentType, {
      environmentInjector,
      elementInjector
    });
    const componentNativeEl = componentRef.location.nativeElement;
    if (options.scrollable) {
      componentNativeEl.classList.add("component-host-scrollable");
    }
    this._applicationRef.attachView(componentRef.hostView);
    return new ContentRef([[componentNativeEl]], componentRef.hostView, componentRef);
  }
  _setAriaHidden(element) {
    const parent = element.parentElement;
    if (parent && element !== this._document.body) {
      Array.from(parent.children).forEach((sibling) => {
        if (sibling !== element && sibling.nodeName !== "SCRIPT") {
          this._ariaHiddenValues.set(sibling, sibling.getAttribute("aria-hidden"));
          sibling.setAttribute("aria-hidden", "true");
        }
      });
      this._setAriaHidden(parent);
    }
  }
  _revertAriaHidden() {
    this._ariaHiddenValues.forEach((value, element) => {
      if (value) {
        element.setAttribute("aria-hidden", value);
      } else {
        element.removeAttribute("aria-hidden");
      }
    });
    this._ariaHiddenValues.clear();
  }
  _registerModalRef(ngbModalRef) {
    const unregisterModalRef = () => {
      const index = this._modalRefs.indexOf(ngbModalRef);
      if (index > -1) {
        this._modalRefs.splice(index, 1);
        this._activeInstances.emit(this._modalRefs);
      }
    };
    this._modalRefs.push(ngbModalRef);
    this._activeInstances.emit(this._modalRefs);
    ngbModalRef.result.then(unregisterModalRef, unregisterModalRef);
  }
  _registerWindowCmpt(ngbWindowCmpt) {
    this._windowCmpts.push(ngbWindowCmpt);
    this._activeWindowCmptHasChanged.next();
    ngbWindowCmpt.onDestroy(() => {
      const index = this._windowCmpts.indexOf(ngbWindowCmpt);
      if (index > -1) {
        this._windowCmpts.splice(index, 1);
        this._activeWindowCmptHasChanged.next();
      }
    });
  }
  static {
    this.\u0275fac = function NgbModalStack_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbModalStack)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgbModalStack,
      factory: _NgbModalStack.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbModalStack, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();
var NgbModal = class _NgbModal {
  constructor() {
    this._injector = inject(Injector);
    this._modalStack = inject(NgbModalStack);
    this._config = inject(NgbModalConfig);
  }
  /**
   * Opens a new modal window with the specified content and supplied options.
   *
   * Content can be provided as a `TemplateRef` or a component type. If you pass a component type as content,
   * then instances of those components can be injected with an instance of the `NgbActiveModal` class. You can then
   * use `NgbActiveModal` methods to close / dismiss modals from "inside" of your component.
   *
   * Also see the [`NgbModalOptions`](#/components/modal/api#NgbModalOptions) for the list of supported options.
   */
  open(content, options = {}) {
    const combinedOptions = __spreadValues(__spreadProps(__spreadValues({}, this._config), {
      animation: this._config.animation
    }), options);
    return this._modalStack.open(this._injector, content, combinedOptions);
  }
  /**
   * Returns an observable that holds the active modal instances.
   */
  get activeInstances() {
    return this._modalStack.activeInstances;
  }
  /**
   * Dismisses all currently displayed modal windows with the supplied reason.
   *
   * @since 3.1.0
   */
  dismissAll(reason) {
    this._modalStack.dismissAll(reason);
  }
  /**
   * Indicates if there are currently any open modal windows in the application.
   *
   * @since 3.3.0
   */
  hasOpenModals() {
    return this._modalStack.hasOpenModals();
  }
  static {
    this.\u0275fac = function NgbModal_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbModal)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgbModal,
      factory: _NgbModal.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbModal, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var NgbModalModule = class _NgbModalModule {
  static {
    this.\u0275fac = function NgbModalModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbModalModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
      type: _NgbModalModule
    });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
      providers: [NgbModal]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbModalModule, [{
    type: NgModule,
    args: [{
      providers: [NgbModal]
    }]
  }], null, null);
})();

// node_modules/@siemens/ngx-datatable/fesm2022/siemens-ngx-datatable.mjs
function DatatableRowDefComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.rowDef.rowDefInternal().rowTemplate)("ngTemplateOutletContext", ctx_r0.rowContext);
  }
}
var _c02 = ["*"];
function DataTableGroupWrapperComponent_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "label", 5)(2, "input", 6, 0);
    \u0275\u0275listener("change", function DataTableGroupWrapperComponent_Conditional_1_Conditional_2_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r1);
      const select_r2 = \u0275\u0275reference(3);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onCheckboxChange(select_r2.checked));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.checked())("indeterminate", ctx_r2.indeterminate());
    \u0275\u0275attribute("aria-label", ctx_r2.ariaGroupHeaderCheckboxMessage());
  }
}
function DataTableGroupWrapperComponent_Conditional_1_ng_template_3_Template(rf, ctx) {
}
function DataTableGroupWrapperComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
    \u0275\u0275conditionalCreate(2, DataTableGroupWrapperComponent_Conditional_1_Conditional_2_Template, 4, 3, "div");
    \u0275\u0275template(3, DataTableGroupWrapperComponent_Conditional_1_ng_template_3_Template, 0, 0, "ng-template", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const groupHeader_r4 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("height", ctx_r2.groupHeaderRowHeight(), "px")("width", ctx_r2.innerWidth(), "px");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(groupHeader_r4.checkboxable() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", groupHeader_r4.template())("ngTemplateOutletContext", ctx_r2.context());
  }
}
function DataTableGroupWrapperComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projection(0);
  }
}
function DataTableRowWrapperComponent_Conditional_2_ng_template_1_Template(rf, ctx) {
}
function DataTableRowWrapperComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275template(1, DataTableRowWrapperComponent_Conditional_2_ng_template_1_Template, 0, 0, "ng-template", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const rowDetailTemplate_r2 = \u0275\u0275readContextLet(1);
    \u0275\u0275styleProp("height", ctx_r0.detailsRowHeight(), "px");
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", rowDetailTemplate_r2)("ngTemplateOutletContext", ctx_r0.context());
  }
}
var _c12 = (a0) => ({
  cellContext: a0
});
function DataTableBodyCellComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 1)(1, "input", 3);
    \u0275\u0275listener("click", function DataTableBodyCellComponent_Conditional_2_Template_input_click_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCheckboxChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.disabled())("checked", ctx_r1.isSelected());
    \u0275\u0275attribute("aria-label", ctx_r1.ariaRowCheckboxMessage());
  }
}
function DataTableBodyCellComponent_Conditional_3_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r1.cssClasses().treeStatusLoading ?? "icon datatable-icon-collapse");
  }
}
function DataTableBodyCellComponent_Conditional_3_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r1.cssClasses().treeStatusCollapsed ?? "icon datatable-icon-up");
  }
}
function DataTableBodyCellComponent_Conditional_3_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r1.cssClasses().treeStatusExpanded ?? "icon datatable-icon-down");
  }
}
function DataTableBodyCellComponent_Conditional_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 5);
    \u0275\u0275listener("click", function DataTableBodyCellComponent_Conditional_3_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onTreeAction());
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275conditionalCreate(2, DataTableBodyCellComponent_Conditional_3_Conditional_0_Conditional_2_Template, 1, 2, "i", 6);
    \u0275\u0275conditionalCreate(3, DataTableBodyCellComponent_Conditional_3_Conditional_0_Conditional_3_Template, 1, 2, "i", 6);
    \u0275\u0275conditionalCreate(4, DataTableBodyCellComponent_Conditional_3_Conditional_0_Conditional_4_Template, 1, 2, "i", 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const treeStatus_r4 = \u0275\u0275nextContext(2).treeStatus() ?? "collapsed";
    \u0275\u0275property("disabled", treeStatus_r4 === "disabled");
    \u0275\u0275attribute("aria-label", treeStatus_r4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(treeStatus_r4 === "loading" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(treeStatus_r4 === "collapsed" ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(treeStatus_r4 === "expanded" || treeStatus_r4 === "disabled" ? 4 : -1);
  }
}
function DataTableBodyCellComponent_Conditional_3_Conditional_1_ng_template_0_Template(rf, ctx) {
}
function DataTableBodyCellComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableBodyCellComponent_Conditional_3_Conditional_1_ng_template_0_Template, 0, 0, "ng-template", 2);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    const column_r5 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("ngTemplateOutlet", column_r5.treeToggleTemplate)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c12, ctx_r1.cellContext()));
  }
}
function DataTableBodyCellComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DataTableBodyCellComponent_Conditional_3_Conditional_0_Template, 5, 5, "button", 4)(1, DataTableBodyCellComponent_Conditional_3_Conditional_1_Template, 1, 4, null, 2);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const column_r5 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(!column_r5.treeToggleTemplate ? 0 : 1);
  }
}
function DataTableBodyCellComponent_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 7);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", ctx_r1.sanitizedValue())("innerHTML", ctx_r1.value(), \u0275\u0275sanitizeHtml);
  }
}
function DataTableBodyCellComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", ctx_r1.sanitizedValue());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.value());
  }
}
function DataTableBodyCellComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DataTableBodyCellComponent_Conditional_4_Conditional_0_Template, 1, 2, "span", 7)(1, DataTableBodyCellComponent_Conditional_4_Conditional_1_Template, 2, 2, "span", 8);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const column_r5 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(column_r5.bindAsUnsafeHtml ? 0 : 1);
  }
}
function DataTableBodyCellComponent_Conditional_5_ng_template_0_Template(rf, ctx) {
}
function DataTableBodyCellComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableBodyCellComponent_Conditional_5_ng_template_0_Template, 0, 0, "ng-template", 2);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const column_r5 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("ngTemplateOutlet", column_r5.cellTemplate)("ngTemplateOutletContext", ctx_r1.cellContext());
  }
}
var _forTrack0 = ($index, $item) => $item.type;
var _forTrack1 = ($index, $item) => $item.$$id;
function DataTableBodyRowComponent_For_1_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-body-cell", 2);
    \u0275\u0275listener("activate", function DataTableBodyRowComponent_For_1_Conditional_0_For_2_Template_datatable_body_cell_activate_0_listener($event) {
      const \u0275$index_5_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onActivate($event, \u0275$index_5_r2));
    })("treeAction", function DataTableBodyRowComponent_For_1_Conditional_0_For_2_Template_datatable_body_cell_treeAction_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onTreeAction());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("row", ctx_r2.row())("group", ctx_r2.group())("expanded", ctx_r2.expanded())("isSelected", ctx_r2.isSelected())("rowIndex", ctx_r2.rowIndex())("column", column_r4)("rowHeight", ctx_r2.rowHeight())("displayCheck", ctx_r2.displayCheck())("disabled", ctx_r2.disabled())("treeStatus", ctx_r2.treeStatus())("ariaRowCheckboxMessage", ctx_r2.ariaRowCheckboxMessage())("cssClasses", ctx_r2.cssClasses());
  }
}
function DataTableBodyRowComponent_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275repeaterCreate(1, DataTableBodyRowComponent_For_1_Conditional_0_For_2_Template, 1, 12, "datatable-body-cell", 1, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const colGroup_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap("datatable-row-" + colGroup_r5.type + " datatable-row-group");
    \u0275\u0275styleProp("width", ctx_r2._columnGroupWidths()[colGroup_r5.type], "px");
    \u0275\u0275classProp("row-disabled", ctx_r2.disabled());
    \u0275\u0275advance();
    \u0275\u0275repeater(colGroup_r5.columns);
  }
}
function DataTableBodyRowComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DataTableBodyRowComponent_For_1_Conditional_0_Template, 3, 6, "div", 0);
  }
  if (rf & 2) {
    const colGroup_r5 = ctx.$implicit;
    \u0275\u0275conditional(colGroup_r5.columns.length ? 0 : -1);
  }
}
var _c2 = () => [];
function DataTableGhostLoaderComponent_For_2_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 5);
  }
}
function DataTableGhostLoaderComponent_For_2_For_2_Conditional_2_ng_template_0_Template(rf, ctx) {
}
function DataTableGhostLoaderComponent_For_2_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableGhostLoaderComponent_For_2_For_2_Conditional_2_ng_template_0_Template, 0, 0, "ng-template", 6);
  }
  if (rf & 2) {
    const col_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngTemplateOutlet", col_r1.ghostCellTemplate);
  }
}
function DataTableGhostLoaderComponent_For_2_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275conditionalCreate(1, DataTableGhostLoaderComponent_For_2_For_2_Conditional_1_Template, 1, 0, "div", 5)(2, DataTableGhostLoaderComponent_For_2_For_2_Conditional_2_Template, 1, 1, null, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r1 = ctx.$implicit;
    \u0275\u0275styleProp("width", col_r1.width, "px");
    \u0275\u0275advance();
    \u0275\u0275conditional(!col_r1.ghostCellTemplate ? 1 : 2);
  }
}
function DataTableGhostLoaderComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275repeaterCreate(1, DataTableGhostLoaderComponent_For_2_For_2_Template, 3, 3, "div", 3, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("height", ctx_r1.rowHeightComputed());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.columns());
  }
}
var _c3 = (a0) => ({
  index: a0
});
var _c4 = () => ({});
function DataTableSummaryRowComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "datatable-body-row", 0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const summaryRow_r2 = \u0275\u0275readContextLet(0);
    const _internalColumns_r3 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("columns", _internalColumns_r3)("rowHeight", ctx_r0.rowHeight())("row", summaryRow_r2)("rowIndex", \u0275\u0275pureFunction1(5, _c3, -1))("cssClasses", \u0275\u0275pureFunction0(7, _c4));
  }
}
var _c5 = [[["", "loading-indicator", ""]], [["", "empty-content", ""]]];
var _c6 = ["[loading-indicator]", "[empty-content]"];
var _c7 = (a0, a1) => ({
  index: a0,
  indexInGroup: a1
});
var _c8 = (a0, a1, a2, a3) => ({
  template: a0,
  rowTemplate: a1,
  row: a2,
  index: a3
});
var _c9 = (a0, a1, a2) => ({
  row: a0,
  index: a1,
  disabled: a2
});
var _c10 = (a0, a1, a2, a3, a4) => ({
  row: a0,
  groupedRows: a1,
  index: a2,
  indexInGroup: a3,
  disabled: a4
});
function DataTableBodyComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 5);
    \u0275\u0275projection(2);
    \u0275\u0275elementEnd()();
  }
}
function DataTableBodyComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ghost-loader", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const columns_r2 = \u0275\u0275readContextLet(2);
    const bodyHeight_r3 = \u0275\u0275readContextLet(4);
    \u0275\u0275property("columns", columns_r2)("pageSize", ctx_r0.pageSize())("rowHeight", ctx_r0.rowHeight())("ghostBodyHeight", bodyHeight_r3);
  }
}
function DataTableBodyComponent_Conditional_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "datatable-summary-row", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    const columns_r2 = \u0275\u0275readContextLet(2);
    const rows_r5 = \u0275\u0275readContextLet(5);
    \u0275\u0275property("rowHeight", ctx_r0.summaryHeight())("innerWidth", ctx_r0.innerWidth())("rows", rows_r5)("columns", columns_r2);
  }
}
function DataTableBodyComponent_Conditional_8_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-row-wrapper", 9);
    \u0275\u0275listener("rowContextmenu", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_row_wrapper_rowContextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.rowContextmenu.emit($event));
    });
    \u0275\u0275elementStart(1, "datatable-body-row", 10, 1);
    \u0275\u0275listener("treeAction", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_treeAction_1_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onTreeAction(row_r7));
    })("activate", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_activate_1_listener($event) {
      const index_r8 = \u0275\u0275restoreView(_r6).index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.onActivate($event, index_r8));
    })("drop", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_drop_1_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const rowElement_r9 = \u0275\u0275reference(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.drop($event, row_r7, rowElement_r9));
    })("dragover", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_dragover_1_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.dragOver($event, row_r7));
    })("dragenter", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_dragenter_1_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const rowElement_r9 = \u0275\u0275reference(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.dragEnter($event, row_r7, rowElement_r9));
    })("dragleave", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_dragleave_1_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const rowElement_r9 = \u0275\u0275reference(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.dragLeave($event, row_r7, rowElement_r9));
    })("dragstart", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_dragstart_1_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const rowElement_r9 = \u0275\u0275reference(2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.drag($event, row_r7, rowElement_r9));
    })("dragend", function DataTableBodyComponent_Conditional_8_ng_template_2_Template_datatable_body_row_dragend_1_listener($event) {
      const row_r7 = \u0275\u0275restoreView(_r6).row;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.dragEnd($event, row_r7));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r7 = ctx.row;
    const index_r8 = ctx.index;
    const indexInGroup_r10 = ctx.indexInGroup;
    const groupedRows_r11 = ctx.groupedRows;
    const disabled_r12 = ctx.disabled;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const scrollbarV_r13 = \u0275\u0275readContextLet(1);
    const columns_r2 = \u0275\u0275readContextLet(2);
    const rowCount_r14 = \u0275\u0275readContextLet(6);
    \u0275\u0275property("innerWidth", ctx_r0.innerWidth())("rowDetail", ctx_r0.rowDetail())("detailRowHeightFn", ctx_r0.detailRowHeightFn())("row", row_r7)("disabled", disabled_r12)("expanded", ctx_r0.getRowExpanded(row_r7))("rowIndex", ctx_r0.indexes().first + index_r8)("ariaGroupHeaderCheckboxMessage", ctx_r0.ariaGroupHeaderCheckboxMessage());
    \u0275\u0275attribute("hidden", ctx_r0.ghostLoadingIndicator() && (!rowCount_r14 || !ctx_r0.virtualization() || !scrollbarV_r13) ? true : null);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", disabled_r12)("isSelected", ctx_r0.getRowSelected(row_r7))("columns", columns_r2)("rowHeight", ctx_r0.getRowHeight(row_r7))("row", row_r7)("group", groupedRows_r11)("rowIndex", \u0275\u0275pureFunction2(23, _c7, index_r8, indexInGroup_r10))("expanded", ctx_r0.getRowExpanded(row_r7))("rowClass", ctx_r0.rowClass())("displayCheck", ctx_r0.displayCheck())("treeStatus", row_r7 == null ? null : row_r7.treeStatus)("draggable", ctx_r0.rowDraggable())("ariaRowCheckboxMessage", ctx_r0.ariaRowCheckboxMessage())("cssClasses", ctx_r0.cssClasses());
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ghost-loader", 11);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    const columns_r2 = \u0275\u0275readContextLet(2);
    \u0275\u0275property("columns", columns_r2)("pageSize", 1)("rowHeight", ctx_r0.rowHeight());
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_3_ng_container_0_Template, 1, 0, "ng-container", 13);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const disabled_r15 = \u0275\u0275readContextLet(1);
    const rowDefTemplate_r16 = \u0275\u0275readContextLet(2);
    const ctx_r16 = \u0275\u0275nextContext();
    const group_r18 = ctx_r16.$implicit;
    const \u0275$index_30_r19 = ctx_r16.$index;
    \u0275\u0275nextContext();
    const bodyRow_r20 = \u0275\u0275reference(3);
    \u0275\u0275property("rowDefInternal", \u0275\u0275pureFunction4(2, _c8, rowDefTemplate_r16, bodyRow_r20, group_r18, \u0275$index_30_r19))("rowDefInternalDisabled", disabled_r15);
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 14);
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const disabled_r15 = \u0275\u0275readContextLet(1);
    const ctx_r16 = \u0275\u0275nextContext();
    const group_r18 = ctx_r16.$implicit;
    const \u0275$index_30_r19 = ctx_r16.$index;
    \u0275\u0275nextContext();
    const bodyRow_r20 = \u0275\u0275reference(3);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", bodyRow_r20)("ngTemplateOutletContext", \u0275\u0275pureFunction3(2, _c9, group_r18, ctx_r0.indexes().first + \u0275$index_30_r19, disabled_r15));
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_4_Conditional_0_Template, 1, 6, "ng-container", 14);
  }
  if (rf & 2) {
    const group_r18 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.isRow(group_r18) ? 0 : -1);
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0, 14);
  }
  if (rf & 2) {
    const row_r22 = ctx.$implicit;
    const $index_r23 = ctx.$index;
    \u0275\u0275nextContext(2);
    const disableRowCheck_r24 = \u0275\u0275readContextLet(0);
    const ctx_r16 = \u0275\u0275nextContext();
    const group_r18 = ctx_r16.$implicit;
    const \u0275$index_30_r19 = ctx_r16.$index;
    \u0275\u0275nextContext();
    const bodyRow_r20 = \u0275\u0275reference(3);
    const ctx_r0 = \u0275\u0275nextContext();
    const disabled_r25 = disableRowCheck_r24 && disableRowCheck_r24(row_r22);
    \u0275\u0275property("ngTemplateOutlet", bodyRow_r20)("ngTemplateOutletContext", \u0275\u0275pureFunction5(2, _c10, row_r22, group_r18 == null ? null : group_r18.value, ctx_r0.indexes().first + \u0275$index_30_r19, $index_r23, disabled_r25));
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-group-wrapper", 15);
    \u0275\u0275listener("groupSelectedChange", function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_5_Template_datatable_group_wrapper_groupSelectedChange_0_listener($event) {
      \u0275\u0275restoreView(_r21);
      const group_r18 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.groupSelectedChange($event, group_r18));
    });
    \u0275\u0275repeaterCreate(1, DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_5_For_2_Template, 1, 8, "ng-container", 14, \u0275\u0275componentInstance().rowTrackingFn, true);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const disabled_r15 = \u0275\u0275readContextLet(1);
    const ctx_r16 = \u0275\u0275nextContext();
    const group_r18 = ctx_r16.$implicit;
    const \u0275$index_30_r19 = ctx_r16.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const scrollbarV_r13 = \u0275\u0275readContextLet(1);
    const columnGroupWidths_r26 = \u0275\u0275readContextLet(3);
    const rowCount_r14 = \u0275\u0275readContextLet(6);
    \u0275\u0275styleProp("width", ctx_r0.groupedRows() ? columnGroupWidths_r26.total : void 0);
    \u0275\u0275property("group", group_r18)("innerWidth", ctx_r0.innerWidth())("groupHeader", ctx_r0.groupHeader())("groupHeaderRowHeight", ctx_r0.getGroupHeaderRowHeight(group_r18, \u0275$index_30_r19))("disabled", disabled_r15)("expanded", ctx_r0.getGroupExpanded(group_r18))("rowIndex", ctx_r0.indexes().first + \u0275$index_30_r19)("selected", ctx_r0.selected())("ariaGroupHeaderCheckboxMessage", ctx_r0.ariaGroupHeaderCheckboxMessage());
    \u0275\u0275attribute("hidden", ctx_r0.ghostLoadingIndicator() && (!rowCount_r14 || !ctx_r0.virtualization() || !scrollbarV_r13) ? true : null);
    \u0275\u0275advance();
    \u0275\u0275repeater(group_r18.value);
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1)(2);
    \u0275\u0275conditionalCreate(3, DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_3_Template, 1, 7, "ng-container")(4, DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_4_Template, 1, 1);
    \u0275\u0275conditionalCreate(5, DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Conditional_5_Template, 3, 12, "datatable-group-wrapper", 12);
  }
  if (rf & 2) {
    const group_r18 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const disableRowCheck_r27 = \u0275\u0275storeLet(ctx_r0.disableRowCheck());
    \u0275\u0275advance();
    \u0275\u0275storeLet(ctx_r0.isRow(group_r18) && disableRowCheck_r27 && disableRowCheck_r27(group_r18));
    \u0275\u0275advance();
    const rowDefTemplate_r28 = \u0275\u0275storeLet(ctx_r0.rowDefTemplate());
    \u0275\u0275advance();
    \u0275\u0275conditional(rowDefTemplate_r28 ? 3 : 4);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isGroup(group_r18) ? 5 : -1);
  }
}
function DataTableBodyComponent_Conditional_8_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DataTableBodyComponent_Conditional_8_For_6_Conditional_0_Template, 1, 3, "ghost-loader", 11)(1, DataTableBodyComponent_Conditional_8_For_6_Conditional_1_Template, 6, 5);
  }
  if (rf & 2) {
    const group_r18 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(!group_r18 && ctx_r0.ghostLoadingIndicator() ? 0 : group_r18 ? 1 : -1);
  }
}
function DataTableBodyComponent_Conditional_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "datatable-summary-row", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    const columns_r2 = \u0275\u0275readContextLet(2);
    const rows_r5 = \u0275\u0275readContextLet(5);
    \u0275\u0275property("rowHeight", ctx_r0.summaryHeight())("innerWidth", ctx_r0.innerWidth())("rows", rows_r5)("columns", columns_r2);
  }
}
function DataTableBodyComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-scroller", 6);
    \u0275\u0275listener("scroll", function DataTableBodyComponent_Conditional_8_Template_datatable_scroller_scroll_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onBodyScroll($event));
    });
    \u0275\u0275conditionalCreate(1, DataTableBodyComponent_Conditional_8_Conditional_1_Template, 1, 4, "datatable-summary-row", 7);
    \u0275\u0275template(2, DataTableBodyComponent_Conditional_8_ng_template_2_Template, 3, 26, "ng-template", 8, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(4, "div");
    \u0275\u0275repeaterCreate(5, DataTableBodyComponent_Conditional_8_For_6_Template, 2, 1, null, null, \u0275\u0275componentInstance().rowTrackingFn, true);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, DataTableBodyComponent_Conditional_8_Conditional_7_Template, 1, 4, "datatable-summary-row", 7);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const scrollbarV_r13 = \u0275\u0275readContextLet(1);
    const columnGroupWidths_r26 = \u0275\u0275readContextLet(3);
    \u0275\u0275classProp("horizontal-overflow", ctx_r0.innerWidth() < ((columnGroupWidths_r26 == null ? null : columnGroupWidths_r26.total) ?? 0));
    \u0275\u0275property("scrollbarV", scrollbarV_r13)("scrollbarH", ctx_r0.scrollbarH())("scrollHeight", ctx_r0.scrollHeight())("scrollWidth", columnGroupWidths_r26 == null ? null : columnGroupWidths_r26.total);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.summaryRow() && ctx_r0.summaryPosition() === "top" ? 1 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("transform", ctx_r0.renderOffset());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.rowsToRender());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.summaryRow() && ctx_r0.summaryPosition() === "bottom" ? 7 : -1);
  }
}
function DataTableBodyComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-scroller", 16);
    \u0275\u0275listener("scroll", function DataTableBodyComponent_Conditional_9_Template_datatable_scroller_scroll_0_listener($event) {
      \u0275\u0275restoreView(_r29);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onBodyScroll($event));
    });
    \u0275\u0275projection(1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const scrollbarV_r13 = \u0275\u0275readContextLet(1);
    const columnGroupWidths_r26 = \u0275\u0275readContextLet(3);
    \u0275\u0275styleProp("width", ctx_r0.scrollbarH() ? (columnGroupWidths_r26 == null ? null : columnGroupWidths_r26.total) + "px" : "100%");
    \u0275\u0275property("scrollbarV", scrollbarV_r13)("scrollbarH", ctx_r0.scrollbarH())("scrollHeight", ctx_r0.scrollHeight());
  }
}
var _forTrack2 = ($index, $item) => $item.number;
function DatatablePagerComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "li", 2)(1, "button", 3);
    \u0275\u0275domListener("click", function DatatablePagerComponent_For_8_Template_button_click_1_listener() {
      const pg_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectPage(pg_r2.number));
    });
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const pg_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("active", pg_r2.number === ctx_r2.page());
    \u0275\u0275attribute("aria-label", (ctx_r2.messages.ariaPageNMessage ?? "page") + " " + pg_r2.number);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", pg_r2.text, " ");
  }
}
var _c11 = (a0) => ({
  "selected-count": a0
});
function DataTableFooterComponent_Conditional_2_ng_template_0_Template(rf, ctx) {
}
function DataTableFooterComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableFooterComponent_Conditional_2_ng_template_0_Template, 0, 0, "ng-template", 1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const footerTemplate_r2 = \u0275\u0275readContextLet(1);
    \u0275\u0275property("ngTemplateOutlet", footerTemplate_r2)("ngTemplateOutletContext", ctx_r0.templateContext());
  }
}
function DataTableFooterComponent_Conditional_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", (tmp_3_0 = ctx_r0.selectedCount()) == null ? null : tmp_3_0.toLocaleString(), " ", ctx_r0.selectedMessage(), " / ");
  }
}
function DataTableFooterComponent_Conditional_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "ngx-datatable-pager");
  }
}
function DataTableFooterComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275conditionalCreate(1, DataTableFooterComponent_Conditional_3_Conditional_1_Template, 2, 2, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DataTableFooterComponent_Conditional_3_Conditional_3_Template, 1, 0, "ngx-datatable-pager");
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.selectedMessage() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", (tmp_3_0 = ctx_r0.rowCount()) == null ? null : tmp_3_0.toLocaleString(), " ", ctx_r0.totalMessage(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isVisible() ? 3 : -1);
  }
}
function DataTableHeaderCellComponent_Conditional_1_ng_template_0_Template(rf, ctx) {
}
function DataTableHeaderCellComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableHeaderCellComponent_Conditional_1_ng_template_0_Template, 0, 0, "ng-template", 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r1.targetMarkerTemplate())("ngTemplateOutletContext", ctx_r1.targetMarkerContext());
  }
}
function DataTableHeaderCellComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 2)(1, "input", 6);
    \u0275\u0275listener("change", function DataTableHeaderCellComponent_Conditional_2_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.select.emit());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.allRowsSelected());
    \u0275\u0275attribute("aria-label", ctx_r1.ariaHeaderCheckboxMessage());
  }
}
function DataTableHeaderCellComponent_Conditional_4_ng_template_0_Template(rf, ctx) {
}
function DataTableHeaderCellComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, DataTableHeaderCellComponent_Conditional_4_ng_template_0_Template, 0, 0, "ng-template", 1);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const column_r4 = \u0275\u0275readContextLet(3);
    \u0275\u0275property("ngTemplateOutlet", column_r4.headerTemplate)("ngTemplateOutletContext", ctx_r1.cellContext());
  }
}
function DataTableHeaderCellComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 3)(1, "span", 7);
    \u0275\u0275listener("click", function DataTableHeaderCellComponent_Conditional_5_Template_span_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSort());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.name(), " ");
  }
}
function DataTableHeaderCellComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275listener("dragStart", function DataTableHeaderCellComponent_Conditional_7_Template_span_dragStart_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMousedown());
    })("dragMove", function DataTableHeaderCellComponent_Conditional_7_Template_span_dragMove_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.move($event));
    })("dragEnd", function DataTableHeaderCellComponent_Conditional_7_Template_span_dragEnd_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMouseup());
    });
    \u0275\u0275elementEnd();
  }
}
function DataTableHeaderComponent_For_2_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-header-cell", 3);
    \u0275\u0275listener("resize", function DataTableHeaderComponent_For_2_Conditional_0_For_2_Template_datatable_header_cell_resize_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onColumnResized($event));
    })("resizing", function DataTableHeaderComponent_For_2_Conditional_0_For_2_Template_datatable_header_cell_resizing_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onColumnResizing($event));
    })("sort", function DataTableHeaderComponent_For_2_Conditional_0_For_2_Template_datatable_header_cell_sort_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.onSort($event));
    })("select", function DataTableHeaderComponent_For_2_Conditional_0_For_2_Template_datatable_header_cell_select_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.select.emit($event));
    })("columnContextmenu", function DataTableHeaderComponent_For_2_Conditional_0_For_2_Template_datatable_header_cell_columnContextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.columnContextmenu.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("datatableDraggable", ctx_r2.reorderable() && column_r4.draggable)("dragModel", column_r4)("isTarget", column_r4.isTarget)("targetMarkerTemplate", ctx_r2.targetMarkerTemplate())("targetMarkerContext", column_r4.targetMarkerContext)("column", column_r4)("showResizeHandle", ctx_r2.lastColumnId() !== column_r4.$$id && column_r4.resizeable)("sortType", ctx_r2.sortType())("sorts", ctx_r2.sorts())("selectionType", ctx_r2.selectionType())("sortAscendingIcon", ctx_r2.sortAscendingIcon())("sortDescendingIcon", ctx_r2.sortDescendingIcon())("sortUnsetIcon", ctx_r2.sortUnsetIcon())("allRowsSelected", ctx_r2.allRowsSelected())("enableClearingSortState", ctx_r2.enableClearingSortState())("ariaHeaderCheckboxMessage", ctx_r2.ariaHeaderCheckboxMessage());
  }
}
function DataTableHeaderComponent_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275repeaterCreate(1, DataTableHeaderComponent_For_2_Conditional_0_For_2_Template, 1, 16, "datatable-header-cell", 2, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const colGroup_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", "datatable-row-" + colGroup_r5.type)("ngStyle", ctx_r2._styleByGroup()[colGroup_r5.type]);
    \u0275\u0275advance();
    \u0275\u0275repeater(colGroup_r5.columns);
  }
}
function DataTableHeaderComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DataTableHeaderComponent_For_2_Conditional_0_Template, 3, 2, "div", 1);
  }
  if (rf & 2) {
    const colGroup_r5 = ctx.$implicit;
    \u0275\u0275conditional(colGroup_r5.columns.length ? 0 : -1);
  }
}
function DatatableComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-header", 5);
    \u0275\u0275listener("sort", function DatatableComponent_Conditional_2_Template_datatable_header_sort_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onColumnSort($event));
    })("resize", function DatatableComponent_Conditional_2_Template_datatable_header_resize_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onColumnResize($event));
    })("resizing", function DatatableComponent_Conditional_2_Template_datatable_header_resizing_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onColumnResizing($event));
    })("reorder", function DatatableComponent_Conditional_2_Template_datatable_header_reorder_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onColumnReorder($event));
    })("select", function DatatableComponent_Conditional_2_Template_datatable_header_select_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onHeaderSelect());
    })("columnContextmenu", function DatatableComponent_Conditional_2_Template_datatable_header_columnContextmenu_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onColumnContextmenu($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("sorts", ctx_r1.sorts())("sortType", ctx_r1.sortType())("scrollbarH", ctx_r1.scrollbarH())("innerWidth", ctx_r1._innerWidth())("offsetX", ctx_r1._offsetX)("dealsWithGroup", ctx_r1._internalGroupedRows() !== void 0)("columns", ctx_r1._internalColumns())("headerHeight", ctx_r1.headerHeight())("reorderable", ctx_r1.reorderable())("targetMarkerTemplate", ctx_r1.targetMarkerTemplate())("sortAscendingIcon", ctx_r1.cssClasses().sortAscending)("sortDescendingIcon", ctx_r1.cssClasses().sortDescending)("sortUnsetIcon", ctx_r1.cssClasses().sortUnset)("allRowsSelected", ctx_r1.allRowsSelected())("selectionType", ctx_r1.selectionType())("verticalScrollVisible", ctx_r1.verticalScrollVisible)("enableClearingSortState", ctx_r1.enableClearingSortState())("ariaHeaderCheckboxMessage", ctx_r1.messages().ariaHeaderCheckboxMessage ?? "Select all rows");
  }
}
function DatatableComponent_ProjectionFallback_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "datatable-progress");
  }
}
function DatatableComponent_ProjectionFallback_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "div", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r1.messages().emptyMessage ?? "No data to display", \u0275\u0275sanitizeHtml);
  }
}
function DatatableComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "datatable-footer", 8);
    \u0275\u0275listener("page", function DatatableComponent_Conditional_8_Template_datatable_footer_page_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFooterPage($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("rowCount", ctx_r1._internalGroupedRows() !== void 0 ? ctx_r1._internalRows().length : ctx_r1.rowCount())("groupCount", ctx_r1._internalGroupedRows() !== void 0 ? ctx_r1.rowCount() : void 0)("pageSize", ctx_r1.pageSize())("offset", ctx_r1.correctedOffset())("footerHeight", ctx_r1.footerHeight())("footerTemplate", ctx_r1._footer())("totalMessage", ctx_r1.messages().totalMessage ?? "total")("pagerLeftArrowIcon", ctx_r1.cssClasses().pagerLeftArrow)("pagerRightArrowIcon", ctx_r1.cssClasses().pagerRightArrow)("pagerPreviousIcon", ctx_r1.cssClasses().pagerPrevious)("selectedCount", ctx_r1.selected().length)("selectedMessage", !!ctx_r1.selectionType() && (ctx_r1.messages().selectedMessage ?? "selected"))("pagerNextIcon", ctx_r1.cssClasses().pagerNext);
  }
}
var DatatableGroupHeaderTemplateDirective = class _DatatableGroupHeaderTemplateDirective {
  static ngTemplateContextGuard(directive, context) {
    return true;
  }
  static {
    this.\u0275fac = function DatatableGroupHeaderTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableGroupHeaderTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableGroupHeaderTemplateDirective,
      selectors: [["", "ngx-datatable-group-header-template", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableGroupHeaderTemplateDirective, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-group-header-template]"
    }]
  }], null, null);
})();
var DatatableGroupHeaderDirective = class _DatatableGroupHeaderDirective {
  constructor() {
    this.rowHeight = input(0, ...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this.checkboxable = input(false, ...ngDevMode ? [{
      debugName: "checkboxable"
    }] : []);
    this._templateInput = input(void 0, ...ngDevMode ? [{
      debugName: "_templateInput",
      alias: "template"
    }] : [{
      alias: "template"
    }]);
    this._templateQuery = contentChild(DatatableGroupHeaderTemplateDirective, ...ngDevMode ? [{
      debugName: "_templateQuery",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.template = computed(() => this._templateInput() ?? this._templateQuery() ?? null, ...ngDevMode ? [{
      debugName: "template"
    }] : []);
    this.toggle = output();
  }
  /**
   * Toggle the expansion of a group
   */
  toggleExpandGroup(group) {
    this.toggle.emit({
      type: "group",
      value: group
    });
  }
  /**
   * Expand all groups
   */
  expandAllGroups() {
    this.toggle.emit({
      type: "all",
      value: true
    });
  }
  /**
   * Collapse all groups
   */
  collapseAllGroups() {
    this.toggle.emit({
      type: "all",
      value: false
    });
  }
  static {
    this.\u0275fac = function DatatableGroupHeaderDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableGroupHeaderDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableGroupHeaderDirective,
      selectors: [["ngx-datatable-group-header"]],
      contentQueries: function DatatableGroupHeaderDirective_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx._templateQuery, DatatableGroupHeaderTemplateDirective, 5, TemplateRef);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance();
        }
      },
      inputs: {
        rowHeight: [1, "rowHeight"],
        checkboxable: [1, "checkboxable"],
        _templateInput: [1, "template", "_templateInput"]
      },
      outputs: {
        toggle: "toggle"
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableGroupHeaderDirective, [{
    type: Directive,
    args: [{
      selector: "ngx-datatable-group-header"
    }]
  }], null, {
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: false
      }]
    }],
    checkboxable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "checkboxable",
        required: false
      }]
    }],
    _templateInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "template",
        required: false
      }]
    }],
    _templateQuery: [{
      type: ContentChild,
      args: [forwardRef(() => DatatableGroupHeaderTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    toggle: [{
      type: Output,
      args: ["toggle"]
    }]
  });
})();
var DatatableRowDefComponent = class _DatatableRowDefComponent {
  constructor() {
    this.rowDef = inject(ROW_DEF_TOKEN);
    this.rowContext = __spreadProps(__spreadValues({}, this.rowDef.rowDefInternal()), {
      disabled: this.rowDef.rowDefInternalDisabled()
    });
  }
  static {
    this.\u0275fac = function DatatableRowDefComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableRowDefComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DatatableRowDefComponent,
      selectors: [["datatable-row-def"]],
      decls: 1,
      vars: 1,
      consts: [[3, "ngTemplateOutlet", "ngTemplateOutletContext"]],
      template: function DatatableRowDefComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275conditionalCreate(0, DatatableRowDefComponent_Conditional_0_Template, 1, 2, "ng-container", 0);
        }
        if (rf & 2) {
          \u0275\u0275conditional(ctx.rowDef.rowDefInternal().rowTemplate ? 0 : -1);
        }
      },
      dependencies: [NgTemplateOutlet],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableRowDefComponent, [{
    type: Component,
    args: [{
      selector: "datatable-row-def",
      imports: [NgTemplateOutlet],
      template: `@if (rowDef.rowDefInternal().rowTemplate) {
    <ng-container
      [ngTemplateOutlet]="rowDef.rowDefInternal().rowTemplate"
      [ngTemplateOutletContext]="rowContext"
    />
  }`
    }]
  }], null, null);
})();
var DatatableRowDefDirective = class _DatatableRowDefDirective {
  static ngTemplateContextGuard(_dir, ctx) {
    return true;
  }
  static {
    this.\u0275fac = function DatatableRowDefDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableRowDefDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableRowDefDirective,
      selectors: [["", "rowDef", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableRowDefDirective, [{
    type: Directive,
    args: [{
      selector: "[rowDef]"
    }]
  }], null, null);
})();
var DatatableRowDefInternalDirective = class _DatatableRowDefInternalDirective {
  constructor() {
    this.vc = inject(ViewContainerRef);
    this.rowDefInternal = input.required(...ngDevMode ? [{
      debugName: "rowDefInternal"
    }] : []);
    this.rowDefInternalDisabled = input(...ngDevMode ? [void 0, {
      debugName: "rowDefInternalDisabled"
    }] : []);
  }
  ngOnInit() {
    this.vc.createEmbeddedView(this.rowDefInternal().template, __spreadValues({}, this.rowDefInternal()), {
      injector: Injector.create({
        providers: [{
          provide: ROW_DEF_TOKEN,
          useValue: this
        }]
      })
    });
  }
  static {
    this.\u0275fac = function DatatableRowDefInternalDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableRowDefInternalDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableRowDefInternalDirective,
      selectors: [["", "rowDefInternal", ""]],
      inputs: {
        rowDefInternal: [1, "rowDefInternal"],
        rowDefInternalDisabled: [1, "rowDefInternalDisabled"]
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableRowDefInternalDirective, [{
    type: Directive,
    args: [{
      selector: "[rowDefInternal]"
    }]
  }], null, {
    rowDefInternal: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDefInternal",
        required: true
      }]
    }],
    rowDefInternalDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDefInternalDisabled",
        required: false
      }]
    }]
  });
})();
var ROW_DEF_TOKEN = new InjectionToken("RowDef");
var DataTableColumnCellDirective = class _DataTableColumnCellDirective {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static ngTemplateContextGuard(dir, ctx) {
    return true;
  }
  static {
    this.\u0275fac = function DataTableColumnCellDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableColumnCellDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DataTableColumnCellDirective,
      selectors: [["", "ngx-datatable-cell-template", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableColumnCellDirective, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-cell-template]"
    }]
  }], null, null);
})();
var DataTableColumnGhostCellDirective = class _DataTableColumnGhostCellDirective {
  static ngTemplateContextGuard(directive, context) {
    return true;
  }
  static {
    this.\u0275fac = function DataTableColumnGhostCellDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableColumnGhostCellDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DataTableColumnGhostCellDirective,
      selectors: [["", "ngx-datatable-ghost-cell-template", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableColumnGhostCellDirective, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-ghost-cell-template]"
    }]
  }], null, null);
})();
var DataTableColumnHeaderDirective = class _DataTableColumnHeaderDirective {
  static ngTemplateContextGuard(directive, context) {
    return true;
  }
  static {
    this.\u0275fac = function DataTableColumnHeaderDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableColumnHeaderDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DataTableColumnHeaderDirective,
      selectors: [["", "ngx-datatable-header-template", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableColumnHeaderDirective, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-header-template]"
    }]
  }], null, null);
})();
var DataTableColumnCellTreeToggle = class _DataTableColumnCellTreeToggle {
  constructor() {
    this.template = inject(TemplateRef);
  }
  static {
    this.\u0275fac = function DataTableColumnCellTreeToggle_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableColumnCellTreeToggle)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DataTableColumnCellTreeToggle,
      selectors: [["", "ngx-datatable-tree-toggle", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableColumnCellTreeToggle, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-tree-toggle]"
    }]
  }], null, null);
})();
var DataTableColumnDirective = class _DataTableColumnDirective {
  constructor() {
    this.name = input(...ngDevMode ? [void 0, {
      debugName: "name"
    }] : []);
    this.prop = input(...ngDevMode ? [void 0, {
      debugName: "prop"
    }] : []);
    this.bindAsUnsafeHtml = input(false, ...ngDevMode ? [{
      debugName: "bindAsUnsafeHtml",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.frozenLeft = input(false, ...ngDevMode ? [{
      debugName: "frozenLeft",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.frozenRight = input(false, ...ngDevMode ? [{
      debugName: "frozenRight",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.flexGrow = input(void 0, ...ngDevMode ? [{
      debugName: "flexGrow",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.resizeable = input(void 0, ...ngDevMode ? [{
      debugName: "resizeable",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.comparator = input(...ngDevMode ? [void 0, {
      debugName: "comparator"
    }] : []);
    this.pipe = input(...ngDevMode ? [void 0, {
      debugName: "pipe"
    }] : []);
    this.sortable = input(void 0, ...ngDevMode ? [{
      debugName: "sortable",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.draggable = input(void 0, ...ngDevMode ? [{
      debugName: "draggable",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.canAutoResize = input(void 0, ...ngDevMode ? [{
      debugName: "canAutoResize",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.minWidth = input(void 0, ...ngDevMode ? [{
      debugName: "minWidth",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.width = input(void 0, ...ngDevMode ? [{
      debugName: "width",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.maxWidth = input(void 0, ...ngDevMode ? [{
      debugName: "maxWidth",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.checkboxable = input(false, ...ngDevMode ? [{
      debugName: "checkboxable",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.headerCheckboxable = input(false, ...ngDevMode ? [{
      debugName: "headerCheckboxable",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.headerClass = input(...ngDevMode ? [void 0, {
      debugName: "headerClass"
    }] : []);
    this.cellClass = input(...ngDevMode ? [void 0, {
      debugName: "cellClass"
    }] : []);
    this.isTreeColumn = input(false, ...ngDevMode ? [{
      debugName: "isTreeColumn",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.treeLevelIndent = input(...ngDevMode ? [void 0, {
      debugName: "treeLevelIndent"
    }] : []);
    this.summaryFunc = input(...ngDevMode ? [void 0, {
      debugName: "summaryFunc"
    }] : []);
    this.summaryTemplate = input(...ngDevMode ? [void 0, {
      debugName: "summaryTemplate"
    }] : []);
    this.cellTemplateInput = input(void 0, ...ngDevMode ? [{
      debugName: "cellTemplateInput",
      alias: "cellTemplate"
    }] : [{
      alias: "cellTemplate"
    }]);
    this.cellTemplateQuery = contentChild(DataTableColumnCellDirective, ...ngDevMode ? [{
      debugName: "cellTemplateQuery",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.headerTemplateInput = input(void 0, ...ngDevMode ? [{
      debugName: "headerTemplateInput",
      alias: "headerTemplate"
    }] : [{
      alias: "headerTemplate"
    }]);
    this.headerTemplateQuery = contentChild(DataTableColumnHeaderDirective, ...ngDevMode ? [{
      debugName: "headerTemplateQuery",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.treeToggleTemplateInput = input(void 0, ...ngDevMode ? [{
      debugName: "treeToggleTemplateInput",
      alias: "treeToggleTemplate"
    }] : [{
      alias: "treeToggleTemplate"
    }]);
    this.treeToggleTemplateQuery = contentChild(DataTableColumnCellTreeToggle, ...ngDevMode ? [{
      debugName: "treeToggleTemplateQuery",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.ghostCellTemplateInput = input(void 0, ...ngDevMode ? [{
      debugName: "ghostCellTemplateInput",
      alias: "ghostCellTemplate"
    }] : [{
      alias: "ghostCellTemplate"
    }]);
    this.ghostCellTemplateQuery = contentChild(DataTableColumnGhostCellDirective, ...ngDevMode ? [{
      debugName: "ghostCellTemplateQuery",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.column = computed(() => ({
      name: this.name(),
      prop: this.prop(),
      bindAsUnsafeHtml: this.bindAsUnsafeHtml(),
      frozenLeft: this.frozenLeft(),
      frozenRight: this.frozenRight(),
      flexGrow: this.flexGrow(),
      resizeable: this.resizeable(),
      comparator: this.comparator(),
      pipe: this.pipe(),
      sortable: this.sortable(),
      draggable: this.draggable(),
      canAutoResize: this.canAutoResize(),
      minWidth: this.minWidth(),
      width: this.width(),
      maxWidth: this.maxWidth(),
      checkboxable: this.checkboxable(),
      headerCheckboxable: this.headerCheckboxable(),
      headerClass: this.headerClass(),
      cellClass: this.cellClass(),
      isTreeColumn: this.isTreeColumn(),
      treeLevelIndent: this.treeLevelIndent(),
      summaryFunc: this.summaryFunc(),
      summaryTemplate: this.summaryTemplate(),
      cellTemplate: this.cellTemplateInput() ?? this.cellTemplateQuery(),
      headerTemplate: this.headerTemplateInput() ?? this.headerTemplateQuery(),
      treeToggleTemplate: this.treeToggleTemplateInput() ?? this.treeToggleTemplateQuery(),
      ghostCellTemplate: this.ghostCellTemplateInput() ?? this.ghostCellTemplateQuery()
    }), ...ngDevMode ? [{
      debugName: "column"
    }] : []);
  }
  static {
    this.\u0275fac = function DataTableColumnDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableColumnDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DataTableColumnDirective,
      selectors: [["ngx-datatable-column"]],
      contentQueries: function DataTableColumnDirective_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx.cellTemplateQuery, DataTableColumnCellDirective, 5, TemplateRef)(dirIndex, ctx.headerTemplateQuery, DataTableColumnHeaderDirective, 5, TemplateRef)(dirIndex, ctx.treeToggleTemplateQuery, DataTableColumnCellTreeToggle, 5, TemplateRef)(dirIndex, ctx.ghostCellTemplateQuery, DataTableColumnGhostCellDirective, 5, TemplateRef);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(4);
        }
      },
      inputs: {
        name: [1, "name"],
        prop: [1, "prop"],
        bindAsUnsafeHtml: [1, "bindAsUnsafeHtml"],
        frozenLeft: [1, "frozenLeft"],
        frozenRight: [1, "frozenRight"],
        flexGrow: [1, "flexGrow"],
        resizeable: [1, "resizeable"],
        comparator: [1, "comparator"],
        pipe: [1, "pipe"],
        sortable: [1, "sortable"],
        draggable: [1, "draggable"],
        canAutoResize: [1, "canAutoResize"],
        minWidth: [1, "minWidth"],
        width: [1, "width"],
        maxWidth: [1, "maxWidth"],
        checkboxable: [1, "checkboxable"],
        headerCheckboxable: [1, "headerCheckboxable"],
        headerClass: [1, "headerClass"],
        cellClass: [1, "cellClass"],
        isTreeColumn: [1, "isTreeColumn"],
        treeLevelIndent: [1, "treeLevelIndent"],
        summaryFunc: [1, "summaryFunc"],
        summaryTemplate: [1, "summaryTemplate"],
        cellTemplateInput: [1, "cellTemplate", "cellTemplateInput"],
        headerTemplateInput: [1, "headerTemplate", "headerTemplateInput"],
        treeToggleTemplateInput: [1, "treeToggleTemplate", "treeToggleTemplateInput"],
        ghostCellTemplateInput: [1, "ghostCellTemplate", "ghostCellTemplateInput"]
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableColumnDirective, [{
    type: Directive,
    args: [{
      selector: "ngx-datatable-column"
    }]
  }], null, {
    name: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "name",
        required: false
      }]
    }],
    prop: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "prop",
        required: false
      }]
    }],
    bindAsUnsafeHtml: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "bindAsUnsafeHtml",
        required: false
      }]
    }],
    frozenLeft: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "frozenLeft",
        required: false
      }]
    }],
    frozenRight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "frozenRight",
        required: false
      }]
    }],
    flexGrow: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "flexGrow",
        required: false
      }]
    }],
    resizeable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "resizeable",
        required: false
      }]
    }],
    comparator: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "comparator",
        required: false
      }]
    }],
    pipe: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pipe",
        required: false
      }]
    }],
    sortable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortable",
        required: false
      }]
    }],
    draggable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "draggable",
        required: false
      }]
    }],
    canAutoResize: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "canAutoResize",
        required: false
      }]
    }],
    minWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "minWidth",
        required: false
      }]
    }],
    width: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "width",
        required: false
      }]
    }],
    maxWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maxWidth",
        required: false
      }]
    }],
    checkboxable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "checkboxable",
        required: false
      }]
    }],
    headerCheckboxable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "headerCheckboxable",
        required: false
      }]
    }],
    headerClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "headerClass",
        required: false
      }]
    }],
    cellClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "cellClass",
        required: false
      }]
    }],
    isTreeColumn: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "isTreeColumn",
        required: false
      }]
    }],
    treeLevelIndent: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "treeLevelIndent",
        required: false
      }]
    }],
    summaryFunc: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryFunc",
        required: false
      }]
    }],
    summaryTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryTemplate",
        required: false
      }]
    }],
    cellTemplateInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "cellTemplate",
        required: false
      }]
    }],
    cellTemplateQuery: [{
      type: ContentChild,
      args: [forwardRef(() => DataTableColumnCellDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    headerTemplateInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "headerTemplate",
        required: false
      }]
    }],
    headerTemplateQuery: [{
      type: ContentChild,
      args: [forwardRef(() => DataTableColumnHeaderDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    treeToggleTemplateInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "treeToggleTemplate",
        required: false
      }]
    }],
    treeToggleTemplateQuery: [{
      type: ContentChild,
      args: [forwardRef(() => DataTableColumnCellTreeToggle), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    ghostCellTemplateInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ghostCellTemplate",
        required: false
      }]
    }],
    ghostCellTemplateQuery: [{
      type: ContentChild,
      args: [forwardRef(() => DataTableColumnGhostCellDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }]
  });
})();
var VisibilityDirective = class _VisibilityDirective {
  constructor() {
    this.element = inject(ElementRef);
    this.zone = inject(NgZone);
    this.isVisible = signal(false, ...ngDevMode ? [{
      debugName: "isVisible"
    }] : []);
    this.visible = output();
  }
  ngOnInit() {
    this.runCheck();
  }
  ngOnDestroy() {
    clearTimeout(this.timeout);
  }
  onVisibilityChange() {
    this.zone.run(() => {
      this.isVisible.set(true);
      this.visible.emit(true);
    });
  }
  runCheck() {
    const check = () => {
      const {
        offsetHeight,
        offsetWidth
      } = this.element.nativeElement;
      if (offsetHeight && offsetWidth) {
        clearTimeout(this.timeout);
        this.onVisibilityChange();
      } else {
        clearTimeout(this.timeout);
        this.zone.runOutsideAngular(() => {
          this.timeout = window.setTimeout(() => check(), 50);
        });
      }
    };
    this.timeout = window.setTimeout(() => check());
  }
  static {
    this.\u0275fac = function VisibilityDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _VisibilityDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _VisibilityDirective,
      selectors: [["", "visibilityObserver", ""]],
      hostVars: 2,
      hostBindings: function VisibilityDirective_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275classProp("visible", ctx.isVisible());
        }
      },
      outputs: {
        visible: "visible"
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VisibilityDirective, [{
    type: Directive,
    args: [{
      selector: "[visibilityObserver]",
      host: {
        "[class.visible]": "isVisible()"
      }
    }]
  }], null, {
    visible: [{
      type: Output,
      args: ["visible"]
    }]
  });
})();
var NGX_DATATABLE_CONFIG = new InjectionToken("ngx-datatable.config");
var providedNgxDatatableConfig = (overrides) => {
  return {
    provide: NGX_DATATABLE_CONFIG,
    useValue: overrides
  };
};
var ScrollbarHelper = class _ScrollbarHelper {
  constructor() {
    this.document = inject(DOCUMENT);
    this.width = this.getWidth();
  }
  getWidth() {
    const outer = this.document.createElement("div");
    outer.style.visibility = "hidden";
    outer.style.width = "100px";
    this.document.body.appendChild(outer);
    const widthNoScroll = outer.offsetWidth;
    outer.style.overflow = "scroll";
    const inner = this.document.createElement("div");
    inner.style.width = "100%";
    outer.appendChild(inner);
    const widthWithScroll = inner.offsetWidth;
    this.document.body.removeChild(outer);
    return widthNoScroll - widthWithScroll;
  }
  static {
    this.\u0275fac = function ScrollbarHelper_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScrollbarHelper)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _ScrollbarHelper,
      factory: _ScrollbarHelper.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScrollbarHelper, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var SortDirection = {
  asc: "asc",
  desc: "desc"
};
var SortType = {
  single: "single",
  multi: "multi"
};
var ColumnMode = {
  standard: "standard",
  flex: "flex",
  force: "force"
};
var ContextmenuType = {
  header: "header",
  body: "body"
};
var camelCase = (str) => {
  str = str.replace(/[^a-zA-Z0-9 ]/g, " ");
  str = str.replace(/([a-z](?=[A-Z]))/g, "$1 ");
  str = str.replace(/([^a-zA-Z0-9 ])|^[0-9]+/g, "").trim().toLowerCase();
  str = str.replace(/([ 0-9]+)([a-zA-Z])/g, (a, b, c) => {
    return b.trim() + c.toUpperCase();
  });
  return str;
};
var deCamelCase = (str) => {
  return str.replace(/([A-Z])/g, (match) => ` ${match}`).replace(/^./, (match) => match.toUpperCase());
};
var emptyStringGetter = () => {
  return "";
};
var getterForProp = (prop) => {
  if (prop == null) {
    return emptyStringGetter;
  }
  if (typeof prop === "number") {
    return numericIndexGetter;
  } else {
    if (prop.includes(".")) {
      return deepValueGetter;
    } else {
      return shallowValueGetter;
    }
  }
};
var numericIndexGetter = (row, index) => {
  if (row == null) {
    return "";
  }
  if (!row || index == null) {
    return row;
  }
  const value = row[index];
  if (value == null) {
    return "";
  }
  return value;
};
var shallowValueGetter = (obj, fieldName) => {
  if (obj == null) {
    return "";
  }
  if (!obj || !fieldName) {
    return obj;
  }
  const value = obj[fieldName];
  if (value == null) {
    return "";
  }
  return value;
};
var deepValueGetter = (obj, path) => {
  if (obj == null) {
    return "";
  }
  if (!obj || !path) {
    return obj;
  }
  let current = obj[path];
  if (current !== void 0) {
    return current;
  }
  current = obj;
  const splits = path.split(".");
  if (splits.length) {
    for (const split of splits) {
      current = current[split];
      if (current === void 0 || current === null) {
        return "";
      }
    }
  }
  return current;
};
var id = () => {
  return ("0000" + (Math.random() * Math.pow(36, 4) << 0).toString(36)).slice(-4);
};
var nextSortDir = (sortType, current) => {
  if (sortType === SortType.single) {
    if (current === SortDirection.asc) {
      return SortDirection.desc;
    } else {
      return SortDirection.asc;
    }
  } else {
    if (!current) {
      return SortDirection.asc;
    } else if (current === SortDirection.asc) {
      return SortDirection.desc;
    } else if (current === SortDirection.desc) {
      return void 0;
    }
    return void 0;
  }
};
var orderByComparator = (a, b) => {
  if (a === null || typeof a === "undefined") {
    a = 0;
  }
  if (b === null || typeof b === "undefined") {
    b = 0;
  }
  if (a instanceof Date && b instanceof Date) {
    if (a < b) {
      return -1;
    }
    if (a > b) {
      return 1;
    }
  } else if (isNaN(parseFloat(a)) || !isFinite(a) || isNaN(parseFloat(b)) || !isFinite(b)) {
    a = String(a);
    b = String(b);
    if (a.toLowerCase() < b.toLowerCase()) {
      return -1;
    }
    if (a.toLowerCase() > b.toLowerCase()) {
      return 1;
    }
  } else {
    if (parseFloat(a) < parseFloat(b)) {
      return -1;
    }
    if (parseFloat(a) > parseFloat(b)) {
      return 1;
    }
  }
  return 0;
};
var sortRows = (rows, columns, dirs, sortOnGroupHeader) => {
  if (!rows) {
    return [];
  }
  if (!dirs?.length || !columns) {
    return [...rows];
  }
  const temp = [...rows];
  const cols = columns.reduce((obj, col) => {
    if (col.sortable) {
      obj[col.prop] = col.comparator;
    }
    return obj;
  }, {});
  const cachedDirs = dirs.map((dir) => {
    const prop = sortOnGroupHeader?.prop === dir.prop ? "key" : dir.prop;
    const compareFn = cols[dir.prop];
    return {
      prop,
      dir: dir.dir,
      valueGetter: getterForProp(prop),
      compareFn
    };
  });
  return temp.sort((rowA, rowB) => {
    for (const cachedDir of cachedDirs) {
      const {
        prop,
        valueGetter
      } = cachedDir;
      const propA = valueGetter(rowA, prop);
      const propB = valueGetter(rowB, prop);
      const comparison = cachedDir.dir !== SortDirection.desc ? cachedDir.compareFn(propA, propB, rowA, rowB) : -cachedDir.compareFn(propA, propB, rowA, rowB);
      if (comparison !== 0) {
        return comparison;
      }
    }
    return 0;
  });
};
var sortGroupedRows = (groupedRows, columns, dirs, sortOnGroupHeader) => {
  if (sortOnGroupHeader) {
    groupedRows = sortRows(groupedRows, columns, dirs, sortOnGroupHeader);
  }
  return groupedRows.map((group) => __spreadProps(__spreadValues({}, group), {
    value: sortRows(group.value, columns, dirs)
  }));
};
var toInternalColumn = (columns, defaultColumnWidth = 150) => {
  let hasTreeColumn = false;
  return columns.map((column) => {
    const prop = column.prop ?? (column.name ? camelCase(column.name) : void 0);
    const isTreeColumn = !!column.isTreeColumn && !hasTreeColumn;
    hasTreeColumn = hasTreeColumn || isTreeColumn;
    return __spreadProps(__spreadValues({}, column), {
      $$id: id(),
      $$valueGetter: getterForProp(prop),
      prop,
      name: column.name ?? (prop ? deCamelCase(String(prop)) : ""),
      resizeable: column.resizeable ?? true,
      sortable: column.sortable ?? true,
      comparator: column.comparator ?? orderByComparator,
      draggable: column.draggable ?? true,
      canAutoResize: column.canAutoResize ?? true,
      width: column.width ?? defaultColumnWidth,
      isTreeColumn,
      // in case of the directive, those are getters, so call them explicitly.
      headerTemplate: column.headerTemplate,
      cellTemplate: column.cellTemplate,
      summaryTemplate: column.summaryTemplate,
      ghostCellTemplate: column.ghostCellTemplate,
      treeToggleTemplate: column.treeToggleTemplate
    });
  });
};
var columnsByPin = (cols) => {
  const ret = {
    left: [],
    center: [],
    right: []
  };
  if (cols) {
    for (const col of cols) {
      if (col.frozenLeft) {
        ret.left.push(col);
      } else if (col.frozenRight) {
        ret.right.push(col);
      } else {
        ret.center.push(col);
      }
    }
  }
  return ret;
};
var columnGroupWidths = (groups, all) => {
  return {
    left: columnTotalWidth(groups.left),
    center: columnTotalWidth(groups.center),
    right: columnTotalWidth(groups.right),
    total: Math.floor(columnTotalWidth(all))
  };
};
var columnTotalWidth = (columns) => {
  return columns?.reduce((total, column) => total + column.width, 0) ?? 0;
};
var columnsByPinArr = (val) => {
  const colsByPin = columnsByPin(val);
  return [{
    type: "left",
    columns: colsByPin.left
  }, {
    type: "center",
    columns: colsByPin.center
  }, {
    type: "right",
    columns: colsByPin.right
  }];
};
var getTotalFlexGrow = (columns) => {
  let totalFlexGrow = 0;
  for (const c of columns) {
    totalFlexGrow += c.flexGrow ?? 0;
  }
  return totalFlexGrow;
};
var adjustColumnWidths = (allColumns, expectedWidth) => {
  const columnsWidth = columnTotalWidth(allColumns);
  const totalFlexGrow = getTotalFlexGrow(allColumns);
  const colsByGroup = columnsByPin(allColumns);
  if (columnsWidth !== expectedWidth) {
    scaleColumns(colsByGroup, expectedWidth, totalFlexGrow);
  }
};
var scaleColumns = (colsByGroup, maxWidth, totalFlexGrow) => {
  const columns = Object.values(colsByGroup).flat();
  let remainingWidth = maxWidth;
  for (const column of columns) {
    if (column.$$oldWidth) {
      column.canAutoResize = false;
    }
    if (!column.canAutoResize) {
      remainingWidth -= column.width;
      totalFlexGrow -= column.flexGrow ?? 0;
    } else {
      column.width = 0;
    }
  }
  const hasMinWidth = {};
  do {
    const widthPerFlexPoint = remainingWidth / totalFlexGrow;
    remainingWidth = 0;
    for (const column of columns) {
      if (column.canAutoResize && !hasMinWidth[column.prop]) {
        const newWidth = column.width + column.flexGrow * widthPerFlexPoint;
        if (column.minWidth !== void 0 && newWidth < column.minWidth) {
          remainingWidth += newWidth - column.minWidth;
          column.width = column.minWidth;
          hasMinWidth[column.prop] = true;
        } else {
          column.width = newWidth;
        }
      }
    }
  } while (remainingWidth !== 0);
  const totalWidthAchieved = columns.reduce((acc, col) => acc + col.width, 0);
  const delta = maxWidth - totalWidthAchieved;
  if (delta === 0) {
    return;
  }
  for (const col of columns.filter((c) => c.canAutoResize).sort((a, b) => a.width - b.width)) {
    if (delta > 0 && (!col.maxWidth || col.width + delta <= col.maxWidth) || delta < 0 && (!col.minWidth || col.width + delta >= col.minWidth)) {
      col.width += delta;
      break;
    }
  }
};
var forceFillColumnWidths = (allColumns, expectedWidth, startIdx, allowBleed, defaultColWidth = 150, verticalScrollWidth = 0) => {
  const columnsToResize = allColumns.slice(startIdx + 1, allColumns.length).filter((c) => c.canAutoResize !== false);
  let additionWidthPerColumn = 0;
  let exceedsWindow = false;
  let contentWidth = getContentWidth(allColumns, defaultColWidth);
  let remainingWidth = expectedWidth - contentWidth;
  const initialRemainingWidth = remainingWidth;
  const columnsProcessed = [];
  const remainingWidthLimit = 1;
  do {
    additionWidthPerColumn = remainingWidth / columnsToResize.length;
    exceedsWindow = contentWidth >= expectedWidth;
    for (const column of columnsToResize) {
      if (exceedsWindow && allowBleed && initialRemainingWidth !== -1 * verticalScrollWidth) {
        column.width = column.width || defaultColWidth;
      } else {
        const newSize = (column.width || defaultColWidth) + additionWidthPerColumn;
        if (column.minWidth && newSize < column.minWidth) {
          column.width = column.minWidth;
          columnsProcessed.push(column);
        } else if (column.maxWidth && newSize > column.maxWidth) {
          column.width = column.maxWidth;
          columnsProcessed.push(column);
        } else {
          column.width = newSize;
        }
      }
      column.width = Math.max(0, column.width);
    }
    contentWidth = getContentWidth(allColumns, defaultColWidth);
    remainingWidth = expectedWidth - contentWidth;
    removeProcessedColumns(columnsToResize, columnsProcessed);
  } while (remainingWidth > remainingWidthLimit && columnsToResize.length !== 0);
};
var removeProcessedColumns = (columnsToResize, columnsProcessed) => {
  for (const column of columnsProcessed) {
    const index = columnsToResize.indexOf(column);
    columnsToResize.splice(index, 1);
  }
};
var getContentWidth = (allColumns, defaultColWidth = 150) => {
  let contentWidth = 0;
  for (const column of allColumns) {
    contentWidth += column.width || defaultColWidth;
  }
  return contentWidth;
};
function numberOrUndefinedAttribute(value) {
  if (value === void 0) {
    return void 0;
  }
  return numberAttribute(value);
}
var DATATABLE_COMPONENT_TOKEN = new InjectionToken("DatatableComponentToken");
var throttle = (func, wait, options) => {
  options ??= {};
  let args;
  let result;
  let timeout = null;
  let previous = 0;
  const later = () => {
    previous = options.leading === false ? 0 : +/* @__PURE__ */ new Date();
    timeout = null;
    result = func(...args);
  };
  return (...argsNew) => {
    const now = +/* @__PURE__ */ new Date();
    if (!previous && options.leading === false) {
      previous = now;
    }
    const remaining = wait - (now - previous);
    args = argsNew;
    if (remaining <= 0) {
      clearTimeout(timeout);
      timeout = null;
      previous = now;
      result = func(...args);
    } else if (!timeout && options.trailing !== false) {
      timeout = setTimeout(later, remaining);
    }
    return result;
  };
};
var throttleable = (duration, options) => {
  return (target, key, descriptor) => {
    return {
      configurable: true,
      enumerable: descriptor.enumerable,
      get: function() {
        Object.defineProperty(this, key, {
          configurable: true,
          enumerable: descriptor.enumerable,
          value: throttle(descriptor.value.bind(this), duration, options)
        });
        return this[key];
      }
    };
  };
};
var optionalGetterForProp = (prop) => {
  return prop ? (row) => getterForProp(prop)(row, prop) : void 0;
};
var groupRowsByParents = (rows, from2, to) => {
  if (from2 && to) {
    const treeRows = rows.filter((row) => !!row).map((row) => new TreeNode(row));
    const uniqIDs = new Map(treeRows.map((node) => [to(node.row), node]));
    const rootNodes = treeRows.reduce((root, node) => {
      const fromValue = from2(node.row);
      const parent = uniqIDs.get(fromValue);
      if (parent) {
        node.row.level = parent.row.level + 1;
        node.parent = parent;
        parent.children.push(node);
      } else {
        node.row.level = 0;
        root.push(node);
      }
      return root;
    }, []);
    return rootNodes.flatMap((child) => child.flatten());
  } else {
    return rows;
  }
};
var TreeNode = class {
  constructor(row) {
    this.row = row;
    this.children = [];
  }
  flatten() {
    if (this.row.treeStatus === "expanded") {
      return [this.row, ...this.children.flatMap((child) => child.flatten())];
    } else {
      return [this.row];
    }
  }
};
var ARROW_UP = "ArrowUp";
var ARROW_DOWN = "ArrowDown";
var ENTER = "Enter";
var ARROW_LEFT = "ArrowLeft";
var ARROW_RIGHT = "ArrowRight";
var RowHeightCache = class {
  constructor() {
    this.treeArray = [];
  }
  /**
   * Clear the Tree array.
   */
  clearCache() {
    this.treeArray = [];
  }
  /**
   * Initialize the Fenwick tree with row Heights.
   */
  initCache(details) {
    const {
      rows,
      rowHeight,
      detailRowHeight,
      externalVirtual,
      indexOffset,
      rowCount,
      rowExpansions
    } = details;
    const isFn = typeof rowHeight === "function";
    const isDetailFn = typeof detailRowHeight === "function";
    if (rowHeight === "auto" || !isFn && isNaN(rowHeight)) {
      throw new Error(`Row Height cache initialization failed. Please ensure that 'rowHeight' is a
        valid number or function value: (${rowHeight}) when 'scrollbarV' is enabled.`);
    }
    if (!isDetailFn && isNaN(detailRowHeight)) {
      throw new Error(`Row Height cache initialization failed. Please ensure that 'detailRowHeight' is a
        valid number or function value: (${detailRowHeight}) when 'scrollbarV' is enabled.`);
    }
    const n = externalVirtual ? rowCount : rows.length;
    this.treeArray = new Array(n);
    for (let i = 0; i < n; ++i) {
      this.treeArray[i] = 0;
    }
    for (let i = 0; i < n; ++i) {
      const row = rows[i];
      let currentRowHeight = isFn ? rowHeight(row) : rowHeight;
      const expanded = rowExpansions.has(row);
      if (row && expanded) {
        currentRowHeight += isDetailFn ? detailRowHeight(row, indexOffset + i) : detailRowHeight;
      }
      this.update(i, currentRowHeight);
    }
  }
  /**
   * Given the ScrollY position i.e. sum, provide the rowIndex
   * that is present in the current view port.  Below handles edge cases.
   */
  getRowIndex(scrollY) {
    if (scrollY === 0) {
      return 0;
    }
    return this.calcRowIndex(scrollY);
  }
  /**
   * When a row is expanded or rowHeight is changed, update the height.  This can
   * be utilized in future when Angular Data table supports dynamic row heights.
   */
  update(atRowIndex, byRowHeight) {
    if (!this.treeArray.length) {
      throw new Error(`Update at index ${atRowIndex} with value ${byRowHeight} failed:
        Row Height cache not initialized.`);
    }
    const n = this.treeArray.length;
    atRowIndex |= 0;
    while (atRowIndex < n) {
      this.treeArray[atRowIndex] += byRowHeight;
      atRowIndex |= atRowIndex + 1;
    }
  }
  /**
   * Range Sum query from 1 to the rowIndex
   */
  query(atIndex) {
    if (!this.treeArray.length) {
      throw new Error(`query at index ${atIndex} failed: Fenwick tree array not initialized.`);
    }
    let sum = 0;
    atIndex |= 0;
    while (atIndex >= 0) {
      sum += this.treeArray[atIndex];
      atIndex = (atIndex & atIndex + 1) - 1;
    }
    return sum;
  }
  /**
   * Find the total height between 2 row indexes
   */
  queryBetween(atIndexA, atIndexB) {
    return this.query(atIndexB) - this.query(atIndexA - 1);
  }
  /**
   * Given the ScrollY position i.e. sum, provide the rowIndex
   * that is present in the current view port.
   */
  calcRowIndex(sum) {
    if (!this.treeArray.length) {
      return 0;
    }
    let pos = -1;
    const dataLength = this.treeArray.length;
    const highestBit = Math.pow(2, dataLength.toString(2).length - 1);
    for (let blockSize = highestBit; blockSize !== 0; blockSize >>= 1) {
      const nextPos = pos + blockSize;
      if (nextPos < dataLength && sum >= this.treeArray[nextPos]) {
        sum -= this.treeArray[nextPos];
        pos = nextPos;
      }
    }
    return pos + 1;
  }
};
var selectRows = (selected, row, comparefn) => {
  const selectedIndex = comparefn(row, selected);
  if (selectedIndex > -1) {
    selected.splice(selectedIndex, 1);
  } else {
    selected.push(row);
  }
  return selected;
};
var selectRowsBetween = (selected, rows, index, prevIndex) => {
  const reverse = index < prevIndex;
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const greater = i >= prevIndex && i <= index;
    const lesser = i <= prevIndex && i >= index;
    let range = {
      start: 0,
      end: 0
    };
    if (reverse) {
      range = {
        start: index,
        end: prevIndex
      };
    } else {
      range = {
        start: prevIndex,
        end: index + 1
      };
    }
    if (reverse && lesser || !reverse && greater) {
      if (i >= range.start && i <= range.end && row) {
        selected.push(row);
      }
    }
  }
  return selected;
};
var DataTableGroupWrapperComponent = class _DataTableGroupWrapperComponent {
  constructor() {
    this.innerWidth = input.required(...ngDevMode ? [{
      debugName: "innerWidth"
    }] : []);
    this.groupHeader = input.required(...ngDevMode ? [{
      debugName: "groupHeader"
    }] : []);
    this.groupHeaderRowHeight = input.required(...ngDevMode ? [{
      debugName: "groupHeaderRowHeight"
    }] : []);
    this.group = input.required(...ngDevMode ? [{
      debugName: "group"
    }] : []);
    this.groupedRows = input(...ngDevMode ? [void 0, {
      debugName: "groupedRows"
    }] : []);
    this.selected = input.required(...ngDevMode ? [{
      debugName: "selected"
    }] : []);
    this.disabled = input(...ngDevMode ? [void 0, {
      debugName: "disabled"
    }] : []);
    this.rowIndex = input.required(...ngDevMode ? [{
      debugName: "rowIndex"
    }] : []);
    this.expanded = input(false, ...ngDevMode ? [{
      debugName: "expanded",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.ariaGroupHeaderCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaGroupHeaderCheckboxMessage"
    }] : []);
    this.groupSelectedChange = output();
    this.context = computed(() => {
      return {
        group: this.group(),
        expanded: this.expanded(),
        rowIndex: this.rowIndex()
      };
    }, ...ngDevMode ? [{
      debugName: "context"
    }] : []);
    this.selectedRowsOfGroup = computed(() => {
      const groupValue = this.group().value;
      return this.selected().filter((row) => groupValue.includes(row));
    }, ...ngDevMode ? [{
      debugName: "selectedRowsOfGroup"
    }] : []);
    this.checked = computed(() => this.selectedRowsOfGroup().length === this.group().value.length, ...ngDevMode ? [{
      debugName: "checked"
    }] : []);
    this.indeterminate = computed(() => this.selectedRowsOfGroup().length > 0 && !this.checked(), ...ngDevMode ? [{
      debugName: "indeterminate"
    }] : []);
  }
  onCheckboxChange(groupSelected) {
    this.groupSelectedChange.emit(groupSelected);
  }
  static {
    this.\u0275fac = function DataTableGroupWrapperComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableGroupWrapperComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableGroupWrapperComponent,
      selectors: [["datatable-group-wrapper"]],
      hostAttrs: [1, "datatable-group-wrapper"],
      inputs: {
        innerWidth: [1, "innerWidth"],
        groupHeader: [1, "groupHeader"],
        groupHeaderRowHeight: [1, "groupHeaderRowHeight"],
        group: [1, "group"],
        groupedRows: [1, "groupedRows"],
        selected: [1, "selected"],
        disabled: [1, "disabled"],
        rowIndex: [1, "rowIndex"],
        expanded: [1, "expanded"],
        ariaGroupHeaderCheckboxMessage: [1, "ariaGroupHeaderCheckboxMessage"]
      },
      outputs: {
        groupSelectedChange: "groupSelectedChange"
      },
      ngContentSelectors: _c02,
      decls: 3,
      vars: 3,
      consts: [["select", ""], [1, "datatable-group-header", 3, "height", "width"], [1, "datatable-group-header"], [1, "datatable-group-cell"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "datatable-checkbox"], ["type", "checkbox", 3, "change", "checked", "indeterminate"]],
      template: function DataTableGroupWrapperComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275declareLet(0);
          \u0275\u0275conditionalCreate(1, DataTableGroupWrapperComponent_Conditional_1_Template, 4, 7, "div", 1);
          \u0275\u0275conditionalCreate(2, DataTableGroupWrapperComponent_Conditional_2_Template, 1, 0);
        }
        if (rf & 2) {
          const groupHeader_r5 = \u0275\u0275storeLet(ctx.groupHeader());
          \u0275\u0275advance();
          \u0275\u0275conditional(groupHeader_r5 && groupHeader_r5.template() ? 1 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.expanded() ? 2 : -1);
        }
      },
      dependencies: [NgTemplateOutlet],
      styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column}.datatable-group-header[_ngcontent-%COMP%]{inset-inline-start:0;position:sticky}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableGroupWrapperComponent, [{
    type: Component,
    args: [{
      selector: "datatable-group-wrapper",
      imports: [NgTemplateOutlet],
      template: `
    @let groupHeader = this.groupHeader();
    @if (groupHeader && groupHeader.template()) {
      <div
        class="datatable-group-header"
        [style.height.px]="groupHeaderRowHeight()"
        [style.width.px]="innerWidth()"
      >
        <div class="datatable-group-cell">
          @if (groupHeader.checkboxable()) {
            <div>
              <label class="datatable-checkbox">
                <input
                  #select
                  type="checkbox"
                  [attr.aria-label]="ariaGroupHeaderCheckboxMessage()"
                  [checked]="checked()"
                  [indeterminate]="indeterminate()"
                  (change)="onCheckboxChange(select.checked)"
                />
              </label>
            </div>
          }
          <ng-template
            [ngTemplateOutlet]="groupHeader.template()"
            [ngTemplateOutletContext]="context()"
          />
        </div>
      </div>
    }
    @if (expanded()) {
      <ng-content />
    }
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "datatable-group-wrapper"
      },
      styles: [":host{display:flex;flex-direction:column}.datatable-group-header{inset-inline-start:0;position:sticky}\n"]
    }]
  }], null, {
    innerWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "innerWidth",
        required: true
      }]
    }],
    groupHeader: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupHeader",
        required: true
      }]
    }],
    groupHeaderRowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupHeaderRowHeight",
        required: true
      }]
    }],
    group: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "group",
        required: true
      }]
    }],
    groupedRows: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupedRows",
        required: false
      }]
    }],
    selected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selected",
        required: true
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    rowIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIndex",
        required: true
      }]
    }],
    expanded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expanded",
        required: false
      }]
    }],
    ariaGroupHeaderCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaGroupHeaderCheckboxMessage",
        required: true
      }]
    }],
    groupSelectedChange: [{
      type: Output,
      args: ["groupSelectedChange"]
    }]
  });
})();
var DataTableRowWrapperComponent = class _DataTableRowWrapperComponent {
  constructor() {
    this.innerWidth = input.required(...ngDevMode ? [{
      debugName: "innerWidth"
    }] : []);
    this.rowDetail = input(...ngDevMode ? [void 0, {
      debugName: "rowDetail"
    }] : []);
    this.detailRowHeightFn = input.required(...ngDevMode ? [{
      debugName: "detailRowHeightFn"
    }] : []);
    this.row = input.required(...ngDevMode ? [{
      debugName: "row"
    }] : []);
    this.disabled = input(...ngDevMode ? [void 0, {
      debugName: "disabled"
    }] : []);
    this.rowContextmenu = output();
    this.rowIndex = input.required(...ngDevMode ? [{
      debugName: "rowIndex"
    }] : []);
    this.expanded = input(false, ...ngDevMode ? [{
      debugName: "expanded",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.ariaGroupHeaderCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaGroupHeaderCheckboxMessage"
    }] : []);
    this.detailsRowHeight = computed(() => this.detailRowHeightFn()(this.row(), this.rowIndex()), ...ngDevMode ? [{
      debugName: "detailsRowHeight"
    }] : []);
    this.context = computed(() => {
      this.rowDiffedCount();
      return {
        row: this.row(),
        expanded: this.expanded(),
        rowIndex: this.rowIndex(),
        disabled: this.disabled()
      };
    }, ...ngDevMode ? [{
      debugName: "context"
    }] : []);
    this.rowDiffedCount = signal(0, ...ngDevMode ? [{
      debugName: "rowDiffedCount"
    }] : []);
    this.rowDiffer = inject(KeyValueDiffers).find({}).create();
  }
  ngDoCheck() {
    const row = this.row();
    if (this.rowDiffer.diff(row)) {
      this.rowDiffedCount.update((count) => count + 1);
    }
  }
  onContextmenu($event) {
    this.rowContextmenu.emit({
      event: $event,
      row: this.row()
    });
  }
  static {
    this.\u0275fac = function DataTableRowWrapperComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableRowWrapperComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableRowWrapperComponent,
      selectors: [["datatable-row-wrapper"]],
      hostAttrs: [1, "datatable-row-wrapper"],
      hostBindings: function DataTableRowWrapperComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("contextmenu", function DataTableRowWrapperComponent_contextmenu_HostBindingHandler($event) {
            return ctx.onContextmenu($event);
          });
        }
      },
      inputs: {
        innerWidth: [1, "innerWidth"],
        rowDetail: [1, "rowDetail"],
        detailRowHeightFn: [1, "detailRowHeightFn"],
        row: [1, "row"],
        disabled: [1, "disabled"],
        rowIndex: [1, "rowIndex"],
        expanded: [1, "expanded"],
        ariaGroupHeaderCheckboxMessage: [1, "ariaGroupHeaderCheckboxMessage"]
      },
      outputs: {
        rowContextmenu: "rowContextmenu"
      },
      ngContentSelectors: _c02,
      decls: 3,
      vars: 2,
      consts: [[1, "datatable-row-detail", 3, "height"], [1, "datatable-row-detail"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"]],
      template: function DataTableRowWrapperComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275projection(0);
          \u0275\u0275declareLet(1);
          \u0275\u0275conditionalCreate(2, DataTableRowWrapperComponent_Conditional_2_Template, 2, 4, "div", 0);
        }
        if (rf & 2) {
          let tmp_0_0;
          \u0275\u0275advance();
          const rowDetailTemplate_r3 = \u0275\u0275storeLet((tmp_0_0 = ctx.rowDetail()) == null ? null : tmp_0_0.template());
          \u0275\u0275advance();
          \u0275\u0275conditional(rowDetailTemplate_r3 && ctx.expanded() ? 2 : -1);
        }
      },
      dependencies: [NgTemplateOutlet],
      styles: ["[_nghost-%COMP%]{display:flex;flex-direction:column}.datatable-row-detail[_ngcontent-%COMP%]{overflow-y:hidden}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableRowWrapperComponent, [{
    type: Component,
    args: [{
      selector: "datatable-row-wrapper",
      imports: [NgTemplateOutlet],
      template: `
    <ng-content />
    @let rowDetailTemplate = rowDetail()?.template();
    @if (rowDetailTemplate && expanded()) {
      <div class="datatable-row-detail" [style.height.px]="detailsRowHeight()">
        <ng-template [ngTemplateOutlet]="rowDetailTemplate" [ngTemplateOutletContext]="context()" />
      </div>
    }
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "datatable-row-wrapper"
      },
      styles: [":host{display:flex;flex-direction:column}.datatable-row-detail{overflow-y:hidden}\n"]
    }]
  }], null, {
    innerWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "innerWidth",
        required: true
      }]
    }],
    rowDetail: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDetail",
        required: false
      }]
    }],
    detailRowHeightFn: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "detailRowHeightFn",
        required: true
      }]
    }],
    row: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "row",
        required: true
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    rowContextmenu: [{
      type: Output,
      args: ["rowContextmenu"]
    }],
    rowIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIndex",
        required: true
      }]
    }],
    expanded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expanded",
        required: false
      }]
    }],
    ariaGroupHeaderCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaGroupHeaderCheckboxMessage",
        required: true
      }]
    }],
    onContextmenu: [{
      type: HostListener,
      args: ["contextmenu", ["$event"]]
    }]
  });
})();
var DataTableBodyCellComponent = class _DataTableBodyCellComponent {
  constructor() {
    this.displayCheck = input(...ngDevMode ? [void 0, {
      debugName: "displayCheck"
    }] : []);
    this.disabled = input(false, ...ngDevMode ? [{
      debugName: "disabled",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.group = input(...ngDevMode ? [void 0, {
      debugName: "group"
    }] : []);
    this.rowHeight = input(0, ...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this.isSelected = input(false, ...ngDevMode ? [{
      debugName: "isSelected",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.rowIndex = input(...ngDevMode ? [void 0, {
      debugName: "rowIndex"
    }] : []);
    this.column = input.required(...ngDevMode ? [{
      debugName: "column"
    }] : []);
    this.row = input.required(...ngDevMode ? [{
      debugName: "row"
    }] : []);
    this.treeStatus = input("collapsed", ...ngDevMode ? [{
      debugName: "treeStatus"
    }] : []);
    this.ariaRowCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaRowCheckboxMessage"
    }] : []);
    this.cssClasses = input.required(...ngDevMode ? [{
      debugName: "cssClasses"
    }] : []);
    this.expanded = input(false, ...ngDevMode ? [{
      debugName: "expanded",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.activate = output();
    this.treeAction = output();
    this.columnCssClasses = computed(() => {
      let cls = "datatable-body-cell";
      const column = this.column();
      if (column.cellClass) {
        if (typeof column.cellClass === "string") {
          cls += " " + column.cellClass;
        } else if (typeof column.cellClass === "function") {
          const res = column.cellClass({
            row: this.row,
            group: this.group(),
            column,
            value: this.value(),
            rowHeight: this.rowHeight()
          });
          if (typeof res === "string") {
            cls += " " + res;
          } else if (typeof res === "object") {
            const keys = Object.keys(res);
            for (const k of keys) {
              if (res[k] === true) {
                cls += ` ${k}`;
              }
            }
          }
        }
      }
      if (this.isFocused() && !this.disabled()) {
        cls += " active";
      }
      if (this.disabled()) {
        cls += " row-disabled";
      }
      return cls;
    }, ...ngDevMode ? [{
      debugName: "columnCssClasses"
    }] : []);
    this.height = computed(() => {
      const height = this.rowHeight();
      if (isNaN(height)) {
        return height;
      }
      return height + "px";
    }, ...ngDevMode ? [{
      debugName: "height"
    }] : []);
    this.sanitizedValue = computed(() => {
      const value = this.value();
      return value !== null && value !== void 0 ? this.stripHtml(value) : value;
    }, ...ngDevMode ? [{
      debugName: "sanitizedValue"
    }] : []);
    this.value = linkedSignal(() => this.getComputedValue(), ...ngDevMode ? [{
      debugName: "value"
    }] : []);
    this.cellContext = computed(() => {
      return {
        onCheckboxChangeFn: (event) => this.onCheckboxChange(event),
        activateFn: (event) => this.activate.emit(event),
        row: this.row(),
        group: this.group(),
        value: this.value(),
        column: this.column(),
        rowHeight: this.rowHeight(),
        isSelected: this.isSelected(),
        rowIndex: this.rowIndex()?.index ?? 0,
        rowInGroupIndex: this.rowIndex()?.indexInGroup,
        treeStatus: this.treeStatus() ?? "collapsed",
        disabled: this.disabled(),
        expanded: this.expanded(),
        onTreeAction: () => this.onTreeAction()
      };
    }, ...ngDevMode ? [{
      debugName: "cellContext"
    }] : []);
    this.isFocused = signal(false, ...ngDevMode ? [{
      debugName: "isFocused"
    }] : []);
    this._element = inject(ElementRef).nativeElement;
  }
  ngDoCheck() {
    const value = this.getComputedValue();
    if (value !== this.value()) {
      this.value.set(value);
    }
  }
  getComputedValue() {
    let value = "";
    const column = this.column();
    const row = this.row();
    if (!row || column.prop == void 0) {
      value = "";
    } else {
      const val = column.$$valueGetter(row, column.prop);
      const userPipe = column.pipe;
      if (userPipe) {
        value = userPipe.transform(val);
      } else if (value !== void 0) {
        value = val;
      }
    }
    return value;
  }
  onFocus() {
    this.isFocused.set(true);
  }
  onBlur() {
    this.isFocused.set(false);
  }
  onClick(event) {
    this.activate.emit({
      type: "click",
      event,
      row: this.row(),
      group: this.group(),
      rowHeight: this.rowHeight(),
      column: this.column(),
      value: this.value(),
      cellElement: this._element
    });
  }
  onDblClick(event) {
    this.activate.emit({
      type: "dblclick",
      event,
      row: this.row(),
      group: this.group(),
      rowHeight: this.rowHeight(),
      column: this.column(),
      value: this.value(),
      cellElement: this._element
    });
  }
  onKeyDown(event) {
    const key = event.key;
    const isTargetCell = event.target === this._element;
    const isAction = key === ENTER || key === ARROW_DOWN || key === ARROW_UP || key === ARROW_LEFT || key === ARROW_RIGHT;
    if (isAction && isTargetCell) {
      event.preventDefault();
      event.stopPropagation();
      this.activate.emit({
        type: "keydown",
        event,
        row: this.row(),
        group: this.group(),
        rowHeight: this.rowHeight(),
        column: this.column(),
        value: this.value(),
        cellElement: this._element
      });
    }
  }
  onCheckboxChange(event) {
    this.activate.emit({
      type: "checkbox",
      event,
      row: this.row(),
      group: this.group(),
      rowHeight: this.rowHeight(),
      column: this.column(),
      value: this.value(),
      cellElement: this._element,
      treeStatus: "collapsed"
    });
  }
  stripHtml(html) {
    if (!html.replace) {
      return html;
    }
    return html.replace(/<\/?[^>]+(>|$)/g, "");
  }
  onTreeAction() {
    this.treeAction.emit(this.row());
  }
  calcLeftMargin(column, row) {
    const levelIndent = column.treeLevelIndent ?? 50;
    return column.isTreeColumn ? row.level * levelIndent : 0;
  }
  static {
    this.\u0275fac = function DataTableBodyCellComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableBodyCellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableBodyCellComponent,
      selectors: [["datatable-body-cell"]],
      hostVars: 10,
      hostBindings: function DataTableBodyCellComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("focus", function DataTableBodyCellComponent_focus_HostBindingHandler() {
            return ctx.onFocus();
          })("blur", function DataTableBodyCellComponent_blur_HostBindingHandler() {
            return ctx.onBlur();
          })("click", function DataTableBodyCellComponent_click_HostBindingHandler($event) {
            return ctx.onClick($event);
          })("dblclick", function DataTableBodyCellComponent_dblclick_HostBindingHandler($event) {
            return ctx.onDblClick($event);
          })("keydown", function DataTableBodyCellComponent_keydown_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          });
        }
        if (rf & 2) {
          \u0275\u0275classMap(ctx.columnCssClasses());
          \u0275\u0275styleProp("width", ctx.column().width, "px")("min-width", ctx.column().minWidth, "px")("max-width", ctx.column().maxWidth, "px")("height", ctx.height());
        }
      },
      inputs: {
        displayCheck: [1, "displayCheck"],
        disabled: [1, "disabled"],
        group: [1, "group"],
        rowHeight: [1, "rowHeight"],
        isSelected: [1, "isSelected"],
        rowIndex: [1, "rowIndex"],
        column: [1, "column"],
        row: [1, "row"],
        treeStatus: [1, "treeStatus"],
        ariaRowCheckboxMessage: [1, "ariaRowCheckboxMessage"],
        cssClasses: [1, "cssClasses"],
        expanded: [1, "expanded"]
      },
      outputs: {
        activate: "activate",
        treeAction: "treeAction"
      },
      decls: 6,
      vars: 6,
      consts: [[1, "datatable-body-cell-label"], [1, "datatable-checkbox"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], ["type", "checkbox", 3, "click", "disabled", "checked"], ["type", "button", 1, "datatable-tree-button", 3, "disabled"], ["type", "button", 1, "datatable-tree-button", 3, "click", "disabled"], [3, "class"], [3, "title", "innerHTML"], [3, "title"]],
      template: function DataTableBodyCellComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275declareLet(0);
          \u0275\u0275elementStart(1, "div", 0);
          \u0275\u0275conditionalCreate(2, DataTableBodyCellComponent_Conditional_2_Template, 2, 3, "label", 1);
          \u0275\u0275conditionalCreate(3, DataTableBodyCellComponent_Conditional_3_Template, 2, 1);
          \u0275\u0275conditionalCreate(4, DataTableBodyCellComponent_Conditional_4_Template, 2, 1)(5, DataTableBodyCellComponent_Conditional_5_Template, 1, 2, null, 2);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          const column_r6 = \u0275\u0275storeLet(ctx.column());
          const row_r7 = ctx.row();
          \u0275\u0275advance();
          \u0275\u0275styleProp("margin-left", ctx.calcLeftMargin(column_r6, row_r7), "px");
          const displayCheck_r8 = ctx.displayCheck();
          \u0275\u0275advance();
          \u0275\u0275conditional(column_r6.checkboxable && (!displayCheck_r8 || displayCheck_r8(row_r7, column_r6, ctx.value())) ? 2 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(column_r6.isTreeColumn ? 3 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(!column_r6.cellTemplate ? 4 : 5);
        }
      },
      dependencies: [NgTemplateOutlet],
      styles: ["[_nghost-%COMP%]{overflow-x:hidden;vertical-align:top;display:inline-block;line-height:1.625}[_nghost-%COMP%]:focus{outline:none}ngx-datatable.fixed-row   [_nghost-%COMP%]{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableBodyCellComponent, [{
    type: Component,
    args: [{
      selector: "datatable-body-cell",
      imports: [NgTemplateOutlet],
      template: `
    @let column = this.column();
    @let row = this.row();
    <div class="datatable-body-cell-label" [style.margin-left.px]="calcLeftMargin(column, row)">
      @let displayCheck = this.displayCheck();
      @if (column.checkboxable && (!displayCheck || displayCheck(row, column, value()))) {
        <label class="datatable-checkbox">
          <input
            type="checkbox"
            [attr.aria-label]="ariaRowCheckboxMessage()"
            [disabled]="disabled()"
            [checked]="isSelected()"
            (click)="onCheckboxChange($event)"
          />
        </label>
      }
      @if (column.isTreeColumn) {
        @if (!column.treeToggleTemplate) {
          @let treeStatus = this.treeStatus() ?? 'collapsed';
          <button
            class="datatable-tree-button"
            type="button"
            [disabled]="treeStatus === 'disabled'"
            [attr.aria-label]="treeStatus"
            (click)="onTreeAction()"
          >
            <span>
              @if (treeStatus === 'loading') {
                <i [class]="cssClasses().treeStatusLoading ?? 'icon datatable-icon-collapse'"></i>
              }
              @if (treeStatus === 'collapsed') {
                <i [class]="cssClasses().treeStatusCollapsed ?? 'icon datatable-icon-up'"></i>
              }
              @if (treeStatus === 'expanded' || treeStatus === 'disabled') {
                <i [class]="cssClasses().treeStatusExpanded ?? 'icon datatable-icon-down'"></i>
              }
            </span>
          </button>
        } @else {
          <ng-template
            [ngTemplateOutlet]="column.treeToggleTemplate"
            [ngTemplateOutletContext]="{ cellContext: cellContext() }"
          />
        }
      }

      @if (!column.cellTemplate) {
        @if (column.bindAsUnsafeHtml) {
          <span [title]="sanitizedValue()" [innerHTML]="value()"> </span>
        } @else {
          <span [title]="sanitizedValue()">{{ value() }}</span>
        }
      } @else {
        <ng-template
          [ngTemplateOutlet]="column.cellTemplate"
          [ngTemplateOutletContext]="cellContext()"
        />
      }
    </div>
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        "[class]": "columnCssClasses()",
        "[style.width.px]": "column().width",
        "[style.minWidth.px]": "column().minWidth",
        "[style.maxWidth.px]": "column().maxWidth",
        "[style.height]": "height()",
        "(focus)": "onFocus()",
        "(blur)": "onBlur()",
        "(click)": "onClick($event)",
        "(dblclick)": "onDblClick($event)",
        "(keydown)": "onKeyDown($event)"
      },
      styles: [":host{overflow-x:hidden;vertical-align:top;display:inline-block;line-height:1.625}:host:focus{outline:none}:host-context(ngx-datatable.fixed-row) :host{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n"]
    }]
  }], null, {
    displayCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "displayCheck",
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
    }],
    group: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "group",
        required: false
      }]
    }],
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: false
      }]
    }],
    isSelected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "isSelected",
        required: false
      }]
    }],
    rowIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIndex",
        required: false
      }]
    }],
    column: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "column",
        required: true
      }]
    }],
    row: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "row",
        required: true
      }]
    }],
    treeStatus: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "treeStatus",
        required: false
      }]
    }],
    ariaRowCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaRowCheckboxMessage",
        required: true
      }]
    }],
    cssClasses: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "cssClasses",
        required: true
      }]
    }],
    expanded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expanded",
        required: false
      }]
    }],
    activate: [{
      type: Output,
      args: ["activate"]
    }],
    treeAction: [{
      type: Output,
      args: ["treeAction"]
    }]
  });
})();
var DataTableBodyRowComponent = class _DataTableBodyRowComponent {
  constructor() {
    this.cd = inject(ChangeDetectorRef);
    this.columns = input.required(...ngDevMode ? [{
      debugName: "columns"
    }] : []);
    this.expanded = input(...ngDevMode ? [void 0, {
      debugName: "expanded"
    }] : []);
    this.rowClass = input(...ngDevMode ? [void 0, {
      debugName: "rowClass"
    }] : []);
    this.row = input.required(...ngDevMode ? [{
      debugName: "row"
    }] : []);
    this.group = input(...ngDevMode ? [void 0, {
      debugName: "group"
    }] : []);
    this.isSelected = input(...ngDevMode ? [void 0, {
      debugName: "isSelected"
    }] : []);
    this.rowIndex = input.required(...ngDevMode ? [{
      debugName: "rowIndex"
    }] : []);
    this.displayCheck = input(...ngDevMode ? [void 0, {
      debugName: "displayCheck"
    }] : []);
    this.treeStatus = input("collapsed", ...ngDevMode ? [{
      debugName: "treeStatus"
    }] : []);
    this.ariaRowCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaRowCheckboxMessage"
    }] : []);
    this.disabled = input(...ngDevMode ? [void 0, {
      debugName: "disabled"
    }] : []);
    this.cssClasses = input.required(...ngDevMode ? [{
      debugName: "cssClasses"
    }] : []);
    this.cssClass = computed(() => {
      let cls = "datatable-body-row";
      const rowClass = this.rowClass();
      if (rowClass) {
        const res = rowClass(this.row());
        if (typeof res === "string") {
          cls += ` ${res}`;
        } else if (typeof res === "object") {
          const keys = Object.keys(res);
          for (const k of keys) {
            if (res[k] === true) {
              cls += ` ${k}`;
            }
          }
        }
      }
      return cls;
    }, ...ngDevMode ? [{
      debugName: "cssClass"
    }] : []);
    this.rowHeight = input.required(...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this.activate = output();
    this.treeAction = output();
    this._element = inject(ElementRef).nativeElement;
    this._columnGroupWidths = computed(() => {
      const colsByPin = columnsByPin(this.columns());
      return columnGroupWidths(colsByPin, this.columns());
    }, ...ngDevMode ? [{
      debugName: "_columnGroupWidths"
    }] : []);
    this._columnsByPin = computed(() => {
      return columnsByPinArr(this.columns());
    }, ...ngDevMode ? [{
      debugName: "_columnsByPin"
    }] : []);
    this._rowDiffer = inject(KeyValueDiffers).find({}).create();
    this.innerRowIndex = computed(() => {
      const rowIndex = this.rowIndex();
      return rowIndex?.indexInGroup ?? rowIndex?.index ?? 0;
    }, ...ngDevMode ? [{
      debugName: "innerRowIndex"
    }] : []);
  }
  get columnsTotalWidths() {
    return this._columnGroupWidths().total;
  }
  ngDoCheck() {
    if (this._rowDiffer.diff(this.row())) {
      this.cd.markForCheck();
    }
  }
  onActivate(event, index) {
    this.activate.emit(__spreadProps(__spreadValues({}, event), {
      rowElement: this._element,
      cellIndex: index
    }));
  }
  onKeyDown(event) {
    const key = event.key;
    const isTargetRow = event.target === this._element;
    const isAction = key === ENTER || key === ARROW_DOWN || key === ARROW_UP || key === ARROW_LEFT || key === ARROW_RIGHT;
    const isCtrlA = event.key === "a" && (event.ctrlKey || event.metaKey);
    if (isAction && isTargetRow || isCtrlA) {
      event.preventDefault();
      event.stopPropagation();
      this.activate.emit({
        type: "keydown",
        event,
        row: this.row(),
        rowElement: this._element
      });
    }
  }
  onMouseenter(event) {
    this.activate.emit({
      type: "mouseenter",
      event,
      row: this.row(),
      rowElement: this._element
    });
  }
  onTreeAction() {
    this.treeAction.emit();
  }
  static {
    this.\u0275fac = function DataTableBodyRowComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableBodyRowComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableBodyRowComponent,
      selectors: [["datatable-body-row"]],
      hostAttrs: ["role", "row", "tabindex", "-1"],
      hostVars: 14,
      hostBindings: function DataTableBodyRowComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("keydown", function DataTableBodyRowComponent_keydown_HostBindingHandler($event) {
            return ctx.onKeyDown($event);
          })("mouseenter", function DataTableBodyRowComponent_mouseenter_HostBindingHandler($event) {
            return ctx.onMouseenter($event);
          });
        }
        if (rf & 2) {
          \u0275\u0275classMap(ctx.cssClass());
          \u0275\u0275styleProp("height", ctx.rowHeight(), "px")("width", ctx.columnsTotalWidths, "px");
          \u0275\u0275classProp("active", ctx.isSelected())("datatable-row-odd", ctx.innerRowIndex() % 2 !== 0)("datatable-row-even", ctx.innerRowIndex() % 2 === 0)("row-disabled", ctx.disabled());
        }
      },
      inputs: {
        columns: [1, "columns"],
        expanded: [1, "expanded"],
        rowClass: [1, "rowClass"],
        row: [1, "row"],
        group: [1, "group"],
        isSelected: [1, "isSelected"],
        rowIndex: [1, "rowIndex"],
        displayCheck: [1, "displayCheck"],
        treeStatus: [1, "treeStatus"],
        ariaRowCheckboxMessage: [1, "ariaRowCheckboxMessage"],
        disabled: [1, "disabled"],
        cssClasses: [1, "cssClasses"],
        rowHeight: [1, "rowHeight"]
      },
      outputs: {
        activate: "activate",
        treeAction: "treeAction"
      },
      decls: 2,
      vars: 0,
      consts: [[3, "class", "width", "row-disabled"], ["role", "cell", "tabindex", "-1", 3, "row", "group", "expanded", "isSelected", "rowIndex", "column", "rowHeight", "displayCheck", "disabled", "treeStatus", "ariaRowCheckboxMessage", "cssClasses"], ["role", "cell", "tabindex", "-1", 3, "activate", "treeAction", "row", "group", "expanded", "isSelected", "rowIndex", "column", "rowHeight", "displayCheck", "disabled", "treeStatus", "ariaRowCheckboxMessage", "cssClasses"]],
      template: function DataTableBodyRowComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275repeaterCreate(0, DataTableBodyRowComponent_For_1_Template, 1, 1, null, null, _forTrack0);
        }
        if (rf & 2) {
          \u0275\u0275repeater(ctx._columnsByPin());
        }
      },
      dependencies: [DataTableBodyCellComponent],
      styles: ["[_nghost-%COMP%]{display:flex;outline:none}ngx-datatable.fixed-row   [_nghost-%COMP%]{white-space:nowrap}.datatable-row-group[_ngcontent-%COMP%]{display:flex;position:relative}.datatable-row-left[_ngcontent-%COMP%], .datatable-row-right[_ngcontent-%COMP%]{position:sticky;z-index:9}.datatable-row-left[_ngcontent-%COMP%]{inset-inline-start:0}.datatable-row-right[_ngcontent-%COMP%]{inset-inline-end:0}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableBodyRowComponent, [{
    type: Component,
    args: [{
      selector: "datatable-body-row",
      imports: [DataTableBodyCellComponent],
      template: `
    @for (colGroup of _columnsByPin(); track colGroup.type) {
      @if (colGroup.columns.length) {
        <div
          [class]="'datatable-row-' + colGroup.type + ' datatable-row-group'"
          [style.width.px]="_columnGroupWidths()[colGroup.type]"
          [class.row-disabled]="disabled()"
        >
          @for (column of colGroup.columns; track column.$$id; let ii = $index) {
            <datatable-body-cell
              role="cell"
              tabindex="-1"
              [row]="row()"
              [group]="group()"
              [expanded]="expanded()"
              [isSelected]="isSelected()"
              [rowIndex]="rowIndex()"
              [column]="column"
              [rowHeight]="rowHeight()"
              [displayCheck]="displayCheck()"
              [disabled]="disabled()"
              [treeStatus]="treeStatus()"
              [ariaRowCheckboxMessage]="ariaRowCheckboxMessage()"
              [cssClasses]="cssClasses()"
              (activate)="onActivate($event, ii)"
              (treeAction)="onTreeAction()"
            />
          }
        </div>
      }
    }
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        role: "row",
        tabindex: "-1",
        "[class]": "cssClass()",
        "[class.active]": "isSelected()",
        "[class.datatable-row-odd]": "innerRowIndex() % 2 !== 0",
        "[class.datatable-row-even]": "innerRowIndex() % 2 === 0",
        "[class.row-disabled]": "disabled()",
        "[style.height.px]": "rowHeight()"
      },
      styles: [":host{display:flex;outline:none}:host-context(ngx-datatable.fixed-row) :host{white-space:nowrap}.datatable-row-group{display:flex;position:relative}.datatable-row-left,.datatable-row-right{position:sticky;z-index:9}.datatable-row-left{inset-inline-start:0}.datatable-row-right{inset-inline-end:0}\n"]
    }]
  }], null, {
    columns: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "columns",
        required: true
      }]
    }],
    expanded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expanded",
        required: false
      }]
    }],
    rowClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowClass",
        required: false
      }]
    }],
    row: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "row",
        required: true
      }]
    }],
    group: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "group",
        required: false
      }]
    }],
    isSelected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "isSelected",
        required: false
      }]
    }],
    rowIndex: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIndex",
        required: true
      }]
    }],
    displayCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "displayCheck",
        required: false
      }]
    }],
    treeStatus: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "treeStatus",
        required: false
      }]
    }],
    ariaRowCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaRowCheckboxMessage",
        required: true
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    cssClasses: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "cssClasses",
        required: true
      }]
    }],
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: true
      }]
    }],
    columnsTotalWidths: [{
      type: HostBinding,
      args: ["style.width.px"]
    }],
    activate: [{
      type: Output,
      args: ["activate"]
    }],
    treeAction: [{
      type: Output,
      args: ["treeAction"]
    }],
    onKeyDown: [{
      type: HostListener,
      args: ["keydown", ["$event"]]
    }],
    onMouseenter: [{
      type: HostListener,
      args: ["mouseenter", ["$event"]]
    }]
  });
})();
var DatatableBodyRowDirective = class _DatatableBodyRowDirective {
  static ngTemplateContextGuard(directive, context) {
    return true;
  }
  static {
    this.\u0275fac = function DatatableBodyRowDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableBodyRowDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableBodyRowDirective,
      selectors: [["", "ngx-datatable-body-row", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableBodyRowDirective, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-body-row]"
    }]
  }], null, null);
})();
var DataTableGhostLoaderComponent = class _DataTableGhostLoaderComponent {
  constructor() {
    this.columns = input.required(...ngDevMode ? [{
      debugName: "columns"
    }] : []);
    this.pageSize = input.required(...ngDevMode ? [{
      debugName: "pageSize",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.rowHeight = input.required(...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this.ghostBodyHeight = input(void 0, ...ngDevMode ? [{
      debugName: "ghostBodyHeight",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.rowHeightComputed = () => {
      const rowHeight = this.rowHeight();
      if (typeof rowHeight === "function") {
        return "auto";
      }
      return rowHeight === "auto" ? "auto" : rowHeight + "px";
    };
  }
  static {
    this.\u0275fac = function DataTableGhostLoaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableGhostLoaderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableGhostLoaderComponent,
      selectors: [["ghost-loader"]],
      inputs: {
        columns: [1, "columns"],
        pageSize: [1, "pageSize"],
        rowHeight: [1, "rowHeight"],
        ghostBodyHeight: [1, "ghostBodyHeight"]
      },
      decls: 3,
      vars: 3,
      consts: [[1, "ghost-loader", "ghost-cell-container"], [1, "ghost-element", "datatable-body-row", 3, "height"], [1, "ghost-element", "datatable-body-row"], [1, "ghost-cell", "datatable-body-cell", 3, "width"], [1, "ghost-cell", "datatable-body-cell"], [1, "line", "ghost-cell-strip"], [3, "ngTemplateOutlet"]],
      template: function DataTableGhostLoaderComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275elementStart(0, "div", 0);
          \u0275\u0275repeaterCreate(1, DataTableGhostLoaderComponent_For_2_Template, 3, 2, "div", 1, \u0275\u0275repeaterTrackByIndex);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275styleProp("height", ctx.ghostBodyHeight());
          \u0275\u0275advance();
          \u0275\u0275repeater(\u0275\u0275pureFunction0(2, _c2).constructor(ctx.pageSize()));
        }
      },
      dependencies: [NgTemplateOutlet],
      styles: ["@keyframes _ngcontent-%COMP%_ghost{0%{background-position:0 0}to{background-position:100vw 0}}.ghost-loader[_ngcontent-%COMP%]{overflow:hidden}.ghost-loader[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%]{inline-size:100%;block-size:12px;animation-name:_ngcontent-%COMP%_ghost;animation-iteration-count:infinite;animation-timing-function:linear}.ghost-loader[_ngcontent-%COMP%]   .ghost-element[_ngcontent-%COMP%]{display:flex;align-items:center}.ghost-overlay[_nghost-%COMP%]{position:sticky;inset-block-start:20px}.ghost-overlay[_nghost-%COMP%]   .ghost-cell[_ngcontent-%COMP%]{padding-inline:1.2rem}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableGhostLoaderComponent, [{
    type: Component,
    args: [{
      selector: "ghost-loader",
      imports: [NgTemplateOutlet],
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: '<div class="ghost-loader ghost-cell-container" [style.height]="ghostBodyHeight()">\n  @for (item of [].constructor(pageSize()); track $index) {\n    <div class="ghost-element datatable-body-row" [style.height]="rowHeightComputed()">\n      @for (col of columns(); track col) {\n        <div class="ghost-cell datatable-body-cell" [style.width.px]="col.width">\n          @if (!col.ghostCellTemplate) {\n            <div class="line ghost-cell-strip"></div>\n          } @else {\n            <ng-template [ngTemplateOutlet]="col.ghostCellTemplate" />\n          }\n        </div>\n      }\n    </div>\n  }\n</div>\n',
      styles: ["@keyframes ghost{0%{background-position:0 0}to{background-position:100vw 0}}.ghost-loader{overflow:hidden}.ghost-loader .line{inline-size:100%;block-size:12px;animation-name:ghost;animation-iteration-count:infinite;animation-timing-function:linear}.ghost-loader .ghost-element{display:flex;align-items:center}:host.ghost-overlay{position:sticky;inset-block-start:20px}:host.ghost-overlay .ghost-cell{padding-inline:1.2rem}\n"]
    }]
  }], null, {
    columns: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "columns",
        required: true
      }]
    }],
    pageSize: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pageSize",
        required: true
      }]
    }],
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: true
      }]
    }],
    ghostBodyHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ghostBodyHeight",
        required: false
      }]
    }]
  });
})();
var ScrollerComponent = class _ScrollerComponent {
  constructor() {
    this.renderer = inject(Renderer2);
    this.scrollbarV = input(false, ...ngDevMode ? [{
      debugName: "scrollbarV",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.scrollbarH = input(false, ...ngDevMode ? [{
      debugName: "scrollbarH",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.scrollHeight = input(...ngDevMode ? [void 0, {
      debugName: "scrollHeight"
    }] : []);
    this.scrollWidth = input(...ngDevMode ? [void 0, {
      debugName: "scrollWidth"
    }] : []);
    this.scroll = output();
    this.scrollYPos = 0;
    this.scrollXPos = 0;
    this.prevScrollYPos = 0;
    this.prevScrollXPos = 0;
    this.element = inject(ElementRef).nativeElement;
    this._scrollEventListener = null;
  }
  ngOnInit() {
    if (this.scrollbarV() || this.scrollbarH()) {
      const renderer = this.renderer;
      this.parentElement = renderer.parentNode(this.element);
      this._scrollEventListener = this.onScrolled.bind(this);
      this.parentElement?.addEventListener("scroll", this._scrollEventListener);
    }
  }
  ngOnDestroy() {
    if (this._scrollEventListener) {
      this.parentElement?.removeEventListener("scroll", this._scrollEventListener);
      this._scrollEventListener = null;
    }
  }
  setOffset(offsetY) {
    if (this.parentElement) {
      this.parentElement.scrollTop = offsetY;
    }
  }
  onScrolled(event) {
    const dom = event.currentTarget;
    requestAnimationFrame(() => {
      this.scrollYPos = dom.scrollTop;
      this.scrollXPos = dom.scrollLeft;
      this.updateOffset();
    });
  }
  updateOffset() {
    let direction;
    if (this.scrollYPos < this.prevScrollYPos) {
      direction = "down";
    } else {
      direction = "up";
    }
    this.scroll.emit({
      direction,
      scrollYPos: this.scrollYPos,
      scrollXPos: this.scrollXPos
    });
    this.prevScrollYPos = this.scrollYPos;
    this.prevScrollXPos = this.scrollXPos;
  }
  static {
    this.\u0275fac = function ScrollerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScrollerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _ScrollerComponent,
      selectors: [["datatable-scroller"]],
      hostAttrs: [1, "datatable-scroll"],
      hostVars: 4,
      hostBindings: function ScrollerComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275styleProp("height", ctx.scrollHeight(), "px")("width", ctx.scrollWidth(), "px");
        }
      },
      inputs: {
        scrollbarV: [1, "scrollbarV"],
        scrollbarH: [1, "scrollbarH"],
        scrollHeight: [1, "scrollHeight"],
        scrollWidth: [1, "scrollWidth"]
      },
      outputs: {
        scroll: "scroll"
      },
      ngContentSelectors: _c02,
      decls: 1,
      vars: 0,
      template: function ScrollerComponent_Template(rf, ctx) {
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScrollerComponent, [{
    type: Component,
    args: [{
      selector: "datatable-scroller",
      template: ` <ng-content /> `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "datatable-scroll",
        "[style.height.px]": "scrollHeight()",
        "[style.width.px]": "scrollWidth()"
      }
    }]
  }], null, {
    scrollbarV: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarV",
        required: false
      }]
    }],
    scrollbarH: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarH",
        required: false
      }]
    }],
    scrollHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollHeight",
        required: false
      }]
    }],
    scrollWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollWidth",
        required: false
      }]
    }],
    scroll: [{
      type: Output,
      args: ["scroll"]
    }]
  });
})();
var defaultSumFunc = (cells) => {
  const cellsWithValues = cells.filter((cell) => !!cell);
  if (!cellsWithValues.length) {
    return null;
  }
  if (cellsWithValues.some((cell) => typeof cell !== "number")) {
    return null;
  }
  return cellsWithValues.reduce((res, cell) => res + cell);
};
var noopSumFunc = (cells) => {
  return;
};
var DataTableSummaryRowComponent = class _DataTableSummaryRowComponent {
  constructor() {
    this.rows = input.required(...ngDevMode ? [{
      debugName: "rows"
    }] : []);
    this.columns = input.required(...ngDevMode ? [{
      debugName: "columns"
    }] : []);
    this.rowHeight = input.required(...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this.innerWidth = input.required(...ngDevMode ? [{
      debugName: "innerWidth"
    }] : []);
    this._internalColumns = computed(() => {
      return this.columns().map((col) => __spreadProps(__spreadValues({}, col), {
        cellTemplate: col.summaryTemplate
      }));
    }, ...ngDevMode ? [{
      debugName: "_internalColumns"
    }] : []);
    this.summaryRow = computed(() => this.computeSummaryRowValues(), ...ngDevMode ? [{
      debugName: "summaryRow"
    }] : []);
  }
  computeSummaryRowValues() {
    if (!this.columns().length || !this.rows().length) {
      return void 0;
    }
    const summaryRow = {};
    this.columns().filter((col) => !col.summaryTemplate && col.prop).forEach((col) => {
      const cellsFromSingleColumn = this.rows().map((row) => row[col.prop]);
      const sumFunc = this.getSummaryFunction(col);
      summaryRow[col.prop] = col.pipe ? col.pipe.transform(sumFunc(cellsFromSingleColumn)) : sumFunc(cellsFromSingleColumn);
    });
    return summaryRow;
  }
  getSummaryFunction(column) {
    if (column.summaryFunc === void 0) {
      return defaultSumFunc;
    } else if (column.summaryFunc === null) {
      return noopSumFunc;
    } else {
      return column.summaryFunc;
    }
  }
  static {
    this.\u0275fac = function DataTableSummaryRowComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableSummaryRowComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableSummaryRowComponent,
      selectors: [["datatable-summary-row"]],
      hostAttrs: [1, "datatable-summary-row"],
      inputs: {
        rows: [1, "rows"],
        columns: [1, "columns"],
        rowHeight: [1, "rowHeight"],
        innerWidth: [1, "innerWidth"]
      },
      decls: 3,
      vars: 3,
      consts: [["ariaRowCheckboxMessage", "", 3, "columns", "rowHeight", "row", "rowIndex", "cssClasses"]],
      template: function DataTableSummaryRowComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275declareLet(0)(1);
          \u0275\u0275conditionalCreate(2, DataTableSummaryRowComponent_Conditional_2_Template, 1, 8, "datatable-body-row", 0);
        }
        if (rf & 2) {
          const summaryRow_r4 = \u0275\u0275storeLet(ctx.summaryRow());
          \u0275\u0275advance();
          const _internalColumns_r5 = \u0275\u0275storeLet(ctx._internalColumns());
          \u0275\u0275advance();
          \u0275\u0275conditional(summaryRow_r4 && _internalColumns_r5.length ? 2 : -1);
        }
      },
      dependencies: [DataTableBodyRowComponent],
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableSummaryRowComponent, [{
    type: Component,
    args: [{
      selector: "datatable-summary-row",
      imports: [DataTableBodyRowComponent],
      template: `
    @let summaryRow = this.summaryRow();
    @let _internalColumns = this._internalColumns();
    @if (summaryRow && _internalColumns.length) {
      <datatable-body-row
        ariaRowCheckboxMessage=""
        [columns]="_internalColumns"
        [rowHeight]="rowHeight()"
        [row]="summaryRow"
        [rowIndex]="{ index: -1 }"
        [cssClasses]="{}"
      />
    }
  `,
      host: {
        class: "datatable-summary-row"
      }
    }]
  }], null, {
    rows: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rows",
        required: true
      }]
    }],
    columns: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "columns",
        required: true
      }]
    }],
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: true
      }]
    }],
    innerWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "innerWidth",
        required: true
      }]
    }]
  });
})();
var DataTableBodyComponent = class _DataTableBodyComponent {
  /**
   * Returns if selection is enabled.
   */
  get selectEnabled() {
    return !!this.selectionType();
  }
  /**
   * Creates an instance of DataTableBodyComponent.
   */
  constructor() {
    this.cd = inject(ChangeDetectorRef);
    this.rowDefTemplate = input(...ngDevMode ? [void 0, {
      debugName: "rowDefTemplate"
    }] : []);
    this.scrollbarV = input(false, ...ngDevMode ? [{
      debugName: "scrollbarV",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.scrollbarH = input(...ngDevMode ? [void 0, {
      debugName: "scrollbarH"
    }] : []);
    this.loadingIndicator = input(...ngDevMode ? [void 0, {
      debugName: "loadingIndicator"
    }] : []);
    this.ghostLoadingIndicator = input(...ngDevMode ? [void 0, {
      debugName: "ghostLoadingIndicator"
    }] : []);
    this.externalPaging = input(...ngDevMode ? [void 0, {
      debugName: "externalPaging"
    }] : []);
    this.rowHeight = input.required(...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this.offsetX = model.required(...ngDevMode ? [{
      debugName: "offsetX"
    }] : []);
    this.selectionType = input(...ngDevMode ? [void 0, {
      debugName: "selectionType"
    }] : []);
    this.selected = model([], ...ngDevMode ? [{
      debugName: "selected"
    }] : []);
    this.rowIdentity = input.required(...ngDevMode ? [{
      debugName: "rowIdentity"
    }] : []);
    this.rowDetail = input(...ngDevMode ? [void 0, {
      debugName: "rowDetail"
    }] : []);
    this.groupHeader = input(...ngDevMode ? [void 0, {
      debugName: "groupHeader"
    }] : []);
    this.selectCheck = input(...ngDevMode ? [void 0, {
      debugName: "selectCheck"
    }] : []);
    this.displayCheck = input(...ngDevMode ? [void 0, {
      debugName: "displayCheck"
    }] : []);
    this.trackByProp = input(...ngDevMode ? [void 0, {
      debugName: "trackByProp"
    }] : []);
    this.rowClass = input(...ngDevMode ? [void 0, {
      debugName: "rowClass"
    }] : []);
    this.groupedRows = input(...ngDevMode ? [void 0, {
      debugName: "groupedRows"
    }] : []);
    this.innerWidth = input.required(...ngDevMode ? [{
      debugName: "innerWidth"
    }] : []);
    this.virtualization = input(...ngDevMode ? [void 0, {
      debugName: "virtualization"
    }] : []);
    this.summaryRow = input(...ngDevMode ? [void 0, {
      debugName: "summaryRow"
    }] : []);
    this.summaryPosition = input.required(...ngDevMode ? [{
      debugName: "summaryPosition"
    }] : []);
    this.summaryHeight = input.required(...ngDevMode ? [{
      debugName: "summaryHeight"
    }] : []);
    this.rowDraggable = input(...ngDevMode ? [void 0, {
      debugName: "rowDraggable"
    }] : []);
    this.rowDragEvents = input.required(...ngDevMode ? [{
      debugName: "rowDragEvents"
    }] : []);
    this.disableRowCheck = input(...ngDevMode ? [void 0, {
      debugName: "disableRowCheck"
    }] : []);
    this.ariaGroupHeaderCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaGroupHeaderCheckboxMessage"
    }] : []);
    this.pageSize = input.required(...ngDevMode ? [{
      debugName: "pageSize"
    }] : []);
    this.rows = input.required(...ngDevMode ? [{
      debugName: "rows"
    }] : []);
    this.columns = input.required(...ngDevMode ? [{
      debugName: "columns"
    }] : []);
    this.offset = input(0, ...ngDevMode ? [{
      debugName: "offset"
    }] : []);
    this.rowCount = input(0, ...ngDevMode ? [{
      debugName: "rowCount"
    }] : []);
    this.bodyHeight = input(...ngDevMode ? [void 0, {
      debugName: "bodyHeight"
    }] : []);
    this.verticalScrollVisible = input(false, ...ngDevMode ? [{
      debugName: "verticalScrollVisible"
    }] : []);
    this.ariaRowCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaRowCheckboxMessage"
    }] : []);
    this.cssClasses = input.required(...ngDevMode ? [{
      debugName: "cssClasses"
    }] : []);
    this.scroll = output();
    this.page = output();
    this.activate = output();
    this.rowContextmenu = output();
    this.treeAction = output();
    this.scrollHeight = computed(() => {
      if (this.rowHeightsCache() && this.scrollbarV() && this.virtualization() && this.rowCount()) {
        return this.rowHeightsCache().query(this.rowCount() - 1);
      }
      return void 0;
    }, ...ngDevMode ? [{
      debugName: "scrollHeight"
    }] : []);
    this.detailRowHeightFn = computed(() => {
      const rowDetail = this.rowDetail();
      if (!rowDetail) {
        return () => 0;
      }
      const rowHeight = rowDetail.rowHeight();
      return typeof rowHeight === "function" ? rowHeight : () => rowHeight;
    }, ...ngDevMode ? [{
      debugName: "detailRowHeightFn"
    }] : []);
    this.rowsToRender = computed(() => {
      return this.updateRows();
    }, ...ngDevMode ? [{
      debugName: "rowsToRender"
    }] : []);
    this.rowHeightsCache = computed(() => this.computeRowHeightsCache(), ...ngDevMode ? [{
      debugName: "rowHeightsCache"
    }] : []);
    this.offsetY = signal(0, ...ngDevMode ? [{
      debugName: "offsetY"
    }] : []);
    this.indexes = computed(() => this.computeIndexes(), ...ngDevMode ? [{
      debugName: "indexes"
    }] : []);
    this.columnGroupWidths = computed(() => {
      const colsByPin = columnsByPin(this.columns());
      return columnGroupWidths(colsByPin, this.columns());
    }, ...ngDevMode ? [{
      debugName: "columnGroupWidths"
    }] : []);
    this.destroyRef = inject(DestroyRef);
    this.rowExpansions = signal([], ...ngDevMode ? [{
      debugName: "rowExpansions"
    }] : []);
    this.groupExpansions = signal([], ...ngDevMode ? [{
      debugName: "groupExpansions"
    }] : []);
    this._bodyWidth = computed(() => {
      if (this.scrollbarH()) {
        return this.innerWidth() + "px";
      } else {
        return "100%";
      }
    }, ...ngDevMode ? [{
      debugName: "_bodyWidth"
    }] : []);
    this._bodyHeight = computed(() => {
      if (this.scrollbarV()) {
        return this.bodyHeight() + "px";
      } else {
        return "auto";
      }
    }, ...ngDevMode ? [{
      debugName: "_bodyHeight"
    }] : []);
    this._offsetEvent = -1;
    this.getGroupHeaderRowHeight = (row, index) => {
      const groupHeader = this.groupHeader();
      if (!groupHeader) {
        return 0;
      }
      const rowHeightValue = groupHeader?.rowHeight();
      const rowHeight = rowHeightValue === 0 ? this.rowHeight() : rowHeightValue;
      return typeof rowHeight === "function" ? rowHeight(row, index) : rowHeight;
    };
    this.renderOffset = computed(() => {
      if (this.scrollbarV() && this.virtualization()) {
        return `translateY(${this.rowHeightsCache().query(this.indexes().first - 1)}px)`;
      } else {
        return "";
      }
    }, ...ngDevMode ? [{
      debugName: "renderOffset"
    }] : []);
    this.rowTrackingFn = (index, row) => {
      if (this.ghostLoadingIndicator()) {
        return index;
      }
      const trackByProp = this.trackByProp();
      if (trackByProp && row) {
        return row[trackByProp];
      } else if (row && this.isGroup(row)) {
        return row.key ?? index;
      } else {
        return row ?? index;
      }
    };
    effect(() => this.defaultGroupExpansionEffect());
  }
  ngOnChanges(changes) {
    if (changes.bodyHeight || changes.rows || changes.rowCount || changes.pageSize) {
      if (changes.pageSize) {
        this._offsetEvent = -1;
        this.updatePage("up");
        this.updatePage("down");
      }
    }
  }
  /**
   * Called after the constructor, initializing input properties
   */
  ngOnInit() {
    const rowDetail = this.rowDetail();
    if (rowDetail) {
      const listener = rowDetail.toggle.subscribe((event) => this.rowToggleStateChange(event));
      this.destroyRef.onDestroy(() => listener.unsubscribe());
    }
    const groupHeader = this.groupHeader();
    if (groupHeader) {
      const listener = groupHeader.toggle.subscribe((event) => {
        this.groupExpansionDefault = false;
        this.groupToggleStateChange(event);
      });
      this.destroyRef.onDestroy(() => listener.unsubscribe());
    }
  }
  defaultGroupExpansionEffect() {
    if (this.groupedRows() && untracked(() => this.groupExpansions().length) === 0 && this.groupExpansionDefault) {
      this.groupExpansions.set([...this.groupedRows() ?? []]);
    }
  }
  groupToggleStateChange({
    type,
    value
  }) {
    if (type === "group") {
      this.toggleGroupExpansion(value);
    }
    if (type === "all") {
      this.toggleAllGroups(value);
    }
    this.cd.markForCheck();
  }
  rowToggleStateChange({
    type,
    value
  }) {
    if (type === "row") {
      this.toggleRowExpansion(value);
    }
    if (type === "all") {
      this.toggleAllRows(value);
    }
    this.cd.markForCheck();
  }
  /**
   * Updates the Y offset given a new offset.
   */
  updateOffsetY(offset2) {
    if (!this.scroller) {
      return;
    }
    const virtualization = this.virtualization();
    if (this.scrollbarV() && virtualization && offset2) {
      const rowIndex = this.pageSize() * offset2;
      offset2 = this.rowHeightsCache().query(rowIndex - 1);
    } else if (this.scrollbarV() && !virtualization) {
      offset2 = 0;
    }
    this.scroller.setOffset(offset2 ?? 0);
  }
  /**
   * Body was scrolled, this is mainly useful for
   * when a user is server-side pagination via virtual scroll.
   */
  onBodyScroll(event) {
    const scrollYPos = event.scrollYPos;
    const scrollXPos = event.scrollXPos;
    if (this.offsetY() !== scrollYPos || this.offsetX() !== scrollXPos) {
      this.scroll.emit({
        offsetY: scrollYPos,
        offsetX: scrollXPos
      });
    }
    this.offsetY.set(scrollYPos);
    this.offsetX.set(scrollXPos);
    this.updatePage(event.direction);
    this.cd.detectChanges();
  }
  /**
   * Updates the page given a direction.
   */
  updatePage(direction) {
    let offset2 = this.indexes().first / this.pageSize();
    const scrollInBetween = !Number.isInteger(offset2);
    if (direction === "up") {
      offset2 = Math.ceil(offset2);
    } else if (direction === "down") {
      offset2 = Math.floor(offset2);
    }
    if (direction !== void 0 && !isNaN(offset2) && offset2 !== this._offsetEvent) {
      this._offsetEvent = offset2;
      if (scrollInBetween && this.scrollbarV() && this.virtualization() && this.externalPaging()) {
        const upRow = this.rows()[this.indexes().first - 1];
        if (!upRow && direction === "up") {
          this.page.emit(offset2 - 1);
        }
        const downRow = this.rows()[this.indexes().first + this.pageSize()];
        if (!downRow && direction === "down") {
          this.page.emit(offset2 + 1);
        }
      }
      this.page.emit(offset2);
    }
  }
  /**
   * Updates the rows in the view port
   */
  updateRows() {
    const {
      first,
      last
    } = this.indexes();
    const groupedRows = this.groupedRows();
    const rows = groupedRows ? groupedRows.slice(first, Math.min(last, groupedRows.length)) : this.rows().slice(first, Math.min(last, this.rowCount()));
    rows.length = last - first;
    return rows;
  }
  /**
   * Get the row height
   */
  getRowHeight(row) {
    const rowHeight = this.rowHeight();
    if (typeof rowHeight === "function") {
      return rowHeight(row);
    }
    return rowHeight;
  }
  /**
   * Updates the index of the rows in the viewport
   */
  computeIndexes() {
    let first = 0;
    let last = this.rowCount();
    if (this.scrollbarV()) {
      if (this.virtualization()) {
        const height = parseInt(this._bodyHeight(), 10);
        first = this.rowHeightsCache().getRowIndex(this.offsetY());
        last = this.rowHeightsCache().getRowIndex(height + this.offsetY()) + 1;
      }
    } else {
      if (!this.externalPaging()) {
        first = Math.max(this.offset() * this.pageSize(), 0);
      }
      last = Math.min(first + this.pageSize(), this.rowCount());
    }
    return {
      first,
      last
    };
  }
  /**
   * Refreshes the full Row Height cache.  Should be used
   * when the entire row array state has changed.
   */
  computeRowHeightsCache() {
    const cache = new RowHeightCache();
    if (!this.scrollbarV() || this.scrollbarV() && !this.virtualization()) {
      return cache;
    }
    if (this.rows().length) {
      cache.initCache({
        rows: this.rows(),
        // TODO: RowHeightCache does not support grouping
        rowHeight: this.rowHeight(),
        detailRowHeight: this.detailRowHeightFn(),
        externalVirtual: this.scrollbarV() && this.externalPaging(),
        indexOffset: this.externalPaging() ? this.offset() * this.pageSize() : 0,
        rowCount: this.rowCount(),
        rowExpansions: new Set(this.rowDetail() ? this.rowExpansions() : [])
      });
    }
    return cache;
  }
  /**
   * Toggle the Expansion of the row i.e. if the row is expanded then it will
   * collapse and vice versa.   Note that the expanded status is stored as
   * a part of the row object itself as we have to preserve the expanded row
   * status in case of sorting and filtering of the row set.
   */
  toggleRowExpansion(row) {
    const rowExpandedIdx = this.getExpandedIdx(row, this.rowExpansions());
    const expanded = rowExpandedIdx > -1;
    if (expanded) {
      this.rowExpansions.update((expansions) => {
        expansions.splice(rowExpandedIdx, 1);
        return [...expansions];
      });
    } else {
      this.rowExpansions.update((expansions) => [...expansions, row]);
    }
  }
  toggleGroupExpansion(row) {
    const groupExpandedIdx = this.getExpandedIdx(row, this.groupExpansions());
    const expanded = groupExpandedIdx > -1;
    if (expanded) {
      this.groupExpansions.update((expansions) => {
        expansions.splice(groupExpandedIdx, 1);
        return [...expansions];
      });
    } else {
      this.groupExpansions.update((expansions) => [...expansions, row]);
    }
  }
  /**
   * Expand/Collapse all the rows no matter what their state is.
   */
  toggleAllRows(expanded) {
    this.rowExpansions.set(expanded ? [...this.rows()] : []);
  }
  /**
   * Expand/Collapse all the groups no matter what their state is.
   */
  toggleAllGroups(expanded) {
    this.groupExpansions.set(expanded ? [...this.groupedRows()] : []);
  }
  /**
   * Returns if the row was expanded and set default row expansion when row expansion is empty
   */
  getRowExpanded(row) {
    return this.getExpandedIdx(row, this.rowExpansions()) > -1;
  }
  getGroupExpanded(group) {
    return this.getExpandedIdx(group, this.groupExpansions()) > -1;
  }
  getExpandedIdx(row, expanded) {
    if (!expanded?.length) {
      return -1;
    }
    const rowId = this.rowIdentity()(row);
    return expanded.findIndex((r) => {
      const id2 = this.rowIdentity()(r);
      return id2 === rowId;
    });
  }
  onTreeAction(row) {
    this.treeAction.emit({
      row
    });
  }
  dragOver(event, dropRow) {
    event.preventDefault();
    this.rowDragEvents().emit({
      event,
      srcElement: this._draggedRowElement,
      eventType: "dragover",
      dragRow: this._draggedRow,
      dropRow
    });
  }
  drag(event, dragRow, rowComponent) {
    this._draggedRow = dragRow;
    this._draggedRowElement = rowComponent._element;
    this.rowDragEvents().emit({
      event,
      srcElement: this._draggedRowElement,
      eventType: "dragstart",
      dragRow
    });
  }
  drop(event, dropRow, rowComponent) {
    event.preventDefault();
    this.rowDragEvents().emit({
      event,
      srcElement: this._draggedRowElement,
      targetElement: rowComponent._element,
      eventType: "drop",
      dragRow: this._draggedRow,
      dropRow
    });
  }
  dragEnter(event, dropRow, rowComponent) {
    event.preventDefault();
    this.rowDragEvents().emit({
      event,
      srcElement: this._draggedRowElement,
      targetElement: rowComponent._element,
      eventType: "dragenter",
      dragRow: this._draggedRow,
      dropRow
    });
  }
  dragLeave(event, dropRow, rowComponent) {
    event.preventDefault();
    this.rowDragEvents().emit({
      event,
      srcElement: this._draggedRowElement,
      targetElement: rowComponent._element,
      eventType: "dragleave",
      dragRow: this._draggedRow,
      dropRow
    });
  }
  dragEnd(event, dragRow) {
    event.preventDefault();
    this.rowDragEvents().emit({
      event,
      srcElement: this._draggedRowElement,
      eventType: "dragend",
      dragRow
    });
    this._draggedRow = void 0;
    this._draggedRowElement = void 0;
  }
  selectRow(event, index, row) {
    if (!this.selectEnabled) {
      return;
    }
    const chkbox = this.selectionType() === "checkbox";
    const multi = this.selectionType() === "multi";
    const multiClick = this.selectionType() === "multiClick";
    let selected = [];
    if (multi || chkbox || multiClick) {
      if (event.shiftKey) {
        selected = selectRowsBetween([], this.rows(), index, this.prevIndex);
      } else if (event.key === "a" && (event.ctrlKey || event.metaKey)) {
        selected = this.rows().filter((rowItem) => !!rowItem);
      } else if (event.ctrlKey || event.metaKey || multiClick || chkbox) {
        selected = selectRows([...this.selected()], row, this.getRowSelectedIdx.bind(this));
      } else {
        selected = selectRows([], row, this.getRowSelectedIdx.bind(this));
      }
    } else {
      selected = selectRows([], row, this.getRowSelectedIdx.bind(this));
    }
    const selectCheck = this.selectCheck();
    if (typeof selectCheck === "function") {
      selected = selected.filter(selectCheck.bind(this));
    }
    if (typeof this.disableRowCheck() === "function") {
      selected = selected.filter((rowData) => !this.disableRowCheck()(rowData));
    }
    this.selected.set(selected);
    this.prevIndex = index;
  }
  onActivate(modelObject, index) {
    const {
      type,
      event,
      row
    } = modelObject;
    const chkbox = this.selectionType() === "checkbox";
    const select = !chkbox && (type === "click" || type === "dblclick") || chkbox && type === "checkbox";
    if (select) {
      this.selectRow(event, index, row);
    } else if (type === "keydown") {
      if (event.key === ENTER) {
        this.selectRow(event, index, row);
      } else if (event.key === "a" && (event.ctrlKey || event.metaKey)) {
        this.selectRow(event, 0, row);
      } else {
        this.onKeyboardFocus(modelObject);
      }
    }
    this.activate.emit(modelObject);
  }
  groupSelectedChange(selected, group) {
    const selectedSet = new Set(this.selected());
    if (selected) {
      group.value.forEach((row) => selectedSet.add(row));
    } else {
      group.value.forEach((row) => selectedSet.delete(row));
    }
    this.selected.set(Array.from(selectedSet));
  }
  onKeyboardFocus(modelObject) {
    const {
      key
    } = modelObject.event;
    const shouldFocus = key === ARROW_UP || key === ARROW_DOWN || key === ARROW_RIGHT || key === ARROW_LEFT;
    if (shouldFocus) {
      const isCellSelection = this.selectionType() === "cell";
      const disableRowCheck = this.disableRowCheck();
      if (typeof disableRowCheck === "function") {
        const isRowDisabled = disableRowCheck(modelObject.row);
        if (isRowDisabled) {
          return;
        }
      }
      if (!modelObject.cellElement || !isCellSelection) {
        this.focusRow(modelObject.rowElement, key);
      } else if (isCellSelection && modelObject.cellIndex !== void 0) {
        this.focusCell(modelObject.cellElement, modelObject.rowElement, key, modelObject.cellIndex);
      }
    }
  }
  focusRow(rowElement, key) {
    const nextRowElement = this.getPrevNextRow(rowElement, key);
    if (nextRowElement) {
      nextRowElement.focus();
    }
  }
  getPrevNextRow(rowElement, key) {
    const parentElement = rowElement.parentElement;
    if (parentElement) {
      let focusElement = null;
      if (key === ARROW_UP) {
        focusElement = parentElement.previousElementSibling;
      } else if (key === ARROW_DOWN) {
        focusElement = parentElement.nextElementSibling;
      }
      if (focusElement?.children.length) {
        return focusElement.children[0];
      }
    }
  }
  focusCell(cellElement, rowElement, key, cellIndex) {
    let nextCellElement = null;
    if (key === ARROW_LEFT) {
      nextCellElement = cellElement.previousElementSibling;
    } else if (key === ARROW_RIGHT) {
      nextCellElement = cellElement.nextElementSibling;
    } else if (key === ARROW_UP || key === ARROW_DOWN) {
      const nextRowElement = this.getPrevNextRow(rowElement, key);
      if (nextRowElement) {
        const children = nextRowElement.getElementsByClassName("datatable-body-cell");
        if (children.length) {
          nextCellElement = children[cellIndex];
        }
      }
    }
    if (nextCellElement && "focus" in nextCellElement && typeof nextCellElement.focus === "function") {
      nextCellElement.focus();
    }
  }
  getRowSelected(row) {
    return this.getRowSelectedIdx(row, this.selected()) > -1;
  }
  getRowSelectedIdx(row, selected) {
    if (!selected?.length) {
      return -1;
    }
    const rowId = this.rowIdentity()(row);
    return selected.findIndex((r) => {
      const id2 = this.rowIdentity()(r);
      return id2 === rowId;
    });
  }
  isGroup(row) {
    return !!this.groupedRows();
  }
  isRow(row) {
    return !this.groupedRows();
  }
  static {
    this.\u0275fac = function DataTableBodyComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableBodyComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableBodyComponent,
      selectors: [["datatable-body"]],
      viewQuery: function DataTableBodyComponent_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuery(ScrollerComponent, 5);
        }
        if (rf & 2) {
          let _t;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.scroller = _t.first);
        }
      },
      hostAttrs: [1, "datatable-body"],
      hostVars: 4,
      hostBindings: function DataTableBodyComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275styleProp("height", ctx._bodyHeight())("width", ctx._bodyWidth());
        }
      },
      inputs: {
        rowDefTemplate: [1, "rowDefTemplate"],
        scrollbarV: [1, "scrollbarV"],
        scrollbarH: [1, "scrollbarH"],
        loadingIndicator: [1, "loadingIndicator"],
        ghostLoadingIndicator: [1, "ghostLoadingIndicator"],
        externalPaging: [1, "externalPaging"],
        rowHeight: [1, "rowHeight"],
        offsetX: [1, "offsetX"],
        selectionType: [1, "selectionType"],
        selected: [1, "selected"],
        rowIdentity: [1, "rowIdentity"],
        rowDetail: [1, "rowDetail"],
        groupHeader: [1, "groupHeader"],
        selectCheck: [1, "selectCheck"],
        displayCheck: [1, "displayCheck"],
        trackByProp: [1, "trackByProp"],
        rowClass: [1, "rowClass"],
        groupedRows: [1, "groupedRows"],
        groupExpansionDefault: "groupExpansionDefault",
        innerWidth: [1, "innerWidth"],
        virtualization: [1, "virtualization"],
        summaryRow: [1, "summaryRow"],
        summaryPosition: [1, "summaryPosition"],
        summaryHeight: [1, "summaryHeight"],
        rowDraggable: [1, "rowDraggable"],
        rowDragEvents: [1, "rowDragEvents"],
        disableRowCheck: [1, "disableRowCheck"],
        ariaGroupHeaderCheckboxMessage: [1, "ariaGroupHeaderCheckboxMessage"],
        pageSize: [1, "pageSize"],
        rows: [1, "rows"],
        columns: [1, "columns"],
        offset: [1, "offset"],
        rowCount: [1, "rowCount"],
        bodyHeight: [1, "bodyHeight"],
        verticalScrollVisible: [1, "verticalScrollVisible"],
        ariaRowCheckboxMessage: [1, "ariaRowCheckboxMessage"],
        cssClasses: [1, "cssClasses"]
      },
      outputs: {
        offsetX: "offsetXChange",
        selected: "selectedChange",
        scroll: "scroll",
        page: "page",
        activate: "activate",
        rowContextmenu: "rowContextmenu",
        treeAction: "treeAction"
      },
      features: [\u0275\u0275NgOnChangesFeature],
      ngContentSelectors: _c6,
      decls: 10,
      vars: 10,
      consts: [["bodyRow", ""], ["rowElement", ""], [1, "custom-loading-indicator-wrapper"], [1, "ghost-overlay", 3, "columns", "pageSize", "rowHeight", "ghostBodyHeight"], [3, "scrollbarV", "scrollbarH", "scrollHeight", "width"], [1, "custom-loading-content"], [3, "scroll", "scrollbarV", "scrollbarH", "scrollHeight", "scrollWidth"], [3, "rowHeight", "innerWidth", "rows", "columns"], ["ngx-datatable-body-row", ""], [3, "rowContextmenu", "innerWidth", "rowDetail", "detailRowHeightFn", "row", "disabled", "expanded", "rowIndex", "ariaGroupHeaderCheckboxMessage"], [3, "treeAction", "activate", "drop", "dragover", "dragenter", "dragleave", "dragstart", "dragend", "disabled", "isSelected", "columns", "rowHeight", "row", "group", "rowIndex", "expanded", "rowClass", "displayCheck", "treeStatus", "draggable", "ariaRowCheckboxMessage", "cssClasses"], [3, "columns", "pageSize", "rowHeight"], [3, "group", "innerWidth", "width", "groupHeader", "groupHeaderRowHeight", "disabled", "expanded", "rowIndex", "selected", "ariaGroupHeaderCheckboxMessage"], [4, "rowDefInternal", "rowDefInternalDisabled"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [3, "groupSelectedChange", "group", "innerWidth", "groupHeader", "groupHeaderRowHeight", "disabled", "expanded", "rowIndex", "selected", "ariaGroupHeaderCheckboxMessage"], [3, "scroll", "scrollbarV", "scrollbarH", "scrollHeight"]],
      template: function DataTableBodyComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef(_c5);
          \u0275\u0275conditionalCreate(0, DataTableBodyComponent_Conditional_0_Template, 3, 0, "div", 2);
          \u0275\u0275declareLet(1)(2)(3)(4)(5)(6);
          \u0275\u0275conditionalCreate(7, DataTableBodyComponent_Conditional_7_Template, 1, 4, "ghost-loader", 3);
          \u0275\u0275conditionalCreate(8, DataTableBodyComponent_Conditional_8_Template, 8, 10);
          \u0275\u0275conditionalCreate(9, DataTableBodyComponent_Conditional_9_Template, 2, 5, "datatable-scroller", 4);
        }
        if (rf & 2) {
          \u0275\u0275conditional(ctx.loadingIndicator() ? 0 : -1);
          \u0275\u0275advance();
          const scrollbarV_r30 = \u0275\u0275storeLet(ctx.scrollbarV());
          \u0275\u0275advance();
          \u0275\u0275storeLet(ctx.columns());
          \u0275\u0275advance();
          \u0275\u0275storeLet(ctx.columnGroupWidths());
          \u0275\u0275advance();
          \u0275\u0275storeLet(ctx._bodyHeight());
          \u0275\u0275advance();
          const rows_r31 = \u0275\u0275storeLet(ctx.rows());
          \u0275\u0275advance();
          const rowCount_r32 = \u0275\u0275storeLet(ctx.rowCount());
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.ghostLoadingIndicator() && (!rowCount_r32 || !ctx.virtualization() || !scrollbarV_r30) ? 7 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(rows_r31.length ? 8 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(!(rows_r31 == null ? null : rows_r31.length) && !ctx.loadingIndicator() && !ctx.ghostLoadingIndicator() ? 9 : -1);
        }
      },
      dependencies: [DataTableGhostLoaderComponent, ScrollerComponent, DataTableSummaryRowComponent, DataTableRowWrapperComponent, DatatableRowDefInternalDirective, DataTableBodyRowComponent, NgTemplateOutlet, DatatableBodyRowDirective, DataTableGroupWrapperComponent],
      styles: ["[_nghost-%COMP%]{position:relative;z-index:10;display:block;overflow:hidden}ngx-datatable.scroll-horz   [_nghost-%COMP%]{overflow-x:auto;-webkit-overflow-scrolling:touch}datatable-scroller[_ngcontent-%COMP%]{display:block}ngx-datatable.fixed-row[_nghost-%COMP%]   datatable-scroller[_ngcontent-%COMP%], ngx-datatable.fixed-row   [_nghost-%COMP%]   datatable-scroller[_ngcontent-%COMP%]{white-space:nowrap}ngx-datatable.scroll-vertical   [_nghost-%COMP%]{overflow-y:auto}[hidden][_ngcontent-%COMP%]{display:none!important}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableBodyComponent, [{
    type: Component,
    args: [{
      selector: "datatable-body",
      imports: [DataTableGhostLoaderComponent, ScrollerComponent, DataTableSummaryRowComponent, DataTableRowWrapperComponent, DatatableRowDefInternalDirective, DataTableBodyRowComponent, NgTemplateOutlet, DatatableBodyRowDirective, DataTableGroupWrapperComponent],
      template: `
    @if (loadingIndicator()) {
      <div class="custom-loading-indicator-wrapper">
        <div class="custom-loading-content">
          <ng-content select="[loading-indicator]" />
        </div>
      </div>
    }
    @let scrollbarV = this.scrollbarV();
    @let columns = this.columns();
    @let columnGroupWidths = this.columnGroupWidths();
    @let bodyHeight = this._bodyHeight();
    @let rows = this.rows();
    @let rowCount = this.rowCount();
    @if (ghostLoadingIndicator() && (!rowCount || !virtualization() || !scrollbarV)) {
      <ghost-loader
        class="ghost-overlay"
        [columns]="columns"
        [pageSize]="pageSize()"
        [rowHeight]="rowHeight()"
        [ghostBodyHeight]="bodyHeight"
      />
    }
    @if (rows.length) {
      <datatable-scroller
        [scrollbarV]="scrollbarV"
        [scrollbarH]="scrollbarH()"
        [scrollHeight]="scrollHeight()"
        [scrollWidth]="columnGroupWidths?.total"
        [class.horizontal-overflow]="innerWidth() < (columnGroupWidths?.total ?? 0)"
        (scroll)="onBodyScroll($event)"
      >
        @if (summaryRow() && summaryPosition() === 'top') {
          <datatable-summary-row
            [rowHeight]="summaryHeight()"
            [innerWidth]="innerWidth()"
            [rows]="rows"
            [columns]="columns"
          />
        }
        <ng-template
          #bodyRow
          let-row="row"
          let-index="index"
          let-indexInGroup="indexInGroup"
          let-groupedRows="groupedRows"
          let-disabled="disabled"
          ngx-datatable-body-row
        >
          <datatable-row-wrapper
            [attr.hidden]="
              ghostLoadingIndicator() && (!rowCount || !virtualization() || !scrollbarV)
                ? true
                : null
            "
            [innerWidth]="innerWidth()"
            [rowDetail]="rowDetail()"
            [detailRowHeightFn]="detailRowHeightFn()"
            [row]="row"
            [disabled]="disabled"
            [expanded]="getRowExpanded(row)"
            [rowIndex]="indexes().first + index"
            [ariaGroupHeaderCheckboxMessage]="ariaGroupHeaderCheckboxMessage()"
            (rowContextmenu)="rowContextmenu.emit($event)"
          >
            <datatable-body-row
              #rowElement
              [disabled]="disabled"
              [isSelected]="getRowSelected(row)"
              [columns]="columns"
              [rowHeight]="getRowHeight(row)"
              [row]="row"
              [group]="groupedRows"
              [rowIndex]="{ index: index, indexInGroup: indexInGroup }"
              [expanded]="getRowExpanded(row)"
              [rowClass]="rowClass()"
              [displayCheck]="displayCheck()"
              [treeStatus]="row?.treeStatus"
              [draggable]="rowDraggable()"
              [ariaRowCheckboxMessage]="ariaRowCheckboxMessage()"
              [cssClasses]="cssClasses()"
              (treeAction)="onTreeAction(row)"
              (activate)="onActivate($event, index)"
              (drop)="drop($event, row, rowElement)"
              (dragover)="dragOver($event, row)"
              (dragenter)="dragEnter($event, row, rowElement)"
              (dragleave)="dragLeave($event, row, rowElement)"
              (dragstart)="drag($event, row, rowElement)"
              (dragend)="dragEnd($event, row)"
            />
          </datatable-row-wrapper>
        </ng-template>

        <div [style.transform]="renderOffset()">
          @for (group of rowsToRender(); track rowTrackingFn(i, group); let i = $index) {
            @if (!group && ghostLoadingIndicator()) {
              <ghost-loader [columns]="columns" [pageSize]="1" [rowHeight]="rowHeight()" />
            } @else if (group) {
              @let disableRowCheck = this.disableRowCheck();
              @let disabled = isRow(group) && disableRowCheck && disableRowCheck(group);
              @let rowDefTemplate = this.rowDefTemplate();
              @if (rowDefTemplate) {
                <ng-container
                  *rowDefInternal="
                    {
                      template: rowDefTemplate,
                      rowTemplate: bodyRow,
                      row: group,
                      index: i
                    };
                    disabled: disabled
                  "
                />
              } @else {
                @if (isRow(group)) {
                  <ng-container
                    [ngTemplateOutlet]="bodyRow"
                    [ngTemplateOutletContext]="{
                      row: group,
                      index: indexes().first + i,
                      disabled
                    }"
                  />
                }
              }

              @if (isGroup(group)) {
                <datatable-group-wrapper
                  [group]="group"
                  [attr.hidden]="
                    ghostLoadingIndicator() && (!rowCount || !virtualization() || !scrollbarV)
                      ? true
                      : null
                  "
                  [innerWidth]="innerWidth()"
                  [style.width]="groupedRows() ? columnGroupWidths.total : undefined"
                  [groupHeader]="groupHeader()"
                  [groupHeaderRowHeight]="getGroupHeaderRowHeight(group, i)"
                  [disabled]="disabled"
                  [expanded]="getGroupExpanded(group)"
                  [rowIndex]="indexes().first + i"
                  [selected]="selected()"
                  [ariaGroupHeaderCheckboxMessage]="ariaGroupHeaderCheckboxMessage()"
                  (groupSelectedChange)="groupSelectedChange($event, group)"
                >
                  @for (row of group.value; track rowTrackingFn($index, row)) {
                    @let disabled = disableRowCheck && disableRowCheck(row);
                    <ng-container
                      [ngTemplateOutlet]="bodyRow"
                      [ngTemplateOutletContext]="{
                        row,
                        groupedRows: group?.value,
                        index: indexes().first + i,
                        indexInGroup: $index,
                        disabled
                      }"
                    />
                  }
                </datatable-group-wrapper>
              }
            }
          }
        </div>
      </datatable-scroller>
      @if (summaryRow() && summaryPosition() === 'bottom') {
        <datatable-summary-row
          [rowHeight]="summaryHeight()"
          [innerWidth]="innerWidth()"
          [rows]="rows"
          [columns]="columns"
        />
      }
    }
    @if (!rows?.length && !loadingIndicator() && !ghostLoadingIndicator()) {
      <datatable-scroller
        [scrollbarV]="scrollbarV"
        [scrollbarH]="scrollbarH()"
        [scrollHeight]="scrollHeight()"
        [style.width]="scrollbarH() ? columnGroupWidths?.total + 'px' : '100%'"
        (scroll)="onBodyScroll($event)"
      >
        <ng-content select="[empty-content]" />
      </datatable-scroller>
    }
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "datatable-body",
        "[style.height]": "_bodyHeight()",
        "[style.width]": "_bodyWidth()"
      },
      styles: [":host{position:relative;z-index:10;display:block;overflow:hidden}:host-context(ngx-datatable.scroll-horz) :host{overflow-x:auto;-webkit-overflow-scrolling:touch}datatable-scroller{display:block}:host-context(ngx-datatable.fixed-row) datatable-scroller{white-space:nowrap}:host-context(ngx-datatable.scroll-vertical) :host{overflow-y:auto}[hidden]{display:none!important}\n"]
    }]
  }], () => [], {
    rowDefTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDefTemplate",
        required: false
      }]
    }],
    scrollbarV: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarV",
        required: false
      }]
    }],
    scrollbarH: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarH",
        required: false
      }]
    }],
    loadingIndicator: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "loadingIndicator",
        required: false
      }]
    }],
    ghostLoadingIndicator: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ghostLoadingIndicator",
        required: false
      }]
    }],
    externalPaging: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "externalPaging",
        required: false
      }]
    }],
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: true
      }]
    }],
    offsetX: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "offsetX",
        required: true
      }]
    }, {
      type: Output,
      args: ["offsetXChange"]
    }],
    selectionType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectionType",
        required: false
      }]
    }],
    selected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selected",
        required: false
      }]
    }, {
      type: Output,
      args: ["selectedChange"]
    }],
    rowIdentity: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIdentity",
        required: true
      }]
    }],
    rowDetail: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDetail",
        required: false
      }]
    }],
    groupHeader: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupHeader",
        required: false
      }]
    }],
    selectCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectCheck",
        required: false
      }]
    }],
    displayCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "displayCheck",
        required: false
      }]
    }],
    trackByProp: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "trackByProp",
        required: false
      }]
    }],
    rowClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowClass",
        required: false
      }]
    }],
    groupedRows: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupedRows",
        required: false
      }]
    }],
    groupExpansionDefault: [{
      type: Input
    }],
    innerWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "innerWidth",
        required: true
      }]
    }],
    virtualization: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "virtualization",
        required: false
      }]
    }],
    summaryRow: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryRow",
        required: false
      }]
    }],
    summaryPosition: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryPosition",
        required: true
      }]
    }],
    summaryHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryHeight",
        required: true
      }]
    }],
    rowDraggable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDraggable",
        required: false
      }]
    }],
    rowDragEvents: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDragEvents",
        required: true
      }]
    }],
    disableRowCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disableRowCheck",
        required: false
      }]
    }],
    ariaGroupHeaderCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaGroupHeaderCheckboxMessage",
        required: true
      }]
    }],
    pageSize: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pageSize",
        required: true
      }]
    }],
    rows: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rows",
        required: true
      }]
    }],
    columns: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "columns",
        required: true
      }]
    }],
    offset: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "offset",
        required: false
      }]
    }],
    rowCount: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowCount",
        required: false
      }]
    }],
    bodyHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "bodyHeight",
        required: false
      }]
    }],
    verticalScrollVisible: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "verticalScrollVisible",
        required: false
      }]
    }],
    ariaRowCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaRowCheckboxMessage",
        required: true
      }]
    }],
    cssClasses: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "cssClasses",
        required: true
      }]
    }],
    scroll: [{
      type: Output,
      args: ["scroll"]
    }],
    page: [{
      type: Output,
      args: ["page"]
    }],
    activate: [{
      type: Output,
      args: ["activate"]
    }],
    rowContextmenu: [{
      type: Output,
      args: ["rowContextmenu"]
    }],
    treeAction: [{
      type: Output,
      args: ["treeAction"]
    }],
    scroller: [{
      type: ViewChild,
      args: [ScrollerComponent]
    }]
  });
})();
var ProgressBarComponent = class _ProgressBarComponent {
  static {
    this.\u0275fac = function ProgressBarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProgressBarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _ProgressBarComponent,
      selectors: [["datatable-progress"]],
      decls: 3,
      vars: 0,
      consts: [["role", "progressbar", 1, "progress-linear"], [1, "container"], [1, "bar"]],
      template: function ProgressBarComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1);
          \u0275\u0275domElement(2, "div", 2);
          \u0275\u0275domElementEnd()();
        }
      },
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProgressBarComponent, [{
    type: Component,
    args: [{
      selector: "datatable-progress",
      template: `
    <div class="progress-linear" role="progressbar">
      <div class="container">
        <div class="bar"></div>
      </div>
    </div>
  `,
      changeDetection: ChangeDetectionStrategy.OnPush
    }]
  }], null, null);
})();
var DatatablePagerComponent = class _DatatablePagerComponent {
  constructor() {
    this.datatable = inject(DATATABLE_COMPONENT_TOKEN);
    this.page = computed(() => this.datatable._footerComponent().curPage(), ...ngDevMode ? [{
      debugName: "page"
    }] : []);
    this.pageSize = computed(() => this.datatable._footerComponent().pageSize(), ...ngDevMode ? [{
      debugName: "pageSize"
    }] : []);
    this.count = computed(() => this.datatable._footerComponent().groupCount() ?? this.datatable._footerComponent().rowCount(), ...ngDevMode ? [{
      debugName: "count"
    }] : []);
    this.pagerNextIcon = computed(() => this.datatable._footerComponent().pagerNextIcon(), ...ngDevMode ? [{
      debugName: "pagerNextIcon"
    }] : []);
    this.pagerRightArrowIcon = computed(() => this.datatable._footerComponent().pagerRightArrowIcon(), ...ngDevMode ? [{
      debugName: "pagerRightArrowIcon"
    }] : []);
    this.pagerLeftArrowIcon = computed(() => this.datatable._footerComponent().pagerLeftArrowIcon(), ...ngDevMode ? [{
      debugName: "pagerLeftArrowIcon"
    }] : []);
    this.pagerPreviousIcon = computed(() => this.datatable._footerComponent().pagerPreviousIcon(), ...ngDevMode ? [{
      debugName: "pagerPreviousIcon"
    }] : []);
    this.totalPages = computed(() => {
      return Math.max((this.pageSize() < 1 ? 1 : Math.ceil(this.count() / this.pageSize())) || 0, 1);
    }, ...ngDevMode ? [{
      debugName: "totalPages"
    }] : []);
    this.pages = computed(() => {
      const pages = [];
      let startPage = 1;
      let endPage = this.totalPages();
      const maxSize = 5;
      const isMaxSized = maxSize < this.totalPages();
      const page = this.page();
      if (isMaxSized) {
        startPage = page - Math.floor(maxSize / 2);
        endPage = page + Math.floor(maxSize / 2);
        if (startPage < 1) {
          startPage = 1;
          endPage = Math.min(startPage + maxSize - 1, this.totalPages());
        } else if (endPage > this.totalPages()) {
          startPage = Math.max(this.totalPages() - maxSize + 1, 1);
          endPage = this.totalPages();
        }
      }
      for (let num = startPage; num <= endPage; num++) {
        pages.push({
          number: num,
          text: num.toString()
        });
      }
      return pages;
    }, ...ngDevMode ? [{
      debugName: "pages"
    }] : []);
    this.canPrevious = computed(() => this.page() > 1, ...ngDevMode ? [{
      debugName: "canPrevious"
    }] : []);
    this.canNext = computed(() => this.page() < this.totalPages(), ...ngDevMode ? [{
      debugName: "canNext"
    }] : []);
  }
  get messages() {
    return this.datatable?.messages() ?? {};
  }
  prevPage() {
    this.selectPage(this.page() - 1);
  }
  nextPage() {
    this.selectPage(this.page() + 1);
  }
  selectPage(page) {
    if (page > 0 && page <= this.totalPages() && page !== this.page()) {
      this.datatable._footerComponent().page.emit({
        page
      });
    }
  }
  static {
    this.\u0275fac = function DatatablePagerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatablePagerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DatatablePagerComponent,
      selectors: [["ngx-datatable-pager"]],
      hostAttrs: [1, "datatable-pager"],
      decls: 15,
      vars: 16,
      consts: [[1, "pager"], ["type", "button", 1, "page-button", 3, "click", "disabled"], [1, "pages"], ["type", "button", 1, "page-button", 3, "click"]],
      template: function DatatablePagerComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275domElementStart(0, "ul", 0)(1, "li")(2, "button", 1);
          \u0275\u0275domListener("click", function DatatablePagerComponent_Template_button_click_2_listener() {
            return ctx.selectPage(1);
          });
          \u0275\u0275domElement(3, "i");
          \u0275\u0275domElementEnd()();
          \u0275\u0275domElementStart(4, "li")(5, "button", 1);
          \u0275\u0275domListener("click", function DatatablePagerComponent_Template_button_click_5_listener() {
            return ctx.prevPage();
          });
          \u0275\u0275domElement(6, "i");
          \u0275\u0275domElementEnd()();
          \u0275\u0275repeaterCreate(7, DatatablePagerComponent_For_8_Template, 3, 4, "li", 2, _forTrack2);
          \u0275\u0275domElementStart(9, "li")(10, "button", 1);
          \u0275\u0275domListener("click", function DatatablePagerComponent_Template_button_click_10_listener() {
            return ctx.nextPage();
          });
          \u0275\u0275domElement(11, "i");
          \u0275\u0275domElementEnd()();
          \u0275\u0275domElementStart(12, "li")(13, "button", 1);
          \u0275\u0275domListener("click", function DatatablePagerComponent_Template_button_click_13_listener() {
            return ctx.selectPage(ctx.totalPages());
          });
          \u0275\u0275domElement(14, "i");
          \u0275\u0275domElementEnd()()();
        }
        if (rf & 2) {
          \u0275\u0275advance(2);
          \u0275\u0275domProperty("disabled", !ctx.canPrevious());
          \u0275\u0275attribute("aria-label", ctx.messages.ariaFirstPageMessage ?? "go to first page");
          \u0275\u0275advance();
          \u0275\u0275classMap(ctx.pagerPreviousIcon() ?? "datatable-icon-prev");
          \u0275\u0275advance(2);
          \u0275\u0275domProperty("disabled", !ctx.canPrevious());
          \u0275\u0275attribute("aria-label", ctx.messages.ariaPreviousPageMessage ?? "go to previous page");
          \u0275\u0275advance();
          \u0275\u0275classMap(ctx.pagerLeftArrowIcon() ?? "datatable-icon-left");
          \u0275\u0275advance();
          \u0275\u0275repeater(ctx.pages());
          \u0275\u0275advance(3);
          \u0275\u0275domProperty("disabled", !ctx.canNext());
          \u0275\u0275attribute("aria-label", ctx.messages.ariaNextPageMessage ?? "go to next page");
          \u0275\u0275advance();
          \u0275\u0275classMap(ctx.pagerRightArrowIcon() ?? "datatable-icon-right");
          \u0275\u0275advance(2);
          \u0275\u0275domProperty("disabled", !ctx.canNext());
          \u0275\u0275attribute("aria-label", ctx.messages.ariaLastPageMessage ?? "go to last page");
          \u0275\u0275advance();
          \u0275\u0275classMap(ctx.pagerNextIcon() ?? "datatable-icon-skip");
        }
      },
      styles: ["datatable-footer   .selected-count[_nghost-%COMP%]   .datatable-pager[_ngcontent-%COMP%], datatable-footer   .selected-count   [_nghost-%COMP%]   .datatable-pager[_ngcontent-%COMP%]{flex:1 1 60%}[_nghost-%COMP%]{flex:1 1 80%;text-align:end}.pager[_ngcontent-%COMP%], .pager[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{padding:0;margin:0;display:inline-block;list-style:none}.page-button[_ngcontent-%COMP%]{cursor:pointer;display:inline-block}.page-button[_ngcontent-%COMP%]:disabled{cursor:not-allowed}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatablePagerComponent, [{
    type: Component,
    args: [{
      selector: "ngx-datatable-pager",
      template: `
    <ul class="pager">
      <li>
        <button
          type="button"
          class="page-button"
          [disabled]="!canPrevious()"
          [attr.aria-label]="messages.ariaFirstPageMessage ?? 'go to first page'"
          (click)="selectPage(1)"
        >
          <i [class]="pagerPreviousIcon() ?? 'datatable-icon-prev'"></i>
        </button>
      </li>
      <li>
        <button
          type="button"
          class="page-button"
          [disabled]="!canPrevious()"
          [attr.aria-label]="messages.ariaPreviousPageMessage ?? 'go to previous page'"
          (click)="prevPage()"
        >
          <i [class]="pagerLeftArrowIcon() ?? 'datatable-icon-left'"></i>
        </button>
      </li>
      @for (pg of pages(); track pg.number) {
        <li class="pages">
          <button
            type="button"
            class="page-button"
            [class.active]="pg.number === page()"
            [attr.aria-label]="(messages.ariaPageNMessage ?? 'page') + ' ' + pg.number"
            (click)="selectPage(pg.number)"
          >
            {{ pg.text }}
          </button>
        </li>
      }
      <li>
        <button
          type="button"
          class="page-button"
          [disabled]="!canNext()"
          [attr.aria-label]="messages.ariaNextPageMessage ?? 'go to next page'"
          (click)="nextPage()"
        >
          <i [class]="pagerRightArrowIcon() ?? 'datatable-icon-right'"></i>
        </button>
      </li>
      <li>
        <button
          type="button"
          class="page-button"
          [disabled]="!canNext()"
          [attr.aria-label]="messages.ariaLastPageMessage ?? 'go to last page'"
          (click)="selectPage(totalPages())"
        >
          <i [class]="pagerNextIcon() ?? 'datatable-icon-skip'"></i>
        </button>
      </li>
    </ul>
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "datatable-pager"
      },
      styles: [":host-context(datatable-footer .selected-count) .datatable-pager{flex:1 1 60%}:host{flex:1 1 80%;text-align:end}.pager,.pager li{padding:0;margin:0;display:inline-block;list-style:none}.page-button{cursor:pointer;display:inline-block}.page-button:disabled{cursor:not-allowed}\n"]
    }]
  }], null, null);
})();
var DataTableFooterComponent = class _DataTableFooterComponent {
  constructor() {
    this.footerHeight = input.required(...ngDevMode ? [{
      debugName: "footerHeight"
    }] : []);
    this.rowCount = input.required(...ngDevMode ? [{
      debugName: "rowCount"
    }] : []);
    this.groupCount = input.required(...ngDevMode ? [{
      debugName: "groupCount"
    }] : []);
    this.pageSize = input.required(...ngDevMode ? [{
      debugName: "pageSize"
    }] : []);
    this.offset = input.required(...ngDevMode ? [{
      debugName: "offset"
    }] : []);
    this.pagerLeftArrowIcon = input(...ngDevMode ? [void 0, {
      debugName: "pagerLeftArrowIcon"
    }] : []);
    this.pagerRightArrowIcon = input(...ngDevMode ? [void 0, {
      debugName: "pagerRightArrowIcon"
    }] : []);
    this.pagerPreviousIcon = input(...ngDevMode ? [void 0, {
      debugName: "pagerPreviousIcon"
    }] : []);
    this.pagerNextIcon = input(...ngDevMode ? [void 0, {
      debugName: "pagerNextIcon"
    }] : []);
    this.totalMessage = input.required(...ngDevMode ? [{
      debugName: "totalMessage"
    }] : []);
    this.footerTemplate = input(...ngDevMode ? [void 0, {
      debugName: "footerTemplate"
    }] : []);
    this.selectedCount = input(0, ...ngDevMode ? [{
      debugName: "selectedCount"
    }] : []);
    this.selectedMessage = input(void 0, ...ngDevMode ? [{
      debugName: "selectedMessage"
    }] : []);
    this.page = output();
    this.isVisible = computed(() => this.rowCount() / this.pageSize() > 1, ...ngDevMode ? [{
      debugName: "isVisible"
    }] : []);
    this.curPage = computed(() => this.offset() + 1, ...ngDevMode ? [{
      debugName: "curPage"
    }] : []);
    this.templateContext = computed(() => ({
      rowCount: this.rowCount(),
      pageSize: this.pageSize(),
      selectedCount: this.selectedCount(),
      curPage: this.curPage(),
      offset: this.offset()
    }), ...ngDevMode ? [{
      debugName: "templateContext"
    }] : []);
  }
  static {
    this.\u0275fac = function DataTableFooterComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableFooterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableFooterComponent,
      selectors: [["datatable-footer"]],
      hostAttrs: [1, "datatable-footer"],
      inputs: {
        footerHeight: [1, "footerHeight"],
        rowCount: [1, "rowCount"],
        groupCount: [1, "groupCount"],
        pageSize: [1, "pageSize"],
        offset: [1, "offset"],
        pagerLeftArrowIcon: [1, "pagerLeftArrowIcon"],
        pagerRightArrowIcon: [1, "pagerRightArrowIcon"],
        pagerPreviousIcon: [1, "pagerPreviousIcon"],
        pagerNextIcon: [1, "pagerNextIcon"],
        totalMessage: [1, "totalMessage"],
        footerTemplate: [1, "footerTemplate"],
        selectedCount: [1, "selectedCount"],
        selectedMessage: [1, "selectedMessage"]
      },
      outputs: {
        page: "page"
      },
      decls: 4,
      vars: 7,
      consts: [[1, "datatable-footer-inner", 3, "ngClass"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "page-count"]],
      template: function DataTableFooterComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275elementStart(0, "div", 0);
          \u0275\u0275declareLet(1);
          \u0275\u0275conditionalCreate(2, DataTableFooterComponent_Conditional_2_Template, 1, 2, null, 1)(3, DataTableFooterComponent_Conditional_3_Template, 4, 4);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          let tmp_2_0;
          \u0275\u0275styleProp("height", ctx.footerHeight(), "px");
          \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(5, _c11, ctx.selectedMessage()));
          \u0275\u0275advance();
          const footerTemplate_r3 = \u0275\u0275storeLet((tmp_2_0 = ctx.footerTemplate()) == null ? null : tmp_2_0.template());
          \u0275\u0275advance();
          \u0275\u0275conditional(footerTemplate_r3 ? 2 : 3);
        }
      },
      dependencies: [NgClass, NgTemplateOutlet, DatatablePagerComponent],
      styles: ["[_nghost-%COMP%]{display:block;inline-size:100%;overflow:auto}.datatable-footer-inner[_ngcontent-%COMP%]{display:flex;align-items:center;inline-size:100%}.page-count[_ngcontent-%COMP%]{flex:1 1 20%}.selected-count[_ngcontent-%COMP%]   .page-count[_ngcontent-%COMP%]{flex:1 1 40%}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableFooterComponent, [{
    type: Component,
    args: [{
      selector: "datatable-footer",
      imports: [NgClass, NgTemplateOutlet, DatatablePagerComponent],
      template: `
    <div
      class="datatable-footer-inner"
      [ngClass]="{ 'selected-count': selectedMessage() }"
      [style.height.px]="footerHeight()"
    >
      @let footerTemplate = this.footerTemplate()?.template();
      @if (footerTemplate) {
        <ng-template
          [ngTemplateOutlet]="footerTemplate"
          [ngTemplateOutletContext]="templateContext()"
        />
      } @else {
        <div class="page-count">
          @if (selectedMessage()) {
            <span> {{ selectedCount()?.toLocaleString() }} {{ selectedMessage() }} / </span>
          }
          {{ rowCount()?.toLocaleString() }} {{ totalMessage() }}
        </div>
        @if (isVisible()) {
          <ngx-datatable-pager />
        }
      }
    </div>
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "datatable-footer"
      },
      styles: [":host{display:block;inline-size:100%;overflow:auto}.datatable-footer-inner{display:flex;align-items:center;inline-size:100%}.page-count{flex:1 1 20%}.selected-count .page-count{flex:1 1 40%}\n"]
    }]
  }], null, {
    footerHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "footerHeight",
        required: true
      }]
    }],
    rowCount: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowCount",
        required: true
      }]
    }],
    groupCount: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupCount",
        required: true
      }]
    }],
    pageSize: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pageSize",
        required: true
      }]
    }],
    offset: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "offset",
        required: true
      }]
    }],
    pagerLeftArrowIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pagerLeftArrowIcon",
        required: false
      }]
    }],
    pagerRightArrowIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pagerRightArrowIcon",
        required: false
      }]
    }],
    pagerPreviousIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pagerPreviousIcon",
        required: false
      }]
    }],
    pagerNextIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pagerNextIcon",
        required: false
      }]
    }],
    totalMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "totalMessage",
        required: true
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
    selectedCount: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectedCount",
        required: false
      }]
    }],
    selectedMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectedMessage",
        required: false
      }]
    }],
    page: [{
      type: Output,
      args: ["page"]
    }]
  });
})();
var DataTableFooterTemplateDirective = class _DataTableFooterTemplateDirective {
  static ngTemplateContextGuard(directive, context) {
    return true;
  }
  static {
    this.\u0275fac = function DataTableFooterTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableFooterTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DataTableFooterTemplateDirective,
      selectors: [["", "ngx-datatable-footer-template", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableFooterTemplateDirective, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-footer-template]"
    }]
  }], null, null);
})();
var DatatableFooterDirective = class _DatatableFooterDirective {
  constructor() {
    this._templateInput = input(void 0, ...ngDevMode ? [{
      debugName: "_templateInput",
      alias: "template"
    }] : [{
      alias: "template"
    }]);
    this._templateQuery = contentChild(DataTableFooterTemplateDirective, ...ngDevMode ? [{
      debugName: "_templateQuery",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.template = computed(() => this._templateInput() ?? this._templateQuery(), ...ngDevMode ? [{
      debugName: "template"
    }] : []);
  }
  static {
    this.\u0275fac = function DatatableFooterDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableFooterDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableFooterDirective,
      selectors: [["ngx-datatable-footer"]],
      contentQueries: function DatatableFooterDirective_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx._templateQuery, DataTableFooterTemplateDirective, 5, TemplateRef);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance();
        }
      },
      inputs: {
        _templateInput: [1, "template", "_templateInput"]
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableFooterDirective, [{
    type: Directive,
    args: [{
      selector: "ngx-datatable-footer"
    }]
  }], null, {
    _templateInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "template",
        required: false
      }]
    }],
    _templateQuery: [{
      type: ContentChild,
      args: [forwardRef(() => DataTableFooterTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }]
  });
})();
var DatatableDraggableDirective = class _DatatableDraggableDirective {
  constructor() {
    this.document = inject(DOCUMENT);
    this.element = inject(ElementRef).nativeElement;
    this.dragModel = input(...ngDevMode ? [void 0, {
      debugName: "dragModel"
    }] : []);
    this.dragStartDelay = input(0, ...ngDevMode ? [{
      debugName: "dragStartDelay",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.enabled = input(true, ...ngDevMode ? [{
      debugName: "enabled",
      transform: booleanAttribute,
      alias: "datatableDraggable"
    }] : [{
      transform: booleanAttribute,
      alias: "datatableDraggable"
    }]);
    this.dragMove = output();
    this.dragEnd = output();
    this.dragStart = output();
    this.startX = signal(void 0, ...ngDevMode ? [{
      debugName: "startX"
    }] : []);
    this.startY = signal(void 0, ...ngDevMode ? [{
      debugName: "startY"
    }] : []);
    this.isLongPressing = computed(() => this.dragStartDelay() !== 0 && this.isDragging(), ...ngDevMode ? [{
      debugName: "isLongPressing"
    }] : []);
    this.isDragging = computed(() => this.startX() !== void 0, ...ngDevMode ? [{
      debugName: "isDragging"
    }] : []);
    this.mousemove = (event) => this.moving(event.clientX, event.clientY);
    this.touchmove = (event) => {
      const touchMove = this.findTouch(event);
      if (touchMove) {
        this.moving(touchMove.clientX, touchMove.clientY);
      }
    };
    this.ending = () => {
      const dragged = this.isDragging();
      this.document.removeEventListener("mousemove", this.mousemove);
      this.document.removeEventListener("touchmove", this.touchmove);
      this.document.removeEventListener("mouseup", this.ending);
      this.document.removeEventListener("touchend", this.ending);
      this.touchId = void 0;
      this.startX.set(void 0);
      this.startY.set(void 0);
      clearTimeout(this.timeoutId);
      if (dragged) {
        this.dragEnd.emit();
      }
    };
  }
  ngOnDestroy() {
    clearTimeout(this.timeoutId);
  }
  mousedown(event) {
    if (!this.enabled()) {
      return;
    }
    event.stopPropagation();
    event.preventDefault();
    this.document.addEventListener("mouseup", this.ending);
    this.delay(this.dragStartDelay()).then(() => {
      this.document.addEventListener("mousemove", this.mousemove);
      this.starting(event.clientX, event.clientY);
    });
  }
  touchstart(event) {
    if (!this.enabled()) {
      return;
    }
    event.stopPropagation();
    event.preventDefault();
    const touch = event.touches.item(0);
    this.touchId = touch.identifier;
    this.document.addEventListener("touchend", this.ending);
    this.delay(this.dragStartDelay()).then(() => {
      this.document.addEventListener("touchmove", this.touchmove);
      this.starting(touch.clientX, touch.clientY);
    });
  }
  starting(clientX, clientY) {
    this.startX.set(clientX);
    this.startY.set(clientY);
    this.dragStart.emit();
  }
  moving(clientX, clientY) {
    this.dragMove.emit({
      initialX: this.startX(),
      initialY: this.startY(),
      currentX: clientX,
      currentY: clientY
    });
  }
  findTouch(event) {
    return Array.from(event.touches).find((touch) => touch.identifier === this.touchId);
  }
  delay(ms) {
    return new Promise((resolve) => this.timeoutId = window.setTimeout(() => resolve(), ms));
  }
  static {
    this.\u0275fac = function DatatableDraggableDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableDraggableDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableDraggableDirective,
      selectors: [["", "datatableDraggable", ""]],
      hostVars: 6,
      hostBindings: function DatatableDraggableDirective_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("mousedown", function DatatableDraggableDirective_mousedown_HostBindingHandler($event) {
            return ctx.mousedown($event);
          })("touchstart", function DatatableDraggableDirective_touchstart_HostBindingHandler($event) {
            return ctx.touchstart($event);
          });
        }
        if (rf & 2) {
          \u0275\u0275classProp("draggable", ctx.enabled())("dragging", ctx.isDragging())("longpress", ctx.isLongPressing());
        }
      },
      inputs: {
        dragModel: [1, "dragModel"],
        dragStartDelay: [1, "dragStartDelay"],
        enabled: [1, "datatableDraggable", "enabled"]
      },
      outputs: {
        dragMove: "dragMove",
        dragEnd: "dragEnd",
        dragStart: "dragStart"
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableDraggableDirective, [{
    type: Directive,
    args: [{
      selector: "[datatableDraggable]",
      host: {
        "[class.draggable]": "enabled()",
        "[class.dragging]": "isDragging()",
        "[class.longpress]": "isLongPressing()",
        "(mousedown)": "mousedown($event)",
        "(touchstart)": "touchstart($event)"
      }
    }]
  }], null, {
    dragModel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dragModel",
        required: false
      }]
    }],
    dragStartDelay: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dragStartDelay",
        required: false
      }]
    }],
    enabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "datatableDraggable",
        required: false
      }]
    }],
    dragMove: [{
      type: Output,
      args: ["dragMove"]
    }],
    dragEnd: [{
      type: Output,
      args: ["dragEnd"]
    }],
    dragStart: [{
      type: Output,
      args: ["dragStart"]
    }]
  });
})();
var OrderableDirective = class _OrderableDirective {
  constructor() {
    this.document = inject(DOCUMENT);
    this.reorder = output();
    this.targetChanged = output();
    this.draggables = signal([], ...ngDevMode ? [{
      debugName: "draggables"
    }] : []);
    this.subscriptions = /* @__PURE__ */ new Map();
    this.differ = inject(KeyValueDiffers).find({}).create();
    this.subscribeToDraggable = (record) => {
      this.unsubscribeFromDraggable(record);
      const {
        key,
        currentValue
      } = record;
      if (!currentValue) {
        return;
      }
      const subs = this.subscriptions.get(key) ?? [];
      let currentEvent;
      subs.push(currentValue.dragStart.subscribe(() => this.onDragStart()), currentValue.dragMove.subscribe((e) => {
        currentEvent = e;
        this.onDragging(e, currentValue.dragModel(), currentValue.element);
      }), currentValue.dragEnd.subscribe(() => this.onDragEnd(currentEvent, currentValue.dragModel(), currentValue.element)));
      this.subscriptions.set(key, subs);
    };
    this.unsubscribeFromDraggable = (record) => {
      const {
        key,
        previousValue
      } = record;
      if (!previousValue) {
        return;
      }
      const subs = this.subscriptions.get(key);
      if (!subs) {
        return;
      }
      subs.forEach((sub) => sub.unsubscribe());
      this.subscriptions.delete(key);
    };
    effect(() => {
      const diffMap = this.draggables().reduce((acc, curr) => {
        acc[curr.dragModel().$$id] = curr;
        return acc;
      }, {});
      this.updateSubscriptions(diffMap);
    });
  }
  ngAfterContentInit() {
    this.draggablesQueryList.changes.pipe(startWith(this.draggablesQueryList)).subscribe(() => {
      this.draggables.set(this.draggablesQueryList.toArray());
    });
  }
  ngOnDestroy() {
    this.subscriptions.forEach((subList) => subList.forEach((sub) => sub.unsubscribe()));
  }
  updateSubscriptions(diffMap) {
    const differResult = this.differ.diff(diffMap);
    if (!differResult) {
      return;
    }
    differResult.forEachAddedItem((record) => this.subscribeToDraggable(record));
    differResult.forEachRemovedItem((record) => this.unsubscribeFromDraggable(record));
  }
  onDragStart() {
    const positions = {};
    this.draggables().forEach((draggable, idx) => {
      const elm = draggable.element;
      const left2 = parseInt(elm.offsetLeft.toString(), 10);
      positions[draggable.dragModel().$$id] = {
        left: left2,
        right: left2 + parseInt(elm.offsetWidth.toString(), 10),
        index: idx,
        element: elm
      };
    });
    this.positions = positions;
  }
  onDragging({
    currentX,
    currentY,
    initialX
  }, model2, element) {
    if (!this.positions) {
      return;
    }
    const prevPos = this.positions[model2.$$id];
    const target = this.isTarget(model2, currentX, currentY);
    if (target) {
      if (this.lastDraggingIndex !== target.index) {
        this.targetChanged.emit({
          prevIndex: this.lastDraggingIndex,
          newIndex: target.index,
          initialIndex: prevPos.index
        });
        this.lastDraggingIndex = target.index;
      }
    } else if (this.lastDraggingIndex !== prevPos.index) {
      this.targetChanged.emit({
        prevIndex: this.lastDraggingIndex,
        initialIndex: prevPos.index
      });
      this.lastDraggingIndex = prevPos.index;
    }
    requestAnimationFrame(() => element.style.left = `${currentX - initialX}px`);
  }
  onDragEnd({
    currentX,
    currentY
  }, model2, element) {
    if (!this.positions) {
      return;
    }
    const prevPos = this.positions[model2.$$id];
    const target = this.isTarget(model2, currentX, currentY);
    if (target) {
      this.reorder.emit({
        prevValue: prevPos.index,
        newValue: target.index,
        column: model2
      });
    }
    this.lastDraggingIndex = void 0;
    element.style.left = "auto";
  }
  isTarget(model2, clientX, clientY) {
    if (!this.positions) {
      return void 0;
    }
    const elementsAtPoint = this.document.elementsFromPoint(clientX, clientY);
    return Object.entries(this.positions).reduce((acc, [id2, pos], idx) => {
      if (!acc && model2.$$id !== id2 && elementsAtPoint.some((el) => el === pos.element)) {
        return {
          pos,
          index: idx
        };
      }
      return acc;
    }, void 0);
  }
  static {
    this.\u0275fac = function OrderableDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OrderableDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _OrderableDirective,
      selectors: [["", "orderable", ""]],
      contentQueries: function OrderableDirective_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuery(dirIndex, DatatableDraggableDirective, 5);
        }
        if (rf & 2) {
          let _t;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.draggablesQueryList = _t);
        }
      },
      outputs: {
        reorder: "reorder",
        targetChanged: "targetChanged"
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderableDirective, [{
    type: Directive,
    args: [{
      selector: "[orderable]"
    }]
  }], () => [], {
    reorder: [{
      type: Output,
      args: ["reorder"]
    }],
    targetChanged: [{
      type: Output,
      args: ["targetChanged"]
    }],
    draggablesQueryList: [{
      type: ContentChildren,
      args: [DatatableDraggableDirective, {
        descendants: true
      }]
    }]
  });
})();
var DataTableHeaderCellComponent = class _DataTableHeaderCellComponent {
  constructor() {
    this.sortType = input.required(...ngDevMode ? [{
      debugName: "sortType"
    }] : []);
    this.sortAscendingIcon = input(...ngDevMode ? [void 0, {
      debugName: "sortAscendingIcon"
    }] : []);
    this.sortDescendingIcon = input(...ngDevMode ? [void 0, {
      debugName: "sortDescendingIcon"
    }] : []);
    this.sortUnsetIcon = input(...ngDevMode ? [void 0, {
      debugName: "sortUnsetIcon"
    }] : []);
    this.isTarget = input(...ngDevMode ? [void 0, {
      debugName: "isTarget"
    }] : []);
    this.showResizeHandle = input(true, ...ngDevMode ? [{
      debugName: "showResizeHandle"
    }] : []);
    this.targetMarkerTemplate = input(...ngDevMode ? [void 0, {
      debugName: "targetMarkerTemplate"
    }] : []);
    this.targetMarkerContext = input(...ngDevMode ? [void 0, {
      debugName: "targetMarkerContext"
    }] : []);
    this.enableClearingSortState = input(false, ...ngDevMode ? [{
      debugName: "enableClearingSortState"
    }] : []);
    this.ariaHeaderCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaHeaderCheckboxMessage"
    }] : []);
    this.allRowsSelected = input(false, ...ngDevMode ? [{
      debugName: "allRowsSelected",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.selectionType = input(...ngDevMode ? [void 0, {
      debugName: "selectionType"
    }] : []);
    this.column = input.required(...ngDevMode ? [{
      debugName: "column"
    }] : []);
    this.sorts = input([], ...ngDevMode ? [{
      debugName: "sorts"
    }] : []);
    this.sort = output();
    this.select = output();
    this.columnContextmenu = output();
    this.resize = output();
    this.resizing = output();
    this.columnCssClasses = computed(() => {
      let cls = "datatable-header-cell";
      const column = this.column();
      if (column.sortable) {
        cls += " sortable";
      }
      if (this.showResizeHandle()) {
        cls += " resizeable";
      }
      if (column.headerClass) {
        if (typeof column.headerClass === "string") {
          cls += " " + column.headerClass;
        } else if (typeof column.headerClass === "function") {
          const res = column.headerClass({
            column
          });
          if (typeof res === "string") {
            cls += " " + res;
          } else if (typeof res === "object") {
            const keys = Object.keys(res);
            for (const k of keys) {
              if (res[k] === true) {
                cls += ` ${k}`;
              }
            }
          }
        }
      }
      const sortDir = this.sortDir();
      if (sortDir) {
        cls += ` sort-active sort-${sortDir}`;
      }
      return cls;
    }, ...ngDevMode ? [{
      debugName: "columnCssClasses"
    }] : []);
    this.name = computed(() => {
      return this.column().headerTemplate === void 0 ? this.column().name : void 0;
    }, ...ngDevMode ? [{
      debugName: "name"
    }] : []);
    this.isCheckboxable = computed(() => this.column().headerCheckboxable, ...ngDevMode ? [{
      debugName: "isCheckboxable"
    }] : []);
    this.sortClass = computed(() => {
      return this.calcSortClass(this.sortDir());
    }, ...ngDevMode ? [{
      debugName: "sortClass"
    }] : []);
    this.sortDir = computed(() => {
      return this.calcSortDir(this.sorts());
    }, ...ngDevMode ? [{
      debugName: "sortDir"
    }] : []);
    this.cellContext = computed(() => {
      return {
        column: this.column(),
        sortDir: this.sortDir(),
        sortFn: () => this.onSort(),
        allRowsSelected: this.allRowsSelected(),
        selectFn: () => this.select.emit()
      };
    }, ...ngDevMode ? [{
      debugName: "cellContext"
    }] : []);
    this.element = inject(ElementRef).nativeElement;
    this.totalSortStatesApplied = 0;
  }
  onContextmenu($event) {
    this.columnContextmenu.emit({
      event: $event,
      column: this.column()
    });
    if (this.column().draggable) {
      $event.preventDefault();
    }
  }
  enter() {
    this.onSort();
  }
  ngOnInit() {
    if (this.sortDir()) {
      this.totalSortStatesApplied = 1;
    }
  }
  ngOnDestroy() {
    this.destroySubscription();
  }
  calcSortDir(sorts) {
    if (sorts && this.column()) {
      const sort = sorts.find((s) => s.prop === this.column().prop);
      if (sort) {
        return sort.dir;
      }
    }
  }
  onSort() {
    if (!this.column().sortable) {
      return;
    }
    this.totalSortStatesApplied++;
    let newValue = nextSortDir(this.sortType(), this.sortDir());
    if (this.enableClearingSortState() && this.totalSortStatesApplied === 3) {
      newValue = void 0;
      this.totalSortStatesApplied = 0;
    }
    this.sort.emit({
      column: this.column(),
      prevValue: this.sortDir(),
      newValue
    });
  }
  calcSortClass(sortDir) {
    if (!this.cellContext().column.sortable) {
      return void 0;
    }
    if (sortDir === SortDirection.asc) {
      return `sort-btn sort-asc ${this.sortAscendingIcon() ?? "datatable-icon-up"}`;
    } else if (sortDir === SortDirection.desc) {
      return `sort-btn sort-desc ${this.sortDescendingIcon() ?? "datatable-icon-down"}`;
    } else {
      return `sort-btn ${this.sortUnsetIcon() ?? "datatable-icon-sort-unset"}`;
    }
  }
  onMousedown() {
    this.initialWidth = this.element.clientWidth;
  }
  onMouseup() {
    this.resize.emit({
      width: this.element.clientWidth,
      column: this.column()
    });
  }
  move({
    currentX,
    initialX
  }) {
    this.resizing.emit({
      width: this.initialWidth + (currentX - initialX),
      column: this.column()
    });
  }
  destroySubscription() {
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = void 0;
    }
  }
  static {
    this.\u0275fac = function DataTableHeaderCellComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableHeaderCellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableHeaderCellComponent,
      selectors: [["datatable-header-cell"]],
      hostVars: 11,
      hostBindings: function DataTableHeaderCellComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("contextmenu", function DataTableHeaderCellComponent_contextmenu_HostBindingHandler($event) {
            return ctx.onContextmenu($event);
          })("keydown.enter", function DataTableHeaderCellComponent_keydown_enter_HostBindingHandler() {
            return ctx.enter();
          });
        }
        if (rf & 2) {
          \u0275\u0275attribute("resizeable", ctx.showResizeHandle())("title", ctx.name())("tabindex", ctx.column().sortable ? 0 : -1);
          \u0275\u0275classMap(ctx.columnCssClasses());
          \u0275\u0275styleProp("min-width", ctx.column().minWidth, "px")("max-width", ctx.column().maxWidth, "px")("width", ctx.column().width, "px");
        }
      },
      inputs: {
        sortType: [1, "sortType"],
        sortAscendingIcon: [1, "sortAscendingIcon"],
        sortDescendingIcon: [1, "sortDescendingIcon"],
        sortUnsetIcon: [1, "sortUnsetIcon"],
        isTarget: [1, "isTarget"],
        showResizeHandle: [1, "showResizeHandle"],
        targetMarkerTemplate: [1, "targetMarkerTemplate"],
        targetMarkerContext: [1, "targetMarkerContext"],
        enableClearingSortState: [1, "enableClearingSortState"],
        ariaHeaderCheckboxMessage: [1, "ariaHeaderCheckboxMessage"],
        allRowsSelected: [1, "allRowsSelected"],
        selectionType: [1, "selectionType"],
        column: [1, "column"],
        sorts: [1, "sorts"]
      },
      outputs: {
        sort: "sort",
        select: "select",
        columnContextmenu: "columnContextmenu",
        resize: "resize",
        resizing: "resizing"
      },
      decls: 8,
      vars: 7,
      consts: [[1, "datatable-header-cell-template-wrap"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "datatable-checkbox"], [1, "datatable-header-cell-wrapper"], [3, "click"], ["datatableDraggable", "", 1, "resize-handle"], ["type", "checkbox", 3, "change", "checked"], [1, "datatable-header-cell-label", "draggable", 3, "click"], ["datatableDraggable", "", 1, "resize-handle", 3, "dragStart", "dragMove", "dragEnd"]],
      template: function DataTableHeaderCellComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = \u0275\u0275getCurrentView();
          \u0275\u0275elementStart(0, "div", 0);
          \u0275\u0275conditionalCreate(1, DataTableHeaderCellComponent_Conditional_1_Template, 1, 2, null, 1);
          \u0275\u0275conditionalCreate(2, DataTableHeaderCellComponent_Conditional_2_Template, 2, 2, "label", 2);
          \u0275\u0275declareLet(3);
          \u0275\u0275conditionalCreate(4, DataTableHeaderCellComponent_Conditional_4_Template, 1, 2, null, 1)(5, DataTableHeaderCellComponent_Conditional_5_Template, 3, 1, "span", 3);
          \u0275\u0275elementStart(6, "span", 4);
          \u0275\u0275listener("click", function DataTableHeaderCellComponent_Template_span_click_6_listener() {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView(ctx.onSort());
          });
          \u0275\u0275elementEnd()();
          \u0275\u0275conditionalCreate(7, DataTableHeaderCellComponent_Conditional_7_Template, 1, 0, "span", 5);
        }
        if (rf & 2) {
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.isTarget() ? 1 : -1);
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.isCheckboxable() ? 2 : -1);
          \u0275\u0275advance();
          const column_r7 = \u0275\u0275storeLet(ctx.column());
          \u0275\u0275advance();
          \u0275\u0275conditional(column_r7.headerTemplate ? 4 : 5);
          \u0275\u0275advance(2);
          \u0275\u0275classMap(ctx.sortClass());
          \u0275\u0275advance();
          \u0275\u0275conditional(ctx.showResizeHandle() ? 7 : -1);
        }
      },
      dependencies: [NgTemplateOutlet, DatatableDraggableDirective],
      styles: ["[_nghost-%COMP%]{overflow-x:hidden;vertical-align:top;display:inline-block;line-height:1.625}[_nghost-%COMP%]:focus{outline:none}[_nghost-%COMP%]{position:relative;display:inline-block}.dragging[_nghost-%COMP%]{pointer-events:none}ngx-datatable.fixed-header   [_nghost-%COMP%]{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sortable[_nghost-%COMP%]   .datatable-header-cell-wrapper[_ngcontent-%COMP%]{cursor:pointer}.longpress[_nghost-%COMP%]   .datatable-header-cell-wrapper[_ngcontent-%COMP%]{cursor:move}.datatable-header-cell-template-wrap[_ngcontent-%COMP%]{block-size:inherit}.sort-btn[_ngcontent-%COMP%]{line-height:100%;vertical-align:middle;display:inline-block;cursor:pointer}.resize-handle[_ngcontent-%COMP%], .resize-handle--not-resizable[_ngcontent-%COMP%]{display:inline-block;position:absolute;inset-inline-end:0;inset-block:0;inline-size:5px;padding-block:0;padding-inline:4px;visibility:hidden}.resize-handle[_ngcontent-%COMP%]{cursor:ew-resize}.resizeable[_nghost-%COMP%]:hover   .resize-handle[_ngcontent-%COMP%]{visibility:visible}@media (hover: none){[_nghost-%COMP%]{touch-action:none}[_nghost-%COMP%]   .resize-handle[_ngcontent-%COMP%]{visibility:visible}[_nghost-%COMP%]   .datatable-header-cell-label.draggable[_ngcontent-%COMP%]{-webkit-user-select:none;user-select:none}}.resize-handle--not-resizable   [_nghost-%COMP%]:hover{visibility:visible}[_nghost-%COMP%]  .targetMarker{position:absolute;inset-block:0}[_nghost-%COMP%]  .targetMarker.dragFromLeft{inset-inline-end:0}[_nghost-%COMP%]  .targetMarker.dragFromRight{inset-inline-start:0}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableHeaderCellComponent, [{
    type: Component,
    args: [{
      selector: "datatable-header-cell",
      imports: [NgTemplateOutlet, DatatableDraggableDirective],
      template: `
    <div class="datatable-header-cell-template-wrap">
      @if (isTarget()) {
        <ng-template
          [ngTemplateOutlet]="targetMarkerTemplate()!"
          [ngTemplateOutletContext]="targetMarkerContext()"
        />
      }
      @if (isCheckboxable()) {
        <label class="datatable-checkbox">
          <input
            type="checkbox"
            [attr.aria-label]="ariaHeaderCheckboxMessage()"
            [checked]="allRowsSelected()"
            (change)="select.emit()"
          />
        </label>
      }
      @let column = this.column();
      @if (column.headerTemplate) {
        <ng-template
          [ngTemplateOutlet]="column.headerTemplate"
          [ngTemplateOutletContext]="cellContext()"
        />
      } @else {
        <span class="datatable-header-cell-wrapper">
          <span class="datatable-header-cell-label draggable" (click)="onSort()">
            {{ name() }}
          </span>
        </span>
      }
      <span [class]="sortClass()" (click)="onSort()"> </span>
    </div>
    @if (showResizeHandle()) {
      <span
        class="resize-handle"
        datatableDraggable
        (dragStart)="onMousedown()"
        (dragMove)="move($event)"
        (dragEnd)="onMouseup()"
      ></span>
    }
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        "[attr.resizeable]": "showResizeHandle()",
        "[attr.title]": "name()",
        "[attr.tabindex]": "column().sortable ? 0 : -1",
        "[class]": "columnCssClasses()",
        "[style.minWidth.px]": "column().minWidth",
        "[style.maxWidth.px]": "column().maxWidth",
        "[style.width.px]": "column().width"
      },
      styles: [":host{overflow-x:hidden;vertical-align:top;display:inline-block;line-height:1.625}:host:focus{outline:none}:host{position:relative;display:inline-block}:host.dragging{pointer-events:none}:host-context(ngx-datatable.fixed-header) :host{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}:host.sortable .datatable-header-cell-wrapper{cursor:pointer}:host.longpress .datatable-header-cell-wrapper{cursor:move}.datatable-header-cell-template-wrap{block-size:inherit}.sort-btn{line-height:100%;vertical-align:middle;display:inline-block;cursor:pointer}.resize-handle,.resize-handle--not-resizable{display:inline-block;position:absolute;inset-inline-end:0;inset-block:0;inline-size:5px;padding-block:0;padding-inline:4px;visibility:hidden}.resize-handle{cursor:ew-resize}:host(.resizeable:hover) .resize-handle{visibility:visible}@media (hover: none){:host{touch-action:none}:host .resize-handle{visibility:visible}:host .datatable-header-cell-label.draggable{-webkit-user-select:none;user-select:none}}.resize-handle--not-resizable :host(:hover){visibility:visible}:host::ng-deep .targetMarker{position:absolute;inset-block:0}:host::ng-deep .targetMarker.dragFromLeft{inset-inline-end:0}:host::ng-deep .targetMarker.dragFromRight{inset-inline-start:0}\n"]
    }]
  }], null, {
    sortType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortType",
        required: true
      }]
    }],
    sortAscendingIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortAscendingIcon",
        required: false
      }]
    }],
    sortDescendingIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortDescendingIcon",
        required: false
      }]
    }],
    sortUnsetIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortUnsetIcon",
        required: false
      }]
    }],
    isTarget: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "isTarget",
        required: false
      }]
    }],
    showResizeHandle: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "showResizeHandle",
        required: false
      }]
    }],
    targetMarkerTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "targetMarkerTemplate",
        required: false
      }]
    }],
    targetMarkerContext: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "targetMarkerContext",
        required: false
      }]
    }],
    enableClearingSortState: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enableClearingSortState",
        required: false
      }]
    }],
    ariaHeaderCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaHeaderCheckboxMessage",
        required: true
      }]
    }],
    allRowsSelected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "allRowsSelected",
        required: false
      }]
    }],
    selectionType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectionType",
        required: false
      }]
    }],
    column: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "column",
        required: true
      }]
    }],
    sorts: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sorts",
        required: false
      }]
    }],
    sort: [{
      type: Output,
      args: ["sort"]
    }],
    select: [{
      type: Output,
      args: ["select"]
    }],
    columnContextmenu: [{
      type: Output,
      args: ["columnContextmenu"]
    }],
    resize: [{
      type: Output,
      args: ["resize"]
    }],
    resizing: [{
      type: Output,
      args: ["resizing"]
    }],
    onContextmenu: [{
      type: HostListener,
      args: ["contextmenu", ["$event"]]
    }],
    enter: [{
      type: HostListener,
      args: ["keydown.enter"]
    }]
  });
})();
var DataTableHeaderComponent = class _DataTableHeaderComponent {
  constructor() {
    this.scrollbarHelper = inject(ScrollbarHelper);
    this.lastColumnId = computed(() => this.columns().at(-1)?.$$id, ...ngDevMode ? [{
      debugName: "lastColumnId"
    }] : []);
    this.sortAscendingIcon = input(...ngDevMode ? [void 0, {
      debugName: "sortAscendingIcon"
    }] : []);
    this.sortDescendingIcon = input(...ngDevMode ? [void 0, {
      debugName: "sortDescendingIcon"
    }] : []);
    this.sortUnsetIcon = input(...ngDevMode ? [void 0, {
      debugName: "sortUnsetIcon"
    }] : []);
    this.scrollbarH = input(...ngDevMode ? [void 0, {
      debugName: "scrollbarH"
    }] : []);
    this.dealsWithGroup = input(...ngDevMode ? [void 0, {
      debugName: "dealsWithGroup"
    }] : []);
    this.targetMarkerTemplate = input(...ngDevMode ? [void 0, {
      debugName: "targetMarkerTemplate"
    }] : []);
    this.enableClearingSortState = input(false, ...ngDevMode ? [{
      debugName: "enableClearingSortState"
    }] : []);
    this.innerWidth = input.required(...ngDevMode ? [{
      debugName: "innerWidth"
    }] : []);
    this.sorts = input.required(...ngDevMode ? [{
      debugName: "sorts"
    }] : []);
    this.sortType = input.required(...ngDevMode ? [{
      debugName: "sortType"
    }] : []);
    this.allRowsSelected = input(...ngDevMode ? [void 0, {
      debugName: "allRowsSelected"
    }] : []);
    this.selectionType = input(...ngDevMode ? [void 0, {
      debugName: "selectionType"
    }] : []);
    this.reorderable = input(...ngDevMode ? [void 0, {
      debugName: "reorderable"
    }] : []);
    this.verticalScrollVisible = input(false, ...ngDevMode ? [{
      debugName: "verticalScrollVisible"
    }] : []);
    this.ariaHeaderCheckboxMessage = input.required(...ngDevMode ? [{
      debugName: "ariaHeaderCheckboxMessage"
    }] : []);
    this.headerHeight = input.required(...ngDevMode ? [{
      debugName: "headerHeight"
    }] : []);
    this.columns = input.required(...ngDevMode ? [{
      debugName: "columns"
    }] : []);
    this.offsetX = input(...ngDevMode ? [void 0, {
      debugName: "offsetX"
    }] : []);
    this.sort = output();
    this.reorder = output();
    this.resize = output();
    this.resizing = output();
    this.select = output();
    this.columnContextmenu = output();
    this._columnsByPin = computed(() => {
      return columnsByPinArr(this.columns());
    }, ...ngDevMode ? [{
      debugName: "_columnsByPin"
    }] : []);
    this._columnGroupWidths = computed(() => {
      const colsByPin = columnsByPin(this.columns());
      return columnGroupWidths(colsByPin, this.columns());
    }, ...ngDevMode ? [{
      debugName: "_columnGroupWidths"
    }] : []);
    this._styleByGroup = computed(() => {
      return {
        left: this.calcStylesByGroup("left"),
        center: this.calcStylesByGroup("center"),
        right: this.calcStylesByGroup("right")
      };
    }, ...ngDevMode ? [{
      debugName: "_styleByGroup"
    }] : []);
    this.headerWidth = computed(() => {
      if (this.scrollbarH()) {
        const width = this.verticalScrollVisible() ? this.innerWidth() - this.scrollbarHelper.width : this.innerWidth();
        return width + "px";
      }
      return "100%";
    }, ...ngDevMode ? [{
      debugName: "headerWidth"
    }] : []);
  }
  onColumnResized({
    width,
    column
  }) {
    this.resize.emit(this.makeResizeEvent(width, column));
  }
  onColumnResizing({
    width,
    column
  }) {
    this.resizing.emit(this.makeResizeEvent(width, column));
  }
  makeResizeEvent(width, column) {
    if (column.minWidth && width <= column.minWidth) {
      width = column.minWidth;
    } else if (column.maxWidth && width >= column.maxWidth) {
      width = column.maxWidth;
    }
    return {
      column,
      prevValue: column.width,
      newValue: width
    };
  }
  onColumnReordered(event) {
    const column = this.getColumn(event.newValue);
    column.isTarget = false;
    column.targetMarkerContext = void 0;
    this.reorder.emit(event);
  }
  onTargetChanged({
    prevIndex,
    newIndex,
    initialIndex
  }) {
    if (prevIndex || prevIndex === 0) {
      const oldColumn = this.getColumn(prevIndex);
      oldColumn.isTarget = false;
      oldColumn.targetMarkerContext = void 0;
    }
    if (newIndex || newIndex === 0) {
      const newColumn = this.getColumn(newIndex);
      newColumn.isTarget = true;
      if (initialIndex !== newIndex) {
        newColumn.targetMarkerContext = {
          class: "targetMarker ".concat(initialIndex > newIndex ? "dragFromRight" : "dragFromLeft")
        };
      }
    }
  }
  getColumn(index) {
    const _columnsByPin = this._columnsByPin();
    const leftColumnCount = _columnsByPin[0].columns.length;
    if (index < leftColumnCount) {
      return _columnsByPin[0].columns[index];
    }
    const centerColumnCount = _columnsByPin[1].columns.length;
    if (index < leftColumnCount + centerColumnCount) {
      return _columnsByPin[1].columns[index - leftColumnCount];
    }
    return _columnsByPin[2].columns[index - leftColumnCount - centerColumnCount];
  }
  onSort({
    column,
    prevValue,
    newValue
  }) {
    if (column.dragging) {
      return;
    }
    const sorts = this.calcNewSorts(column, prevValue, newValue);
    this.sort.emit({
      sorts,
      column,
      prevValue,
      newValue
    });
  }
  calcNewSorts(column, prevValue, newValue) {
    let idx = 0;
    const sorts = this.sorts().map((s, i) => {
      s = __spreadValues({}, s);
      if (s.prop === column.prop) {
        idx = i;
      }
      return s;
    });
    if (newValue === void 0) {
      sorts.splice(idx, 1);
    } else if (prevValue) {
      sorts[idx].dir = newValue;
    } else {
      if (this.sortType() === SortType.single) {
        sorts.splice(0, this.sorts().length);
      }
      sorts.push({
        dir: newValue,
        prop: column.prop
      });
    }
    return sorts;
  }
  calcStylesByGroup(group) {
    const widths = this._columnGroupWidths();
    if (group === "center") {
      return {
        transform: `translateX(${(this.offsetX() ?? 0) * -1}px)`,
        width: `${widths[group]}px`,
        willChange: "transform"
      };
    }
    return {
      width: `${widths[group]}px`
    };
  }
  static {
    this.\u0275fac = function DataTableHeaderComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DataTableHeaderComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DataTableHeaderComponent,
      selectors: [["datatable-header"]],
      hostAttrs: [1, "datatable-header"],
      hostVars: 4,
      hostBindings: function DataTableHeaderComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          \u0275\u0275styleProp("height", ctx.headerHeight(), "px")("width", ctx.headerWidth());
        }
      },
      inputs: {
        sortAscendingIcon: [1, "sortAscendingIcon"],
        sortDescendingIcon: [1, "sortDescendingIcon"],
        sortUnsetIcon: [1, "sortUnsetIcon"],
        scrollbarH: [1, "scrollbarH"],
        dealsWithGroup: [1, "dealsWithGroup"],
        targetMarkerTemplate: [1, "targetMarkerTemplate"],
        enableClearingSortState: [1, "enableClearingSortState"],
        innerWidth: [1, "innerWidth"],
        sorts: [1, "sorts"],
        sortType: [1, "sortType"],
        allRowsSelected: [1, "allRowsSelected"],
        selectionType: [1, "selectionType"],
        reorderable: [1, "reorderable"],
        verticalScrollVisible: [1, "verticalScrollVisible"],
        ariaHeaderCheckboxMessage: [1, "ariaHeaderCheckboxMessage"],
        headerHeight: [1, "headerHeight"],
        columns: [1, "columns"],
        offsetX: [1, "offsetX"]
      },
      outputs: {
        sort: "sort",
        reorder: "reorder",
        resize: "resize",
        resizing: "resizing",
        select: "select",
        columnContextmenu: "columnContextmenu"
      },
      decls: 3,
      vars: 4,
      consts: [["role", "row", "orderable", "", 1, "datatable-header-inner", 3, "reorder", "targetChanged"], [1, "datatable-row-group", 3, "ngClass", "ngStyle"], ["role", "columnheader", "dragStartDelay", "500", 3, "datatableDraggable", "dragModel", "isTarget", "targetMarkerTemplate", "targetMarkerContext", "column", "showResizeHandle", "sortType", "sorts", "selectionType", "sortAscendingIcon", "sortDescendingIcon", "sortUnsetIcon", "allRowsSelected", "enableClearingSortState", "ariaHeaderCheckboxMessage"], ["role", "columnheader", "dragStartDelay", "500", 3, "resize", "resizing", "sort", "select", "columnContextmenu", "datatableDraggable", "dragModel", "isTarget", "targetMarkerTemplate", "targetMarkerContext", "column", "showResizeHandle", "sortType", "sorts", "selectionType", "sortAscendingIcon", "sortDescendingIcon", "sortUnsetIcon", "allRowsSelected", "enableClearingSortState", "ariaHeaderCheckboxMessage"]],
      template: function DataTableHeaderComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = \u0275\u0275getCurrentView();
          \u0275\u0275elementStart(0, "div", 0);
          \u0275\u0275listener("reorder", function DataTableHeaderComponent_Template_div_reorder_0_listener($event) {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView(ctx.onColumnReordered($event));
          })("targetChanged", function DataTableHeaderComponent_Template_div_targetChanged_0_listener($event) {
            \u0275\u0275restoreView(_r1);
            return \u0275\u0275resetView(ctx.onTargetChanged($event));
          });
          \u0275\u0275repeaterCreate(1, DataTableHeaderComponent_For_2_Template, 1, 1, null, null, _forTrack0);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          const _columnGroupWidths_r6 = ctx._columnGroupWidths();
          \u0275\u0275styleProp("width", _columnGroupWidths_r6.total, "px");
          \u0275\u0275classProp("horizontal-overflow", ctx.innerWidth() < _columnGroupWidths_r6.total);
          \u0275\u0275advance();
          \u0275\u0275repeater(ctx._columnsByPin());
        }
      },
      dependencies: [OrderableDirective, NgStyle, DataTableHeaderCellComponent, NgClass, DatatableDraggableDirective],
      styles: ["[_nghost-%COMP%]{display:block;overflow:hidden}.datatable-header-inner[_ngcontent-%COMP%]{display:flex}ngx-datatable.fixed-header[_nghost-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%], ngx-datatable.fixed-header   [_nghost-%COMP%]   .datatable-header-inner[_ngcontent-%COMP%]{white-space:nowrap}.datatable-row-group[_ngcontent-%COMP%]{display:flex}.datatable-row-left[_ngcontent-%COMP%], .datatable-row-right[_ngcontent-%COMP%]{position:sticky;z-index:9}.datatable-row-left[_ngcontent-%COMP%]{inset-inline-start:0}.datatable-row-right[_ngcontent-%COMP%]{inset-inline-end:0}"],
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DataTableHeaderComponent, [{
    type: Component,
    args: [{
      selector: "datatable-header",
      imports: [OrderableDirective, NgStyle, DataTableHeaderCellComponent, NgClass, DatatableDraggableDirective],
      template: `
    @let _columnGroupWidths = this._columnGroupWidths();
    <div
      role="row"
      orderable
      class="datatable-header-inner"
      [class.horizontal-overflow]="innerWidth() < _columnGroupWidths.total"
      [style.width.px]="_columnGroupWidths.total"
      (reorder)="onColumnReordered($event)"
      (targetChanged)="onTargetChanged($event)"
    >
      @for (colGroup of _columnsByPin(); track colGroup.type) {
        @if (colGroup.columns.length) {
          <div
            class="datatable-row-group"
            [ngClass]="'datatable-row-' + colGroup.type"
            [ngStyle]="_styleByGroup()[colGroup.type]"
          >
            @for (column of colGroup.columns; track column.$$id) {
              <datatable-header-cell
                role="columnheader"
                dragStartDelay="500"
                [datatableDraggable]="reorderable() && column.draggable"
                [dragModel]="column"
                [isTarget]="column.isTarget"
                [targetMarkerTemplate]="targetMarkerTemplate()"
                [targetMarkerContext]="column.targetMarkerContext"
                [column]="column"
                [showResizeHandle]="lastColumnId() !== column.$$id && column.resizeable"
                [sortType]="sortType()"
                [sorts]="sorts()"
                [selectionType]="selectionType()"
                [sortAscendingIcon]="sortAscendingIcon()"
                [sortDescendingIcon]="sortDescendingIcon()"
                [sortUnsetIcon]="sortUnsetIcon()"
                [allRowsSelected]="allRowsSelected()"
                [enableClearingSortState]="enableClearingSortState()"
                [ariaHeaderCheckboxMessage]="ariaHeaderCheckboxMessage()"
                (resize)="onColumnResized($event)"
                (resizing)="onColumnResizing($event)"
                (sort)="onSort($event)"
                (select)="select.emit($event)"
                (columnContextmenu)="columnContextmenu.emit($event)"
              />
            }
          </div>
        }
      }
    </div>
  `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "datatable-header",
        "[style.height.px]": "headerHeight()",
        "[style.width]": "headerWidth()"
      },
      styles: [":host{display:block;overflow:hidden}.datatable-header-inner{display:flex}:host-context(ngx-datatable.fixed-header) .datatable-header-inner{white-space:nowrap}.datatable-row-group{display:flex}.datatable-row-left,.datatable-row-right{position:sticky;z-index:9}.datatable-row-left{inset-inline-start:0}.datatable-row-right{inset-inline-end:0}\n"]
    }]
  }], null, {
    sortAscendingIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortAscendingIcon",
        required: false
      }]
    }],
    sortDescendingIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortDescendingIcon",
        required: false
      }]
    }],
    sortUnsetIcon: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortUnsetIcon",
        required: false
      }]
    }],
    scrollbarH: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarH",
        required: false
      }]
    }],
    dealsWithGroup: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dealsWithGroup",
        required: false
      }]
    }],
    targetMarkerTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "targetMarkerTemplate",
        required: false
      }]
    }],
    enableClearingSortState: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enableClearingSortState",
        required: false
      }]
    }],
    innerWidth: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "innerWidth",
        required: true
      }]
    }],
    sorts: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sorts",
        required: true
      }]
    }],
    sortType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortType",
        required: true
      }]
    }],
    allRowsSelected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "allRowsSelected",
        required: false
      }]
    }],
    selectionType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectionType",
        required: false
      }]
    }],
    reorderable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "reorderable",
        required: false
      }]
    }],
    verticalScrollVisible: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "verticalScrollVisible",
        required: false
      }]
    }],
    ariaHeaderCheckboxMessage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ariaHeaderCheckboxMessage",
        required: true
      }]
    }],
    headerHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "headerHeight",
        required: true
      }]
    }],
    columns: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "columns",
        required: true
      }]
    }],
    offsetX: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "offsetX",
        required: false
      }]
    }],
    sort: [{
      type: Output,
      args: ["sort"]
    }],
    reorder: [{
      type: Output,
      args: ["reorder"]
    }],
    resize: [{
      type: Output,
      args: ["resize"]
    }],
    resizing: [{
      type: Output,
      args: ["resizing"]
    }],
    select: [{
      type: Output,
      args: ["select"]
    }],
    columnContextmenu: [{
      type: Output,
      args: ["columnContextmenu"]
    }]
  });
})();
var DatatableRowDetailTemplateDirective = class _DatatableRowDetailTemplateDirective {
  static ngTemplateContextGuard(directive, context) {
    return true;
  }
  static {
    this.\u0275fac = function DatatableRowDetailTemplateDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableRowDetailTemplateDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableRowDetailTemplateDirective,
      selectors: [["", "ngx-datatable-row-detail-template", ""]]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableRowDetailTemplateDirective, [{
    type: Directive,
    args: [{
      selector: "[ngx-datatable-row-detail-template]"
    }]
  }], null, null);
})();
var DatatableRowDetailDirective = class _DatatableRowDetailDirective {
  constructor() {
    this.rowHeight = input(0, ...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this._templateInput = input(void 0, ...ngDevMode ? [{
      debugName: "_templateInput",
      alias: "template"
    }] : [{
      alias: "template"
    }]);
    this._templateQuery = contentChild(DatatableRowDetailTemplateDirective, ...ngDevMode ? [{
      debugName: "_templateQuery",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.template = computed(() => {
      return this._templateInput() ?? this._templateQuery();
    }, ...ngDevMode ? [{
      debugName: "template"
    }] : []);
    this.toggle = output();
  }
  /**
   * Toggle the expansion of the row
   */
  toggleExpandRow(row) {
    this.toggle.emit({
      type: "row",
      value: row
    });
  }
  /**
   * API method to expand all the rows.
   */
  expandAllRows() {
    this.toggle.emit({
      type: "all",
      value: true
    });
  }
  /**
   * API method to collapse all the rows.
   */
  collapseAllRows() {
    this.toggle.emit({
      type: "all",
      value: false
    });
  }
  static {
    this.\u0275fac = function DatatableRowDetailDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableRowDetailDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DatatableRowDetailDirective,
      selectors: [["ngx-datatable-row-detail"]],
      contentQueries: function DatatableRowDetailDirective_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx._templateQuery, DatatableRowDetailTemplateDirective, 5, TemplateRef);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance();
        }
      },
      inputs: {
        rowHeight: [1, "rowHeight"],
        _templateInput: [1, "template", "_templateInput"]
      },
      outputs: {
        toggle: "toggle"
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableRowDetailDirective, [{
    type: Directive,
    args: [{
      selector: "ngx-datatable-row-detail"
    }]
  }], null, {
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: false
      }]
    }],
    _templateInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "template",
        required: false
      }]
    }],
    _templateQuery: [{
      type: ContentChild,
      args: [forwardRef(() => DatatableRowDetailTemplateDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    toggle: [{
      type: Output,
      args: ["toggle"]
    }]
  });
})();
var DatatableComponent = class _DatatableComponent {
  constructor() {
    this.scrollbarHelper = inject(ScrollbarHelper);
    this.cd = inject(ChangeDetectorRef);
    this.configuration = inject(NGX_DATATABLE_CONFIG, {
      optional: true
    }) ?? // This is the old injection token for backward compatibility.
    inject("configuration", {
      optional: true
    });
    this.targetMarkerTemplate = input(...ngDevMode ? [void 0, {
      debugName: "targetMarkerTemplate"
    }] : []);
    this.rows = input(...ngDevMode ? [void 0, {
      debugName: "rows"
    }] : []);
    this.groupRowsBy = input(...ngDevMode ? [void 0, {
      debugName: "groupRowsBy"
    }] : []);
    this.groupedRows = input(...ngDevMode ? [void 0, {
      debugName: "groupedRows"
    }] : []);
    this.columns = input(...ngDevMode ? [void 0, {
      debugName: "columns"
    }] : []);
    this.selected = model([], ...ngDevMode ? [{
      debugName: "selected"
    }] : []);
    this.scrollbarV = input(false, ...ngDevMode ? [{
      debugName: "scrollbarV",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.scrollbarVDynamic = input(false, ...ngDevMode ? [{
      debugName: "scrollbarVDynamic",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.scrollbarH = input(false, ...ngDevMode ? [{
      debugName: "scrollbarH",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.rowHeight = input(this.configuration?.rowHeight ?? 30, ...ngDevMode ? [{
      debugName: "rowHeight"
    }] : []);
    this.columnMode = input(ColumnMode.standard, ...ngDevMode ? [{
      debugName: "columnMode"
    }] : []);
    this.headerHeight = input(this.configuration?.headerHeight ?? 30, ...ngDevMode ? [{
      debugName: "headerHeight"
    }] : []);
    this.footerHeight = input(this.configuration?.footerHeight ?? 0, ...ngDevMode ? [{
      debugName: "footerHeight",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.externalPaging = input(false, ...ngDevMode ? [{
      debugName: "externalPaging",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.externalSorting = input(false, ...ngDevMode ? [{
      debugName: "externalSorting",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.limit = input(void 0, ...ngDevMode ? [{
      debugName: "limit",
      transform: numberOrUndefinedAttribute
    }] : [{
      transform: numberOrUndefinedAttribute
    }]);
    this.count = input(0, ...ngDevMode ? [{
      debugName: "count",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.offset = model(0, ...ngDevMode ? [{
      debugName: "offset"
    }] : []);
    this.loadingIndicator = input(false, ...ngDevMode ? [{
      debugName: "loadingIndicator",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.ghostLoadingIndicator = input(false, ...ngDevMode ? [{
      debugName: "ghostLoadingIndicator",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.selectionType = input(...ngDevMode ? [void 0, {
      debugName: "selectionType"
    }] : []);
    this.reorderable = input(true, ...ngDevMode ? [{
      debugName: "reorderable",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.swapColumns = input(true, ...ngDevMode ? [{
      debugName: "swapColumns",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.sortType = input("single", ...ngDevMode ? [{
      debugName: "sortType"
    }] : []);
    this.sorts = model([], ...ngDevMode ? [{
      debugName: "sorts"
    }] : []);
    this.cssClasses = input(this.configuration?.cssClasses ?? {}, ...ngDevMode ? [{
      debugName: "cssClasses"
    }] : []);
    this.messages = input(this.configuration?.messages ?? {}, ...ngDevMode ? [{
      debugName: "messages"
    }] : []);
    this.rowClass = input(...ngDevMode ? [void 0, {
      debugName: "rowClass"
    }] : []);
    this.selectCheck = input(...ngDevMode ? [void 0, {
      debugName: "selectCheck"
    }] : []);
    this.displayCheck = input(...ngDevMode ? [void 0, {
      debugName: "displayCheck"
    }] : []);
    this.groupExpansionDefault = input(false, ...ngDevMode ? [{
      debugName: "groupExpansionDefault",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.trackByProp = input(...ngDevMode ? [void 0, {
      debugName: "trackByProp"
    }] : []);
    this.selectAllRowsOnPage = input(false, ...ngDevMode ? [{
      debugName: "selectAllRowsOnPage",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.virtualization = input(true, ...ngDevMode ? [{
      debugName: "virtualization",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.treeFromRelation = input(...ngDevMode ? [void 0, {
      debugName: "treeFromRelation"
    }] : []);
    this.treeToRelation = input(...ngDevMode ? [void 0, {
      debugName: "treeToRelation"
    }] : []);
    this.summaryRow = input(false, ...ngDevMode ? [{
      debugName: "summaryRow",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.summaryHeight = input(30, ...ngDevMode ? [{
      debugName: "summaryHeight",
      transform: numberAttribute
    }] : [{
      transform: numberAttribute
    }]);
    this.summaryPosition = input("top", ...ngDevMode ? [{
      debugName: "summaryPosition"
    }] : []);
    this.disableRowCheck = input(...ngDevMode ? [void 0, {
      debugName: "disableRowCheck"
    }] : []);
    this.rowDraggable = input(false, ...ngDevMode ? [{
      debugName: "rowDraggable",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.enableClearingSortState = input(false, ...ngDevMode ? [{
      debugName: "enableClearingSortState",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    this.scroll = output();
    this.activate = output();
    this.select = output();
    this.sort = output();
    this.page = output();
    this.reorder = output();
    this.resize = output();
    this.tableContextmenu = output();
    this.treeAction = output();
    this.rowDragEvents = output();
    this.columnTemplates = contentChildren(DataTableColumnDirective, ...ngDevMode ? [{
      debugName: "columnTemplates"
    }] : []);
    this._footer = contentChild(DatatableFooterDirective, ...ngDevMode ? [{
      debugName: "_footer"
    }] : []);
    this._bodyComponent = viewChild.required(DataTableBodyComponent);
    this._headerElement = viewChild(DataTableHeaderComponent, ...ngDevMode ? [{
      debugName: "_headerElement",
      read: ElementRef
    }] : [{
      read: ElementRef
    }]);
    this._bodyElement = viewChild.required(DataTableBodyComponent, {
      read: ElementRef
    });
    this._rowDefTemplate = contentChild(DatatableRowDefDirective, ...ngDevMode ? [{
      debugName: "_rowDefTemplate",
      read: TemplateRef
    }] : [{
      read: TemplateRef
    }]);
    this.allRowsSelected = computed(() => {
      const selected = this.selected();
      let allRowsSelected = this.rows() && selected && selected.length === this.rows().length;
      if (this.selectAllRowsOnPage()) {
        const {
          first,
          last
        } = this._bodyComponent().indexes();
        const rowsOnPage = last - first;
        allRowsSelected = selected.length === rowsOnPage;
      }
      return !!(selected && this.rows()?.length !== 0 && allRowsSelected);
    }, ...ngDevMode ? [{
      debugName: "allRowsSelected"
    }] : []);
    this.element = inject(ElementRef).nativeElement;
    this._innerWidth = computed(() => this.dimensions().width, ...ngDevMode ? [{
      debugName: "_innerWidth"
    }] : []);
    this.pageSize = computed(() => this.calcPageSize(), ...ngDevMode ? [{
      debugName: "pageSize"
    }] : []);
    this._isFixedHeader = computed(() => {
      const headerHeight = this.headerHeight();
      return typeof headerHeight === "string" ? headerHeight !== "auto" : true;
    }, ...ngDevMode ? [{
      debugName: "_isFixedHeader"
    }] : []);
    this.bodyHeight = computed(() => {
      if (this.scrollbarV()) {
        let height = this.dimensions().height;
        const headerElement = this._headerElement();
        if (headerElement) {
          height = height - headerElement.nativeElement.getBoundingClientRect().height;
        }
        return height - this.footerHeight();
      }
      return 0;
    }, ...ngDevMode ? [{
      debugName: "bodyHeight"
    }] : []);
    this.rowCount = computed(() => this.calcRowCount(), ...ngDevMode ? [{
      debugName: "rowCount"
    }] : []);
    this.rowDiffer = inject(IterableDiffers).find([]).create();
    this._rowDiffCount = signal(0, ...ngDevMode ? [{
      debugName: "_rowDiffCount"
    }] : []);
    this._offsetX = 0;
    this._internalRows = computed(() => {
      this._rowDiffCount();
      let rows = this.rows()?.slice() ?? [];
      const sorts = this.sorts();
      if (sorts.length && !this.externalSorting()) {
        rows = sortRows(rows, this._internalColumns(), this.sorts());
      }
      if (this.treeFromRelation() && this.treeToRelation()) {
        rows = groupRowsByParents(rows, optionalGetterForProp(this.treeFromRelation()), optionalGetterForProp(this.treeToRelation()));
      }
      if (this.ghostLoadingIndicator() && this.scrollbarV() && !this.externalPaging()) {
        rows.push(void 0);
      }
      return rows;
    }, ...ngDevMode ? [{
      debugName: "_internalRows"
    }] : []);
    this._internalGroupedRows = computed(() => {
      let groupedRows = this.groupedRows();
      const groupRowsBy = this.groupRowsBy();
      if (!groupedRows && groupRowsBy) {
        this._rowDiffCount();
        groupedRows = this.groupArrayBy(this.rows() ?? [], groupRowsBy);
      }
      if (!groupedRows) {
        return void 0;
      }
      const sorts = this.sorts();
      if (sorts.length && !this.externalSorting()) {
        if (groupedRows?.length) {
          groupedRows = sortGroupedRows(groupedRows, this._internalColumns(), sorts, sorts.find((sortColumns) => sortColumns.prop === groupRowsBy));
        }
      }
      return groupedRows;
    }, ...ngDevMode ? [{
      debugName: "_internalGroupedRows"
    }] : []);
    this._internalColumns = linkedSignal(() => this.recalculateColumns(toInternalColumn(this.columnTemplates().length ? this.columnTemplates().map((c) => c.column()) : this.columns() ?? [], this._defaultColumnWidth)), ...ngDevMode ? [{
      debugName: "_internalColumns"
    }] : []);
    this.correctedOffset = computed(() => {
      const offset2 = this.offset();
      const rowCount = this.rowCount();
      const pageSize = this.pageSize();
      return Math.max(Math.min(offset2, Math.ceil(rowCount / pageSize) - 1), 0);
    }, ...ngDevMode ? [{
      debugName: "correctedOffset"
    }] : []);
    this._subscriptions = [];
    this._defaultColumnWidth = this.configuration?.defaultColumnWidth ?? 150;
    this._footerComponent = viewChild(DataTableFooterComponent, ...ngDevMode ? [{
      debugName: "_footerComponent"
    }] : []);
    this.verticalScrollVisible = false;
    this._rowInitDone = signal(false, ...ngDevMode ? [{
      debugName: "_rowInitDone"
    }] : []);
    this.dimensions = signal({
      height: 0,
      width: 0
    }, ...ngDevMode ? [{
      debugName: "dimensions"
    }] : []);
    this.rowIdentity = input((x) => {
      if (this.groupRowsBy()) {
        return x.key ?? x;
      } else {
        return x;
      }
    }, ...ngDevMode ? [{
      debugName: "rowIdentity"
    }] : []);
    effect(() => {
      this.limit();
      this.count();
      untracked(() => this.recalculateDims());
    });
  }
  /**
   * Lifecycle hook that is called after data-bound
   * properties of a directive are initialized.
   */
  ngOnInit() {
    this.recalculate();
  }
  /*
   * Lifecycle hook that is called when Angular dirty checks a directive.
   */
  ngDoCheck() {
    const rowDiffers = this.rowDiffer.diff(this.rows());
    if (rowDiffers || this.disableRowCheck()) {
      this._rowDiffCount.update((count) => count + 1);
      if (rowDiffers) {
        queueMicrotask(() => {
          this._rowInitDone.set(true);
          this.recalculate();
          this.cd.markForCheck();
        });
      }
      this.cd.markForCheck();
    }
  }
  /**
   * Lifecycle hook that is called after a component's
   * view has been fully initialized.
   */
  ngAfterViewInit() {
    if (typeof requestAnimationFrame === "undefined") {
      return;
    }
    requestAnimationFrame(() => {
      this.recalculate();
      if (this.externalPaging() && this.scrollbarV()) {
        this.page.emit({
          count: this.count(),
          pageSize: this.pageSize(),
          limit: this.limit(),
          offset: 0,
          sorts: this.sorts()
        });
      }
    });
  }
  /**
   * Creates a map with the data grouped by the user choice of grouping index
   *
   * @param originalArray the original array passed via parameter
   * @param groupBy the key of the column to group the data by
   */
  groupArrayBy(originalArray, groupBy) {
    const map2 = /* @__PURE__ */ new Map();
    let i = 0;
    originalArray.forEach((item) => {
      if (!item) {
        return;
      }
      const key = item[groupBy];
      const value = map2.get(key);
      if (!value) {
        map2.set(key, [item]);
      } else {
        value.push(item);
      }
      i++;
    });
    const addGroup = (key, value) => ({
      key,
      value
    });
    return Array.from(map2, (x) => addGroup(x[0], x[1]));
  }
  /**
   * Recalc's the sizes of the grid.
   *
   * Updated automatically on changes to:
   *
   *  - Columns
   *  - Rows
   *  - Paging related
   *
   * Also can be manually invoked or upon window resize.
   */
  recalculate() {
    this.recalculateDims();
    this._internalColumns.set(this.recalculateColumns(this._internalColumns().slice()));
    this.cd.markForCheck();
  }
  /**
   * Window resize handler to update sizes.
   */
  onWindowResize() {
    this.recalculate();
  }
  /**
   * Recalulcates the column widths based on column width
   * distribution mode and scrollbar offsets.
   */
  recalculateColumns(columns, forceIdx = -1, allowBleed = this.scrollbarH()) {
    let width = this._innerWidth();
    if (!width) {
      return [];
    }
    const {
      scrollHeight,
      clientHeight
    } = this._bodyElement().nativeElement;
    this.verticalScrollVisible = scrollHeight > clientHeight;
    if (this.scrollbarV() || this.scrollbarVDynamic()) {
      width = width - (this.verticalScrollVisible || !this._rowInitDone() ? this.scrollbarHelper.width : 0);
    }
    if (this.columnMode() === ColumnMode.force) {
      forceFillColumnWidths(columns, width, forceIdx, allowBleed, this._defaultColumnWidth, this.scrollbarHelper.width);
    } else if (this.columnMode() === ColumnMode.flex) {
      adjustColumnWidths(columns, width);
    }
    return columns;
  }
  /**
   * Recalculates the dimensions of the table size.
   * Internally calls the page size and row count calcs too.
   *
   */
  recalculateDims() {
    const dims = this.element.getBoundingClientRect();
    this.dimensions.set(dims);
  }
  /**
   * Body triggered a page event.
   */
  onBodyPage(offset2) {
    if (this.externalPaging() && !this.virtualization()) {
      return;
    }
    this.offset.set(offset2);
    if (!isNaN(this.correctedOffset())) {
      this.page.emit({
        count: this.count(),
        pageSize: this.pageSize(),
        limit: this.limit(),
        offset: this.correctedOffset(),
        sorts: this.sorts()
      });
    }
  }
  /**
   * The body triggered a scroll event.
   */
  onBodyScroll(event) {
    this._offsetX = event.offsetX;
    this.scroll.emit(event);
  }
  /**
   * The footer triggered a page event.
   */
  onFooterPage(event) {
    this.offset.set(event.page - 1);
    this._bodyComponent().updateOffsetY(this.correctedOffset());
    this.page.emit({
      count: this.count(),
      pageSize: this.pageSize(),
      limit: this.limit(),
      offset: this.correctedOffset(),
      sorts: this.sorts()
    });
    if (this.selectAllRowsOnPage()) {
      this.selected.set([]);
      this.select.emit({
        selected: this.selected()
      });
    }
  }
  /**
   * Recalculates the sizes of the page
   */
  calcPageSize() {
    if (this.scrollbarV() && this.virtualization()) {
      const size = Math.ceil(this.bodyHeight() / this.rowHeight());
      return Math.max(size, 0);
    }
    const limit = this.limit();
    if (limit !== void 0) {
      return limit;
    }
    return this.rows()?.length ?? 0;
  }
  /**
   * Calculates the row count.
   */
  calcRowCount() {
    if (!this.externalPaging()) {
      const groupedRows = this._internalGroupedRows();
      if (groupedRows) {
        return groupedRows.length;
      } else {
        return this._internalRows().length;
      }
    }
    return this.count();
  }
  /**
   * The header triggered a contextmenu event.
   */
  onColumnContextmenu({
    event,
    column
  }) {
    this.tableContextmenu.emit({
      event,
      type: ContextmenuType.header,
      content: column
    });
  }
  /**
   * The body triggered a contextmenu event.
   */
  onRowContextmenu({
    event,
    row
  }) {
    this.tableContextmenu.emit({
      event,
      type: ContextmenuType.body,
      content: row
    });
  }
  /**
   * The header triggered a column resize event.
   */
  onColumnResize({
    column,
    newValue,
    prevValue
  }) {
    if (column === void 0) {
      return;
    }
    const idx = this._internalColumns().indexOf(column);
    const cols = this._internalColumns().map((col) => __spreadValues({}, col));
    cols[idx].width = newValue;
    cols[idx].$$oldWidth = newValue;
    this._internalColumns.set(this.recalculateColumns(cols, idx));
    this.resize.emit({
      column,
      newValue,
      prevValue
    });
  }
  onColumnResizing({
    column,
    newValue
  }) {
    if (column === void 0) {
      return;
    }
    column.width = newValue;
    column.$$oldWidth = newValue;
    const idx = this._internalColumns().indexOf(column);
    this._internalColumns.set(this.recalculateColumns(this._internalColumns().slice(), idx));
  }
  /**
   * The header triggered a column re-order event.
   */
  onColumnReorder(event) {
    const {
      column,
      newValue,
      prevValue
    } = event;
    const cols = this._internalColumns().map((c) => __spreadValues({}, c));
    const prevCol = cols[newValue];
    if (column.frozenLeft !== prevCol.frozenLeft || column.frozenRight !== prevCol.frozenRight) {
      return;
    }
    if (this.swapColumns()) {
      cols[newValue] = column;
      cols[prevValue] = prevCol;
    } else {
      if (newValue > prevValue) {
        const movedCol = cols[prevValue];
        for (let i = prevValue; i < newValue; i++) {
          cols[i] = cols[i + 1];
        }
        cols[newValue] = movedCol;
      } else {
        const movedCol = cols[prevValue];
        for (let i = prevValue; i > newValue; i--) {
          cols[i] = cols[i - 1];
        }
        cols[newValue] = movedCol;
      }
    }
    this._internalColumns.set(cols);
    this.reorder.emit(event);
  }
  /**
   * The header triggered a column sort event.
   */
  onColumnSort(event) {
    if (this.selectAllRowsOnPage()) {
      this.selected.set([]);
      this.select.emit({
        selected: this.selected()
      });
    }
    this.sorts.set(event.sorts);
    this.offset.set(0);
    this._bodyComponent().updateOffsetY(this.correctedOffset());
    this.page.emit({
      count: this.count(),
      pageSize: this.pageSize(),
      limit: this.limit(),
      offset: this.correctedOffset(),
      sorts: this.sorts()
    });
    this.sort.emit(event);
  }
  /**
   * Toggle all row selection
   */
  onHeaderSelect() {
    if (this.selectAllRowsOnPage()) {
      const {
        first,
        last
      } = this._bodyComponent().indexes();
      const allSelected = this.selected().length === last - first;
      if (!allSelected) {
        this.selected.set(this._internalRows().slice(first, last).filter((row) => !!row));
      } else {
        this.selected.set([]);
      }
    } else {
      let relevantRows;
      const disableRowCheckFn = this.disableRowCheck();
      if (disableRowCheckFn) {
        relevantRows = (this.rows() ?? []).filter((row) => row && !disableRowCheckFn(row));
      } else {
        relevantRows = (this.rows() ?? []).filter((row) => !!row);
      }
      const allSelected = this.selected().length === relevantRows.length;
      if (!allSelected) {
        this.selected.set(relevantRows);
      } else {
        this.selected.set([]);
      }
    }
    this.select.emit({
      selected: this.selected()
    });
  }
  /**
   * A row was selected from body
   */
  onBodySelect(selected) {
    this.select.emit({
      selected
    });
  }
  /**
   * A row was expanded or collapsed for tree
   */
  onTreeAction(event) {
    const row = event.row;
    const treeToRel = this.treeToRelation();
    const rowIndex = (this.rows() ?? []).findIndex((r) => r && r[treeToRel] === event.row[treeToRel]);
    this.treeAction.emit({
      row,
      rowIndex
    });
  }
  ngOnDestroy() {
    this._subscriptions.forEach((subscription) => subscription.unsubscribe());
  }
  static {
    this.\u0275fac = function DatatableComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DatatableComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _DatatableComponent,
      selectors: [["ngx-datatable"]],
      contentQueries: function DatatableComponent_ContentQueries(rf, ctx, dirIndex) {
        if (rf & 1) {
          \u0275\u0275contentQuerySignal(dirIndex, ctx.columnTemplates, DataTableColumnDirective, 4)(dirIndex, ctx._footer, DatatableFooterDirective, 5)(dirIndex, ctx._rowDefTemplate, DatatableRowDefDirective, 5, TemplateRef);
          \u0275\u0275contentQuery(dirIndex, DatatableRowDetailDirective, 5)(dirIndex, DatatableGroupHeaderDirective, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(3);
          let _t;
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rowDetail = _t.first);
          \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.groupHeader = _t.first);
        }
      },
      viewQuery: function DatatableComponent_Query(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275viewQuerySignal(ctx._bodyComponent, DataTableBodyComponent, 5)(ctx._headerElement, DataTableHeaderComponent, 5, ElementRef)(ctx._bodyElement, DataTableBodyComponent, 5, ElementRef)(ctx._footerComponent, DataTableFooterComponent, 5);
        }
        if (rf & 2) {
          \u0275\u0275queryAdvance(4);
        }
      },
      hostAttrs: [1, "ngx-datatable"],
      hostVars: 22,
      hostBindings: function DatatableComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("resize", function DatatableComponent_resize_HostBindingHandler() {
            return ctx.onWindowResize();
          }, \u0275\u0275resolveWindow);
        }
        if (rf & 2) {
          \u0275\u0275classProp("fixed-header", ctx._isFixedHeader())("fixed-row", ctx.rowHeight() !== "auto")("scroll-vertical", ctx.scrollbarV())("virtualized", ctx.virtualization())("scroll-horz", ctx.scrollbarH())("selectable", ctx.selectionType() !== void 0)("checkbox-selection", ctx.selectionType() === "checkbox")("cell-selection", ctx.selectionType() === "cell")("single-selection", ctx.selectionType() === "single")("multi-selection", ctx.selectionType() === "multi")("multi-click-selection", ctx.selectionType() === "multiClick");
        }
      },
      inputs: {
        targetMarkerTemplate: [1, "targetMarkerTemplate"],
        rows: [1, "rows"],
        groupRowsBy: [1, "groupRowsBy"],
        groupedRows: [1, "groupedRows"],
        columns: [1, "columns"],
        selected: [1, "selected"],
        scrollbarV: [1, "scrollbarV"],
        scrollbarVDynamic: [1, "scrollbarVDynamic"],
        scrollbarH: [1, "scrollbarH"],
        rowHeight: [1, "rowHeight"],
        columnMode: [1, "columnMode"],
        headerHeight: [1, "headerHeight"],
        footerHeight: [1, "footerHeight"],
        externalPaging: [1, "externalPaging"],
        externalSorting: [1, "externalSorting"],
        limit: [1, "limit"],
        count: [1, "count"],
        offset: [1, "offset"],
        loadingIndicator: [1, "loadingIndicator"],
        ghostLoadingIndicator: [1, "ghostLoadingIndicator"],
        selectionType: [1, "selectionType"],
        reorderable: [1, "reorderable"],
        swapColumns: [1, "swapColumns"],
        sortType: [1, "sortType"],
        sorts: [1, "sorts"],
        cssClasses: [1, "cssClasses"],
        messages: [1, "messages"],
        rowClass: [1, "rowClass"],
        selectCheck: [1, "selectCheck"],
        displayCheck: [1, "displayCheck"],
        groupExpansionDefault: [1, "groupExpansionDefault"],
        trackByProp: [1, "trackByProp"],
        selectAllRowsOnPage: [1, "selectAllRowsOnPage"],
        virtualization: [1, "virtualization"],
        treeFromRelation: [1, "treeFromRelation"],
        treeToRelation: [1, "treeToRelation"],
        summaryRow: [1, "summaryRow"],
        summaryHeight: [1, "summaryHeight"],
        summaryPosition: [1, "summaryPosition"],
        disableRowCheck: [1, "disableRowCheck"],
        rowDraggable: [1, "rowDraggable"],
        enableClearingSortState: [1, "enableClearingSortState"],
        rowIdentity: [1, "rowIdentity"]
      },
      outputs: {
        selected: "selectedChange",
        offset: "offsetChange",
        sorts: "sortsChange",
        scroll: "scroll",
        activate: "activate",
        select: "select",
        sort: "sort",
        page: "page",
        reorder: "reorder",
        resize: "resize",
        tableContextmenu: "tableContextmenu",
        treeAction: "treeAction",
        rowDragEvents: "rowDragEvents"
      },
      features: [\u0275\u0275ProvidersFeature([{
        provide: DATATABLE_COMPONENT_TOKEN,
        useExisting: _DatatableComponent
      }])],
      ngContentSelectors: _c6,
      decls: 9,
      vars: 39,
      consts: [["visibilityObserver", "", 3, "visible"], ["role", "table"], ["role", "rowgroup", 3, "sorts", "sortType", "scrollbarH", "innerWidth", "offsetX", "dealsWithGroup", "columns", "headerHeight", "reorderable", "targetMarkerTemplate", "sortAscendingIcon", "sortDescendingIcon", "sortUnsetIcon", "allRowsSelected", "selectionType", "verticalScrollVisible", "enableClearingSortState", "ariaHeaderCheckboxMessage"], ["tabindex", "0", "role", "rowgroup", 3, "selectedChange", "page", "activate", "rowContextmenu", "scroll", "treeAction", "groupedRows", "rows", "groupExpansionDefault", "scrollbarV", "scrollbarH", "virtualization", "loadingIndicator", "ghostLoadingIndicator", "externalPaging", "rowHeight", "rowCount", "offset", "trackByProp", "columns", "pageSize", "offsetX", "rowDetail", "groupHeader", "innerWidth", "bodyHeight", "selectionType", "rowIdentity", "rowClass", "selectCheck", "displayCheck", "summaryRow", "summaryHeight", "summaryPosition", "verticalScrollVisible", "ariaRowCheckboxMessage", "ariaGroupHeaderCheckboxMessage", "disableRowCheck", "rowDraggable", "rowDragEvents", "rowDefTemplate", "cssClasses", "selected"], [3, "rowCount", "groupCount", "pageSize", "offset", "footerHeight", "footerTemplate", "totalMessage", "pagerLeftArrowIcon", "pagerRightArrowIcon", "pagerPreviousIcon", "selectedCount", "selectedMessage", "pagerNextIcon"], ["role", "rowgroup", 3, "sort", "resize", "resizing", "reorder", "select", "columnContextmenu", "sorts", "sortType", "scrollbarH", "innerWidth", "offsetX", "dealsWithGroup", "columns", "headerHeight", "reorderable", "targetMarkerTemplate", "sortAscendingIcon", "sortDescendingIcon", "sortUnsetIcon", "allRowsSelected", "selectionType", "verticalScrollVisible", "enableClearingSortState", "ariaHeaderCheckboxMessage"], ["role", "row"], ["role", "cell", 1, "empty-row", 3, "innerHTML"], [3, "page", "rowCount", "groupCount", "pageSize", "offset", "footerHeight", "footerTemplate", "totalMessage", "pagerLeftArrowIcon", "pagerRightArrowIcon", "pagerPreviousIcon", "selectedCount", "selectedMessage", "pagerNextIcon"]],
      template: function DatatableComponent_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef(_c5);
          \u0275\u0275elementStart(0, "div", 0);
          \u0275\u0275listener("visible", function DatatableComponent_Template_div_visible_0_listener() {
            return ctx.recalculate();
          });
          \u0275\u0275elementStart(1, "div", 1);
          \u0275\u0275conditionalCreate(2, DatatableComponent_Conditional_2_Template, 1, 18, "datatable-header", 2);
          \u0275\u0275elementStart(3, "datatable-body", 3);
          \u0275\u0275twoWayListener("selectedChange", function DatatableComponent_Template_datatable_body_selectedChange_3_listener($event) {
            \u0275\u0275twoWayBindingSet(ctx.selected, $event) || (ctx.selected = $event);
            return $event;
          });
          \u0275\u0275listener("page", function DatatableComponent_Template_datatable_body_page_3_listener($event) {
            return ctx.onBodyPage($event);
          })("activate", function DatatableComponent_Template_datatable_body_activate_3_listener($event) {
            return ctx.activate.emit($event);
          })("rowContextmenu", function DatatableComponent_Template_datatable_body_rowContextmenu_3_listener($event) {
            return ctx.onRowContextmenu($event);
          })("selectedChange", function DatatableComponent_Template_datatable_body_selectedChange_3_listener($event) {
            return ctx.onBodySelect($event);
          })("scroll", function DatatableComponent_Template_datatable_body_scroll_3_listener($event) {
            return ctx.onBodyScroll($event);
          })("treeAction", function DatatableComponent_Template_datatable_body_treeAction_3_listener($event) {
            return ctx.onTreeAction($event);
          });
          \u0275\u0275projection(4, 0, ["ngProjectAs", "[loading-indicator]", 5, ["", "loading-indicator", ""]], DatatableComponent_ProjectionFallback_4_Template, 1, 0);
          \u0275\u0275projection(6, 1, ["ngProjectAs", "[empty-content]", 5, ["", "empty-content", ""]], DatatableComponent_ProjectionFallback_6_Template, 2, 1);
          \u0275\u0275elementEnd()();
          \u0275\u0275conditionalCreate(8, DatatableComponent_Conditional_8_Template, 1, 13, "datatable-footer", 4);
          \u0275\u0275elementEnd();
        }
        if (rf & 2) {
          \u0275\u0275advance(2);
          \u0275\u0275conditional(ctx.headerHeight() ? 2 : -1);
          \u0275\u0275advance();
          \u0275\u0275property("groupedRows", ctx._internalGroupedRows())("rows", ctx._internalRows())("groupExpansionDefault", ctx.groupExpansionDefault())("scrollbarV", ctx.scrollbarV())("scrollbarH", ctx.scrollbarH())("virtualization", ctx.virtualization())("loadingIndicator", ctx.loadingIndicator())("ghostLoadingIndicator", ctx.ghostLoadingIndicator())("externalPaging", ctx.externalPaging())("rowHeight", ctx.rowHeight())("rowCount", ctx.rowCount())("offset", ctx.correctedOffset())("trackByProp", ctx.trackByProp())("columns", ctx._internalColumns())("pageSize", ctx.pageSize())("offsetX", ctx._offsetX)("rowDetail", ctx.rowDetail)("groupHeader", ctx.groupHeader)("innerWidth", ctx._innerWidth())("bodyHeight", ctx.bodyHeight())("selectionType", ctx.selectionType())("rowIdentity", ctx.rowIdentity())("rowClass", ctx.rowClass())("selectCheck", ctx.selectCheck())("displayCheck", ctx.displayCheck())("summaryRow", ctx.summaryRow())("summaryHeight", ctx.summaryHeight())("summaryPosition", ctx.summaryPosition())("verticalScrollVisible", ctx.verticalScrollVisible)("ariaRowCheckboxMessage", ctx.messages().ariaRowCheckboxMessage ?? "Select row")("ariaGroupHeaderCheckboxMessage", ctx.messages().ariaGroupHeaderCheckboxMessage ?? "Select row group")("disableRowCheck", ctx.disableRowCheck())("rowDraggable", ctx.rowDraggable())("rowDragEvents", ctx.rowDragEvents)("rowDefTemplate", ctx._rowDefTemplate())("cssClasses", ctx.cssClasses());
          \u0275\u0275twoWayProperty("selected", ctx.selected);
          \u0275\u0275advance(5);
          \u0275\u0275conditional(ctx.footerHeight() ? 8 : -1);
        }
      },
      dependencies: [VisibilityDirective, DataTableHeaderComponent, DataTableBodyComponent, DataTableFooterComponent, ProgressBarComponent],
      styles: ["[_nghost-%COMP%]{display:block;overflow:hidden;justify-content:center;position:relative;transform:translateZ(0)}"],
      changeDetection: 0
    });
  }
};
__decorate([throttleable(5)], DatatableComponent.prototype, "onWindowResize", null);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DatatableComponent, [{
    type: Component,
    args: [{
      selector: "ngx-datatable",
      imports: [VisibilityDirective, DataTableHeaderComponent, DataTableBodyComponent, DataTableFooterComponent, ProgressBarComponent],
      providers: [{
        provide: DATATABLE_COMPONENT_TOKEN,
        useExisting: DatatableComponent
      }],
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        class: "ngx-datatable",
        "[class.fixed-header]": "_isFixedHeader()",
        "[class.fixed-row]": 'rowHeight() !== "auto"',
        "[class.scroll-vertical]": "scrollbarV()",
        "[class.virtualized]": "virtualization()",
        "[class.scroll-horz]": "scrollbarH()",
        "[class.selectable]": "selectionType() !== undefined",
        "[class.checkbox-selection]": 'selectionType() === "checkbox"',
        "[class.cell-selection]": 'selectionType() === "cell"',
        "[class.single-selection]": 'selectionType() === "single"',
        "[class.multi-selection]": 'selectionType() === "multi"',
        "[class.multi-click-selection]": 'selectionType() === "multiClick"'
      },
      template: `<div visibilityObserver (visible)="recalculate()">
  <div role="table">
    @if (headerHeight()) {
      <datatable-header
        role="rowgroup"
        [sorts]="sorts()"
        [sortType]="sortType()"
        [scrollbarH]="scrollbarH()"
        [innerWidth]="_innerWidth()"
        [offsetX]="_offsetX"
        [dealsWithGroup]="_internalGroupedRows() !== undefined"
        [columns]="_internalColumns()"
        [headerHeight]="headerHeight()"
        [reorderable]="reorderable()"
        [targetMarkerTemplate]="targetMarkerTemplate()"
        [sortAscendingIcon]="cssClasses().sortAscending"
        [sortDescendingIcon]="cssClasses().sortDescending"
        [sortUnsetIcon]="cssClasses().sortUnset"
        [allRowsSelected]="allRowsSelected()"
        [selectionType]="selectionType()"
        [verticalScrollVisible]="verticalScrollVisible"
        [enableClearingSortState]="enableClearingSortState()"
        [ariaHeaderCheckboxMessage]="messages().ariaHeaderCheckboxMessage ?? 'Select all rows'"
        (sort)="onColumnSort($event)"
        (resize)="onColumnResize($event)"
        (resizing)="onColumnResizing($event)"
        (reorder)="onColumnReorder($event)"
        (select)="onHeaderSelect()"
        (columnContextmenu)="onColumnContextmenu($event)"
      />
    }
    <datatable-body
      tabindex="0"
      role="rowgroup"
      [groupedRows]="_internalGroupedRows()"
      [rows]="_internalRows()"
      [groupExpansionDefault]="groupExpansionDefault()"
      [scrollbarV]="scrollbarV()"
      [scrollbarH]="scrollbarH()"
      [virtualization]="virtualization()"
      [loadingIndicator]="loadingIndicator()"
      [ghostLoadingIndicator]="ghostLoadingIndicator()"
      [externalPaging]="externalPaging()"
      [rowHeight]="rowHeight()"
      [rowCount]="rowCount()"
      [offset]="correctedOffset()"
      [trackByProp]="trackByProp()"
      [columns]="_internalColumns()"
      [pageSize]="pageSize()"
      [offsetX]="_offsetX"
      [rowDetail]="rowDetail"
      [groupHeader]="groupHeader"
      [innerWidth]="_innerWidth()"
      [bodyHeight]="bodyHeight()"
      [selectionType]="selectionType()"
      [rowIdentity]="rowIdentity()"
      [rowClass]="rowClass()"
      [selectCheck]="selectCheck()"
      [displayCheck]="displayCheck()"
      [summaryRow]="summaryRow()"
      [summaryHeight]="summaryHeight()"
      [summaryPosition]="summaryPosition()"
      [verticalScrollVisible]="verticalScrollVisible"
      [ariaRowCheckboxMessage]="messages().ariaRowCheckboxMessage ?? 'Select row'"
      [ariaGroupHeaderCheckboxMessage]="
        messages().ariaGroupHeaderCheckboxMessage ?? 'Select row group'
      "
      [disableRowCheck]="disableRowCheck()"
      [rowDraggable]="rowDraggable()"
      [rowDragEvents]="rowDragEvents"
      [rowDefTemplate]="_rowDefTemplate()"
      [cssClasses]="cssClasses()"
      [(selected)]="selected"
      (page)="onBodyPage($event)"
      (activate)="activate.emit($event)"
      (rowContextmenu)="onRowContextmenu($event)"
      (selectedChange)="onBodySelect($event)"
      (scroll)="onBodyScroll($event)"
      (treeAction)="onTreeAction($event)"
    >
      <ng-content select="[loading-indicator]" ngProjectAs="[loading-indicator]">
        <datatable-progress />
      </ng-content>
      <ng-content select="[empty-content]" ngProjectAs="[empty-content]">
        <div role="row">
          <div
            role="cell"
            class="empty-row"
            [innerHTML]="messages().emptyMessage ?? 'No data to display'"
          ></div>
        </div>
      </ng-content>
    </datatable-body>
  </div>
  @if (footerHeight()) {
    <datatable-footer
      [rowCount]="_internalGroupedRows() !== undefined ? _internalRows().length : rowCount()"
      [groupCount]="_internalGroupedRows() !== undefined ? rowCount() : undefined"
      [pageSize]="pageSize()"
      [offset]="correctedOffset()"
      [footerHeight]="footerHeight()"
      [footerTemplate]="_footer()"
      [totalMessage]="messages().totalMessage ?? 'total'"
      [pagerLeftArrowIcon]="cssClasses().pagerLeftArrow"
      [pagerRightArrowIcon]="cssClasses().pagerRightArrow"
      [pagerPreviousIcon]="cssClasses().pagerPrevious"
      [selectedCount]="selected().length"
      [selectedMessage]="!!selectionType() && (messages().selectedMessage ?? 'selected')"
      [pagerNextIcon]="cssClasses().pagerNext"
      (page)="onFooterPage($event)"
    />
  }
</div>
`,
      styles: [":host{display:block;overflow:hidden;justify-content:center;position:relative;transform:translateZ(0)}\n"]
    }]
  }], () => [], {
    targetMarkerTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "targetMarkerTemplate",
        required: false
      }]
    }],
    rows: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rows",
        required: false
      }]
    }],
    groupRowsBy: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupRowsBy",
        required: false
      }]
    }],
    groupedRows: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupedRows",
        required: false
      }]
    }],
    columns: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "columns",
        required: false
      }]
    }],
    selected: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selected",
        required: false
      }]
    }, {
      type: Output,
      args: ["selectedChange"]
    }],
    scrollbarV: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarV",
        required: false
      }]
    }],
    scrollbarVDynamic: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarVDynamic",
        required: false
      }]
    }],
    scrollbarH: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "scrollbarH",
        required: false
      }]
    }],
    rowHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowHeight",
        required: false
      }]
    }],
    columnMode: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "columnMode",
        required: false
      }]
    }],
    headerHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "headerHeight",
        required: false
      }]
    }],
    footerHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "footerHeight",
        required: false
      }]
    }],
    externalPaging: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "externalPaging",
        required: false
      }]
    }],
    externalSorting: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "externalSorting",
        required: false
      }]
    }],
    limit: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "limit",
        required: false
      }]
    }],
    count: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "count",
        required: false
      }]
    }],
    offset: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "offset",
        required: false
      }]
    }, {
      type: Output,
      args: ["offsetChange"]
    }],
    loadingIndicator: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "loadingIndicator",
        required: false
      }]
    }],
    ghostLoadingIndicator: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "ghostLoadingIndicator",
        required: false
      }]
    }],
    selectionType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectionType",
        required: false
      }]
    }],
    reorderable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "reorderable",
        required: false
      }]
    }],
    swapColumns: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "swapColumns",
        required: false
      }]
    }],
    sortType: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sortType",
        required: false
      }]
    }],
    sorts: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "sorts",
        required: false
      }]
    }, {
      type: Output,
      args: ["sortsChange"]
    }],
    cssClasses: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "cssClasses",
        required: false
      }]
    }],
    messages: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "messages",
        required: false
      }]
    }],
    rowClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowClass",
        required: false
      }]
    }],
    selectCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectCheck",
        required: false
      }]
    }],
    displayCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "displayCheck",
        required: false
      }]
    }],
    groupExpansionDefault: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "groupExpansionDefault",
        required: false
      }]
    }],
    trackByProp: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "trackByProp",
        required: false
      }]
    }],
    selectAllRowsOnPage: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "selectAllRowsOnPage",
        required: false
      }]
    }],
    virtualization: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "virtualization",
        required: false
      }]
    }],
    treeFromRelation: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "treeFromRelation",
        required: false
      }]
    }],
    treeToRelation: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "treeToRelation",
        required: false
      }]
    }],
    summaryRow: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryRow",
        required: false
      }]
    }],
    summaryHeight: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryHeight",
        required: false
      }]
    }],
    summaryPosition: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "summaryPosition",
        required: false
      }]
    }],
    disableRowCheck: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disableRowCheck",
        required: false
      }]
    }],
    rowDraggable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowDraggable",
        required: false
      }]
    }],
    enableClearingSortState: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "enableClearingSortState",
        required: false
      }]
    }],
    scroll: [{
      type: Output,
      args: ["scroll"]
    }],
    activate: [{
      type: Output,
      args: ["activate"]
    }],
    select: [{
      type: Output,
      args: ["select"]
    }],
    sort: [{
      type: Output,
      args: ["sort"]
    }],
    page: [{
      type: Output,
      args: ["page"]
    }],
    reorder: [{
      type: Output,
      args: ["reorder"]
    }],
    resize: [{
      type: Output,
      args: ["resize"]
    }],
    tableContextmenu: [{
      type: Output,
      args: ["tableContextmenu"]
    }],
    treeAction: [{
      type: Output,
      args: ["treeAction"]
    }],
    rowDragEvents: [{
      type: Output,
      args: ["rowDragEvents"]
    }],
    columnTemplates: [{
      type: ContentChildren,
      args: [forwardRef(() => DataTableColumnDirective), {
        isSignal: true
      }]
    }],
    rowDetail: [{
      type: ContentChild,
      args: [DatatableRowDetailDirective]
    }],
    groupHeader: [{
      type: ContentChild,
      args: [DatatableGroupHeaderDirective]
    }],
    _footer: [{
      type: ContentChild,
      args: [forwardRef(() => DatatableFooterDirective), {
        isSignal: true
      }]
    }],
    _bodyComponent: [{
      type: ViewChild,
      args: [forwardRef(() => DataTableBodyComponent), {
        isSignal: true
      }]
    }],
    _headerElement: [{
      type: ViewChild,
      args: [forwardRef(() => DataTableHeaderComponent), __spreadProps(__spreadValues({}, {
        read: ElementRef
      }), {
        isSignal: true
      })]
    }],
    _bodyElement: [{
      type: ViewChild,
      args: [forwardRef(() => DataTableBodyComponent), __spreadProps(__spreadValues({}, {
        read: ElementRef
      }), {
        isSignal: true
      })]
    }],
    _rowDefTemplate: [{
      type: ContentChild,
      args: [forwardRef(() => DatatableRowDefDirective), __spreadProps(__spreadValues({}, {
        read: TemplateRef
      }), {
        isSignal: true
      })]
    }],
    _footerComponent: [{
      type: ViewChild,
      args: [forwardRef(() => DataTableFooterComponent), {
        isSignal: true
      }]
    }],
    rowIdentity: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rowIdentity",
        required: false
      }]
    }],
    onWindowResize: [{
      type: HostListener,
      args: ["window:resize"]
    }]
  });
})();
var DisableRowDirective = class _DisableRowDirective {
  constructor() {
    this.elementRef = inject(ElementRef);
    this.disabled = input(false, ...ngDevMode ? [{
      debugName: "disabled",
      transform: booleanAttribute
    }] : [{
      transform: booleanAttribute
    }]);
    effect(() => {
      if (this.disabled()) {
        this.disableAllElements();
      }
    });
  }
  disableAllElements() {
    const hostElement = this.elementRef?.nativeElement;
    if (!hostElement) {
      return;
    }
    Array.from(hostElement.querySelectorAll("*")).forEach((child) => {
      child.setAttribute("disabled", "");
    });
  }
  static {
    this.\u0275fac = function DisableRowDirective_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DisableRowDirective)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _DisableRowDirective,
      selectors: [["", "disable-row", ""]],
      inputs: {
        disabled: [1, "disabled"]
      }
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DisableRowDirective, [{
    type: Directive,
    args: [{
      selector: "[disable-row]"
    }]
  }], () => [], {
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
var NgxDatatableModule = class _NgxDatatableModule {
  /**
   * Configure global configuration via INgxDatatableConfig
   * @param configuration
   */
  static forRoot(configuration) {
    return {
      ngModule: _NgxDatatableModule,
      providers: [providedNgxDatatableConfig(configuration)]
    };
  }
  static {
    this.\u0275fac = function NgxDatatableModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgxDatatableModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
      type: _NgxDatatableModule,
      imports: [DataTableFooterTemplateDirective, DatatableComponent, DataTableColumnDirective, DatatableRowDetailDirective, DatatableGroupHeaderDirective, DatatableRowDetailTemplateDirective, DataTableColumnHeaderDirective, DataTableColumnCellDirective, DataTableColumnGhostCellDirective, DataTableColumnCellTreeToggle, DatatableFooterDirective, DatatablePagerComponent, DatatableGroupHeaderTemplateDirective, DisableRowDirective, DatatableRowDefComponent, DatatableRowDefDirective],
      exports: [DatatableComponent, DatatableRowDetailDirective, DatatableGroupHeaderDirective, DatatableRowDetailTemplateDirective, DataTableColumnDirective, DataTableColumnHeaderDirective, DataTableColumnCellDirective, DataTableColumnGhostCellDirective, DataTableColumnCellTreeToggle, DataTableFooterTemplateDirective, DatatableFooterDirective, DatatablePagerComponent, DatatableGroupHeaderTemplateDirective, DisableRowDirective, DatatableRowDefComponent, DatatableRowDefDirective]
    });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgxDatatableModule, [{
    type: NgModule,
    args: [{
      imports: [DataTableFooterTemplateDirective, DatatableComponent, DataTableColumnDirective, DatatableRowDetailDirective, DatatableGroupHeaderDirective, DatatableRowDetailTemplateDirective, DataTableColumnHeaderDirective, DataTableColumnCellDirective, DataTableColumnGhostCellDirective, DataTableColumnCellTreeToggle, DatatableFooterDirective, DatatablePagerComponent, DatatableGroupHeaderTemplateDirective, DisableRowDirective, DatatableRowDefComponent, DatatableRowDefDirective],
      exports: [DatatableComponent, DatatableRowDetailDirective, DatatableGroupHeaderDirective, DatatableRowDetailTemplateDirective, DataTableColumnDirective, DataTableColumnHeaderDirective, DataTableColumnCellDirective, DataTableColumnGhostCellDirective, DataTableColumnCellTreeToggle, DataTableFooterTemplateDirective, DatatableFooterDirective, DatatablePagerComponent, DatatableGroupHeaderTemplateDirective, DisableRowDirective, DatatableRowDefComponent, DatatableRowDefDirective]
    }]
  }], null, null);
})();

// node_modules/@ng-bootstrap/ng-bootstrap/fesm2022/ng-bootstrap-ng-bootstrap-tooltip.mjs
var _c03 = ["*"];
var NgbTooltipConfig = class _NgbTooltipConfig {
  constructor() {
    this._ngbConfig = inject(NgbConfig);
    this.autoClose = true;
    this.placement = "auto";
    this.popperOptions = (options) => options;
    this.triggers = "hover focus";
    this.disableTooltip = false;
    this.openDelay = 0;
    this.closeDelay = 0;
  }
  get animation() {
    return this._animation ?? this._ngbConfig.animation;
  }
  set animation(animation) {
    this._animation = animation;
  }
  static {
    this.\u0275fac = function NgbTooltipConfig_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbTooltipConfig)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _NgbTooltipConfig,
      factory: _NgbTooltipConfig.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbTooltipConfig, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var nextId = 0;
var NgbTooltipWindow = class _NgbTooltipWindow {
  static {
    this.\u0275fac = function NgbTooltipWindow_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbTooltipWindow)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
      type: _NgbTooltipWindow,
      selectors: [["ngb-tooltip-window"]],
      hostAttrs: ["role", "tooltip"],
      hostVars: 5,
      hostBindings: function NgbTooltipWindow_HostBindings(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275listener("mouseenter", function NgbTooltipWindow_mouseenter_HostBindingHandler() {
            return ctx.onMouseEnter();
          })("mouseleave", function NgbTooltipWindow_mouseleave_HostBindingHandler() {
            return ctx.onMouseLeave();
          });
        }
        if (rf & 2) {
          \u0275\u0275domProperty("id", ctx.id);
          \u0275\u0275classMap("tooltip" + (ctx.tooltipClass ? " " + ctx.tooltipClass : ""));
          \u0275\u0275classProp("fade", ctx.animation);
        }
      },
      inputs: {
        animation: "animation",
        id: "id",
        tooltipClass: "tooltipClass",
        onMouseEnter: "onMouseEnter",
        onMouseLeave: "onMouseLeave"
      },
      ngContentSelectors: _c03,
      decls: 3,
      vars: 0,
      consts: [["data-popper-arrow", "", 1, "tooltip-arrow"], [1, "tooltip-inner"]],
      template: function NgbTooltipWindow_Template(rf, ctx) {
        if (rf & 1) {
          \u0275\u0275projectionDef();
          \u0275\u0275domElement(0, "div", 0);
          \u0275\u0275domElementStart(1, "div", 1);
          \u0275\u0275projection(2);
          \u0275\u0275domElementEnd();
        }
      },
      styles: ["ngb-tooltip-window{pointer-events:none;position:absolute}ngb-tooltip-window .tooltip-inner{pointer-events:auto}ngb-tooltip-window.bs-tooltip-top,ngb-tooltip-window.bs-tooltip-bottom{padding-left:0;padding-right:0}ngb-tooltip-window.bs-tooltip-start,ngb-tooltip-window.bs-tooltip-end{padding-top:0;padding-bottom:0}\n"],
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbTooltipWindow, [{
    type: Component,
    args: [{
      selector: "ngb-tooltip-window",
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      host: {
        "[class]": '"tooltip" + (tooltipClass ? " " + tooltipClass : "")',
        "[class.fade]": "animation",
        role: "tooltip",
        "[id]": "id",
        "(mouseenter)": "onMouseEnter()",
        "(mouseleave)": "onMouseLeave()"
      },
      template: `
		<div class="tooltip-arrow" data-popper-arrow></div>
		<div class="tooltip-inner">
			<ng-content />
		</div>
	`,
      styles: ["ngb-tooltip-window{pointer-events:none;position:absolute}ngb-tooltip-window .tooltip-inner{pointer-events:auto}ngb-tooltip-window.bs-tooltip-top,ngb-tooltip-window.bs-tooltip-bottom{padding-left:0;padding-right:0}ngb-tooltip-window.bs-tooltip-start,ngb-tooltip-window.bs-tooltip-end{padding-top:0;padding-bottom:0}\n"]
    }]
  }], null, {
    animation: [{
      type: Input
    }],
    id: [{
      type: Input
    }],
    tooltipClass: [{
      type: Input
    }],
    onMouseEnter: [{
      type: Input
    }],
    onMouseLeave: [{
      type: Input
    }]
  });
})();
var NgbTooltip = class _NgbTooltip {
  constructor() {
    this._config = inject(NgbTooltipConfig);
    this.animation = this._config.animation;
    this.autoClose = this._config.autoClose;
    this.placement = this._config.placement;
    this.popperOptions = this._config.popperOptions;
    this.triggers = this._config.triggers;
    this.container = this._config.container;
    this.disableTooltip = this._config.disableTooltip;
    this.tooltipClass = this._config.tooltipClass;
    this.openDelay = this._config.openDelay;
    this.closeDelay = this._config.closeDelay;
    this.shown = new EventEmitter();
    this.hidden = new EventEmitter();
    this._nativeElement = inject(ElementRef).nativeElement;
    this._ngZone = inject(NgZone);
    this._document = inject(DOCUMENT);
    this._changeDetector = inject(ChangeDetectorRef);
    this._injector = inject(Injector);
    this._ngbTooltipWindowId = `ngb-tooltip-${nextId++}`;
    this._popupService = new PopupService(NgbTooltipWindow);
    this._windowRef = null;
    this._positioning = ngbPositioning();
    this._mouseEnterTooltip = new Subject();
    this._mouseLeaveTooltip = new Subject();
    this._opening = true;
    this._transitioning = false;
  }
  /**
   * The string content or a `TemplateRef` for the content to be displayed in the tooltip.
   *
   * If the content if falsy, the tooltip won't open.
   */
  set ngbTooltip(value) {
    this._ngbTooltip = value;
    if (!value && this._windowRef) {
      this.close();
    }
  }
  get ngbTooltip() {
    return this._ngbTooltip;
  }
  /**
   * Opens the tooltip.
   *
   * This is considered to be a "manual" triggering.
   * The `context` is an optional value to be injected into the tooltip template when it is created.
   */
  open(context) {
    if (!this._opening && this._transitioning) {
      this._transitioning = false;
      ngbCompleteTransition(this._windowRef.location.nativeElement);
    }
    if (!this._windowRef && this._ngbTooltip && !this.disableTooltip) {
      const {
        windowRef,
        transition$
      } = this._popupService.open(this._ngbTooltip, context ?? this.tooltipContext, this.animation);
      this._opening = true;
      this._transitioning = true;
      this._windowRef = windowRef;
      this._windowRef.setInput("animation", this.animation);
      this._windowRef.setInput("tooltipClass", this.tooltipClass);
      this._windowRef.setInput("id", this._ngbTooltipWindowId);
      this._windowRef.setInput("onMouseEnter", () => this._mouseEnterTooltip.next());
      this._windowRef.setInput("onMouseLeave", () => this._mouseLeaveTooltip.next());
      this._getPositionTargetElement().setAttribute("aria-describedby", this._ngbTooltipWindowId);
      if (this.container === "body") {
        this._document.body.appendChild(this._windowRef.location.nativeElement);
      }
      this._windowRef.changeDetectorRef.detectChanges();
      this._windowRef.changeDetectorRef.markForCheck();
      this._ngZone.runOutsideAngular(() => {
        this._positioning.createPopper({
          hostElement: this._getPositionTargetElement(),
          targetElement: this._windowRef.location.nativeElement,
          placement: this.placement,
          baseClass: "bs-tooltip",
          updatePopperOptions: (options) => this.popperOptions(addPopperOffset([0, 6])(options))
        });
        Promise.resolve().then(() => {
          this._positioning.update();
        });
        this._afterRenderRef = afterEveryRender({
          mixedReadWrite: () => {
            this._positioning.update();
          }
        }, {
          injector: this._injector
        });
      });
      ngbAutoClose(this._ngZone, this._document, this.autoClose, () => this.close(), this.hidden, [this._windowRef.location.nativeElement], [this._nativeElement]);
      transition$.subscribe(() => {
        if (this._transitioning) {
          this._transitioning = false;
          this.shown.emit();
        }
      });
    }
  }
  /**
   * Closes the tooltip.
   *
   * This is considered to be a "manual" triggering of the tooltip.
   */
  close(animation = this.animation) {
    if (this._opening && this._transitioning) {
      this._transitioning = false;
      ngbCompleteTransition(this._windowRef.location.nativeElement);
    }
    if (this._windowRef != null) {
      this._getPositionTargetElement().removeAttribute("aria-describedby");
      this._opening = false;
      this._transitioning = true;
      this._popupService.close(animation).subscribe(() => {
        this._windowRef = null;
        this._positioning.destroy();
        this._afterRenderRef?.destroy();
        if (this._transitioning) {
          this._transitioning = false;
          this.hidden.emit();
        }
        this._changeDetector.markForCheck();
      });
    }
  }
  /**
   * Toggles the tooltip.
   *
   * This is considered to be a "manual" triggering of the tooltip.
   */
  toggle() {
    if (this._windowRef) {
      this.close();
    } else {
      this.open();
    }
  }
  /**
   * Returns `true`, if the tooltip is currently shown.
   */
  isOpen() {
    return this._windowRef != null;
  }
  ngOnInit() {
    this._unregisterListenersFn = listenToTriggers(this._nativeElement, this.triggers, this.isOpen.bind(this), this.open.bind(this), this.close.bind(this), +this.openDelay, +this.closeDelay, this._mouseEnterTooltip, this._mouseLeaveTooltip);
  }
  ngOnChanges({
    tooltipClass
  }) {
    if (tooltipClass && this.isOpen()) {
      this._windowRef.setInput("tooltipClass", tooltipClass.currentValue);
    }
  }
  ngOnDestroy() {
    this.close(false);
    this._unregisterListenersFn?.();
  }
  _getPositionTargetElement() {
    return (isString(this.positionTarget) ? this._document.querySelector(this.positionTarget) : this.positionTarget) || this._nativeElement;
  }
  static {
    this.\u0275fac = function NgbTooltip_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbTooltip)();
    };
  }
  static {
    this.\u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
      type: _NgbTooltip,
      selectors: [["", "ngbTooltip", ""]],
      inputs: {
        animation: "animation",
        autoClose: "autoClose",
        placement: "placement",
        popperOptions: "popperOptions",
        triggers: "triggers",
        positionTarget: "positionTarget",
        container: "container",
        disableTooltip: "disableTooltip",
        tooltipClass: "tooltipClass",
        tooltipContext: "tooltipContext",
        openDelay: "openDelay",
        closeDelay: "closeDelay",
        ngbTooltip: "ngbTooltip"
      },
      outputs: {
        shown: "shown",
        hidden: "hidden"
      },
      exportAs: ["ngbTooltip"],
      features: [\u0275\u0275NgOnChangesFeature]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbTooltip, [{
    type: Directive,
    args: [{
      selector: "[ngbTooltip]",
      exportAs: "ngbTooltip"
    }]
  }], null, {
    animation: [{
      type: Input
    }],
    autoClose: [{
      type: Input
    }],
    placement: [{
      type: Input
    }],
    popperOptions: [{
      type: Input
    }],
    triggers: [{
      type: Input
    }],
    positionTarget: [{
      type: Input
    }],
    container: [{
      type: Input
    }],
    disableTooltip: [{
      type: Input
    }],
    tooltipClass: [{
      type: Input
    }],
    tooltipContext: [{
      type: Input
    }],
    openDelay: [{
      type: Input
    }],
    closeDelay: [{
      type: Input
    }],
    shown: [{
      type: Output
    }],
    hidden: [{
      type: Output
    }],
    ngbTooltip: [{
      type: Input
    }]
  });
})();
var NgbTooltipModule = class _NgbTooltipModule {
  static {
    this.\u0275fac = function NgbTooltipModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgbTooltipModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
      type: _NgbTooltipModule,
      imports: [NgbTooltip],
      exports: [NgbTooltip]
    });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgbTooltipModule, [{
    type: NgModule,
    args: [{
      imports: [NgbTooltip],
      exports: [NgbTooltip]
    }]
  }], null, null);
})();

export {
  NgbConfig,
  ngbPositioning,
  isString,
  isDefined,
  reflow,
  ngbRunTransition,
  ngbCompleteTransition,
  ngbCollapsingTransition,
  ngbAutoClose,
  addPopperOffset,
  PopupService,
  listenToTriggers,
  NgbModal,
  NgbTooltip,
  AccountService,
  Permissions,
  DatatableComponent,
  NgxDatatableModule
};
//# sourceMappingURL=chunk-IQGYZMRT.js.map
