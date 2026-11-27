# DealHound — Black Friday 2026, checked deal by deal

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zavonlame/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zavonlame/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026, entered in the
[make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01).

**36 real deals** from 6 stores (Amazon, Best Buy, Walmart, Disney+, Apple TV,
Kate Spade Outlet), across 12 categories. Every deal carries its product, store,
sale price, usual price, discount, a link to the product at that store, and when
its price was checked — plus an honest verdict: **NEW LOW** (a source calls it a
record low), **STRONG DEAL** (30% off or more), **DECENT DEAL** (20% off or more),
or **ROUTINE SALE** (a smaller cut, labelled as one).

Every price was read from a named source on 27 November 2026 (Black Friday
itself); the site says on each deal where its price was read. A deal is only
listed when its usual price is stated too, so every discount adds up. One
product is compared across two stores (MacBook Air M5: $989 at Amazon vs
$1,049 at Best Buy).

The site is plain static files under `app/` — search and filters by category,
store and discount, sorting by best deal / biggest cut / biggest saving / price,
a detail page per deal, and a phone layout. No network request, no build step.
`screenshots/` holds four real renders of the site; `main.ts` copies `app/` and
`screenshots/` to the output directory and writes `dossier.json`.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
