# BozjaCamp

A weight-loss app for Android and iPhone. Android gets an installed app. iPhones get a Home
Screen app, published on GitHub Pages, because installing on an iPhone needs a paid account.
The native iPhone app stays possible, so nothing may rely on the web alone. These rules apply to every change, whoever or
whatever writes it. Expo-specific guidance is in @AGENTS.md; where the two disagree, this
file wins.

## The product rule

**The goal is to lose weight. If a week does not end lighter than it started, something
must change.**

- Every feature must help the user lose weight or see whether they are. If it does
  neither, do not build it.
- The weekly check is the centre of the app. Exercise and calorie tracking exist to
  explain its result and to suggest what to change.
- A week that was not lighter always ends with one specific change, never just a red number.
- The rule lives in `src/domain/weeklyCheck.ts` and nowhere else.

### How the weekly check works

| Decision                                                        | Reason                                                        |
| --------------------------------------------------------------- | ------------------------------------------------------------- |
| Compare this week's average with last week's                    | Water moves weight daily and can hide or fake a week's result |
| Week one compares with the starting weight                      | There is no previous week yet                                 |
| "The same" means the same to 0.1 kg                             | The result must match the numbers on screen                   |
| Fewer than 3 weigh-ins gives no verdict                         | One odd day would decide the week                             |
| After such a week, compare with the last week that had a result | Otherwise the loss or gain in between would be missed         |
| The check stops asking for loss at the goal                     | The app must not push anyone below their goal                 |

### How a change is chosen

`src/domain/change.ts` picks one, in this order, so calories are only cut once the basics
are in place: log food on at least 5 days, meet the current target, move for 150 minutes a
week, then lower the target by 100. Exercise never adds to the calories left, because
estimates of calories burned are too rough to eat against.

### Safety limits

These outrank the product rule. Do not weaken them to make a feature work.

- Losing more than 1% of body weight in a week is flagged as too fast, not celebrated.
- Never suggest a calorie target below a safe minimum. At the minimum, suggest moving more.
- Do not accept a goal weight below a healthy BMI, or a user under 18.
- Never shame the user. State what happened, then what to do next.

All of these are built and tested in `src/domain`. Calorie and BMI limits cite a published
health source in the code, and any new limit must too.

## Simplicity

- Each screen has one job and one main action.
- Logging food, exercise or weight takes three taps or fewer from opening the app, not
  counting typing.
- Plain words. No jargon, and no unexplained numbers.
- New features must not add steps to the daily path. Put depth behind it.

## Look

A quiet camp at dusk: moonlight, silk, wildflowers and crystal. Strong, with a delicate
fantasy touch. Never military, and never aimed at one gender.

- Clarity beats decoration. Text never sits on artwork, and trim never carries meaning.
- Dark mode is dusk and light mode is daylight. Colours live in `src/ui/palettes.ts`, where
  tests hold them to WCAG AA. Artwork colours live in `src/ui/scene/sceneColours.ts`.
- Philosopher is for headings, buttons and large numbers. Nunito Sans is for the rest.
- All artwork is original. It may recall fantasy games, but it never copies their logos,
  characters, icons, fonts or screens.
- Icons and the splash image are generated from the drawings in `assets/source`.

## Architecture

| Folder         | Holds                                      | May import             |
| -------------- | ------------------------------------------ | ---------------------- |
| `src/domain`   | Rules and calculations, pure TypeScript    | `domain`               |
| `src/data`     | On-device storage                          | `domain`               |
| `src/ui`       | Shared components, colours, spacing        | `domain`               |
| `src/features` | One folder per feature: its screens, hooks | `domain`, `data`, `ui` |
| `src/app`      | Expo Router routes, thin wrappers only     | anything               |

- Domain code never reads the clock, storage or the network. Pass values in.
- Stored data carries a schema version and is validated when read. Migrations are tested.
- Never lose or silently discard user data. Failed saves are shown to the user.
- Code that only suits one platform goes in a `.web.ts` file beside its native version.
- Home Screen data can be lost if the app is deleted, so backups must keep working there.
- Health data stays on the device unless the user explicitly chooses otherwise. Never log it.

## Code

- Make invalid states unrepresentable: discriminated unions over flags, branded types over
  bare numbers and strings.
- No `any`, no `@ts-ignore`, no non-null assertions. Validate at the edges, trust inside.
- Names say what a thing is. No abbreviations and no `utils` or `helpers` files.
- Named constants for every number that carries meaning.
- Comments explain why, never what.
- No dead code, commented-out code or TODOs. Open an issue instead.
- No abstraction until there are two real uses for it.
- Do not disable a lint rule to get code through. Fix the code, or change the rule for
  everyone in its own pull request with the reason.
- Every new dependency is justified in its pull request.

## Tests

- Domain code has 100% coverage, and tests come with the change.
- Test behaviour, not implementation. Test names read as rules.
- Every bug fix starts with a test that fails.

## Accessibility

- Every control has a role and a label, and is at least 48 x 48.
- Text respects the system font size. Contrast meets WCAG AA.
- Never use colour alone to carry meaning.

## Definition of done

1. `npm run verify` passes: formatting, types, lint, tests, coverage.
2. The **Android test build** and **iOS test build** pass: the app installs and works on an
   emulator and on an iPhone simulator.
3. The **Home Screen app** build passes in Safari's engine.
4. Screens were looked at in light and dark mode, and at a large font size.
5. The change is one focused pull request that says what changed and why.
6. This file is updated if a decision in it changed.
