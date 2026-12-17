# Task 1: the game rules

Write the rules of the game as one plain function. No React yet.

**Files:** `src/game/game-state.ts` (your code) and `src/game/game-state.test.ts` (your tests)

## The idea

A round is always in exactly one state. An event moves it to the next one.
That is a state machine.

| Current state | `start` | `tick` | `reachedGoal` |
|---|---|---|---|
| `ready` | `playing`, 60 seconds | no change | no change |
| `playing` | no change | one second less, or `lockedOut` when it hits 0 | `escaped`, keeps `secondsLeft` |
| `escaped` | `playing`, 60 seconds | no change | no change |
| `lockedOut` | `playing`, 60 seconds | no change | no change |

"No change" means: return the same `state` you were given.

## Two things to notice

- **Union types:** only `playing` and `escaped` have `secondsLeft`. TypeScript
  lets you read it only after you check `state.status`. This is called narrowing.
- **Pure function:** return a new object and never edit `state`. The function has
  no timer inside; React will send the `tick` events in step 2.

## Steps

1. Run `pnpm test:watch`. Two tests fail. That is the starting point.
2. Write just enough code to pass the first test, then the second.
3. Pick one `it.todo`, turn it into a real test, and watch it fail.
4. Write the code that makes it pass. Repeat for the rest.

## Done when

- All 7 tests pass and no `it.todo` is left
- `pnpm typecheck` and `pnpm lint` are clean

## Think about it

Why store `status: "escaped"` instead of separate flags such as
`isPlaying` and `hasEscaped`? What impossible situation could two flags allow?

## Read if stuck

- [TypeScript: narrowing and discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)
- [React: extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)
