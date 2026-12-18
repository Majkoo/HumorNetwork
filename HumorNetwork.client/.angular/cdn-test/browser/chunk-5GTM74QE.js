import {
  AlertService,
  AuthService,
  CheckboxControlValueAccessor,
  ConfigurationService,
  DefaultValueAccessor,
  DialogType,
  FormsModule,
  MessageSeverity,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  Utilities,
  ɵNgNoValidate
} from "./chunk-X7XS6XI7.js";
import {
  NgClass
} from "./chunk-2K2KGLE4.js";
import {
  Component,
  Input,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-WVYY4ATU.js";

// src/app/models/user-login.model.ts
var UserLogin = class {
  userName;
  password;
  rememberMe;
  constructor(userName = "", password = "", rememberMe) {
    this.userName = userName;
    this.password = password;
    this.rememberMe = rememberMe;
  }
};

// src/app/components/login/login.component.ts
var _c0 = (a0, a1) => ({ "is-valid": a0, "is-invalid": a1 });
function LoginComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function LoginComponent_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, " Username is required ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, " Password is required ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_9_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 27);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", "Logging in...", " ");
  }
}
function LoginComponent_Conditional_9_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", "Login", " ");
  }
}
function LoginComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 13, 0);
    \u0275\u0275listener("ngSubmit", function LoginComponent_Conditional_9_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const f_r4 = \u0275\u0275reference(1);
      const username_r5 = \u0275\u0275reference(7);
      const password_r6 = \u0275\u0275reference(14);
      const ctx_r1 = \u0275\u0275nextContext();
      f_r4.form.valid ? ctx_r1.login() : !username_r5.valid && ctx_r1.showErrorAlert("Username is required", "Please enter a valid username");
      return \u0275\u0275resetView(!password_r6.valid && ctx_r1.showErrorAlert("Password is required", "Please enter a valid password"));
    });
    \u0275\u0275elementStart(2, "div", 14)(3, "label", 15);
    \u0275\u0275text(4, "Username:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 16)(6, "input", 17, 1);
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Conditional_9_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.userLogin.userName, $event) || (ctx_r1.userLogin.userName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, LoginComponent_Conditional_9_Conditional_8_Template, 2, 0, "span", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 14)(10, "label", 19);
    \u0275\u0275text(11, "Password:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 16)(13, "input", 20, 2);
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Conditional_9_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.userLogin.password, $event) || (ctx_r1.userLogin.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, LoginComponent_Conditional_9_Conditional_15_Template, 2, 0, "span", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 14)(17, "div", 21)(18, "div", 22)(19, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Conditional_9_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.userLogin.rememberMe, $event) || (ctx_r1.userLogin.rememberMe = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "label", 24);
    \u0275\u0275text(21, "Remember me");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(22, "div", 14)(23, "div", 21)(24, "div", 25)(25, "button", 26);
    \u0275\u0275conditionalCreate(26, LoginComponent_Conditional_9_Conditional_26_Template, 2, 1)(27, LoginComponent_Conditional_9_Conditional_27_Template, 1, 1);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const f_r4 = \u0275\u0275reference(1);
    const username_r5 = \u0275\u0275reference(7);
    const password_r6 = \u0275\u0275reference(14);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(9, _c0, f_r4.submitted && username_r5.valid, f_r4.submitted && !username_r5.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.userLogin.userName);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(f_r4.submitted && !username_r5.valid ? 8 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(12, _c0, f_r4.submitted && password_r6.valid, f_r4.submitted && !password_r6.valid));
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.userLogin.password);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(f_r4.submitted && !password_r6.valid ? 15 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.userLogin.rememberMe);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r1.isLoading);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isLoading ? 26 : 27);
  }
}
var LoginComponent = class _LoginComponent {
  alertService = inject(AlertService);
  authService = inject(AuthService);
  configurations = inject(ConfigurationService);
  userLogin = new UserLogin();
  isLoading = false;
  formResetToggle = true;
  modalClosedCallback;
  loginStatusSubscription;
  isModal = false;
  ngOnInit() {
    this.userLogin.rememberMe = this.authService.rememberMe;
    if (this.getShouldRedirect()) {
      this.authService.redirectLoginUser();
    } else {
      this.loginStatusSubscription = this.authService.getLoginStatusEvent().subscribe(() => {
        if (this.getShouldRedirect()) {
          this.authService.redirectLoginUser();
        }
      });
    }
  }
  ngOnDestroy() {
    this.loginStatusSubscription?.unsubscribe();
  }
  getShouldRedirect() {
    return !this.isModal && this.authService.isLoggedIn && !this.authService.isSessionExpired;
  }
  showErrorAlert(caption, message) {
    this.alertService.showMessage(caption, message, MessageSeverity.error);
  }
  closeModal() {
    if (this.modalClosedCallback) {
      this.modalClosedCallback();
    }
  }
  login() {
    this.isLoading = true;
    this.alertService.startLoadingMessage("", "Attempting login...");
    this.authService.loginWithPassword(this.userLogin.userName, this.userLogin.password, this.userLogin.rememberMe).subscribe({
      next: (user) => {
        setTimeout(() => {
          this.alertService.stopLoadingMessage();
          this.isLoading = false;
          this.reset();
          if (!this.isModal) {
            this.alertService.showMessage("Login", `Welcome ${user.userName}!`, MessageSeverity.success);
          } else {
            this.alertService.showMessage("Login", `Session for ${user.userName} restored!`, MessageSeverity.success);
            setTimeout(() => {
              this.alertService.showStickyMessage("Session Restored", "Please try your last operation again", MessageSeverity.default);
            }, 500);
            this.closeModal();
          }
        }, 500);
      },
      error: (error) => {
        this.alertService.stopLoadingMessage();
        if (Utilities.checkNoNetwork(error)) {
          this.alertService.showStickyMessage(Utilities.noNetworkMessageCaption, Utilities.noNetworkMessageDetail, MessageSeverity.error, error);
          this.offerBackendDevServer();
        } else {
          const errorMessage = Utilities.getHttpResponseMessage(error);
          if (errorMessage) {
            this.alertService.showStickyMessage("Unable to login", this.mapLoginErrorMessage(errorMessage), MessageSeverity.error, error);
          } else {
            this.alertService.showStickyMessage("Unable to login", "An error occurred whilst logging in, please try again later.\nError: " + Utilities.stringify(error), MessageSeverity.error, error);
          }
        }
        setTimeout(() => {
          this.isLoading = false;
        }, 500);
      }
    });
  }
  offerBackendDevServer() {
    if (Utilities.checkIsLocalHost(location.origin) && Utilities.checkIsLocalHost(this.configurations.baseUrl)) {
      this.alertService.showDialog("Dear Developer!<br />It appears your backend Web API server is inaccessible or not running...<br />Would you want to temporarily switch to the fallback development API server below? (Or specify another)", DialogType.prompt, (value) => {
        this.configurations.baseUrl = value;
        this.alertService.showStickyMessage("API Changed!", "The target Web API has been changed to: " + value, MessageSeverity.warn);
      }, null, null, null, this.configurations.fallbackBaseUrl);
    }
  }
  mapLoginErrorMessage(error) {
    if (error === "invalid_username_or_password") {
      return "Invalid username or password";
    }
    return error;
  }
  reset() {
    this.formResetToggle = false;
    setTimeout(() => {
      this.formResetToggle = true;
    });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], inputs: { isModal: "isModal" }, decls: 10, vars: 2, consts: [["f", "ngForm"], ["username", "ngModel"], ["password", "ngModel"], [1, "d-flex", "h-90"], [1, "login-container", "m-auto"], [1, "card", "boxshadow"], [1, "card-header", "bg-primary", "text-white"], ["aria-hidden", "true", 1, "fa", "fa-lock"], ["type", "button", "aria-label", "Close", "tabindex", "-1", 1, "btn-close", "btn-close-white", "fs-sm", "float-end"], [1, "card-body"], [1, "col-md-10", "offset-md-1", "px-md-3"], ["name", "loginForm", "novalidate", "", 1, "login"], ["type", "button", "aria-label", "Close", "tabindex", "-1", 1, "btn-close", "btn-close-white", "fs-sm", "float-end", 3, "click"], ["name", "loginForm", "novalidate", "", 1, "login", 3, "ngSubmit"], [1, "mb-3", "row"], ["for", "login-username", 1, "col-form-label", "text-md-end", "col-md-4"], [1, "col-md-8"], ["type", "text", "id", "login-username", "name", "username", "placeholder", "Enter username", "autocomplete", "username", "required", "", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], [1, "invalid-feedback"], ["for", "login-password", 1, "col-form-label", "text-md-end", "col-md-4"], ["type", "password", "id", "login-password", "name", "password", "placeholder", "Enter password", "autocomplete", "current-password", "required", "", 1, "form-control", 3, "ngModelChange", "ngClass", "ngModel"], [1, "offset-md-4", "col-md-8"], [1, "form-check"], ["type", "checkbox", "id", "login-rememberme", "name", "rememberMe", 1, "form-check-input", 3, "ngModelChange", "ngModel"], ["for", "login-rememberme", 1, "form-check-label"], [1, "d-flex", "align-items-stretch"], ["type", "submit", 1, "btn", "btn-primary", "text-nowrap", 3, "disabled"], [1, "fa", "fa-circle-o-notch", "fa-spin"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "div", 6);
      \u0275\u0275element(4, "i", 7);
      \u0275\u0275text(5, " Login ");
      \u0275\u0275conditionalCreate(6, LoginComponent_Conditional_6_Template, 1, 0, "button", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 9)(8, "div", 10);
      \u0275\u0275conditionalCreate(9, LoginComponent_Conditional_9_Template, 28, 15, "form", 11);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.isModal ? 6 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.formResetToggle ? 9 : -1);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, NgClass], styles: ['\n\n.boxshadow[_ngcontent-%COMP%] {\n  position: relative;\n  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);\n  padding: 10px;\n  background: white;\n}\n.boxshadow[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  z-index: -1;\n  box-shadow: 0 15px 20px rgba(0, 0, 0, 0.3);\n  width: 70%;\n  left: 15%;\n  height: 100px;\n  bottom: 0;\n}\n.card-header[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.25rem;\n}\n.card-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  height: 1rem;\n}\n.last-control-group[_ngcontent-%COMP%] {\n  margin-bottom: -0.75rem;\n}\n.h-90[_ngcontent-%COMP%] {\n  height: 90%;\n}\n@media (min-width: 768px) {\n  .login-container[_ngcontent-%COMP%] {\n    width: 670px;\n  }\n}\n@media (min-width: 1200px) {\n  .login-container[_ngcontent-%COMP%] {\n    width: 700px;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", imports: [FormsModule, NgClass], template: `<div class="d-flex h-90">\r
  <div class="login-container m-auto">\r
    <div class="card boxshadow">\r
      <div class="card-header bg-primary text-white">\r
        <i class="fa fa-lock" aria-hidden="true"></i> Login\r
        @if (isModal) {\r
          <button type="button" class="btn-close btn-close-white fs-sm float-end" aria-label="Close"\r
                  (click)="closeModal()" tabindex="-1"></button>\r
        }\r
      </div>\r
      <div class="card-body">\r
        <div class="col-md-10 offset-md-1 px-md-3">\r
          @if (formResetToggle) {\r
            <form class="login" name="loginForm" #f="ngForm" novalidate\r
                  (ngSubmit)="f.form.valid ? login() :\r
                            (!username.valid && showErrorAlert('Username is required', 'Please enter a valid username'));\r
                            (!password.valid && showErrorAlert('Password is required', 'Please enter a valid password'))">\r
              <div class="mb-3 row">\r
                <label class="col-form-label text-md-end col-md-4" for="login-username">Username:</label>\r
                <div class="col-md-8">\r
                  <input type="text" id="login-username" name="username" placeholder="Enter username"\r
                         autocomplete="username" class="form-control"\r
                         [ngClass]="{'is-valid': f.submitted && username.valid, 'is-invalid' : f.submitted && !username.valid}"\r
                         [(ngModel)]="userLogin.userName" #username="ngModel" required />\r
                  @if (f.submitted && !username.valid) {\r
                    <span class="invalid-feedback">\r
                      Username is required\r
                    </span>\r
                  }\r
                </div>\r
              </div>\r
              <div class="mb-3 row">\r
                <label class="col-form-label text-md-end col-md-4" for="login-password">Password:</label>\r
                <div class="col-md-8">\r
                  <input type="password" id="login-password" name="password" placeholder="Enter password"\r
                         autocomplete="current-password" class="form-control"\r
                         [ngClass]="{'is-valid': f.submitted && password.valid, 'is-invalid' : f.submitted && !password.valid}"\r
                         [(ngModel)]="userLogin.password" #password="ngModel" required />\r
                  @if (f.submitted && !password.valid) {\r
                    <span class="invalid-feedback">\r
                      Password is required\r
                    </span>\r
                  }\r
                </div>\r
              </div>\r
              <div class="mb-3 row">\r
                <div class="offset-md-4 col-md-8">\r
                  <div class="form-check">\r
                    <input type="checkbox" class="form-check-input" id="login-rememberme" name="rememberMe"\r
                           [(ngModel)]="userLogin.rememberMe">\r
                    <label class="form-check-label" for="login-rememberme">Remember me</label>\r
                  </div>\r
                </div>\r
              </div>\r
              <div class="mb-3 row">\r
                <div class="offset-md-4 col-md-8">\r
                  <div class="d-flex align-items-stretch">\r
                    <button type="submit" class="btn btn-primary text-nowrap" [disabled]="isLoading">\r
                      @if (isLoading) {\r
                        <i class='fa fa-circle-o-notch fa-spin'></i> {{'Logging in...'}}\r
                      }\r
                      @else {\r
                        {{'Login'}}\r
                      }\r
                    </button>\r
                  </div>\r
                </div>\r
              </div>\r
            </form>\r
          }\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ['/* src/app/components/login/login.component.scss */\n.boxshadow {\n  position: relative;\n  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);\n  padding: 10px;\n  background: white;\n}\n.boxshadow::after {\n  content: "";\n  position: absolute;\n  z-index: -1;\n  box-shadow: 0 15px 20px rgba(0, 0, 0, 0.3);\n  width: 70%;\n  left: 15%;\n  height: 100px;\n  bottom: 0;\n}\n.card-header {\n  padding: 0.75rem 1.25rem;\n}\n.card-header .btn-close {\n  height: 1rem;\n}\n.last-control-group {\n  margin-bottom: -0.75rem;\n}\n.h-90 {\n  height: 90%;\n}\n@media (min-width: 768px) {\n  .login-container {\n    width: 670px;\n  }\n}\n@media (min-width: 1200px) {\n  .login-container {\n    width: 700px;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */\n'] }]
  }], null, { isModal: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/components/login/login.component.ts", lineNumber: 25 });
})();

export {
  LoginComponent
};
//# sourceMappingURL=chunk-5GTM74QE.js.map
