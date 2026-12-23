# Bloom Gap

**When does a pollinator garden have nothing in flower?**

[Open the live page](https://rbbtz.github.io/bloom-gap/)

![Bands showing when each plant blooms near New York City](docs/screenshot.png)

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

Three plants can cover the whole season: northern spicebush, red columbine and black-eyed Susan. A test tries every smaller set to confirm that nothing beats three.

## Where the data comes from

I collected 9,236 records of plants marked as flowering. I looked up 33 plants and kept the 28 with at least 50 records. A script in `scripts/` downloads them again.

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
node --test
```

## About

I'm [Rob Betz](https://github.com/rbbtz), a product manager in Brooklyn. I care about plants, and the data here comes from where I live.

MIT license.
