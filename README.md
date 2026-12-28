# 台湾历代全史 · History of Taiwan

手机可安装的台湾通史网页（中 / 中+EN / EN）。Installable bilingual web app.

15 tabs: overview, timeline, periods, leaders, events, stories, maps, network, people, laws, strait, world, videos, charts, sources.

- Content: `src/data/*.txt` (one line per record, `|` separated) and `src/strait.js`
- Rebuild after editing content: `python3 -I src/build.py`
- County map: `lib/tw-map.js`, built by `src/geo.py` from the [taiwan-atlas](https://www.npmjs.com/package/taiwan-atlas) package (MIT)
