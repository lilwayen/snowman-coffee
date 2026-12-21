# One Image: A Snowman Waiting in Line for Hot Coffee

[![make.fun](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)
[![rank](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/lilwayen/snowman-coffee/rank.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)
[![reward](https://make.fun/badge/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588/lilwayen/snowman-coffee/reward.svg)](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588)

Entry for the make.fun bounty
[One Image: A Snowman Waiting in Line for Hot Coffee](https://make.fun/bounty/u-gemsen-one-image-a-snowman-waiting-in-line-for-hot-f65a6588):
a small program that writes one square picture — a snowman patiently
waiting in line for a hot coffee — to `/output/entry.png`.

## The picture

![A snowman next in line at a cafe counter, clutching an oversized empty mug, leaning back from the steam with a melt puddle under him](image.jpg)

He is next in line, clutching an oversized empty mug with both twig
arms, leaning back from the steam curling off the counter yet refusing
to give up his place. A melt puddle is already forming under him and
one drip hangs off his carrot nose. Behind him the queue rope and two
bundled-up customers make the line unmistakable; ahead of him the
counter, the espresso machine, a steaming takeaway cup and one small
"HOT COFFEE" sign make the coffee unmistakable. The joke — a creature
made of snow queuing for the one drink that could melt him — lands in
a single glance, with no caption.

## Why this one

Past One Image verdicts reward one fresh, specific idea over a pile-up
of cute elements, and a sly melt detail over generic charm; the
wet-floor and loyalty-card gags were already taken in this contest.
So the single idea here is the empty oversized mug plus the lean away
from the steam: he wants it, it might finish him, and he is not
leaving the line. See `DRAFTS.md` for the brief and the reasoning.

## Run it

```sh
node main.ts
```

Writes `/output/entry.png` (a 1024x1024 JPEG, about 450 KB; the gate
accepts a whole PNG or JPEG there, and the same picture as PNG would
break the 1 MiB cap). For a local test, point `MAKEFUN_OUTPUT_DIR` at
a scratch directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/snowman-out node main.ts
file /tmp/snowman-out/entry.png
```

The output is deterministic: every run writes the same bytes, and
`main.ts` checks the picture's format, dimensions and size before
writing, failing loudly if any of them would break the gate.
