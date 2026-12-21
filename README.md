# What the Fridge Grumbles at 2 AM

[![make.fun bounty](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/bounties/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/TonyTCFu/fridge-grumbles-2am/rank.svg)](https://make.fun/bounties/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/TonyTCFu/fridge-grumbles-2am/reward.svg)](https://make.fun/bounties/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)

A one-line entry written in the voice of a fridge that has seen one
midnight visit too many — and has decided to keep score, freeze the
evidence, and sign off with a threat disguised as a lullaby.

## Entry

> 2:07am, Marcus — fourth visit, shredded cheese like a raccoon with a mortgage. I just froze your $38 birthday cake solid. Sleep tight.

The entry is 134 of the allowed 139 characters.

## Why this line

- The timestamp and the fourth visit make the fridge a witness with a logbook.
- The raccoon-with-a-mortgage simile turns shredded cheese into a character flaw.
- Freezing the birthday cake is petty, specific, and impossible to argue with.
- "Sleep tight" lands as both a sign-off and a warning.

## Run

```sh
node main.ts
```

This writes the entry to `output/entry.txt` beside `main.ts`.

To choose a different output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
```

The program validates that the entry is non-empty, single-line, free
of leading or trailing whitespace, and no longer than 139 characters
before writing `entry.txt` into the selected directory. It prints the
character count and how much room remains under the limit.
