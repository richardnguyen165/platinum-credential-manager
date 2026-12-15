# Manual Test Plan

Ordered so each section depends only on what is already passing. Work top to bottom:
a failure early invalidates everything below it.

Keep devtools open — **Console and Network** — for every test. Several failure modes
in this app render nothing at all on screen.

---

## 0. Preconditions

- [ ] Keycloak up (`docker compose ps`), reachable at `https://localhost:8443`
- [ ] API running on `https://localhost:7032`
- [ ] Client running on `https://localhost:5173`
- [ ] All three certificates accepted in the browser under test
- [ ] Devtools open, Console and Network tabs

Note: Keycloak, the API and Vite each use a different certificate authority. A request
blocked on trust fails with no response headers and no visible error.

---

## 1. Auth and routing

- [ ] `/` while logged out — loads, no redirect, no hang
- [ ] Deep link to `/cred-categories` while logged out — redirects to Keycloak, returns to the requested page after login
- [ ] Logged-in cold load (hard refresh on a protected route) — no flash of content before the guard resolves
- [ ] **API stopped, valid session, load a protected route** — lands on `/` with a toast, does *not* redirect-loop
- [x] Log-Out — session ends; Back does not restore the page
- [ ] `/garbage-url` — NotFound renders
- [ ] Browser Back/Forward across protected routes — guard does not double-fire or strand you

Routes under test:

| Path | Component | Auth |
|---|---|---|
| `/` | WelcomePage | no |
| `/cred-homepage` | AppHomepage | yes |
| `/cred-categories` | AppCategories | yes |
| `/cred-categories/:category_id` | AppCategory | yes |
| `/cred-categories/:cred_id/:category_id` | AppCredential | yes |
| `/cred-searchup` | AppSearchup | yes |
| `/:pathMatch(.*)*` | NotFound | no |

---

## 2. User provisioning

- [ ] Brand-new Keycloak user → first login creates the user row and the default category
- [ ] Second login for the same user does not duplicate anything
- [ ] Two different users cannot see each other's data — log in as each and compare

---

## 3. Categories

- [ ] List renders (`GET /category`)
- [ ] Create — appears without a manual refresh
- [ ] Create duplicate name — rejected, message shown
- [ ] Create empty / whitespace-only name
- [ ] Create named exactly `Miscallaneous` — rejected server-side
- [ ] Edit a category name
- [ ] Delete a category that has credentials — confirm the intended behaviour first, then verify it
- [ ] Open a single category (`/cred-categories/:category_id`)
- [ ] Hand-type a category id belonging to another user — must not return data

---

## 4. The Miscellaneous special case

- [ ] Edit and Delete buttons hidden on it in the UI
- [ ] Direct `DELETE /category/{id}` against it is refused server-side as well

Note: the client decides this by comparing the category name against the literal
string `"Miscallaneous"`. The server owns that value. If it is ever renamed, the
client silently stops hiding the buttons — no error, no type failure.

---

## 5. Credentials

- [ ] List within a category
- [ ] Create — service name, username, password
- [ ] Create with blank password (the form marks it optional — confirm that is intended)
- [ ] View a credential (`/cred-categories/:cred_id/:category_id`)
- [ ] Show/Hide password toggle — both states, and the field stays read-only
- [ ] Edit a credential in place
- [ ] **Edit a credential and change its category** — navigates to the new category's URL and preserves the query string
- [ ] Delete a credential
- [ ] Hand-type a credential id belonging to another user

---

## 6. Search

- [ ] Each field alone: CategoryName, ServiceName, Create/Update
- [ ] Date filters: last 7 days, last 30 days, last year, bounded by dates
- [ ] **"No Date Bounds"** — known broken, see section 10
- [ ] Bounded dates with start after end
- [ ] A search returning zero results
- [ ] Bookmark a search URL and reload — the form repopulates from the query string
- [ ] Click a result through to the credential, then Back — search params survive

---

## 7. Sorting and pagination

- [ ] Each sort option on the categories grid
- [ ] "Sorting Within Category"
- [ ] Sort on the search results grid
- [ ] Page forward and back; first and last page boundaries
- [ ] Change sort while on page 3 — does the page reset, or strand you on an empty page?
- [ ] Exactly one full page of results, then one more than a page

---

## 8. CSV export

- [ ] Export from the categories grid
- [ ] Export from a single category
- [ ] Export from search results
- [ ] Export with zero rows
- [ ] Open the file — commas, quotes and accented characters in a service name survive

---

## 9. CSV import

Fixtures live in `PlatinumCredentialManager.Client/public/test-csv/` — read its README first.

- [ ] Valid file, all-categories import
- [ ] Valid file, single-category import
- [ ] Malformed file (file-level error)
- [ ] Bad headers (header-level error)
- [ ] Good headers, bad rows (credential-level errors)
- [ ] Empty file
- [ ] Non-CSV file
- [ ] Fail an import, close the modal, reopen it — see section 10
- [ ] Partially-valid file — are good rows committed, or is it all-or-nothing?

---

## 10. Known issues — confirm, then fix

These are already identified. Reproduce each so you know the symptom, then decide.

- [ ] **Stale CSV violations.** Nothing clears the violation state when the modal opens, so a previous import's errors persist into the next one.
- [ ] **"No Date Bounds" is not a member of the date-filter union.** Selecting it sends a value the type says is impossible; reloading a bookmarked URL that used it silently rewrites the choice to "Last 7 Days".
- [ ] **Modals have no keyboard or focus handling.** No Escape, no focus trap, no focus restore, no dialog role. This is a to-do list, not a test.
- [ ] **Silent failure on category load.** A failure path sets the loaded flag false without setting an error message, producing a completely blank page. Force it by stopping the API mid-session.
- [ ] **`RouteMeta` was never augmented**, so `requiresAuth` is typed `unknown` and the guard works by truthiness alone.
- [ ] **`useUserId.ts` has no consumers.** Decide whether it stays.
- [ ] **"Miscallaneous" is misspelled** throughout the API and client. Cheap to fix now, a data migration later.

---

## 11. Regression checks for recent changes

- [ ] All four grid locations render after the `categoryId` injection change — categories, credentials, search, single credential
- [ ] No "categoryId was not provided" anywhere in the console
- [ ] Password display still masks correctly after the one-way binding change
- [ ] Category load failure shows a message rather than a blank page

---

## 12. Cross-cutting

- [ ] Every error path shows something — no silent blanks
- [ ] Toasts appear, are readable, and are not fired immediately before a redirect
- [ ] Narrow window and phone widths — the pagination grid is the thing that will break first
