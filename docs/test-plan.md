# Test Plan — Sauce Demo E2E Coverage

**Author:** Marlon Del Castillo
**Last updated:** 2026
**Scope:** End-to-end automation coverage for the Sauce Demo e-commerce flow

---

## 1. Objective

Provide automated regression coverage for the core user journey on Sauce Demo
(login → browse → cart → checkout), ensuring critical paths remain functional
across Chromium, Firefox, and WebKit browsers.

## 2. Scope

### In Scope

- Authentication flows (valid, invalid, locked-out user)
- Product catalog rendering and sorting
- Cart operations (add, remove, badge state)
- Checkout end-to-end (info form, overview, completion)
- Form validation (required fields, error messaging)
- Cross-browser compatibility (Chromium, Firefox, WebKit)

### Out of Scope

- Performance/load testing (would use k6 or JMeter separately)
- Security testing (separate engagement)
- Visual regression testing (would integrate Percy or Chromatic)
- Mobile viewport testing (could be added via Playwright device emulation)

## 3. Test Strategy

### Approach

- **E2E automation** for happy paths and key negative scenarios
- **Data-driven** via `fixtures/users.json` to keep credentials and test data
  out of test logic
- **Page-action driven** style (no Page Object Model for this small suite —
  POM would be the next iteration if the test count grows past ~30)
- **Stable selectors** using `data-test` attributes where available, falling
  back to semantic locators (CSS classes, text content)

### Browser Coverage

Tests run in parallel across three browser engines via Playwright projects:

| Browser  | Engine    | Rationale                              |
|----------|-----------|----------------------------------------|
| Chromium | Blink     | Dominant desktop browser engine        |
| Firefox  | Gecko     | Independent rendering engine coverage  |
| WebKit   | WebKit    | Safari / iOS Safari coverage           |

### CI Integration

Tests run automatically via GitHub Actions on every push to `main` and on
all pull requests. HTML reports are retained as build artifacts for 30 days.

## 4. Coverage Matrix

| Feature Area    | Test File                          | Scenarios |
|-----------------|-------------------------------------|-----------|
| Auth — valid    | `tests/auth/login-valid.spec.ts`     | 3         |
| Auth — invalid  | `tests/auth/login-invalid.spec.ts`   | 4         |
| Auth — locked   | `tests/auth/login-locked-user.spec.ts` | 1       |
| Catalog         | `tests/catalog/product-listing.spec.ts` | 3      |
| Sorting         | `tests/catalog/product-sorting.spec.ts` | 4      |
| Cart — add      | `tests/cart/add-to-cart.spec.ts`     | 4         |
| Cart — remove   | `tests/cart/remove-from-cart.spec.ts` | 3        |
| Checkout — flow | `tests/checkout/checkout-happy-path.spec.ts` | 2 |
| Checkout — form | `tests/checkout/checkout-validation.spec.ts` | 4 |

**Total: 28 scenarios across 9 test files**

## 5. Risk Areas Not Yet Covered

Documented here for transparency — these would be the next areas to expand
coverage if this were a real product engagement:

- `problem_user` UI behaviors (broken images, sort defects) — useful for
  visual regression coverage
- `performance_glitch_user` timing behavior — would add wait/timeout
  assertions
- Session persistence and logout flow
- Browser back/forward navigation between checkout steps
- Concurrent cart modifications (multi-tab)

## 6. Maintenance Strategy

- Selector strategy: prefer `data-test` attributes; if site updates remove
  these, fall back to role-based or text-based locators (Playwright's
  recommended priority order)
- Fixture data centralized in `fixtures/users.json` — single point of update
  if credentials change
- CI failure investigation: download `playwright-report` artifact from the
  failed run for screenshots, traces, and videos
- Flaky test policy: retry once on CI; if a test fails twice in a row across
  unrelated commits, mark as flaky and investigate before next release

## 7. Tooling

| Tool             | Purpose                                  |
|------------------|------------------------------------------|
| Playwright 1.48+ | Test runner and browser automation       |
| TypeScript       | Test authoring with type safety          |
| GitHub Actions   | CI execution                             |
| HTML reporter    | Test result visualization                |
