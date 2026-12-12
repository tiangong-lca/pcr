---
title: Accept reviewed CPC 622 candidate product-class mappings
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: en
whenToUse:
  - when resolving the locally reviewed CPC 622 candidate records
whenToUpdate:
  - when an accepted record boundary or its canonical source changes
checkPaths:
  - docs/adr/2026-12-01-cpc622-candidate-class-mappings.md
  - classifications/mappings/cpc-3.0-to-pcr.yaml
  - library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/**
---

# CPC 622 candidate product-class mapping decisions

Decision-maker: `codex-cpc622-local-semantic-review` (Codex agent semantic review). Decision time: `2026-12-01T05:50:38.378Z`.

The user requested local remediation of the 53 reviewed CPC 622 records. Each decision below accepts only the named narrower classification relationship against the checked-in official CPC 3.0 leaf and the current product/service boundary. It is a new local decision, not a copied historical approval or an assertion that the upstream maintainers approved this work. No remote branch or upstream repository is changed by this record.

The relationship is narrower because the PCR covers a particular product class and a specified physical specialist-store retail route, whereas the leaf contains additional products, states or retail routes. Brand/model/catalogue specimens are examples, not eligibility gates. The counted output is a complete original retail service, not product manufacture or every packaging component. A mapping does not join upstream/downstream chains or extend either endpoint's methodology.

All 53 PCRs remain candidate/authored_methodology with Chinese aligned, not independently reviewed or published. Unresolved row identities, actual source/provider/quantity evidence and independent scientific review remain disclosed in their manifests. Classification acceptance does not resolve those gaps or grant data-completion status.

The individual decisions below use the official normalized leaf title, the actual covered/excluded boundary and the actual source fingerprint. They do not accept the entire CPC 622 branch by a blanket policy. Source: [CPC 3.0 leaves](../../classifications/systems/cpc/3.0/normalized/leaves.json).

## Decision snapshot and later delivery

The decision-maker and time above identify the original classification decision.
Every recorded decision-source hash below matches the English file in retained
source commit [`c3a8566bc`](https://github.com/Candywangx/tiangong-lca-pcr/commit/c3a8566bc95954acecdc369dc62d41a4d6867f5c).
The source links are pinned to that immutable commit; the hashes are historical
review evidence, not a claim that subsequent delivery files have identical bytes.
The classification leaves and product/service boundaries described in the
individual decisions are those of that decision snapshot.

The final section separately identifies the eight English files changed since
that snapshot, as delivered in PR #223 at `e58652da9`. The later source-type and
boundary-wording repairs do not rewrite the original decision, grant a new
scientific or translation approval, or change candidate lifecycle status.

## 62211: Specialized store retail trade services, of grains and oilseeds and oleaginous fruits, seeds and animal feed

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e`.

Covered class and route: Specialist counter service for original sealed bags of single-ingredient whole Avena sativa oats for horse feeding, meeting scope_gate; brand and bag size are configuration parameters

Excluded scope: Other cereals/oilseeds/seeds/feeds; seed use; food; crimped/rolled oats; open/repacked sales; wholesale; online/pickup transaction

Reference: Counter retail service of one qualified original bag; One finally accepted distinct original bag service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e/pcr.en-US.md), exact-byte SHA-256: `1e2b31ca1243bcc2931456f7d73dee496b8f4476c3d356af882881acc7be818b`.

## 62212: Specialized store retail trade services, of flowers and plants

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-flowers-and-plants`.

Covered class and route: One live Spathiphyllum in original nursery pot with actual original substrate/root ball and label

Excluded scope: Other plant genera; cut flowers; seeds; added decorative pots; propagation and treatment routes; remote/delivered/wholesale sales

Reference: Assisted specialist-store retail service for one live Spathiphyllum in its original nursery pot; One finally valid accepted original-pot retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-flowers-and-plants/pcr.en-US.md), exact-byte SHA-256: `921d8eeaa6b5694fbf67c6f382970527065f27c8a418c7197ca9b11c1679be39`.

## 62214: Specialized store retail trade services, of live animals, including pet animals

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-live-animals-including-pet-animals`.

Covered class and route: Specialized-store retail service for individually housed adult Syrian hamsters

Excluded scope: Breeding; fish; food animals; other species; wholesale; mixed shops; remote fulfilment; onsite medication without extension

Reference: Specialized-store retail service for individually housed adult Syrian hamsters; One final valid individually identified live-animal retail acceptance.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-live-animals-including-pet-animals/pcr.en-US.md), exact-byte SHA-256: `d745f70512c079ea1dd25557984bd8ed47e458a0a6ec2138029b5632dabeb5bf`.

## 62215: Specialized store retail trade services, of hides, skins and leather

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-hides-skins-and-leather`.

Covered class and route: Specialist on-site counter retail service for whole untanned raw dried cased coyote furskins with actual lot/specification and final consumer acceptance.

Excluded scope: Tanned/dressed leather or fur; rawhide pet chews; wet/salted/frozen retail routes; other species; tanning/preparation work; wholesale and online-only channels.

Reference: Counter retail service for one whole raw dried cased coyote furskin; One final-valid service for one unique original complete same-lot furskin..

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-hides-skins-and-leather/pcr.en-US.md), exact-byte SHA-256: `c797faf063d1784f07c564d9efccbd5a1f77b95de197b6df1650355c131d8507`.

## 62219: Specialized store retail trade services, of agricultural raw materials n.e.c.

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c`.

Covered class and route: Natural unrefined beeswax blocks in original cardboard boxes, with actual supplier grade and declared pack mass, one verified supplier model/lot/BOM per pool; grade is a source label requiring actual evidence

Excluded scope: refined/bleached/coloured wax, candles, polishes, wax/oil blends, loose refill, on-site transformed wax, wholesale and remote fulfilment

Reference: Specialist counter retail service for the fixed original boxed beeswax raw material; One final-valid original package service, 1 Item(s).

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c/pcr.en-US.md), exact-byte SHA-256: `0f328ab658fdf41f03d805028271a61d4587a1264de561e55b79ccc4e66f72be`.

## 62221: Specialized store retail trade services, of fruits and vegetables

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fruits-and-vegetables`.

Covered class and route: Physical fruit-specialist counter service for one homogeneous g of original metal-can heat-preserved pineapple circular slices/rings in pineapple juice, optional citric acid; brand and size are parameters

Excluded scope: Fresh/frozen/chilled/mixed/syrup/other-fruit/other-style/nonmetal/drained/retailer-cut/repacked goods and other channels

Reference: Counter retail service for one finally accepted original metal can of heat-preserved pineapple slices in pineapple juice; One final-valid accepted original-can retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fruits-and-vegetables/pcr.en-US.md), exact-byte SHA-256: `83a929b1162621ec99d3a69bb5eba2752d7bbc551196dc93b0c18285cb0e9a2d`.

## 62222: Specialized store retail trade services, of dairy products, eggs and edible oils and fats

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats`.

Covered class and route: Walk-in specialist retail of unflavoured, unadditivated, mechanically extracted extra virgin olive oil from Olea europaea in original sealed opaque glass bottles; actual cultivar, harvest, capacity, lot and BOM define homogeneous configuration g, independent of brand

Excluded scope: Other oils, dairy, eggs, bulk/refill, opened-bottle sale, tasting, wholesale, online orders/pickup/delivery and plant-served stores.

Reference: Qualified walk-in specialist-store retail service for the defined original bottle.; One distinct original bottle finally validly accepted; reference is one service, independent of nominal capacity and actual oil/bottle mass.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats/pcr.en-US.md), exact-byte SHA-256: `666c4a57d2dc430ccae5eff32831a431e6fec5ef4d0827718e16085a3ac69c51`.

## 62223: Specialized store retail trade services, of meat, poultry and game

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-meat-poultry-and-game`.

Covered class and route: Specialized meat-store counter service for factory-sealed metal cans of thermally preserved shelf-stable pork luncheon meat with ham; brand, nominal fill and code are parameters

Excluded scope: Live animals; raw/chilled/frozen meat; non-pork or mixed-species, non-luncheon or differently preserved recipes; nonmetal/opened/repacked goods; wholesale, delivery and other channels

Reference: Specialized meat-store counter retail of unopened pork luncheon meat cans; One final-valid original-can retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-meat-poultry-and-game/pcr.en-US.md), exact-byte SHA-256: `dc87b0b625dad0793d0c0fcc4aa300e6bb823e10457dfc14f123e119101c75cf`.

## 62224: Specialized store retail trade services, of fish and other seafood

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fish-and-other-seafood`.

Covered class and route: Specialist counter retail of original sealed metal tins of unspiced thermally preserved Sardina pilchardus with olive oil and salt; actual brand, fill and recipe/BOM define g

Excluded scope: Live/fresh/chilled/frozen fish; other species, spiced/other-medium recipes or preservation routes; nonmetal/giftbox/mixed-SKU packages; opened sale and processing

Reference: Physical specialist-store retail service of an intact tin, distinct from tin manufacture; One final-valid acceptance service of one distinct original tin;Q final services form the common pool denominator.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fish-and-other-seafood/pcr.en-US.md), exact-byte SHA-256: `788550e9c6e912626a848c9617df28b580cf65a86a074ab868d897e4575b6e1b`.

## 62225: Specialized store retail trade services, of sugar confectionery and bakery products

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products`.

Covered class and route: Specialized confectionery-shop counter service for original sealed bags of gelatin-set fruit-flavour gummies; actual brand, country, recipe revision and fill define g

Excluded scope: Plant-gelled/gelatin-free, sour-coated or other confectionery routes; bulk/pick-and-mix, bakery/sugar/molasses/chocolate retail; case-unit service, manufacturing/serving/online/wholesale/non-specialized retail

Reference: Specialized-store counter retail service for one original sealed fruit-flavour gummy bag; 1 final-valid service for one distinct original bag.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products/pcr.en-US.md), exact-byte SHA-256: `2d0dfa85ef1e5a70ad13d7a5218bcf3760c39ad0b6c515d2e602207e75f640b5`.

## 62226: Specialized store retail trade services, of beverages

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-beverages`.

Covered class and route: Specialized beverage-store counter service for original sealed PET bottles of noncarbonated nonalcoholic natural spring water; brand/region/capacity are actual g parameters

Excluded scope: Alcoholic/carbonated/flavoured or treated drinking-water routes; malt; non-PET/opened/cup/repacked sales; wholesale; online/delivered retail; mixed-assortment general stores

Reference: Specialized beverage-store counter retail of unopened PET natural spring-water bottles; One final-valid original-bottle retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-beverages/pcr.en-US.md), exact-byte SHA-256: `0c906c8caa3db8677fa5852854bcf015031c48cc933028a27fa2e59b77275e22`.

## 62227: Specialized store retail trade services, of coffee, tea and spices

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-coffee-tea-and-spices`.

Covered class and route: Specialized spice-store counter service for original unopened glass jars with plastic caps of single-ingredient finely ground Cassia cinnamon; actual species, brand, region and fill define g

Excluded scope: Raw cinnamon crop/bark; other spices, true-cinnamon or blended/additivated recipes; non-glass or other closure routes; coffee/tea drinks; roasting/grinding/brewing/repacking; wholesale/internet/delivery

Reference: Specialized spice-store counter retail of unopened ground-Cassia jars; One final-valid original-jar retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-coffee-tea-and-spices/pcr.en-US.md), exact-byte SHA-256: `27ed2557b1de46385d5243b1c62bfd523415735092ef36d97db5a8793b0072c4`.

## 62228: Specialized store retail trade services, of tobacco products

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-tobacco-products`.

Covered class and route: Specialized tobacco-store counter service for original unopened metal tins of manufactured cased Virginia/Burley pipe tobacco; brand, code, blend proportions and fill are g parameters

Excluded scope: Cigarettes/cigars/snuff, other leaf-type blends or uncased routes; raw leaf; loose/repacked/nonmetal goods; pipes/rolling papers/electronic devices; wholesale/delivery/smoking/hospitality

Reference: Specialized tobacco-store counter retail of unopened Virginia-Burley pipe-tobacco tins; One final-valid original-tin retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-tobacco-products/pcr.en-US.md), exact-byte SHA-256: `7e8a55df8b141665a07c0b1b7b5f53c2309dca472584af258e20419c782e6b13`.

## 62229: Specialized store retail trade services, of food products n.e.c.

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-food-products-n-e-c`.

Covered class and route: Specialized pasta-store counter service for original sealed flexible packs of dried uncooked durum-wheat semolina spaghetti; actual brand, diameter, fill and lot are g parameters

Excluded scope: Fresh/chilled/cooked pasta; egg/enriched/other-grain or blended recipes and other shapes; bulk weighing/repacking/cooking/delivery/wholesale; processed spices2392

Reference: Specialized pasta-store counter retail of unopened dry durum-semolina spaghetti packs; One final-valid original-pack retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-food-products-n-e-c/pcr.en-US.md), exact-byte SHA-256: `88b5c4be8fa50643b90fcd543c14a2db01f3fedb9e6e0b98901bd09c6cfb35a8`.

## 62231: Specialized store retail trade services, of yarn and fabrics

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-yarn-and-fabrics`.

Covered class and route: Intact factory-original spun knitting-yarn balls containing wool, mohair and polyamide, with original bands; actual colour/dye lot, blend ratios, ball mass/length and brand define g

Excluded scope: Other fibre combinations, prepared fibres, hanks/fabrics, cutting/rewinding, garments, online/delivery/wholesale and wet processing

Reference: Specialized-store retail service for one intact wool-mohair-polyamide blended original yarn ball; One final-valid accepted original-ball retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-yarn-and-fabrics/pcr.en-US.md), exact-byte SHA-256: `2a5bd729b4d86ab0ac08cfee23c9a089f3736bfb3bde2c12a7ba2df914ed705b`.

## 62232: Specialized store retail trade services, of household linens, curtains, net curtains and diverse household articles of textile materials

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-d-48fc5407`.

Covered class and route: Specialized linen-store counter service for original factory packs of finished woven cotton pillowcases of the declared count; actual dimensions, colour/finish, fibre-chain/recycled declaration and brand define g

Excluded scope: Yarn/metre fabric/clothing, other textile products or fibre recipes, curtains/netting, wholesale/e-commerce delivery, onsite laundering/steaming/alteration/cutting/repair and partial-pack sales

Reference: Specialized linen-store counter retail of original cotton pillowcase packs; One final-valid original pillowcase-pack retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-d-48fc5407/pcr.en-US.md), exact-byte SHA-256: `e1fd0662e45aeefdb73e51c9cb673939335dc845af7e2f662ac9216459fd7db5`.

## 62233: Specialized store retail trade services, of articles of clothing, articles of fur and clothing accessories

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-clo-92c37d40`.

Covered class and route: Specialized apparel-store counter service for one factory-new complete unprinted cotton-body knitted short-sleeve crew-neck T-shirt; colour/size/brand and actual construction define g

Excluded scope: Other garment constructions/fibre bodies, fur/headgear/accessories; trial-wearing/alteration/laundering/printing/customization; wholesale/online/delivery

Reference: Specialized apparel-store counter retail of one unprinted cotton crew-neck T-shirt garment; One final-valid original garment retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-clo-92c37d40/pcr.en-US.md), exact-byte SHA-256: `b828bfe4981178569978ae91cf77b4b73742f02f1158b65248b07b52589a77e9`.

## 62234: Specialized store retail trade services, of footwear

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-footwear`.

Covered class and route: Specialized shoe-store fitted counter service for original new complete casual-shoe pairs with leather uppers and the declared overlay/sole construction; actual colour, size/width system, brand and BOM define g

Excluded scope: Non-leather-upper routes, individual shoes/parts; asbestos/orthopaedic/skating/protective-specialty footwear; wholesale/delivery; repair/added insoles/permanent demonstration

Reference: Specialized shoe-store fitted counter retail of original leather-upper casual-shoe pairs; One final-valid complete original-pair retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-footwear/pcr.en-US.md), exact-byte SHA-256: `be3af015c2590439bf22debb789653b328f387f8700430bef0b11f2c6bd943c3`.

## 62241: Specialized store retail trade services, of household furniture

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-furniture`.

Covered class and route: Physical household-furniture specialist-store pickup service for complete original unassembled untreated solid-pine-and-adhesive indoor kitchen-table kits; actual brand/dimensions/hardware define g

Excluded scope: Different materials/coated/assembled sale states;38111 metal-frame seats and3812 office furniture; parts/table-chair sets/used demonstrators; routes outside route_guard

Reference: Complete valid retail acceptance of one specified complete kitchen-table kit in a specialized physical store; One complete-kit service, not box or part count.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-household-furniture/pcr.en-US.md), exact-byte SHA-256: `d197594186f6ac9c759644a18da9c25c4ef5a01aeb4b32a108cb75ab64d763e2`.

## 62242: Specialized store retail trade services, of radio and television equipment and recorded audio and video disks and tapes

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-7d99bdb8`.

Covered class and route: Physical specialist-store counter service for new complete passive wired dynamic open-back circumaural headphone kits with detachable analogue cable and adapter; actual brand/model/region/configuration g, no literal commercial eligibility

Excluded scope: Wireless/battery/active/microphone or other transducer/enclosure routes; used/clearance/display units; separate parts/media/broadcast/network goods; wholesale/online/delivery; onsite audition/amplification/burn-in/repair/component substitution/accessory sales

Reference: Specialized audio-store counter retail of original passive wired open-back headphone kits; One final-valid original complete-kit retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-7d99bdb8/pcr.en-US.md), exact-byte SHA-256: `634344d02dee10be54d046de51419075e1e0dfbc8e2f507b23baf863f885aa4e`.

## 62243: Specialized store retail trade services, of articles for lighting

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-articles-for-lighting`.

Covered class and route: Physical specialist-store counter service for new complete base-supported articulated indoor LED task table lamps with included remote low-voltage driver; actual brand/model/region/configuration g, no literal commercial eligibility

Excluded scope: Clamp/wall/floor/battery or other lighting constructions; bare lamps/parts; wholesale/online-only; retailer delivery/installation; household use/electrical repair

Reference: Specialized lighting-store counter retail service for one complete articulated LED base table lamp; One final-valid distinct original-lamp retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-articles-for-lighting/pcr.en-US.md), exact-byte SHA-256: `5eaa6942d7d8bca035c1cb32aa6d99ebe44845e6fbb89240e5d5db2a9f5cea0c`.

## 62244: Specialized store retail trade services, of household appliances

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-appliances`.

Covered class and route: Physical specialist-store counter service for new complete unopened factory-boxed stainless-steel-body household electric kettles with separate powered base, lid, filter and original cable; actual brand/model/region/configuration g, no literal commercial eligibility

Excluded scope: Other appliance constructions/separate parts/breakfast bundles; open-box resale; wholesale/internet/click-collect/delivery/installation/repair/consumer use

Reference: Specialist-store counter retail service of the specified complete boxed kettle; One final-valid original service in a declared same-configuration pool.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-household-appliances/pcr.en-US.md), exact-byte SHA-256: `bbed136672e77f448f9dd30ca08a025174cfa4689f3dde6ad8e5352b2a9782aa`.

## 62245: Specialized store retail trade services, of miscellaneous household utensils, cutlery, crockery, glassware, china and pottery

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-cro-b6d5ca6f`.

Covered class and route: single new porcelain dinner plates sold unchanged through physical tableware-specialist counters; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Sets, nonporcelain bodies; factory-set disassembly; used/food-contact resale; washing/firing/repair/food demonstration; online/virtual orders/customer delivery

Reference: One completed specialist-shop counter retail service for the specified plate; 1 final-valid accepted original plate service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-cro-b6d5ca6f/pcr.en-US.md), exact-byte SHA-256: `56103feefddc0780c423da5e8e4c5e7952555b14cdc321d6d98ce113bdf6d40c`.

## 62246: Specialized store retail trade services, of wickerwork, cork goods, cooper's ware and other wooden ware

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-othe-37a7fe23`.

Covered class and route: complete factory-finished willow shopping baskets with the declared handle construction, supplied bare through physical wickerwork-specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other material/construction routes, cork/furniture, bespoke/kit/teaching, online/wholesale/delivery, retail wet processing/finishing/repair and permanent demonstrations

Reference: Specialized wickerwork-shop retail service for one complete willow shopping basket; One final-valid accepted original-basket retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-othe-37a7fe23/pcr.en-US.md), exact-byte SHA-256: `bd006c1fe1c08fa2bdcb865fd9501e01bf6d728019af3fd017d86c67541fd5cc`.

## 62251: Specialized store retail trade services, of books, newspapers, magazines and stationery

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery`.

Covered class and route: new complete printed literary-novel paperbacks with flexible printed covers and bound text blocks, no individual retail wrapping, specialist physical-bookshop counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other binding/product routes, wrapped or used books, newspapers/magazines/stationery/pens/ebooks; wholesale/online/delivery under route_exclusions

Reference: Specialized physical-bookshop retail service for the specified complete printing; One service for one distinct finally valid accepted original book.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery/pcr.en-US.md), exact-byte SHA-256: `c6060b219d94a54fea47783a8b91b23704e04b4e19f326a6cdcf40e687a60f21`.

## 62252: Specialized store retail trade services, of photographic, optical and precision equipment

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-photographic-optical-and-precision-equipment`.

Covered class and route: new complete passive central-focus roof-prism binocular factory kits, with original caps, case, neck strap, instructions and full packing, physical optical-specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other optical construction/active/stabilized/battery or measurement/control equipment; split/added-accessory kits and demonstrator resale; wholesale/online pickup/delivery/photo lab

Reference: Specialist-store retail service for a complete new passive central-focus roof-prism binocular kit; One final-valid accepted retail service for one original complete same-configuration kit.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-photographic-optical-and-precision-equipment/pcr.en-US.md), exact-byte SHA-256: `112c698d435b359496ecdf0d490ba3d0dfe0e9cd581b8114108354831c8091ba`.

## 62253: Specialized store retail trade services, of games and toys

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-games-and-toys`.

Covered class and route: factory-sealed complete non-electronic interlocking plastic construction-brick toy sets with included reusable storage box, specialist physical-counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other toy construction/electronic/loose-piece routes; opened/repaired/demo sales; wholesale/online/delivery; serving plant; retail added packing/printing

Reference: Specialized-store counter retail of factory-sealed interlocking construction-brick complete sets; One final-valid original-set retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-games-and-toys/pcr.en-US.md), exact-byte SHA-256: `22b0957e4bff5efe51d24b07ed1f154b9d11faf0a6ba6320f40832071aa54ff5`.

## 62254: Specialized store retail trade services, of watches, clocks and jewellery

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-watches-clocks-and-jewellery`.

Covered class and route: new complete boxed automatic mechanical wristwatches with steel case/bracelet, the declared crystal and display configuration, physical specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Clocks/jewellery/quartz/solar/cells/straps/used goods; wholesale/ecommerce/delivery; sizing/link removal/engraving/case-opening/winding/testing/try-on/demonstration; retail added bags/paper receipts

Reference: Specialist counter retail service for one unchanged boxed automatic mechanical steel-bracelet wristwatch; One finally valid accepted service for one complete original package.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-watches-clocks-and-jewellery/pcr.en-US.md), exact-byte SHA-256: `24f68455680096759c416711efd8584a28492bcb6a953c32fc2ee3948c4d021b`.

## 62255: Specialized store retail trade services, of sports goods (incl. bicycles)

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sports-goods-incl-bicycles`.

Covered class and route: complete new original unstrung graphite-composite tennis racquets with factory grip, bumper/grommets and actual original accessories/packing, physical tennis-specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Strung/customized/playtested/demo-resale and incompatible racquet materials/constructions; sports shoes/bicycles/boats; online/non-specialized/wholesale/customer delivery

Reference: Physical specialized-store retail service of the same fixed original racket configuration; 1 Item(s).

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-sports-goods-incl-bicycles/pcr.en-US.md), exact-byte SHA-256: `edcb2d09a79af0207519db0b595950d43bb26dbcb4d3e4386f282b59f754db35`.

## 62256: Specialized store retail trade services, of leather goods and travel accessories

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories`.

Covered class and route: complete new original aluminium-shell cabin suitcases with declared lining/divider, handle, wheel and lock configurations, physical luggage-specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other shell/material/construction routes; raw furskins/hides/leather; online orders/pickup/wholesale; personalization/repair/reconditioning/rental/used/demo resale/customer travel

Reference: Accepted specialized-store retail service for one complete aluminium wheeled cabin suitcase set; One finally valid original set retail acceptance.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories/pcr.en-US.md), exact-byte SHA-256: `a0b49f3d68d155c4ee679290a08ce459196295b114e9582a7d5cab751c0bdf9b`.

## 62259: Specialized store retail trade services, of miscellaneous consumer goods n.e.c.

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c`.

Covered class and route: new original Richter diatonic harmonicas with their actual reed/plate, comb/mouthpiece, cover materials and complete supplied case/packing, physical music-specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Non-Richter tuning, chromatic/Country/electronic routes; used/opened resale/demo; batteries/tyres/other instruments/added services or separate parts

Reference: Counter retail service for one accepted new Richter diatonic harmonica original pack; One final-valid unique original-pack service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c/pcr.en-US.md), exact-byte SHA-256: `793c2c2191fc8fc844fea2a76b71334b674a1ce90c150d6800d427fc5b91cdcb`.

## 62261: Specialized store retail trade services, of construction materials and flat glass

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-construction-materials-and-flat-glass`.

Covered class and route: new intact uncoated non-fibre-reinforced concrete paving slabs, sold individually through physical building-materials specialist branches; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other materials/reinforced/coated constructions or recycled-range substitution without actual matching source; glass; cutting/grinding/washing/installing/delivery; wholesale/remote-only channels/customer vehicle use

Reference: Specialist-store self-collection retail service for the specified intact slab; One final-valid accepted service for one original slab.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-construction-materials-and-flat-glass/pcr.en-US.md), exact-byte SHA-256: `3eab395225bb35eb88be009dd64ddae247e33a9e999a94b7e1152842b7959319`.

## 62262: Specialized store retail trade services, of fittings, fixtures and ceramic sanitary fixtures

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures`.

Covered class and route: complete new uninstalled vitreous-china single-bowl undermount basins with overflow and the declared colour/glaze coverage, original clamp accessory pack and transit packing, physical plumbing-specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other material/construction/installed variants, plastic sanitaryware/pipes; wet demonstration/installing/repair; wholesale/online/delivery and incompatible route_limits

Reference: Retail availability and counter handover of the specified complete original basin package; 1 Item(s).

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures/pcr.en-US.md), exact-byte SHA-256: `16bf19e3186c6116e5b2137de122c20be74163ebd243959909233266cccf73b3`.

## 62263: Specialized store retail trade services, of wallpaper and floor coverings

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-wallpaper-and-floor-coverings`.

Covered class and route: intact original uncut unpasted unpainted paper-and-woodchip wallpaper rolls for household decoration, physical specialist-store consumer handover; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Nonwoven/industrial-jumbo or other material/handling constructions; carpets/plastic flooring; cut lengths/hanging/pasting/painting; delivery/online/wholesale and dedicated general demonstration

Reference: Specialized-store retail service for one intact paper-and-woodchip wallpaper original roll; One final-valid accepted original-roll service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-wallpaper-and-floor-coverings/pcr.en-US.md), exact-byte SHA-256: `9b8200b61df62864341e46b0e071204af656dd578a2694e5a5342957f94762e6`.

## 62264: Specialized store retail trade services, of paints, varnishes and lacquers

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paints-varnishes-and-lacquers`.

Covered class and route: factory-formulated pigmented water-based acrylic-copolymer emulsion paint in original sealed complete containers, physical final-use paint-specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other resin/formulation product classes, varnishes/artists colours/inks; wholesale/online/telephone fulfillment/delivery; tinting/decanting/shaking/open tests/leakage/application

Reference: Specialized paint-store counter retail of factory-sealed acrylic-copolymer emulsion paint packs; One final-valid complete sealed-pack retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-paints-varnishes-and-lacquers/pcr.en-US.md), exact-byte SHA-256: `8664e3b5384ddd572da6e4ed81c9837b0b867bc9a3f257d312825f3daf3b47e1`.

## 62265: Specialized store retail trade services, of hardware and hand tools

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-hardware-and-hand-tools`.

Covered class and route: new complete single adjustable water-pump pliers with a declared steel body/jaw, joint, surface finish and handle construction, physical tool-specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Non-steel or electrically insulated/lanyard plier constructions, sets/other hand tools/machine tools; wholesale/online/delivery; workpiece testing/repair/destructive QA; added retail packaging/printing

Reference: Specialized tool-store counter retail of new adjustable water-pump single pliers; One final-valid original single-plier retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-hardware-and-hand-tools/pcr.en-US.md), exact-byte SHA-256: `c605096c0b6425486527a0962725ac92da63b2576bf190794c9961686fec2614`.

## 62272: Specialized store retail trade services, of fertilizers and agrochemical products

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fertilizers-and-agrochemical-products`.

Covered class and route: original unopened labelled cartons of granular compound NPK garden fertiliser, private-gardener physical garden-specialist selection and hand-carried counter handover; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Unverified recipe, liquid concentrate/loose repack/pesticides/application/dilution/spraying; wholesale/general-store/internet/mail/delivery; opened demonstration and post-valid-acceptance use/takeback; chemical incident/reaction/exterior release before state-specific extension

Reference: In-store retail service of the specified complete original carton; One final-valid accepted complete original carton service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fertilizers-and-agrochemical-products/pcr.en-US.md), exact-byte SHA-256: `15832937ba17525e80d0c20984bae034fae8bc3e27b755c2762740348dc65263`.

## 62273: Specialized store retail trade services, of pharmaceutical products

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-pharmaceutical-products`.

Covered class and route: original complete cartons each containing one factory-sealed bottle of single-active acetaminophen immediate-release film-coated caplets of the declared labelled strength, ambient physical pharmacy-specialist final-consumer counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Modified-release medicines; Other active/dosage-form or incompatible pack route; loose/repacked dispensing, cold chain, compounding/prescription/clinical services; internet/mail/delivery/wholesale/general-store

Reference: In-store retail service for one accepted sealed acetaminophen caplet bottle original carton; One final-valid original-package retail service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-pharmaceutical-products/pcr.en-US.md), exact-byte SHA-256: `d5d025c40f07f2db3630f3534e8f0609382d9c1be3806ec726aa5ead9f621a42`.

## 62274: Specialized store retail trade services, of medical and orthopaedic goods

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-medical-and-orthopaedic-goods`.

Covered class and route: new complete original adult non-wheeled folding aluminium walking frames with factory grips, feet, fasteners and adjustment components, unchanged physical medical-goods specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Youth/wheeled/powered or other constructions; case/parts/accessory retail, wholesale/online/mail/rental; personalized fitting/height adjustment/assembly/modification/repair/clinical assessment/demo/trial; opening/repacking/added bags/paper receipts/merchandise cleaning/post-valid-acceptance takeback

Reference: Incremental physical specialized-store counter retail service, not manufacture or clinical use of the walker; One service for one distinct finally accepted complete original admitted configuration.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-medical-and-orthopaedic-goods/pcr.en-US.md), exact-byte SHA-256: `7f80ed7ea8e1d304fd334b2a2234383bf5aa4b24a36a66b80b21c2e2780db344`.

## 62275: Specialized store retail trade services, of perfumery articles, cosmetic articles and toilet soaps

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-toilet-soaps`.

Covered class and route: single unused complete unscented saponified vegetable-oil castile toilet-soap bars in intact original paper wrappers, face-to-face manual cash-only physical toiletries-specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Fragranced/essential-oil, synthetic-detergent/liquid/different recipe class, giftset/loose/cut/refill/tester/opened-resale/demo; Internet/mail/general-store/wholesale/delivery/manufacturing/consumer use and incompatible manual route

Reference: Accepted manual specialized-store retail service for one originally paper-wrapped unscented vegetable-oil soap bar; 1 accepted service for 1 actual complete original single-bar configuration.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-toilet-soaps/pcr.en-US.md), exact-byte SHA-256: `063cb25780307d18a3f70020e89ce6ade6088680c34737d798ddb2210ad96733`.

## 62276: Specialized store retail trade services, of cleaning materials

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-cleaning-materials`.

Covered class and route: formulated household mineral-abrasive powder cleansers in original rigid shaker containers, with declared full formulation and container materials, contained-only manual cash specialist-store retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Non-mineral-abrasive products, soap/liquid/disinfectants; escaped/loose/airborne/drain routes; online/mail/wholesale/refill/open-dose/test/mix/demo/use, post-valid-acceptance takeback and excluded local-IT/plant systems

Reference: Physical specialized-store selection/counter handover of the specified complete original cleanser shaker; One final-valid complete original service, Q from c_q.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-cleaning-materials/pcr.en-US.md), exact-byte SHA-256: `86dcb6134373cbc42dffc81ea4ac045de63c3965f68979d6b5df085262b3f0b5`.

## 62281: Specialized store retail trade services, of motor vehicles, motorcycles, snowmobiles and related parts and accessories

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-and-r-d72e43c3`.

Covered class and route: new complete unpainted moulded-polymer-body automotive rear bumper covers in actual original single-part supply configuration and packing, unchanged physical motor-body-parts specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Whole vehicles/other-part constructions, remanufactured/used/installed/repainted/cut/drilled/repaired/demo covers; install/bodyshop/individual fit assessment; online/mail/telephone/pickup orders/wholesale/repacking/added bags/post-valid-sale takeback

Reference: Physical specialized body-part counter retail service, excluding merchandise S production; One finally valid accepted original service; all inventory raw numerators divided once by Q.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-and-r-d72e43c3/pcr.en-US.md), exact-byte SHA-256: `51c24adbe730b059af1904b7eacf411909732341790e57259e6e0d6f075509dd`.

## 62282: Specialized store retail trade services, of other transport equipment, except bicycles

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-transport-equipment-except-bicycles`.

Covered class and route: new complete supplier-assembled nonmotorized straight-handle structural-foam-deck platform trolleys with all original casters/attachments/fasteners and packing, physical specialist-store cash retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other deck/construction/wheeled equipment routes, bicycles/motorcycles/invalid carriages/powered carts/boats/rail/aircraft; spare parts/wholesale/resale/remote/rental/demo/post-valid takeback; retail assembly/adjust/load test/repair/use/clean/add packaging or excluded electronic/plant systems

Reference: In-store retail service for one finally accepted complete straight-handle platform trolley; One final-valid complete-original handover service, never trolley kg.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-other-transport-equipment-except-bicycles/pcr.en-US.md), exact-byte SHA-256: `1d3694665523270188259da9847b99404fc6cca3605a6a79f2ce795b64570f70`.

## 62283: Specialized store retail trade services, of office machinery and equipment, including office furniture

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-office-machinery-and-equipment-including-off-2b961e30`.

Covered class and route: new complete unassembled fixed-height rectangular office-desk kits comprising one complete wood-based-board tabletop assembly and one complete metal-underframe assembly in their declared original package configuration with compatible original fittings, physical office-furniture specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Separate parts/incompatible materials or package construction/sit-stand/electric/used; onsite assembly/modification/product use/install/wholesale/online/mail/delivery; repacking/printed receipt/merchandise demo

Reference: Provide one qualified store retail acceptance service for the specified complete kit; One final-valid complete-kit service, not one service per package.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-office-machinery-and-equipment-including-off-2b961e30/pcr.en-US.md), exact-byte SHA-256: `6b7448e4e64f2ea13e14eac264dfd89645c36a4273196c22bf14af19e26edac8`.

## 62284: Specialized store retail trade services, of computers and packaged software

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-computers-and-packaged-software`.

Covered class and route: new factory-standard configured mini desktop computers with actual CPU/GPU and memory configuration, internal solid-state storage, Ethernet and original regional power cord/complete packing, physical computer-specialist final-consumer counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other form factors and custom configure-to-order; refurbished/opened/demo/used, independent software licence/install/update, wholesale/online/delivery and b_route incompatible service

Reference: Incremental counter retail service handing the specified complete computer to a final consumer; One final-valid qualifying handover acceptance.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-computers-and-packaged-software/pcr.en-US.md), exact-byte SHA-256: `005f8e414d7907156cd6b9305d298f79a84b57a833b90738b373f536d3ce5e63`.

## 62285: Specialized store retail trade services, of electronic and telecommunications equipment and parts

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-electronic-and-telecommunications-equipment-and-parts`.

Covered class and route: new factory-sealed 10/100/1000Mbps with a declared RJ45 port count, unmanaged non-PoE desktop Ethernet switches with matching external regional power adapter, guide and full original packing, physical electronics-specialist final-consumer counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Managed/PoE/router/rack or non-desktop switches; separate parts/computers/AV/used/opened; wholesale/online/delivery/demo/configuration and b_gates incompatible routes

Reference: Provide counter retail service for the complete specific article in b_scope; One final-valid accepted handover.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-electronic-and-telecommunications-equipment-and-parts/pcr.en-US.md), exact-byte SHA-256: `e3230f6d608d4760b01fa09f661cb2842a1c552859986b678e4dacb75ff869cd`.

## 62286: Specialized store retail trade services, of agricultural, lawn and garden machinery and equipment, including tractors

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf`.

Covered class and route: new complete original boxed non-self-propelled mains-corded rotary household lawnmower kits with body/blade/cable-controls/handle/grassbox/fasteners/instructions, physical specialist-store final-consumer counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Battery/petrol/self-propelled/ride-on or other cutting constructions; parts/hire/used/assembly/energised demo/commissioning/repair/mowing; internet/mail/wholesale/retailer delivery/customer travel

Reference: Specialist-store final-consumer retail handover of the complete matching boxed kit; One finally valid whole-kit handover event.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf/pcr.en-US.md), exact-byte SHA-256: `877e0593aa355c91e98bdba0d4662689fdbce218ad92115eabf7e7497c5a1b6d`.

## 62287: Specialized store retail trade services, of mining, construction and civil engineering machinery and equipment

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-mining-construction-and-civil-engineering-ma-dcdc24de`.

Covered class and route: new unused undismantled petrol-engine forward vibratory plate compactors in verified complete original factory packing, retailer-owned physical specialist-store private-household self-collection; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other propulsion/compaction constructions/configurations; business/professional/wholesale/agency/resale procurement; used/demo/hire/commissioning/engine run/parts/remote contracting/delivery

Reference: Private-household in-store retail service for one factory-packed petrol forward plate compactor; One finally valid original household handover.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-mining-construction-and-civil-engineering-ma-dcdc24de/pcr.en-US.md), exact-byte SHA-256: `4b4ce195b9c19dcfab3dbed954be18a713809b3e5b44c5feaab0c04e50abe1e6`.

## 62288: Specialized store retail trade services, of other industry-specific machinery and equipment and related operating supplies

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-equipm-d685d16d`.

Covered class and route: new genuine standard-type medium-weight semi-dry single-needle lockstitch industrial apparel sewing-head assemblies with matched OEM direct-drive/control kit, original packed accessories, excluding table/stand, private-household hobby physical specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Household/bookbinding/different needle/stitch/lubrication/drive constructions; business/enterprise/sole-trader/paid sewing/resale; other supply boundary/table assembly/used/opened/altered/remote/wholesale/rental/install/trial/repair

Reference: Final-use customer collection retail of the defined industrial head kit; One final-valid accepted service event.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-equipm-d685d16d/pcr.en-US.md), exact-byte SHA-256: `deafa9a7ff3bc2eaf9ce2897c394b6e994ccab99c7988a0969808736589ff880`.

## 62289: Specialized store retail trade services, of other machinery and equipment n.e.c.

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-machinery-and-equipment-n-e-c`.

Covered class and route: new unused complete de-energized single-pole C-curve thermal-magnetic AC miniature circuit breakers without optional auxiliaries, intact original factory-packed, private nonbusiness physical specialist counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Different poles/trip curves/technology, optional auxiliaries/monitoring/Vigi, parts/used/opened; business/wholesale/resale/remote; energizing/testing/installing/commissioning

Reference: Specialist counter retail of new packed single-pole C-curve miniature circuit breakers to private final users; One final-valid retail service for one qualifying original complete packed device..

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-other-machinery-and-equipment-n-e-c/pcr.en-US.md), exact-byte SHA-256: `7f50429f41c8c61fd730e6c3d1cc7bc291f379237af6d1a6ff8d87a6ae0b1a38`.

## 62291: Specialized store retail trade services, of solid, liquid and gaseous fuels and related products

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products`.

Covered class and route: original sealed bags of untreated unflavoured hickory wood chips for food smoking, actual wood species/composition and drying state verified, physical specialist-store counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other wood identity/blends/additives/treatment, charcoal/pellet/log, loose/repacked/soaked chips; petroleum/LPG/nuclear, burning/preparation and route_gates excluded channels

Reference: Counter retail service for a sealed full bag to private nonbusiness final consumer; One final-valid complete-bag handover.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products/pcr.en-US.md), exact-byte SHA-256: `b6255c0bc983230d0a2f4ca6764ee236cc8b054fa47e6be983ed8344f8fe8c3f`.

## 62294: Specialized store retail trade services, of paper and paperboard

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paper-and-paperboard`.

Covered class and route: unused complete original individually sealed packs of white office printing paper with declared sheet dimensions, nominal grammage and sheet count per original pack, physical paper-specialist private nonbusiness counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Unwrapped bulk sheets; opened/printed/cut/repacked individual packs, pulp/32194/business wholesale/remote/delivery

Reference: One qualifying sealed-pack retail handover service; 1 Item(s).

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-paper-and-paperboard/pcr.en-US.md), exact-byte SHA-256: `0aab934ce56a87e0a96e24fc73bdbbc1118c2b34ba613bc0019977bf9470e92e`.

## 62299: Specialized store retail trade services, of non-metallic minerals and other products n.e.c.

Accepted: `narrower` to `pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c`.

Covered class and route: unused complete factory-packed PVC/PVC-copolymer-backed rubber-based pressure-sensitive electrical insulation tape rolls with original core/primary pack, physical electrical-supplies specialist retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate

Excluded scope: Other backing/adhesive construction, open/cut/repacked rolls, sale-stock demonstration assets/application/testing/installation; online/mail fulfilment; actual wholesale or resale transactions, including wholesale purchases for business own-use; business own-use alone does not exclude a documented retail transaction

Reference: Incremental retail handover of the specified sealed tape roll; 1 Item(s) final-valid one-roll service.

Semantic assessment: the covered product class is within this leaf's stated goods category, and the foreground is the declared specialized-store retail service. Product-specific custody, configuration/state, failed-original responsibility, original packaging and collection rules provide methodology content beyond the classification label. The exclusions and route restrictions make this a subset; no complete-leaf or brand-exclusive coverage is accepted. External source examples in section 11 retain their stated evidential limits.

Recorded decision [English source snapshot](https://github.com/Candywangx/tiangong-lca-pcr/blob/c3a8566bc95954acecdc369dc62d41a4d6867f5c/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c/pcr.en-US.md), exact-byte SHA-256: `87f7b13574d4523632dac01ca37e0e45f751a6118eec7d2cba63b87c8dd46896`.

## 2026-12-07 delivery snapshot following the original decision

These eight English files differ from the recorded decision snapshot. Links and
exact-byte hashes below identify PR #223 delivery commit
[`e58652da9`](https://github.com/Candywangx/tiangong-lca-pcr/commit/e58652da9180c65b9b4d8f23f9ac672fda88fdb2),
which is the content baseline for this documentation correction. The other 45
English files match their recorded decision-source hashes at that commit.
Future edits require their own explicit source/version distinction.

62286 also contains the intervening cross-brand class repair already recorded in
its canonical source and retained follow-up ADR. The latest repairs classify
qualitative commercial evidence in 62211, 62212, 62221, 62225, 62254, 62286 and
62287, and clarify the excluded facilities and incremental reference boundary in
62253. These descriptions identify the changes; they do not backdate approval of
the changed bytes to the original decision time. Original acceptance metadata
and historical hashes remain unchanged.

| CPC | Delivery English source | Exact-byte SHA-256 |
| --- | --- | --- |
| 62211 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e/pcr.en-US.md) | `8711c0a85bef6212be1de9b8c26f8fae3317bf16d7c414927428d2fdbc38c1c7` |
| 62212 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-flowers-and-plants/pcr.en-US.md) | `ff2625387c4194d0338bb5f5f453633abee7e9189f1e784580df1cd418af17d5` |
| 62221 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fruits-and-vegetables/pcr.en-US.md) | `6e5c677be8d289ebe9b4922150ba72aa8aaed1278abf928c2cd247157aa430b2` |
| 62225 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products/pcr.en-US.md) | `9965f1fd89cf9840c494ce8e1efae5291b2623fc2cee0dcf628981dd6d8f6734` |
| 62253 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-games-and-toys/pcr.en-US.md) | `d598237036319152b083c634f6d1f8175e40c999dabc6114f5e26301b4c23bc7` |
| 62254 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-watches-clocks-and-jewellery/pcr.en-US.md) | `42f338d4b0639b9ef3255471e66befaa4e6c9db355fe23fc962e9082a7dfd833` |
| 62286 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf/pcr.en-US.md) | `5695405ca94f167afdce576e5209d5e221f5fa2552467222260b3dd490194a3f` |
| 62287 | [pcr.en-US.md](https://github.com/Candywangx/tiangong-lca-pcr/blob/e58652da9180c65b9b4d8f23f9ac672fda88fdb2/library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-mining-construction-and-civil-engineering-ma-dcdc24de/pcr.en-US.md) | `24b25ed3a96e72fc42b55aed31b2745039513ba10e18d7ae578923813aa4b6cd` |
