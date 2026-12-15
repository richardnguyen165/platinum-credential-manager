# Styling plan

**Priority: desktop.** Design and build for desktop first. Narrow layouts are a later pass, but nothing should break when the browser window is narrowed or zoomed in.
**Search:** "desktop-first vs mobile-first media queries" (decide which direction the breakpoints go)

## 1. Sketch the views
- [ ] Welcome, Homepage, Categories, Searchup
- [ ] Header contents and position
- [ ] Main area: centred column or full width?
- [ ] What a grid row and an open modal look like
- [ ] Overall feel: admin dashboard or more personality?

## 2. Where global styles live
**Read:** Vue docs, "SFC CSS Features" (scoped vs global `<style>`)
- [ ] Create a global stylesheet under `src/` (choose the folder name)
- [ ] Import it in [main.js](../PlatinumCredentialManager.Client/src/main.js), the same way the toast CSS is imported
- [ ] Decide on a rule: which styles go global, and which go scoped in a component?

**Done when:** a throwaway rule in the global file shows up in the browser.

## 3. Reset and design tokens
**Search:** "modern CSS reset", MDN "CSS custom properties"
- [ ] Write your own reset, and be able to explain why each rule is in it
- [ ] Define tokens as variables: colours, spacing scale, font sizes, border radius
- [ ] Check every text/background colour pair against WCAG contrast (4.5:1 for normal text, 3:1 for large text)

**Done when:** no hard-coded colour or spacing value is needed in the components styled next.

## 4. Page skeleton
**Read:** MDN on flexbox vs grid, specifically one-dimensional vs two-dimensional layout
- [ ] Choose flexbox or grid for the overall page layout, and be able to say why
- [ ] Lay out [App.vue](../PlatinumCredentialManager.Client/src/App.vue): header plus main area
- [ ] Style [AppHeader.vue](../PlatinumCredentialManager.Client/src/components/layout/AppHeader.vue)

**Done when:** the layout holds at common desktop widths (e.g. 1280 and 1920) and stays usable in a half-width window.

## 5. Components, most-reused first
- [ ] **PaginationGrid** family: [PaginationGrid](../PlatinumCredentialManager.Client/src/components/ui/pagination-grid/PaginationGrid.vue), DataDisplay, PageTracker, SortFilter
- [ ] **BaseModal** family: [BaseModal](../PlatinumCredentialManager.Client/src/components/ui/base-modal/BaseModal.vue), ActionArea, ReadArea, then ActionFormModal. Fix these problems while in there:
  - [ ] Header colour contrast (currently about 1.9:1)
  - [ ] Fixed pixel width that overflows in a narrow or zoomed-in window
  - [ ] Unscoped `<style>` block: make it scoped, or keep it global on purpose
- [ ] AppCategory and AppCredential
- [ ] Views: Welcome, Homepage, Categories, Searchup, NotFound

## Before calling a component done
- [ ] Contrast passes
- [ ] Focus indicator is visible when tabbing through it
- [ ] Usable by keyboard alone (especially modals)
- [ ] Looks right at desktop widths (1280 and 1920)
- [ ] No horizontal scroll at 200% browser zoom
- [ ] No fixed heights that clip content

## Later: narrow screens
- [ ] Tablet and phone widths, once desktop is finished
