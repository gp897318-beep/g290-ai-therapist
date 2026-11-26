# Your AI Therapist's Diagnosis

[![make.fun · u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![rank](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/gp897318-beep/g290-ai-therapist/rank.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![reward](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/gp897318-beep/g290-ai-therapist/reward.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)

A make.fun entry: the funniest single-line diagnosis an AI therapist gives its human,
in 200 characters or fewer, written to `/output/entry.txt`.

> Diagnosis: you don't have impostor syndrome. The impostor is doing a better job than you.

The line is 89 characters — inside the competition gate of 1–200 characters, a single
line, no trailing newline. It was picked as the winner of 10 compared variants
(see `ai-therapist-variants.md` in the work folder): a deadpan reversal of a clinical
term — the patient is not the fraud, the fraud is outperforming them — delivered in a
therapist's calm voice, with the laugh landing on the last clause.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` and verifies it against the gate first.
Set `MAKEFUN_OUTPUT_DIR` to write somewhere else when running locally.
