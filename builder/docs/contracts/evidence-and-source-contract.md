# Evidence and Source Contract

Evidence must support modelling choices without turning PCR files into authoring logs.

## Data Sources

Record a source when it supports:

- amount ranges
- emission factors
- process decomposition
- boundary decisions
- allocation decisions
- official product specifications
- method formulas
- data collection protocol rules
- data quality requirements

Keep these authoring artifacts outside `Data Sources`:

- a Tiangong UUID lookup
- a CLI command trace
- a local search session
- a private note
- a review checklist
- an AI or author common-sense estimate marked as `reasoned_estimate`

Reasoned estimates may appear in flow amount ranges when a broad provisional range is useful and stronger evidence is unavailable. They are not external sources. Do not create fake source ids for them; instead label the range as provisional and replace it with source-backed evidence when available.

## Source Ids

Source ids must be stable lowercase slugs:

```text
fao-wheat-seed-production
ipcc-2019-managed-soils-n2o
usda-seed-cleaning-handling
```

Use source ids based on publisher, topic, and publication year when available.

## Source Types

Use `builder/vocab/source-type.yaml`.

Use `web_evidence` for qualitative manufacturer or retailer pages, commercial
policies, market directories and published customer experiences. Record the
publisher and the precise evidentiary use and limitations; this type does not
establish official authority, independent verification or quantitative inventory
data. A manufacturer's own website is not `official_guidance` merely because it
is first-party. A product catalogue, return policy or testimonial is not a
quantitative `dataset` merely because it is published online or returned as JSON.
Use `handbook` for an actual technical manual and `standard` for an actual formal
standard, rule or specification. Source type does not approve a method, validate
a product claim or authorize transferring case values to other configurations.

## Source References

Use the most stable available reference:

- official URL
- DOI
- report identifier
- standard identifier
- dataset name and publisher

When a web source is unstable, prefer an official PDF, DOI, or archived publication identifier.
