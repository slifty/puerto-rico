# Schemas

What each part of the deck's data means.

## [Activity](../src/lib/schemas/activity.ts)

Something we could do in Puerto Rico. Each activity is one card, stored as a
JSON file in [`src/lib/data/activities/`](../src/lib/data/activities/). The file
name, without `.json`, is the activity's id.

- `name`: What do we call it?
- `description`: What would we actually be doing?
- `url`: Where can we read more online, if anywhere? It must start with `http://` or `https://`. Clicking anywhere on the card opens the page in a new window.
- `region`: Where on the map is it? A [region](#region).
- `estimatedCostDollars`: About how much will it cost for all of us together, in whole dollars? The card shows its [cost level](#cost-level) instead of the amount.
- `intensity`: How much energy does it take? A whole number from 1 (lowest) to 4 (highest), shown next to "Energy" as `⚡︎` to `⚡︎⚡︎⚡︎⚡︎`.
- `type`: What kind of activity is it? One [activity type](#activity-type).
- `duration`: How much of a day does it use? A [duration](#duration).
- `times`: When in the day could we do it? One or more [times](#time).
- `season`: If it only happens for part of the year, when is that? The card shows it in italics below the description. Leave it out for year-round activities, and never use our travel dates.

## [Region](../src/lib/schemas/region.ts)

Discover Puerto Rico's six tourism regions: `metro` (including San Juan),
`north`, `south`, `east`, `west`, and `central-mountains`. We also have
`vieques-and-culebra`, because getting there takes a ferry or flight,
and `anywhere` for things we can do wherever we are.

Each region has its own [card color](../src/lib/region-colors.ts), with a bolder
version behind its name.

The [map](../src/lib/region-map.ts) combines the US Census Bureau's 2025
[town boundaries](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html),
using its most detailed (1:500,000) cartographic boundary file. The coastline
keeps that detail, but the regions are approximate. Towns are grouped by the
Puerto Rico Tourism Company's [regions](https://tourism.pr.gov/regions/), with its
two western regions combined. Cayey is in `central-mountains`, and Vieques and
Culebra have their own region. Mona and Desecheo, far off the west coast, are
left out, along with the tiniest islets. `anywhere` is a button below the map.

## [Cost Level](../src/lib/cost.ts)

Worked out from `estimatedCostDollars`, never stored.

| Card shows | Estimated cost |
| ---------- | -------------- |
| Free       | $0             |
| `$`        | $1 to $50      |
| `$$`       | $51 to $100    |
| `$$$`      | $101 to $200   |
| `$$$$`     | $201 to $300   |
| `$$$$$`    | $301 or more   |

## [Activity Type](../src/lib/schemas/activity-type.ts)

- `nature` 🌲: Forests, hikes, caves, and wildlife.
- `water` 🌊: Beaches, swimming, and boats.
- `food` 🍔: Eating is the main event.
- `home` 🏠: We don't have to go anywhere.
- `culture` 🏰: History, art, and museums.
- `entertainment` 🎉: Shows, games, and festivals.
- `shopping` 🎁: Markets, shops, and souvenirs.

## [Duration](../src/lib/schemas/duration.ts)

How much of a day to set aside: `quarter-day`, `half-day`, or `full-day`. The
card shows a circle that is a quarter, half, or completely filled.

## [Time](../src/lib/schemas/time.ts)

When in the day we could do it: `morning`, `afternoon`, or `evening`. List every
time that works. The card shows a bar with a section for each time, and fills in
the ones that work.
