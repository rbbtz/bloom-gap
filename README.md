# Bloom Gap

**When does a pollinator garden have nothing in flower?**

[Open the live page](https://rbbtz.github.io/bloom-gap/)

[![Test](https://github.com/rbbtz/bloom-gap/actions/workflows/test.yml/badge.svg)](https://github.com/rbbtz/bloom-gap/actions/workflows/test.yml)

![A garden bed with purple coneflower and black-eyed Susan in bloom](docs/screenshot.png)

The bloom dates come from real sightings on iNaturalist, within 100 km of Prospect Park.

## The problem

Garden centers sell what is in bloom, so people fill a garden with summer flowers. Bees are active in spring too. Five popular plants (purple coneflower, black-eyed Susan, butterfly milkweed, common milkweed and wild bergamot) leave eight weeks with nothing in flower, from March 30 to May 24.

## Who it is for

**Primary user:** a home or community gardener choosing a few plants.

**Job to be done:** show me the empty weeks and which plant fills the most of them.

## What it does

| Feature | Why it is there |
|---|---|
| Bloom bands | Shows the gap at a glance |
| What to add next | Ranks plants by how many empty weeks each one fills |
| Fewest plants that cover the season | Answers the question for someone with a small yard |
| Move through the year | The bed grows, flowers and fades, so an empty April looks empty |
| Two or three plants at once | One plant in flower is a thin plan if it dies |
| What this garden leans on | Names the plant whose loss would open the most empty weeks |
| Seed rack by month | Finds plants that flower when they are needed |
| Printed list and shared link | Goes with you to the nursery |

Three plants can cover the whole season: northern spicebush, red columbine and black-eyed Susan. A test tries every smaller set to confirm that nothing beats three.

## Where the data comes from

I collected 9,236 records of plants marked as flowering. I looked up 33 plants and kept the 28 with at least 50 records. A script in `scripts/` downloads them again.

## How the design works

The gap is the point, so the page opens on it. The bed starts in April with nothing in flower and then moves into summer. Every plant is built from circles, half circles, quarter circles and triangles on a flat sky that changes with the season. The seed packets use the same shapes, set as one tiled sheet. The drawings help tell plants apart and are not to scale.

## Decisions

- **Local sightings over a printed bloom chart.** Charts often cover half a continent.
- **Plants with little data are left out.** A narrow band from ten photos would look as certain as one from a thousand.
- **Status is shown per plant.** iNaturalist lists purple coneflower and black-eyed Susan as introduced in New York, which surprises people.

## Limits

- Volunteers take more photos on nice weekends and of showy flowers, so the edges of each band are approximate.
- It counts weeks with something in flower. It does not measure nectar or match plants to particular bees.
- Not tested with users yet. I would measure how many people change their plant list after seeing the gap.

## Run it

Open `index.html` in a browser. There is nothing to install.

```
git clone https://github.com/rbbtz/bloom-gap
cd bloom-gap
npm test
```

## Quality checks

GitHub Actions runs these on every change:

| Check | Tool |
|---|---|
| Code style and common mistakes | [Biome](https://biomejs.dev) |
| Calculations | Node's built-in test runner |
| Every page in a real browser, at desktop and phone size | [Playwright](https://playwright.dev) |
| Accessibility rules, WCAG 2.1 AA | [axe](https://github.com/dequelabs/axe-core) |

```
npm install
npm run lint
npm test
npm run e2e
```

## About

I'm [Rob Betz](https://github.com/rbbtz), a product manager in Brooklyn. I care about plants, and the data here comes from where I live.

MIT license.
