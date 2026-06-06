# Bug Report — `problem_user` displays incorrect product images

**Reporter:** Marlon Del Castillo
**Date filed:** 2026
**Severity:** Medium
**Priority:** P2
**Status:** Open

---

## Environment

- **Site:** https://www.saucedemo.com
- **Browser:** Chromium 131 (also reproduced in Firefox 132)
- **OS:** Windows 11 / macOS Sonoma 14.6
- **User:** `problem_user` / `secret_sauce`
- **Build:** Production (no version exposed publicly)

## Summary

When logged in as `problem_user`, all product cards on the inventory page
display the same image (the "Sauce Labs Bike Light" product image) regardless
of which product the card represents. Product names and prices are correct;
only the images are wrong.

## Steps to Reproduce

1. Navigate to https://www.saucedemo.com
2. Log in with username `problem_user` and password `secret_sauce`
3. Land on the inventory page (`/inventory.html`)
4. Inspect product cards in the listing

## Expected Result

Each product card displays its own corresponding product image — backpack
image for "Sauce Labs Backpack", bike light image for "Sauce Labs Bike Light",
etc.

## Actual Result

All six product cards display the same image (the bike light). Product
names, descriptions, and prices remain correct and match the intended product.

## Repro Video

[Loom link would be inserted here in a real engagement —
e.g., https://www.loom.com/share/<id>]

## Impact

- **User-facing:** Users cannot visually distinguish products on the listing
  page, harming product discoverability and conversion
- **Trust:** Customers may believe they are ordering the wrong item, leading
  to support tickets and returns
- **A/B testability:** Any visual experiment on the listing page is
  invalidated for users hitting this code path

## Suggested Investigation Area

`problem_user` appears to be intentionally configured to demonstrate
front-end bugs (this is part of Sauce Demo's design as a testing playground).
However, in a real engagement, I would investigate:

1. Whether the user's account flags trigger a different image-resolution
   code path on the backend
2. Whether the product image URLs returned by the API differ between users
3. Whether the front-end image component caches the first-loaded image
   and reuses it incorrectly

## Workaround

None available at the user level. User would need to navigate into each
product detail page to confirm the correct item.

## Notes

This bug is intentionally seeded in Sauce Demo and is reproducible 100% of
the time when logged in as `problem_user`. Included here as a portfolio
example of the bug reporting format I use in production engagements.

---

*Example of the bug report style I use in my current role at Oppy and have
used across Accenture mobile QA, Avensia PIM development, and embedded
automotive testing engagements.*
