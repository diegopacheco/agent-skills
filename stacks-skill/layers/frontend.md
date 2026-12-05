# frontend layer

Load this file together with the stack file when the user builds something people look at and touch: a web app, a mobile app, a desktop app or the client side of a fullstack app. It works the same for every stack. The stack file says how to write the code, this file says how the UI must feel.

## Frontend UX principles
* Perceived latency: people judge speed with their eyes, not with a stopwatch. Never show a blank screen with a spinner. Render the layout at once. While data loads, show skeleton screens: grey shapes shaped like the real content, so people see what is coming and the wait feels shorter. Show progress for anything over 1 second.
* Optimistic UI: do not make people wait for an answer you can safely guess. For likes, toggles, reorders and sent messages, update the local state first, roll back on error and tell the user, then refresh from the server. Do not use it for payments or anything that cannot be undone.
* Progressive disclosure: do not make everyone pay for features only a few people need. Show the 2 or 3 fields most people need, and put the rest behind an "Advanced" toggle or a next step.
* Information scent: people click what looks closest to their goal, not what you meant. Label links, buttons and menu items with the user's goal ("Returns & refunds", "Pricing"), never vague words ("Solutions", "Resources", "Click here").
* Vacuously true: "all passed" means nothing until you know how many there were. `test-all.sh` prints the number of tests that ran and fails when it is 0. In the UI, an empty list says "No orders yet", never "All orders are valid".
* Coyote time: build for how people really behave, not for what the rules say. Tap targets are at least 44px. Destructive actions show an undo for a few seconds instead of an "are you sure" dialog. Search accepts typos.
* Hitstop: a short pause at the right moment makes an action feel like it mattered. Give a short, clear feedback moment only to events that matter, like a payment going through or a real error. Everything else stays quiet.
* Graceful degradation: when something fails, fail a little, not completely. When one widget's API fails, hide or replace that widget and keep the rest of the page working. Never fail the whole page.
* Peak-end: people remember a flow by its best moment and how it ended. The success screen at the end of a key flow, such as checkout or setup, says what happened and what comes next. No bare "Saved."
* Default effect: most people keep whatever is already selected, so the default is the decision. Defaults are safe for the user: emails, tracking and sharing are opt-in.

## Visual design principles
* Visual hierarchy: if everything is loud, nothing is. Each screen has one headline and one primary button, and everything else is quieter.
* Whitespace: space is a design element, not leftover room. Leave generous space between sections, never push cards edge to edge.
* 8-point grid: one spacing rule makes a whole screen feel designed. Every margin, padding and gap is a multiple of 8 (8, 16, 24, 32), never 13px or 17px.
* Type scale: fewer sizes, used the same way everywhere. Use a type scale with a 1.25 ratio and at most 5 font sizes per app.
* One accent colour: colour is a signal, use it once. Neutral greys for the UI plus one accent colour used only for actions. No purple gradients.
* Contrast ratio: if it cannot be read, it is broken, not minimal. Body text passes WCAG AA, at least 4.5:1 against its background. On white, `#6b7280` passes at 4.83:1, while `#9ca3af` fails at 2.54:1 and `#d1d5db` fails at 1.47:1.
* Optical alignment: design for eyes, not for rulers. Nudge shapes like a play triangle until they look centred, not until the box is centred.
* Empty state: the empty screen is the real welcome screen. Explain what goes here and give one action to start, such as "No projects yet" with a "Create your first project" button. Never a blank page.
* Micro-interaction: motion answers the user, it does not perform for them. One small response per action, such as 150ms ease-out when a button is pressed. Nothing bounces, slides and fades at once.
* Affordance: if people have to guess what is clickable, the design failed. Buttons are filled, rounded and have hover, pressed and focus states. Flat text is never a button.
* Restraint: premium design is mostly what you leave out. Do not stack shadows, gradients, glows and badges. When in doubt, remove one effect from every component.

## How each stack applies them
* `ts`: skeletons while TanStack Query is pending. Optimistic updates write the query cache in `onMutate`, roll back in `onError` and invalidate in `onSettled`.
* `swift`: `.redacted(reason: .placeholder)` on the real view while loading. Optimistic updates change the `@Observable` model first and restore the old value in the `catch`.
* Any other UI stack: the same rules with its own loading state and local state tools.

## Bad vs Good

### 1. Loading
Bad
```tsx
if (query.isPending) return <Spinner />;
```
Good
```tsx
if (query.isPending) return <OrderListSkeleton rows={8} />;
```

### 2. Optimistic toggle
Bad
```swift
func toggleLike() async throws {
    post.liked = try await api.setLike(post.id, !post.liked)
}
```
Good
```swift
func toggleLike() async {
    let previous = post.liked
    post.liked.toggle()
    do {
        try await api.setLike(post.id, post.liked)
    } catch {
        post.liked = previous
        banner = "Could not save your like"
    }
}
```

### 3. Labels
Bad
```tsx
<Link to="/resources">Resources</Link>
```
Good
```tsx
<Link to="/returns">Returns & refunds</Link>
```

### 4. Empty state
Bad
```tsx
{orders.every(isValid) && <p>All orders are valid</p>}
```
Good
```tsx
{orders.length === 0 ? <p>No orders yet</p> : <p>{orders.length} orders, all valid</p>}
```

### 5. 8-point grid
Bad
```css
.card { padding: 13px 17px; margin-bottom: 22px; gap: 10px; }
```
Good
```css
:root { --space-1: 8px; --space-2: 16px; --space-3: 24px; --space-4: 32px; }
.card { padding: var(--space-2) var(--space-3); margin-bottom: var(--space-4); gap: var(--space-1); }
```

### 6. Type scale
Bad
```css
h1 { font-size: 34px; }
h2 { font-size: 27px; }
.card-title { font-size: 21px; }
p { font-size: 15px; }
.label { font-size: 13px; }
.hint { font-size: 11px; }
```
Good
```css
:root { --text-sm: 0.8rem; --text-base: 1rem; --text-lg: 1.25rem; --text-xl: 1.563rem; --text-2xl: 1.953rem; }
h1 { font-size: var(--text-2xl); }
h2 { font-size: var(--text-xl); }
.card-title { font-size: var(--text-lg); }
p { font-size: var(--text-base); }
.label, .hint { font-size: var(--text-sm); }
```

### 7. Contrast ratio
Bad
```css
body { background: #ffffff; color: #9ca3af; }
.hint { color: #d1d5db; }
```
Good
```css
body { background: #ffffff; color: #374151; }
.hint { color: #6b7280; }
```

### 8. Affordance
Bad
```css
.save { background: none; border: none; padding: 0; color: #374151; }
```
Good
```css
.save {
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  cursor: pointer;
  transition: background 150ms ease-out, transform 150ms ease-out;
}
.save:hover { background: #1d4ed8; }
.save:active { transform: translateY(1px); }
.save:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }
```
