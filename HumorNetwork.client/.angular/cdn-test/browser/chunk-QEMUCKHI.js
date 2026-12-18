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
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtrustConstantResourceUrl
} from "./chunk-WVYY4ATU.js";
import "./chunk-WDMUDEB6.js";

// src/app/components/about/about.component.ts
var AboutComponent = class _AboutComponent {
  static \u0275fac = function AboutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AboutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AboutComponent, selectors: [["app-about"]], decls: 150, vars: 4, consts: [[1, "about-page"], [1, "pageHeader"], ["aria-hidden", "true", 1, "fa", "fa-info-circle", "fa-lg", "page-caption"], [1, "reduced-font", "text-link"], ["title", "QuickApp Pro", "target", "_blank", "href", "https://quickapp-pro.ebenmonney.com"], ["title", "QuickApp Standard", "target", "_blank", "href", "https://quickapp-standard.ebenmonney.com"], ["title", "YouTube Channel", "target", "_blank", "href", "https://www.youtube.com/@EbenMonney"], [1, "fa", "fa-youtube-play"], [1, "bg-light", "bg-features", 2, "margin-top", "20px"], ["href", "https://www.youtube.com/@EbenMonney", "target", "_blank", 1, "btn", "btn-danger"], ["src", \u0275\u0275trustConstantResourceUrl`https://github.com/sponsors/emonney/card`, "title", "Sponsor emonney", "height", "225", "width", "600", 1, "github-sponsor-iframe", 2, "border", "0", "border-radius", "5px"], ["href", "https://angular.dev", "target", "_blank", "rel", "nofollow"], ["href", "https://www.typescriptlang.org", "target", "_blank", "rel", "nofollow"], ["href", "https://docs.microsoft.com/en-us/aspnet/core", "target", "_blank", "rel", "nofollow"], ["href", "https://docs.microsoft.com/en-us/ef/core", "target", "_blank", "rel", "nofollow"], ["href", "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-configuration?view=aspnetcore-7.0", "target", "_blank", "rel", "nofollow"], ["href", "https://swagger.io", "target", "_blank", "rel", "nofollow"], ["href", "https://angular.dev/cli", "target", "_blank", "rel", "nofollow"], ["href", "https://getbootstrap.com", "target", "_blank", "rel", "nofollow"], [1, "bg-light", "bg-features"], [1, "fa", "fa-bolt", "text-white", "logo"], [1, "fa", "fa-cog", "text-white", "logo"], ["href", "https://www.ebenmonney.com/shop", 1, "btn", "btn-outline-info", "d-block"], [1, "fa", "fa-shopping-cart"]], template: function AboutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "header", 1)(2, "h3");
      \u0275\u0275domElement(3, "i", 2);
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(6, "div", 3)(7, "h4");
      \u0275\u0275text(8, "Welcome to QuickApp");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(9, "p")(10, "strong");
      \u0275\u0275text(11, "The AI-Ready Reference Architecture for Angular 21/ASP.NET Core 10 Projects");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(12, "br");
      \u0275\u0275text(13, " A hardened full-stack foundation designed to be safely extended by AI tools (ChatGPT, Copilot, Claude, Cursor, etc.). ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(14, "p");
      \u0275\u0275text(15, " QuickApp solves the ");
      \u0275\u0275domElementStart(16, "em");
      \u0275\u0275text(17, "boring, fragile, and security-sensitive");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(18, " parts of modern web applications-authentication, authorization, role and user management, error handling, and architectural consistency - so that AI can focus on building features ");
      \u0275\u0275domElementStart(19, "em");
      \u0275\u0275text(20, "inside guardrails");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(21, ". ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(22, "p")(23, "strong");
      \u0275\u0275text(24, "Stop letting AI hallucinate your Auth and DB logic-give it a production-grade foundation to build on.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(25, "p")(26, "a", 4);
      \u0275\u0275text(27, "LIVE DEMO 1 - Pro");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(28, " | ");
      \u0275\u0275domElementStart(29, "a", 5);
      \u0275\u0275text(30, "LIVE DEMO 2 - Standard");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(31, " | ");
      \u0275\u0275domElementStart(32, "a", 6);
      \u0275\u0275domElement(33, "i", 7);
      \u0275\u0275text(34, " Watch Tutorials");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(35, "div", 8)(36, "h5");
      \u0275\u0275domElement(37, "i", 7);
      \u0275\u0275text(38, " Learn More");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(39, "p")(40, "strong");
      \u0275\u0275text(41, "Want to see QuickApp in action?");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(42, " Check out our YouTube channel for tutorials, walkthroughs, and tips on getting the most out of QuickApp. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(43, "p")(44, "a", 9);
      \u0275\u0275domElement(45, "i", 7);
      \u0275\u0275text(46, " Subscribe on YouTube");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(47, "p");
      \u0275\u0275domElement(48, "iframe", 10);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(49, "h5");
      \u0275\u0275text(50, "Technologies");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(51, "ul")(52, "li");
      \u0275\u0275text(53, "Template pages with ");
      \u0275\u0275domElementStart(54, "a", 11);
      \u0275\u0275text(55, "Angular 21");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(56, " and ");
      \u0275\u0275domElementStart(57, "a", 12);
      \u0275\u0275text(58, "TypeScript");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(59, "li");
      \u0275\u0275text(60, "RESTful API Backend using ");
      \u0275\u0275domElementStart(61, "a", 13);
      \u0275\u0275text(62, "ASP.NET Core 10");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(63, " Web API");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(64, "li");
      \u0275\u0275text(65, "Database using ");
      \u0275\u0275domElementStart(66, "a", 14);
      \u0275\u0275text(67, "Entity Framework Core");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(68, "li");
      \u0275\u0275text(69, "Authentication/Authorization based on OIDC/OAuth2 and ");
      \u0275\u0275domElementStart(70, "a", 15);
      \u0275\u0275text(71, "ASP.NET Core Identity");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(72, "li");
      \u0275\u0275text(73, "API Documentation using ");
      \u0275\u0275domElementStart(74, "a", 16);
      \u0275\u0275text(75, "Swagger");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(76, "li");
      \u0275\u0275text(77, "Client-side built on ");
      \u0275\u0275domElementStart(78, "a", 17);
      \u0275\u0275text(79, "Angular CLI");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(80, "li");
      \u0275\u0275text(81, "Theming using ");
      \u0275\u0275domElementStart(82, "a", 18);
      \u0275\u0275text(83, "Bootstrap 5");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(84, "div", 19)(85, "h5");
      \u0275\u0275text(86, "AI-Optimized Foundation");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(87, "i", 20);
      \u0275\u0275domElementStart(88, "ul")(89, "li")(90, "strong");
      \u0275\u0275text(91, "Secure authentication already done correctly");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(92, " - OpenIddict/OAuth2 with JWT tokens, refresh token handling, and proper claims management");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(93, "li")(94, "strong");
      \u0275\u0275text(95, "Complete role and access control system");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(96, " - User management, role-based permissions, policy-based authorization, and custom authorization handlers. Full UI for managing users, roles, and permissions");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(97, "li")(98, "strong");
      \u0275\u0275text(99, "Error handling, logging, validation already wired");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(100, " - Centralized patterns that AI-generated code automatically inherits");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(101, "li")(102, "strong");
      \u0275\u0275text(103, "Consistent structure");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(104, " - One obvious way to add features, making AI prompts predictable");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(105, "li")(106, "strong");
      \u0275\u0275text(107, "Designed to be extended via AI prompts");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(108, " - Explicit patterns (BaseEntity, BaseApiController, EndpointBase) that AI can reliably follow");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(109, "li")(110, "strong");
      \u0275\u0275text(111, "Stable architecture that resists AI-generated spaghetti");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(112, " - Guardrails instead of scaffolding");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(113, "div", 8)(114, "h5");
      \u0275\u0275text(115, "Technical Features");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(116, "i", 21);
      \u0275\u0275domElementStart(117, "ul")(118, "li")(119, "strong");
      \u0275\u0275text(120, "Complete user and role management system");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(121, " - User CRUD operations, role assignment, permission-based access control, resource-based authorization, and full admin UI for managing users, roles, and permissions");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(122, "li");
      \u0275\u0275text(123, "Clean and simple Angular 21/ASP.NET Core 10 code following best practices");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(124, "li");
      \u0275\u0275text(125, "Data Access Layer using Entity Framework Core with Code First migrations");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(126, "li");
      \u0275\u0275text(127, "RESTful API Design with Swagger/OpenAPI documentation");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(128, "li");
      \u0275\u0275text(129, "Dialog and Notification Services");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(130, "li");
      \u0275\u0275text(131, "Configuration Page and Configuration Service");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(132, "li");
      \u0275\u0275text(133, "Integrated Internationalization");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(134, "li");
      \u0275\u0275text(135, "Theming with SASS and Bootstrap 5");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(136, "li");
      \u0275\u0275text(137, "Ready-to-use email API");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(138, "li");
      \u0275\u0275text(139, "Handling Access and Refresh Tokens with WebStorage (Bearer authentication) - No Cookies");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(140, "li");
      \u0275\u0275text(141, "CRUD APIs with consistent patterns");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(142, "li");
      \u0275\u0275text(143, "Comprehensive AI development rules in ");
      \u0275\u0275domElementStart(144, "code");
      \u0275\u0275text(145, "ai-rules/");
      \u0275\u0275domElementEnd();
      \u0275\u0275text(146, " folder");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(147, "a", 22);
      \u0275\u0275domElement(148, "i", 23);
      \u0275\u0275text(149, " Get more templates");
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 2, "pageHeader.About"));
      \u0275\u0275advance(2);
      \u0275\u0275property("@fadeInOut", void 0);
    }
  }, dependencies: [TranslateModule, TranslatePipe], styles: ["\n\n.reduced-font[_ngcontent-%COMP%] {\n  line-height: 1.4;\n}\n.bg-features[_ngcontent-%COMP%] {\n  position: relative;\n  border-radius: 0.25rem;\n  padding: 0.5rem;\n  margin-bottom: 0.5rem;\n}\n.bg-features[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  position: relative;\n}\n.bg-features[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n  font-size: 200px;\n  position: absolute;\n  top: 2rem;\n  right: 10px;\n}\n/*# sourceMappingURL=about.component.css.map */"], data: { animation: [fadeInOut] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AboutComponent, [{
    type: Component,
    args: [{ selector: "app-about", animations: [fadeInOut], imports: [TranslateModule], template: `<div class="about-page">\r
  <header class="pageHeader">\r
    <h3><i class="fa fa-info-circle fa-lg page-caption" aria-hidden="true"></i> {{'pageHeader.About' | translate}}</h3>\r
  </header>\r
\r
  <div class="reduced-font text-link" [@fadeInOut]>\r
    <h4>Welcome to QuickApp</h4>\r
    <p>\r
      <strong>The AI-Ready Reference Architecture for Angular 21/ASP.NET Core 10 Projects</strong><br />\r
      A hardened full-stack foundation designed to be safely extended by AI tools (ChatGPT, Copilot, Claude, Cursor, etc.).\r
    </p>\r
    <p>\r
      QuickApp solves the <em>boring, fragile, and security-sensitive</em> parts of modern web applications-authentication, authorization, role and user management, error handling, and architectural consistency - so that AI can focus on building features <em>inside guardrails</em>.\r
    </p>\r
    <p>\r
      <strong>Stop letting AI hallucinate your Auth and DB logic-give it a production-grade foundation to build on.</strong>\r
    </p>\r
    <p>\r
      <a title="QuickApp Pro" target="_blank" href="https://quickapp-pro.ebenmonney.com">LIVE DEMO 1 - Pro</a>\r
      |\r
      <a title="QuickApp Standard" target="_blank" href="https://quickapp-standard.ebenmonney.com">LIVE DEMO 2 - Standard</a>\r
      |\r
      <a title="YouTube Channel" target="_blank" href="https://www.youtube.com/@EbenMonney"><i class="fa fa-youtube-play"></i> Watch Tutorials</a>\r
    </p>\r
\r
    <div class="bg-light bg-features" style="margin-top: 20px;">\r
      <h5><i class="fa fa-youtube-play"></i> Learn More</h5>\r
      <p>\r
        <strong>Want to see QuickApp in action?</strong> Check out our YouTube channel for tutorials, walkthroughs, and tips on getting the most out of QuickApp.\r
      </p>\r
      <p>\r
        <a href="https://www.youtube.com/@EbenMonney" target="_blank" class="btn btn-danger"><i class="fa fa-youtube-play"></i> Subscribe on YouTube</a>\r
      </p>\r
    </div>\r
\r
    <p>\r
      <iframe src="https://github.com/sponsors/emonney/card" title="Sponsor emonney" height="225" width="600" class="github-sponsor-iframe" style="border: 0; border-radius: 5px"></iframe>\r
    </p>\r
\r
    <h5>Technologies</h5>\r
    <ul>\r
      <li>Template pages with <a href="https://angular.dev" target="_blank" rel="nofollow">Angular 21</a> and <a href="https://www.typescriptlang.org" target="_blank" rel="nofollow">TypeScript</a></li>\r
      <li>RESTful API Backend using <a href="https://docs.microsoft.com/en-us/aspnet/core" target="_blank" rel="nofollow">ASP.NET Core 10</a> Web API</li>\r
      <li>Database using <a href="https://docs.microsoft.com/en-us/ef/core" target="_blank" rel="nofollow">Entity Framework Core</a></li>\r
      <li>Authentication/Authorization based on OIDC/OAuth2 and <a href="https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-configuration?view=aspnetcore-7.0" target="_blank" rel="nofollow">ASP.NET Core Identity</a></li>\r
      <li>API Documentation using <a href="https://swagger.io" target="_blank" rel="nofollow">Swagger</a></li>\r
      <li>Client-side built on <a href="https://angular.dev/cli" target="_blank" rel="nofollow">Angular CLI</a></li>\r
      <li>Theming using <a href="https://getbootstrap.com" target="_blank" rel="nofollow">Bootstrap 5</a>\r
    </ul>\r
\r
    <div class="bg-light bg-features">\r
      <h5>AI-Optimized Foundation</h5>\r
      <i class="fa fa-bolt text-white logo"></i>\r
      <ul>\r
        <li><strong>Secure authentication already done correctly</strong> - OpenIddict/OAuth2 with JWT tokens, refresh token handling, and proper claims management</li>\r
        <li><strong>Complete role and access control system</strong> - User management, role-based permissions, policy-based authorization, and custom authorization handlers. Full UI for managing users, roles, and permissions</li>\r
        <li><strong>Error handling, logging, validation already wired</strong> - Centralized patterns that AI-generated code automatically inherits</li>\r
        <li><strong>Consistent structure</strong> - One obvious way to add features, making AI prompts predictable</li>\r
        <li><strong>Designed to be extended via AI prompts</strong> - Explicit patterns (BaseEntity, BaseApiController, EndpointBase) that AI can reliably follow</li>\r
        <li><strong>Stable architecture that resists AI-generated spaghetti</strong> - Guardrails instead of scaffolding</li>\r
      </ul>\r
    </div>\r
\r
    <div class="bg-light bg-features" style="margin-top: 20px;">\r
      <h5>Technical Features</h5>\r
      <i class="fa fa-cog text-white logo"></i>\r
      <ul>\r
        <li><strong>Complete user and role management system</strong> - User CRUD operations, role assignment, permission-based access control, resource-based authorization, and full admin UI for managing users, roles, and permissions</li>\r
        <li>Clean and simple Angular 21/ASP.NET Core 10 code following best practices</li>\r
        <li>Data Access Layer using Entity Framework Core with Code First migrations</li>\r
        <li>RESTful API Design with Swagger/OpenAPI documentation</li>\r
        <li>Dialog and Notification Services</li>\r
        <li>Configuration Page and Configuration Service</li>\r
        <li>Integrated Internationalization</li>\r
        <li>Theming with SASS and Bootstrap 5</li>\r
        <li>Ready-to-use email API</li>\r
        <li>Handling Access and Refresh Tokens with WebStorage (Bearer authentication) - No Cookies</li>\r
        <li>CRUD APIs with consistent patterns</li>\r
        <li>Comprehensive AI development rules in <code>ai-rules/</code> folder</li>\r
      </ul>\r
    </div>\r
\r
    <a href="https://www.ebenmonney.com/shop" class="btn btn-outline-info d-block"><i class="fa fa-shopping-cart"></i> Get more templates</a>\r
\r
  </div>\r
</div>\r
`, styles: ["/* src/app/components/about/about.component.scss */\n.reduced-font {\n  line-height: 1.4;\n}\n.bg-features {\n  position: relative;\n  border-radius: 0.25rem;\n  padding: 0.5rem;\n  margin-bottom: 0.5rem;\n}\n.bg-features ul {\n  position: relative;\n}\n.bg-features .logo {\n  font-size: 200px;\n  position: absolute;\n  top: 2rem;\n  right: 10px;\n}\n/*# sourceMappingURL=about.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AboutComponent, { className: "AboutComponent", filePath: "src/app/components/about/about.component.ts", lineNumber: 19 });
})();
export {
  AboutComponent
};
//# sourceMappingURL=chunk-QEMUCKHI.js.map
