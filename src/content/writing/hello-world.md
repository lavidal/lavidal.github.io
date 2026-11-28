---
title: Starting over
description: Why I rebuilt this site, the four areas I write about, and a quick test of math and code rendering.
date: 2026-11-27
topics:
  - ai
  - systems
  - investing
  - math
lang: en
draft: false
---

I cleared out the old blog and rebuilt this site from scratch. Most of what I wrote years ago no longer reflects how I think or what I spend time on, and I wanted a quieter, faster place for longer-form notes in both English and Chinese.

## Four threads

Most of my reading and building falls into four overlapping buckets:

- **AI.** How reasoning models, tool-using agents, and the underlying compute infrastructure actually behave in practice.
- **Systems & software engineering.** Distributed state, storage engines, concurrency, and the small design choices that decide whether a system degrades gracefully under load.
- **Investing.** Supply-chain economics, balance-sheet fragility, and how technical bottlenecks translate into capital allocation over multi-year cycles.
- **Mathematics.** Notes from a math-competition habit that never quite went away—clean invariants, proof sketches, and exploratory arguments around conjectures.

## A note on mathematical writing

Not every mathematical note belongs in the same epistemic bucket. On the [Math](/math) page, posts carry a status badge (_Exploration_, _Proof sketch_, or _Verified_) so working arguments are kept distinct from finished proofs.

For typesetting check, inline math such as Euler's identity $e^{i\pi} + 1 = 0$ sits inline with the prose, while display equations sit on their own line. For instance, for any real numbers $a, b \ge 0$, the AM–GM inequality states:

$$
\frac{a + b}{2} \ge \sqrt{ab}.
$$

Its two-line proof comes from expanding $(\sqrt{a} - \sqrt{b})^2 \ge 0$, which gives $a - 2\sqrt{ab} + b \ge 0$ and rearranges immediately to the bound above, with equality if and only if $a = b$.

## A small systems snippet

I also want code examples to stay readable in both light and dark themes. Here is a tiny deterministic exponential-backoff helper in Go with a hard cap:

```go
package retry

import "time"

func Backoff(attempt int, base, max time.Duration) time.Duration {
	if attempt <= 0 {
		return base
	}
	delay := base
	for i := 0; i < attempt && delay < max; i++ {
		if delay > max/2 {
			return max
		}
		delay *= 2
	}
	return min(delay, max)
}
```

Most of my recent software work currently lives in private repositories; as I clean up write-ups, selected projects and notes will land here.
