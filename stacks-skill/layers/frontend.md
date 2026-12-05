# frontend layer

Load this file together with the stack file when the user builds something people look at and touch: a web app, a mobile app, a desktop app or the client side of a fullstack app. It works the same for every stack. The stack file says how to write the code, this file says how the UI must feel.

## Frontend UX principles
* Perceived latency: people judge speed with their eyes, not with a stopwatch. Never show a blank screen with a spinner. Render the layout at once, use skeletons shaped like the real content while data loads, and show progress for anything over 1 second.
* Optimistic UI: do not make people wait for an answer you can safely guess. For likes, toggles, reorders and sent messages, update the local state first, roll back on error and tell the user, then refresh from the server. Do not use it for payments or anything that cannot be undone.
* Progressive disclosure: do not make everyone pay for features only a few people need. Show the 2 or 3 fields most people need, and put the rest behind an "Advanced" toggle or a next step.
* Information scent: people click what looks closest to their goal, not what you meant. Label links, buttons and menu items with the user's goal ("Returns & refunds", "Pricing"), never vague words ("Solutions", "Resources", "Click here").
* Vacuously true: "all passed" means nothing until you know how many there were. `test-all.sh` prints the number of tests that ran and fails when it is 0. In the UI, an empty list says "No orders yet", never "All orders are valid".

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
