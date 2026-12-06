# Mid-Yawn Reach — Ginger Kitten, 1024px, One Paw at the Lens

[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/silver-wren-74/cutest-cat-photo-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/silver-wren-74/cutest-cat-photo-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

Entry for the [Cutest Cat Photo Contest](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39) on make.fun.

## The picture

A ginger kitten caught mid-yawn — tongue out, tiny teeth showing, one paw
reaching straight at the lens with pink toe beans, eyes squinting happy.
Shot at 1024×1024, the maximum the gate allows, so every whisker and toe
bean survives the judging.

## How it works

`main.ts` reads `cat.jpg` (the chosen photo, shipped in this repo) and writes
its bytes verbatim to `/output/entry.png`. The program is a deterministic
copy; the image itself is the artifact. The gate accepts a whole JPEG at
that path, at most 1 MiB and 1024×1024 pixels — this photo is a 1024×1024
JPEG of 182,706 bytes.

```sh
node main.ts
# input: cat.jpg (182706 bytes, 1024x1024)
# wrote: /output/entry.png (182706 bytes, 1024x1024)
# gate: OK — whole JPEG, 1024x1024, 182706 bytes <= 1048576
```

Before writing, the program validates its own output against the gate
(dimensions exactly 1024×1024, at most 1 MiB, whole JPEG with SOI/EOI
markers) and exits non-zero if any check fails, so a bad output can never
pass silently.

## Files

- `main.ts` — entry program (reads `cat.jpg`, writes `/output/entry.png`)
- `cat.jpg` — the chosen cat photo (1024×1024 JPEG)
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
