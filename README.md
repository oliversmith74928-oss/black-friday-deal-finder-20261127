# Deal Hound — Real Black Friday Deals, Checked

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/oliversmith74928-oss/black-friday-deal-finder-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/oliversmith74928-oss/black-friday-deal-finder-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Deal Hound is a Black Friday deal finder that only lists prices its maker
actually checked. 26 deals from 6 stores (Amazon, Best Buy, Walmart, Target,
B&H Photo, Newegg), every price read on **27 November 2026**. Each deal shows
its product, store, sale price, usual price, discount, a link to the product
at the store, when the price was checked and where it was read — plus an
honest verdict (new low, strong price, fair deal or routine sale) with the
evidence behind it.

Search, filters by category, store, discount and verdict, and sorting by
verdict, discount, dollars saved or price all work in the browser, on desktop
and on a phone. The site is plain static files under `app/` with no build
step and no network requests at runtime.

## Run it

```sh
node main.ts   # with MAKEFUN_OUTPUT_DIR set, or /output by default
```

Or serve `app/` with any static server and open `app/index.html`.
