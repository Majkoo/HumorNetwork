# QuickApp AI Development Rules

**Reference this file in your AI prompts when extending QuickApp.**

## Quick Start

When asking AI to extend QuickApp, include this in your prompt:

```
Reference the AI rules file: ai-rules/AI_RULES.md

Follow the exact patterns and conventions documented in this file.
```

## What QuickApp Provides

QuickApp is a **hardened foundation** that solves the hard problems so AI can focus on features:

### ✅ Already Solved (Don't Let AI Recreate)
- **Error Handling**: Centralized patterns
- **Logging**: Already wired

### 🎯 What AI Should Build
- **UI Components**: Following Angular component structure
- **Business Logic**: In services, not components

---

## Frontend Patterns (Angular)

### Project Structure

```
HumorNetwork.client/src/app/
  ├── components/       # Feature components (lazy-loaded)
  ├── services/         # Angular services
  ├── models/           # TypeScript interfaces
  └── app.routes.ts     # Route configuration
```

### Components

**Component Rules:**
1. ✅ **Use standalone components** - no NgModules
2. ✅ **Use `inject()` function** for dependency injection (not constructor injection)
3. ✅ **Implement `OnInit`** for initialization logic
4. ✅ **Use `fadeInOut` animation** from `services/animations`
5. ✅ **Import `TranslateModule`** for i18n support
6. ✅ **Use `AlertService`** for loading states and error messages
7. ✅ **Use `loadingIndicator`** boolean for UI loading states
8. ✅ **Cache data in `rowsCache`** for filtering/searching
9. ✅ **Handle errors** in subscribe error callback
10. ✅ **For main pages include page header with fadeInOut animation**.
11. ❌ **DO NOT use constructor injection** - use `inject()` function

### Services

**Service Rules:**
1. ✅ **Use `@Injectable({ providedIn: 'root' })`**
2. ✅ **Use `inject()` function** for dependencies

### Models

**Model Rules:**
1. ✅ **Use TypeScript interfaces** (not classes for data models)
2. ✅ **Use `?` for optional properties**
3. ✅ **Use camelCase** for property names (TypeScript convention)
4. ✅ **Flatten navigation properties** (e.g., `categoryName` instead of `category.name`)
5. ❌ **DO NOT use classes** for simple data models

### Routing

**Routing Rules:**
1. ✅ **Use lazy loading** with `loadComponent`
2. ✅ **Set `title`** for each route
3. ✅ **Use `path: '**'`** for 404 route (must be last)
4. ❌ **DO NOT use eager loading** - always lazy load feature components

**Example:**
```typescript
{
  path: 'products',
  loadComponent: () => import('./components/products/products.component').then(m => m.ProductsComponent),
  title: 'Products'
}
```

### Translation Files

**Important**: When adding new UI text, add translation keys to all locale files.

**Location**: `HumorNetwork.client/public/locale/`
**Files**: `en.json`, `fr.json`, `de.json`, `es.json`, `pt.json`, `zh.json`, `ko.json`, `ar.json`

**Usage in Templates:**
```html
<h4>{{ 'Products' | translate }}</h4>
<p>{{ 'Description' | translate }}</p>
```

**Translation Rules:**
1. ✅ **Add keys to `en.json` first** (primary language)
2. ✅ **Add same keys to all other locale files** (can use English as placeholder)
3. ✅ **Use nested structure** for organization (e.g., `pageHeader.Products`, `mainMenu.Customers`)
4. ✅ **Use `translate` pipe** in templates
5. ❌ **DO NOT hardcode strings** in templates or components

### Error Handling

**Error Handling Rules:**
1. ✅ **Use `AlertService.startLoadingMessage()`** before async operations
2. ✅ **Use `AlertService.stopLoadingMessage()`** after operations complete
3. ✅ **Use `AlertService.showStickyMessage()`** for errors
4. ✅ **Use `MessageSeverity` enum** (error, warn, info, success)
5. ❌ **DO NOT show raw error objects** to users

---

## Reference Implementations

When implementing new features, reference these real implementations:

### Frontend
- Reference existing components in `HumorNetwork.client/src/app/components/`
- Reference existing services in `HumorNetwork.client/src/app/services/`

---

## Naming Conventions

### Frontend
- **Components**: PascalCase with `Component` suffix (e.g., `ProductsComponent`)
- **Services**: PascalCase with `Service` suffix (e.g., `ProductService`)
- **Models**: PascalCase interface (e.g., `Product`)
- **Files**: `{feature}.component.ts`, `{feature}.service.ts`, `{feature}.model.ts`

---

## Quick Checklist

When creating a new frontend feature:

**Frontend:**
- [ ] Create model interface in `models/{feature}.model.ts`
- [ ] Create component in `components/{feature}/{feature}.component.ts`
- [ ] Create template in `components/{feature}/{feature}.component.html`
- [ ] Create styles in `components/{feature}/{feature}.component.scss`
- [ ] Add route in `app.routes.ts`
- [ ] Add navigation link in `app.component.html` nav section
- [ ] Add translation keys to `public/locale/*.json` files
- [ ] Use `AlertService` for loading states and errors
- [ ] Wrap main content in `<div [@fadeInOut]>` animation
- [ ] Import `TranslateModule` for i18n

---

## Critical Rules

### ❌ Never Do This
- Don't create new error handling patterns
- Don't use eager loading in Angular
- Don't hardcode UI strings (use translations)

### ✅ Always Do This
- Use AlertService for loading/errors
- Add translation keys for new UI text
- Follow naming conventions exactly

---

**Remember**: Follow the existing frontend patterns and naming conventions.

