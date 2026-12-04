---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fertilizers-and-agrochemical-products
status: candidate
content_maturity: authored_methodology
translation_status: canonical
language: en-US
sync_with: pcr.zh-CN.md
---

# Internet retail of factory-sealed solid ammonium sulfate fertilizer

## 1. Scope and Applicability

Goods-inclusive Internet/mail-order retail of new original sealed packs of solid crystalline or granular ammonium sulfate fertilizer, CAS7783-20-2, with any real anti-caking formulation fully identified. Brands, suppliers, nominal pack sizes, impurity/moisture levels and primary-pack constructions are traceable strata, not sole eligibility gates or interchangeable functional equivalents. This is a common-method product class, not all fertilizer or pesticide trade.

Exclude urea/ammonium nitrate/NPK or pesticide formulations, intentional multi-active fertilizer blends, liquid/solution/loose repacking, retailer granulation/blending/dilution, wholesale/store-counter pickup, crop application, nutrient efficacy and normal customer use or downstream package disposal. Opened/damaged/partly consumed responsible returns remain in the original history and actual return/waste routes; they cannot become a new sealed reference output. New product/pack/process constructions outside b_pack require an authored extension before a complete result.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fertilizers-and-agrochemical-products |
| classification_refs | CPC3.0:62372; narrower |
| covered_products | Goods-inclusive Internet/mail-order retail of new original sealed packs of solid crystalline or granular ammonium sulfate fertilizer, CAS7783-20-2, with any real anti-caking formulation fully identified. Brands, suppliers, nominal pack sizes, impurity/moisture levels and primary-pack constructions are traceable strata, not sole eligibility gates or interchangeable functional equivalents. This is a common-method product class, not all fertilizer or pesticide trade. |
| excluded_products | Exclude urea/ammonium nitrate/NPK or pesticide formulations, intentional multi-active fertilizer blends, liquid/solution/loose repacking, retailer granulation/blending/dilution, wholesale/store-counter pickup, crop application, nutrient efficacy and normal customer use or downstream package disposal. Opened/damaged/partly consumed responsible returns remain in the original history and actual return/waste routes; they cannot become a new sealed reference output. New product/pack/process constructions outside b_pack require an authored extension before a complete result. |
| representative_product | Greenway solid Ammonium Sulfate21-0-0, multiple actual size configurations as cases only; no brand eligibility gate. |
| production_route | Actual Internet/mail order, source-to-retailer receipt, intact ambient custody, parcel preparation, actual carrier delivery, qualified physical release and linked returns/claims closure. |
| market_state | Actual solid crystalline/granular ammonium sulfate formulation in complete original sealed configuration; actual moisture/additive/pack/source differences retained. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Internet retail of factory-sealed solid ammonium sulfate fertilizer |
| How much | One final retained complete sealed-pack entitlement service; actual pack-member configuration declared. |
| How well | Correct actual agreed new sealed formulation/quantity/configuration and conforming physical handover with final entitlement resolution under b_gates. |
| How long or cycle | Receiving through qualified physical release; entitlement observation separately closes under b_clock and late corrections. |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Goods-inclusive Internet retail fulfilment for sealed solid ammonium sulfate fertilizer |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | final entitlement h and original source g/member/lot IDs; actual ammonium-sulfate formulation and anticaking identity; wet/dry assay and actual pack masses; nominal net quantity and complete original configuration; source manufacturing/co-product route and original pack BOM; actual supplier and source gate/D; online channel and accepted contract/version; dispatch/seal/quantity/arrival/qualified physical release evidence; actual carrier modes/dangerous-goods acceptance and leg history; applicable policy triggers/durations/calendar/timezone and cutoff/claim closure; all beneficiaries and native A/resource X/source U/D; return/refund/replacement and member fates; goods-inclusive scope and unresolved conditions |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_native | all inventory rows |  |  | Every row preserves native quantity and exactly one final reference-flow normalization under cr_final; source D, native A and source X remain independent. |
| m_chem | goods; waste_fert; waste_original; dust |  |  | Actual paired wet/dry/assay/volume/gas conversions follow cr_chem/cr_emissions; nominal weights, SDS density and fertilizer analysis are not observed quantity or emission. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual original sealed solid fertilizer configuration at retailer receiving, with exact original manufacturing and supplier-to-receipt source scope included once. |
| starting_condition_role | Goods-inclusive upstream-product interface |
| product_classification_scope | CPC3.0:62372 narrower |
| recursive_input_rule | No recursive retail service. Goods source contains actual original contents/packing and exclusive upstream scopes; explicit logistics and new packing cover only disjoint missing scopes. |
| upstream_dataset_requirement | Exact source-native U/D and complete disjoint goods/provider/printing/transport/receiver subinventories under b_manufacture/cr_source. |
| disclosure | Goods-inclusive candidate methodology; actual lot/source/formulation/route/provider quantities and unbound identities remain conditions, no completed field result, regulatory approval or publication. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_class | all inventory rows | Goods-inclusive Internet/mail-order retail of new original sealed packs of solid crystalline or granular ammonium sulfate fertilizer, CAS7783-20-2, with any real anti-caking formulation fully identified. Brands, suppliers, nominal pack sizes, impurity/moisture levels and primary-pack constructions are traceable strata, not sole eligibility gates or interchangeable functional equivalents. This is a common-method product class, not all fertilizer or pesticide trade. | gw-product; gw-sds; un-cpc62372 |
| b_exclude | all inventory rows | Exclude urea/ammonium nitrate/NPK or pesticide formulations, intentional multi-active fertilizer blends, liquid/solution/loose repacking, retailer granulation/blending/dilution, wholesale/store-counter pickup, crop application, nutrient efficacy and normal customer use or downstream package disposal. Opened/damaged/partly consumed responsible returns remain in the original history and actual return/waste routes; they cannot become a new sealed reference output. New product/pack/process constructions outside b_pack require an authored extension before a complete result. |  |
| b_gates | retail_service; goods | Fix the intended final entitlement h/configuration separately from every actual predecessor/replacement original g, source s and lot. The physical foreground starts at actual supplier-to-retailer receiving; include attributable manufacture/inbound supply once and all causally linked digital/manual preparation even when earlier than this physical gate. Inspect original seal, identity, formulation, expiry where declared, moisture damage, actual quantity and whole configuration at receiving, dispatch and arrival. Qualified physical release to the recipient ends retail physical custody; an accepted unattended delivery requires its actual contractual proof and inspection/claim resolution. Final reference fulfilment requires that new complete sealed configuration was conformingly handed over and the entitlement is finally retained/resolved; later ordinary opening is not automatically failure. The later policy clock observes entitlement, not consumer inventory. Include unsuccessful delivery, rework, cancellation, returns, repeated replacement, investigation and responsible preparation once. | gw-terms; gw-shipping; gw-returns |
| b_clock | retail_service | Before observing a cohort freeze all actual applicable accepted policy versions and rights, trigger event for each clause, duration and unit, business-day calendar/holidays, timezone, time-of-day and product/geographic exceptions. Compute each applicable cutoff from its own trigger; use the latest applicable cutoff AND close every known linked claim/return/replacement and source liability. A missing duration/trigger/claim resolution is open, not an assumed30/90days. Greenway case notification is90days from delivery and opened returns are allowed; it is not a class default or a legal conclusion. Retain an event at actual time; a later relevant event revises the original cohort/version and dependent results, never becomes a fresh successful output. | gw-returns; gw-terms |
| b_manufacture | goods | Require each actual original source model to include raw ammonia/acid or real byproduct origin, actual feed impurities/additives/water, crystallization/separation/drying or actual alternative, recovered mother liquor, losses, screening, anticaking/granulation when real, original container/closure/liner/print, plant utilities/emissions/waste treatment, operation/maintenance/capital and actual co-products. AP42 establishes route differences, not this lot origin or factors. Instantiate every distinct material, fuel, refrigerant and emission/medium separately inside that exact audited source; do not replace a proprietary additive with pure ammonium sulfate. Already included components, utilities, treatment and inbound logistics are not counted again. Missing original composition or source scope prevents complete quantitative adoption, although a prospective candidate method remains usable for collection. | epa-as; gw-sds |
| b_route | road; rail; air; sea | For every supplier/outbound/reverse/redelivery/treatment leg retain actual origin/destination, carrier/provider contract, vehicle/ship/aircraft/rail configuration, mode, consignment, content/waste status, packed and payload mass, distance, loading and empty repositioning. Product SDS case says not regulated for named transport regimes; merchant shipping warns some products need ground. Neither proves legal classification, this consignment acceptance or mode. Verify actual formulation/state/route-specific current shipping documents and carrier acceptance independently; no universal safe/nonhazardous/ground-only claim, default mode, load, factor or compliance limit follows from these cases. Source original inbound and explicit logistics legs have exclusive gates. | gw-sds; gw-shipping |
| b_pack | carton; tape; label; slip | Admitted incremental parcel preparations are a corrugated paperboard carton, a complete polypropylene-backed pressure-sensitive adhesive tape, a finished direct-thermal paper self-adhesive label assembly with a silicone-coated paper release liner, and an optional finished direct-thermal paper slip. Each is its own measured source object; prove actual construction before admission, otherwise require an authored specific extension, never force another construction into these identities. The original sealed product packaging remains inside goods and may vary only with a complete source BOM. Wet-activated tape, loose retailer product repacking and deliberate retail printing with other technologies are outside this configuration. Each admitted printed material includes actual paper/coatings/adhesive/liner and all printing resources to its finished acceptance gate. New own printing after that gate is a separate actual production instance with substrate/energy/printer/capital/reject scope, never a free print. Customer return preparation is included when it is an actual responsible linked activity. |  |
| b_examples | all inventory rows | Greenway 21-0-0 with24%S is a real illustrative offer with multiple nominal pack sizes and possibly two bags for one advertised50lb configuration. The2026 SDS reports proprietary anticaking and a solid state. These are not class-wide assay, BOM, pack-count, measured moisture/density, transport acceptance, performance, manufacturing-origin or compliance defaults. Count actual constituents of the final agreed configuration; one nominal sale unit can contain several original bags, so it cannot silently become one bag or one original source. | gw-product; gw-sds |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Online order custody preparation and fulfilment | required | Every actual applicable source/component included; absence proved from complete records; unknown is open. | foreground | retail_service |
| logistics | Actual supply delivery reverse and treatment transport | conditional | Every actual applicable source/component included; absence proved from complete records; unknown is open. | support | Actual native source D; cr_source |
| treatment | Actual receiver treatment stages | conditional | Every actual applicable source/component included; absence proved from complete records; unknown is open. | support | Actual native source D; cr_source |

### Process: Online order custody preparation and fulfilment (`retail`)

#### Inputs

##### Product flows

###### Factory-sealed original pack of solid ammonium sulfate fertilizer (`goods`)

One actual original configuration source, including exact contents and original primary package, before final entitlement normalization; each different formulation/pack/source is a separate instance.

- Selected flow: Factory-sealed original pack of solid ammonium sulfate fertilizer
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_goods / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_goods`
- Sources: gw-product; gw-sds; epa-as

###### Ambient marked pallet-bay custody hour (`custody`)

One actual bounded bay/configuration hour including occupied and reserved idle scope; own operation or actual contracted service, with complete independent source resource model.

- Selected flow: Ambient marked pallet-bay custody hour
- Flow property / unit: Time / h
- Amount rule: A_custody / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custody`

###### Manual online-order handling person-hour (`handling`)

Actual receiving, order support, inspection, pick/pack, claims and return preparation work; distinct responsible person/time/source; no wage proxy or concealed server count.

- Selected flow: Manual online-order handling person-hour
- Flow property / unit: Time / h
- Amount rule: A_handling / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handling`

###### HTTPS storefront response processing event (`web`)

One actual response event under same provider/configuration source, including failed/retried/page/order/status work, distinct from manual handling and payment events.

- Selected flow: HTTPS storefront response processing event
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_web / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_web`
- Sources: gw-terms

###### Card payment authorisation attempt (`auth`)

One actual uniquely identified same-operation provider action; success, failure and retries retain their actual operation identities and complete independently measured resources.

- Selected flow: Card payment authorisation attempt
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_auth / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_auth`
- Sources: gw-terms; gw-returns

###### Card payment capture attempt (`capture`)

One actual uniquely identified same-operation provider action; success, failure and retries retain their actual operation identities and complete independently measured resources.

- Selected flow: Card payment capture attempt
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_capture / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capture`
- Sources: gw-terms; gw-returns

###### Card payment settlement action (`settle`)

One actual uniquely identified same-operation provider action; success, failure and retries retain their actual operation identities and complete independently measured resources.

- Selected flow: Card payment settlement action
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_settle / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_settle`
- Sources: gw-terms; gw-returns

###### Card payment cancellation action (`cancel`)

One actual uniquely identified same-operation provider action; success, failure and retries retain their actual operation identities and complete independently measured resources.

- Selected flow: Card payment cancellation action
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_cancel / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cancel`
- Sources: gw-terms; gw-returns

###### Card payment reversal action (`reverse`)

One actual uniquely identified same-operation provider action; success, failure and retries retain their actual operation identities and complete independently measured resources.

- Selected flow: Card payment reversal action
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_reverse / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reverse`
- Sources: gw-terms; gw-returns

###### Card payment refund action (`refund`)

One actual uniquely identified same-operation provider action; success, failure and retries retain their actual operation identities and complete independently measured resources.

- Selected flow: Card payment refund action
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_refund / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refund`
- Sources: gw-terms; gw-returns

###### Card payment dispute-case action (`dispute`)

One actual uniquely identified same-operation provider action; success, failure and retries retain their actual operation identities and complete independently measured resources.

- Selected flow: Card payment dispute-case action
- Flow property / unit: Number of items / Item(s)
- Amount rule: A_dispute / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dispute`
- Sources: gw-terms; gw-returns

###### Corrugated paperboard shipping carton (`carton`)

One complete actual as-supplied construction in b_pack; supply manufacture scope differs from carried and waste state. Identity/material/coating/print source must be proved; nominal merchant packing is not construction evidence.

- Selected flow: Corrugated paperboard shipping carton
- Flow property / unit: Mass / kg
- Amount rule: A_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carton`

###### Polypropylene-backed pressure-sensitive adhesive packing tape (`tape`)

One complete actual as-supplied construction in b_pack; supply manufacture scope differs from carried and waste state. Identity/material/coating/print source must be proved; nominal merchant packing is not construction evidence.

- Selected flow: Polypropylene-backed pressure-sensitive adhesive packing tape
- Flow property / unit: Mass / kg
- Amount rule: A_tape / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tape`

###### Printed direct-thermal paper self-adhesive label assembly with release liner (`label`)

One complete actual as-supplied construction in b_pack; supply manufacture scope differs from carried and waste state. Identity/material/coating/print source must be proved; nominal merchant packing is not construction evidence.

- Selected flow: Printed direct-thermal paper self-adhesive label assembly with release liner
- Flow property / unit: Mass / kg
- Amount rule: A_label / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_label`

###### Printed direct-thermal paper packing slip (`slip`)

One complete actual as-supplied construction in b_pack; supply manufacture scope differs from carried and waste state. Identity/material/coating/print source must be proved; nominal merchant packing is not construction evidence.

- Selected flow: Printed direct-thermal paper packing slip
- Flow property / unit: Mass / kg
- Amount rule: A_slip / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_slip`

#### Outputs

##### Product flows

###### Goods-inclusive Internet retail fulfilment for sealed solid ammonium sulfate fertilizer (`retail_service`)

One finally valid retained entitlement h for its complete actual agreed sealed-pack configuration; not a parcel dispatch or independent replacement count.

- Selected flow: Goods-inclusive Internet retail fulfilment for sealed solid ammonium sulfate fertilizer
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retail_service`
- Sources: gw-returns; gw-terms

##### Waste flows

###### Rejected solid ammonium sulfate fertilizer residue (`waste_fert`)

Actual separately collected solid formulation, including its anticaking agent and actual moisture; not pure salt or attached residue counted twice.

- Selected flow: Rejected solid ammonium sulfate fertilizer residue
- Flow property / unit: Mass / kg
- Amount rule: A_waste_fert / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_fert`
- Sources: gw-returns; gw-sds

###### Complete original fertilizer container with attached residual solid formulation (`waste_original`)

One actual composite original carrier and attached contents, with actual BOM and separate unbound source instance for each material/state; do not add its included residue again.

- Selected flow: Complete original fertilizer container with attached residual solid formulation
- Flow property / unit: Mass / kg
- Amount rule: A_waste_original / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_original`
- Sources: gw-returns; gw-sds

###### Discarded corrugated paperboard carton (`waste_carton`)

Actual carton carrier and actual attached tape/label if present, all membership measured; removed children are excluded before their own rows.

- Selected flow: Discarded corrugated paperboard carton
- Flow property / unit: Mass / kg
- Amount rule: A_waste_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_carton`
- Sources: gw-returns; gw-sds

###### Separated polypropylene-backed adhesive tape waste (`waste_tape`)

Actual separately removed complete tape; no duplicate when still attached to carton.

- Selected flow: Separated polypropylene-backed adhesive tape waste
- Flow property / unit: Mass / kg
- Amount rule: A_waste_tape / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_tape`
- Sources: gw-returns; gw-sds

###### Separated silicone-coated paper release liner (`waste_liner`)

Actual peeled paper liner not carried with parcel, composition/state separately proved.

- Selected flow: Separated silicone-coated paper release liner
- Flow property / unit: Mass / kg
- Amount rule: A_waste_liner / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_liner`
- Sources: gw-returns; gw-sds

###### Removed used printed direct-thermal paper adhesive label (`waste_label`)

Actual removed face/adhesive object without liner, not attached carton membership.

- Selected flow: Removed used printed direct-thermal paper adhesive label
- Flow property / unit: Mass / kg
- Amount rule: A_waste_label / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_label`
- Sources: gw-returns; gw-sds

###### Unused rejected direct-thermal adhesive label assembly with liner (`waste_assembly`)

Whole unused rejected assembly; no simultaneous liner and label-child waste.

- Selected flow: Unused rejected direct-thermal adhesive label assembly with liner
- Flow property / unit: Mass / kg
- Amount rule: A_waste_assembly / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_assembly`
- Sources: gw-returns; gw-sds

###### Discarded printed direct-thermal paper slip (`waste_slip`)

Actual separate printed slip waste, including real coating/ink composition.

- Selected flow: Discarded printed direct-thermal paper slip
- Flow property / unit: Mass / kg
- Amount rule: A_waste_slip / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_slip`
- Sources: gw-returns; gw-sds

##### Elementary flows

###### Ammonium sulfate particulate emission to urban air (`dust`)

Only actually established airborne ammonium sulfate particulate at the retail spill/recovery gate; sampled composition/fraction/compartment required, actual other emissions need separately authored specific rows.

- Selected flow: Ammonium sulfate particulate emission to urban air
- Flow property / unit: Mass / kg
- Amount rule: A_dust / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dust`
- Sources: gw-sds; epa-as

### Process: Actual supply delivery reverse and treatment transport (`logistics`)

#### Inputs

##### Product flows

###### Road motor-vehicle parcel transport (`road`)

Actual mode-specific attributable loaded cargo mass times physical leg distance; directions and source configurations are independently instantiated, including responsible failed/reverse legs. This admitted parcel route uses carrier collection at the agreed address for customer returns; customer self-driving/public-transit drop-off or carried air travel needs a separately authored passenger/purpose-allocation extension and retains existing history open, never zero.

- Selected flow: Road motor-vehicle parcel transport
- Flow property / unit: Mass*distance / t*km
- Amount rule: A_road / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road`
- Sources: gw-shipping; gw-sds

###### Rail freight transport (`rail`)

Actual mode-specific attributable loaded cargo mass times physical leg distance; directions and source configurations are independently instantiated, including responsible failed/reverse legs. This admitted parcel route uses carrier collection at the agreed address for customer returns; customer self-driving/public-transit drop-off or carried air travel needs a separately authored passenger/purpose-allocation extension and retains existing history open, never zero.

- Selected flow: Rail freight transport
- Flow property / unit: Mass*distance / t*km
- Amount rule: A_rail / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: gw-shipping; gw-sds

###### Aircraft freight transport (`air`)

Actual mode-specific attributable loaded cargo mass times physical leg distance; directions and source configurations are independently instantiated, including responsible failed/reverse legs. This admitted parcel route uses carrier collection at the agreed address for customer returns; customer self-driving/public-transit drop-off or carried air travel needs a separately authored passenger/purpose-allocation extension and retains existing history open, never zero.

- Selected flow: Aircraft freight transport
- Flow property / unit: Mass*distance / t*km
- Amount rule: A_air / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: gw-shipping; gw-sds

###### Marine vessel freight transport (`sea`)

Actual mode-specific attributable loaded cargo mass times physical leg distance; directions and source configurations are independently instantiated, including responsible failed/reverse legs. This admitted parcel route uses carrier collection at the agreed address for customer returns; customer self-driving/public-transit drop-off or carried air travel needs a separately authored passenger/purpose-allocation extension and retains existing history open, never zero.

- Selected flow: Marine vessel freight transport
- Flow property / unit: Mass*distance / t*km
- Amount rule: A_sea / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sea`
- Sources: gw-shipping; gw-sds

#### Outputs

### Process: Actual receiver treatment stages (`treatment`)

#### Inputs

##### Product flows

###### Actual treatment-stage service for Rejected solid ammonium sulfate fertilizer residue (`treat_fert`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Rejected solid ammonium sulfate fertilizer residue
- Flow property / unit: Mass / kg
- Amount rule: A_treat_fert / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_fert`
- Sources: gw-sds

###### Actual treatment-stage service for Complete original fertilizer container with attached residual solid formulation (`treat_original`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Complete original fertilizer container with attached residual solid formulation
- Flow property / unit: Mass / kg
- Amount rule: A_treat_original / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_original`
- Sources: gw-sds

###### Actual treatment-stage service for Discarded corrugated paperboard carton (`treat_carton`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Discarded corrugated paperboard carton
- Flow property / unit: Mass / kg
- Amount rule: A_treat_carton / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_carton`
- Sources: gw-sds

###### Actual treatment-stage service for Separated polypropylene-backed adhesive tape waste (`treat_tape`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Separated polypropylene-backed adhesive tape waste
- Flow property / unit: Mass / kg
- Amount rule: A_treat_tape / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_tape`
- Sources: gw-sds

###### Actual treatment-stage service for Separated silicone-coated paper release liner (`treat_liner`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Separated silicone-coated paper release liner
- Flow property / unit: Mass / kg
- Amount rule: A_treat_liner / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_liner`
- Sources: gw-sds

###### Actual treatment-stage service for Removed used printed direct-thermal paper adhesive label (`treat_label`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Removed used printed direct-thermal paper adhesive label
- Flow property / unit: Mass / kg
- Amount rule: A_treat_label / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_label`
- Sources: gw-sds

###### Actual treatment-stage service for Unused rejected direct-thermal adhesive label assembly with liner (`treat_assembly`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Unused rejected direct-thermal adhesive label assembly with liner
- Flow property / unit: Mass / kg
- Amount rule: A_treat_assembly / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_assembly`
- Sources: gw-sds

###### Actual treatment-stage service for Discarded printed direct-thermal paper slip (`treat_slip`)

One actually processed kg of this exact carrier/state at one receiver technology stage; accepted but still held waste is not yet processed.

- Selected flow: Actual treatment-stage service for Discarded printed direct-thermal paper slip
- Flow property / unit: Mass / kg
- Amount rule: A_treat_slip / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treat_slip`
- Sources: gw-sds

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_layers | all inventory rows | At EACH source/provider/component layer keep original total U and denominator D with native unit, source gate/configuration/time, gross_total versus verified_residual versus already_target status and all beneficiaries. Assign disjoint measured direct components d_b once. From gross subtract ALL beneficiaries direct components to obtain residual R=U-sum(d_b); from a proved residual do not subtract again. Allocate R by the fixed physical driver w_b/sum(w_all), including other products, failed/zero-output work and idle responsibility. Already-target components are neither deducted nor allocated again. Negative residual, unknown beneficiary/driver or zero driver denominator with positive R is unresolved; never zero, fee share or final Q substitution. Reconcile sum assignments plus explicitly retained open liabilities to U. |  |
| a_goods | goods | The goods-inclusive system retains manufacture of every attributable new original g once, including original factory packing and failed predecessors, independently of final h configuration. Use an additive member source vector only where actual separate member source coefficients and joint-scope ownership establish additivity; count indicators and native kg/kWh/h vectors are distinct. An unopened complete return keeps its original uncharged source liability until final assignment or terminal fate; a responsibility transfer uses paired IDs and transfers the existing liability, not new manufacture. An opened/partial original cannot become new goods: keep its full original source burden with its responsible history, record actual residual members and eventual receiver. Do not split joint original conversion/capital burden by remaining fertilizer fraction or rename failed g as replacement g. Positive unresolved joint responsibility blocks completeness. Aggregate original numerators over the declared connected cohort including zero-output histories. |  |
| a_capital | custody; handling; web; auth; capture; settle; cancel; reverse; refund; dispute; road; rail; air; sea; treatment | Apply cr_drivers independently to native activity A and resource components X. Operating inputs use actual use or reserved/occupied exposure, not lifetime fractions. Whole asset capital uses actual asset/component mass or whole-asset source and dimensionless exposure/(actual mapped capacity*available whole-life time), with explicit parentheses, real commissioning/retirement/life evidence and full beneficiaries/idle. Do not use warranty as life or invent equipment mass. Whole device includes original components; separately dated actual replacement scope is additional once, never duplicate included printhead/rack/battery/building. Maintenance uses measured intervention quantities and causal operating exposure for its own beneficiaries; no second capital fraction on one operating component. |  |
| a_pack | carton; tape; label; slip | Direct packing is assigned directly. For common mixed-parcel packing first measure each beneficiary contents plus its directly assigned carried packaging m_b; allocate common packing only by m_b/sum(m_all), excluding common packing from its own driver. Separate as-supplied manufacturing kg from actual transported/waste kg: peeled liner is not parcel payload. Full label assembly manufacture includes liner; unused assembly, peeled liner, removed used label and label still attached to carton have exclusive member paths. Subtract a removed child from its parent before separate waste; attached adhesive remains with actual carrier. Finished printing source includes all same-source beneficiaries substrate/printing/energy/capital/reject/treatment up to acceptance; export their direct components before gross allocation. Positive real printing resources with zero accepted output remain an open liability. Reused packaging has no new manufacture; allocate its original manufacture by actual containment-capacity*time over actual available containment-capacity*whole-life time and retain life/idle ledger. |  |
| a_coproduct | goods; treatment | Avoid allocation by actual submeter/subdivision first. At real joint ammonium-sulfate recovery or other joint source gate, assign independently measurable causal additions/recovery first, then allocate only the inseparable residual to ALL actual co-products by their dry product mass at that gate, supported by matched wet/dry assay; report this PCR mass-allocation choice and sensitivity, not asserted chemical causality or AP42 authority. No arbitrary zero burden for byproduct, avoided-burden/system-expansion credit or fee allocation. Apply an evidenced cut-off for external secondary material after its real waste/secondary transfer gate: previous manufacturing burdens stay with previous owner, new collection/transport/preparation/treatment belong once to their actual owner. Internal recycle is neither new external product nor negative waste. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods | foreground_record | g/member/source/lot/configuration; formulation and anticaking; wet net/gross/tare kg; moisture w; assay a and basis; source U/D; original count; opening/receipt/reentry/transfer/closing; h/history | At each receiving, dispatch, physical handover and real return inspect source/lot/seal/complete members; weigh calibrated gross/tare or traceable same-lot original net records; obtain same-lot supplier/independent laboratory records using sealed representative lot composites, matrix-validated volumetric Karl Fischer water determination with blanks/spike recovery and calibrated ion chromatography of ammonium/sulfate with standard recovery and impurity balance. Record extraction/dilution/temperature, raw response/calibration, dry/wet basis, sampling locations/time and uncertainty; salt identity cannot be inferred from one ion alone. Any matrix interference or unresolved additive balance blocks this conversion, not a free alternative method. Sacrificial samples remain included at their actual source gate. Reconcile counts and independent component vectors under cr_stock/cr_chem/a_goods; public nominal weight and assay are not lot data. Derive A_goods under cr_goods/cr_source/cr_drivers/a_layers and normalize once A_goods/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_custody | retail | custody | foreground_record | bay/site/configuration; half-open custody/reservation intervals; goods/waste members; capacity m3; h; all beneficiaries; utilities/materials/emission/capital/maintenance X; source U/D | Use receiving/dispatch/return scans and mapped site cells per event, union overlapping reservation/occupation before sum; meter full serving source resources independently each interval. Allocate bay-native h and each X by cr_drivers; record real storage controls and absence/presence of combustion/HVAC/refrigerant equipment from complete register and meters. Derive A_custody under cr_source/cr_drivers/a_layers and normalize once A_custody/Q under cr_final; output is1 Item(s). | h | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_handling | retail | handling | foreground_record | person/task/event/owner/h; h/g links; raw start/end; workplace area/time; device/asset mapping; materials/utilities/X; all beneficiaries; U/D | Record actual task start/end per person and event; union overlapping paid-reserved and task intervals once, reconcile shift and idle responsibility. Match workplace/device mapped exposure rather than equating person-hours to machine-hours; independently collect complete component X. Derive A_handling under cr_source/cr_drivers/a_layers and normalize once A_handling/Q under cr_final; output is1 Item(s). | h | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_web | retail | web | foreground_record | request/event/source/configuration/status/time; response count; CPU core*s; storage byte*h; network bytes/reserved bandwidth*time; all beneficiaries; operation/standing/life X; U/D | Retain deduplicated actual provider request logs and merchant order/status reconciliation, not one response per sale. Independently obtain complete compute/storage/network resource profile at actual source boundaries under cr_digital/cr_drivers; actual Shopify case is no resource factor. Derive A_web under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_web/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_auth | retail | auth | foreground_record | operation ID/type/provider/contract/configuration/status/time; parent/child attempts; original h; operation count A; compute/storage/network/worker native fields; independent X and source U/D; all beneficiaries | Read actual processor logs/statements/webhooks and merchant reconciliation per operation; distinguish auth/capture/settle/cancel/reverse/refund/dispute and never infer one per sale. Prove absence with complete ledger/feature set. Independent full operation source follows cr_digital; all manual case handling belongs once to handling unless explicitly included and exported from that source. Derive A_auth under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_auth/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_capture | retail | capture | foreground_record | operation ID/type/provider/contract/configuration/status/time; parent/child attempts; original h; operation count A; compute/storage/network/worker native fields; independent X and source U/D; all beneficiaries | Read actual processor logs/statements/webhooks and merchant reconciliation per operation; distinguish auth/capture/settle/cancel/reverse/refund/dispute and never infer one per sale. Prove absence with complete ledger/feature set. Independent full operation source follows cr_digital; all manual case handling belongs once to handling unless explicitly included and exported from that source. Derive A_capture under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_capture/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_settle | retail | settle | foreground_record | operation ID/type/provider/contract/configuration/status/time; parent/child attempts; original h; operation count A; compute/storage/network/worker native fields; independent X and source U/D; all beneficiaries | Read actual processor logs/statements/webhooks and merchant reconciliation per operation; distinguish auth/capture/settle/cancel/reverse/refund/dispute and never infer one per sale. Prove absence with complete ledger/feature set. Independent full operation source follows cr_digital; all manual case handling belongs once to handling unless explicitly included and exported from that source. Derive A_settle under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_settle/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_cancel | retail | cancel | foreground_record | operation ID/type/provider/contract/configuration/status/time; parent/child attempts; original h; operation count A; compute/storage/network/worker native fields; independent X and source U/D; all beneficiaries | Read actual processor logs/statements/webhooks and merchant reconciliation per operation; distinguish auth/capture/settle/cancel/reverse/refund/dispute and never infer one per sale. Prove absence with complete ledger/feature set. Independent full operation source follows cr_digital; all manual case handling belongs once to handling unless explicitly included and exported from that source. Derive A_cancel under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_cancel/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_reverse | retail | reverse | foreground_record | operation ID/type/provider/contract/configuration/status/time; parent/child attempts; original h; operation count A; compute/storage/network/worker native fields; independent X and source U/D; all beneficiaries | Read actual processor logs/statements/webhooks and merchant reconciliation per operation; distinguish auth/capture/settle/cancel/reverse/refund/dispute and never infer one per sale. Prove absence with complete ledger/feature set. Independent full operation source follows cr_digital; all manual case handling belongs once to handling unless explicitly included and exported from that source. Derive A_reverse under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_reverse/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_refund | retail | refund | foreground_record | operation ID/type/provider/contract/configuration/status/time; parent/child attempts; original h; operation count A; compute/storage/network/worker native fields; independent X and source U/D; all beneficiaries | Read actual processor logs/statements/webhooks and merchant reconciliation per operation; distinguish auth/capture/settle/cancel/reverse/refund/dispute and never infer one per sale. Prove absence with complete ledger/feature set. Independent full operation source follows cr_digital; all manual case handling belongs once to handling unless explicitly included and exported from that source. Derive A_refund under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_refund/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_dispute | retail | dispute | foreground_record | operation ID/type/provider/contract/configuration/status/time; parent/child attempts; original h; operation count A; compute/storage/network/worker native fields; independent X and source U/D; all beneficiaries | Read actual processor logs/statements/webhooks and merchant reconciliation per operation; distinguish auth/capture/settle/cancel/reverse/refund/dispute and never infer one per sale. Prove absence with complete ledger/feature set. Independent full operation source follows cr_digital; all manual case handling belongs once to handling unless explicitly included and exported from that source. Derive A_dispute under cr_digital/cr_source/cr_drivers/a_layers and normalize once A_dispute/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_road | logistics | road | foreground_record | leg/paired movement/consignment; provider/contract/configuration/mode; origin/destination; measured carried t and km; m3; actual capacity; actual loading; empty reposition; cargo/waste/DG acceptance; native A; independent fuel/energy/capital/maintenance X; all loads | Collect actual waybill/tracking and carrier leg/trip/load evidence for every movement. Weigh parcel after removed liner, record actual distance/mode and every load; preserve empty travel resources even if native loaded A=0. Allocate native t*km independently of X using cr_transport and cr_drivers; no fee/advertised shipping-time proxy. Derive A_road under cr_transport/cr_source/cr_drivers/a_layers and normalize once A_road/Q under cr_final; output is1 Item(s). | t*km | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_rail | logistics | rail | foreground_record | leg/paired movement/consignment; provider/contract/configuration/mode; origin/destination; measured carried t and km; m3; actual capacity; actual loading; empty reposition; cargo/waste/DG acceptance; native A; independent fuel/energy/capital/maintenance X; all loads | Collect actual waybill/tracking and carrier leg/trip/load evidence for every movement. Weigh parcel after removed liner, record actual distance/mode and every load; preserve empty travel resources even if native loaded A=0. Allocate native t*km independently of X using cr_transport and cr_drivers; no fee/advertised shipping-time proxy. Derive A_rail under cr_transport/cr_source/cr_drivers/a_layers and normalize once A_rail/Q under cr_final; output is1 Item(s). | t*km | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_air | logistics | air | foreground_record | leg/paired movement/consignment; provider/contract/configuration/mode; origin/destination; measured carried t and km; m3; actual capacity; actual loading; empty reposition; cargo/waste/DG acceptance; native A; independent fuel/energy/capital/maintenance X; all loads | Collect actual waybill/tracking and carrier leg/trip/load evidence for every movement. Weigh parcel after removed liner, record actual distance/mode and every load; preserve empty travel resources even if native loaded A=0. Allocate native t*km independently of X using cr_transport and cr_drivers; no fee/advertised shipping-time proxy. Derive A_air under cr_transport/cr_source/cr_drivers/a_layers and normalize once A_air/Q under cr_final; output is1 Item(s). | t*km | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_sea | logistics | sea | foreground_record | leg/paired movement/consignment; provider/contract/configuration/mode; origin/destination; measured carried t and km; m3; actual capacity; actual loading; empty reposition; cargo/waste/DG acceptance; native A; independent fuel/energy/capital/maintenance X; all loads | Collect actual waybill/tracking and carrier leg/trip/load evidence for every movement. Weigh parcel after removed liner, record actual distance/mode and every load; preserve empty travel resources even if native loaded A=0. Allocate native t*km independently of X using cr_transport and cr_drivers; no fee/advertised shipping-time proxy. Derive A_sea under cr_transport/cr_source/cr_drivers/a_layers and normalize once A_sea/Q under cr_final; output is1 Item(s). | t*km | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_carton | retail | carton | foreground_record | source/assembly/member and actual composition; supplier and finished acceptance gate; as-supplied kg; carried kg; liner/attached child kg; receipt/use/reject/reentry/transfer/stocks; direct/common beneficiaries; printing resource model U/D | At finished acceptance and every preparation/reprint/return event weigh same-state material and each separated member on calibrated scale; reconcile stocks and full pre/post-acceptance printing/reject ownership under a_pack/cr_packing. Unknown construction or own printing source is open, never zero or an invented complete material. Derive A_carton under cr_packing/cr_source/cr_drivers/a_layers and normalize once A_carton/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_tape | retail | tape | foreground_record | source/assembly/member and actual composition; supplier and finished acceptance gate; as-supplied kg; carried kg; liner/attached child kg; receipt/use/reject/reentry/transfer/stocks; direct/common beneficiaries; printing resource model U/D | At finished acceptance and every preparation/reprint/return event weigh same-state material and each separated member on calibrated scale; reconcile stocks and full pre/post-acceptance printing/reject ownership under a_pack/cr_packing. Unknown construction or own printing source is open, never zero or an invented complete material. Derive A_tape under cr_packing/cr_source/cr_drivers/a_layers and normalize once A_tape/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_label | retail | label | foreground_record | source/assembly/member and actual composition; supplier and finished acceptance gate; as-supplied kg; carried kg; liner/attached child kg; receipt/use/reject/reentry/transfer/stocks; direct/common beneficiaries; printing resource model U/D | At finished acceptance and every preparation/reprint/return event weigh same-state material and each separated member on calibrated scale; reconcile stocks and full pre/post-acceptance printing/reject ownership under a_pack/cr_packing. Unknown construction or own printing source is open, never zero or an invented complete material. Derive A_label under cr_packing/cr_source/cr_drivers/a_layers and normalize once A_label/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_slip | retail | slip | foreground_record | source/assembly/member and actual composition; supplier and finished acceptance gate; as-supplied kg; carried kg; liner/attached child kg; receipt/use/reject/reentry/transfer/stocks; direct/common beneficiaries; printing resource model U/D | At finished acceptance and every preparation/reprint/return event weigh same-state material and each separated member on calibrated scale; reconcile stocks and full pre/post-acceptance printing/reject ownership under a_pack/cr_packing. Unknown construction or own printing source is open, never zero or an invented complete material. Derive A_slip under cr_packing/cr_source/cr_drivers/a_layers and normalize once A_slip/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_fert | retail | waste_fert | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_fert under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_fert/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_fert | treatment | treat_fert | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_fert under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_fert/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_original | retail | waste_original | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_original under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_original/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_original | treatment | treat_original | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_original under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_original/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_carton | retail | waste_carton | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_carton under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_carton/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_carton | treatment | treat_carton | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_carton under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_carton/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_tape | retail | waste_tape | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_tape under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_tape/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_tape | treatment | treat_tape | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_tape under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_tape/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_liner | retail | waste_liner | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_liner under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_liner/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_liner | treatment | treat_liner | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_liner under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_liner/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_label | retail | waste_label | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_label under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_label/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_label | treatment | treat_label | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_label under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_label/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_assembly | retail | waste_assembly | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_assembly under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_assembly/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_assembly | treatment | treat_assembly | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_assembly under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_assembly/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_waste_slip | retail | waste_slip | foreground_record | origin/g/source/member/carrier; actual composition/wet kg/water; new generation G; external reentry E; opening O; closing C; handoff H; receiver return R; paired transfers; actual destination | Weigh actual exclusive physical carrier/members at generation, holding, handoff and real return; retain actual custody and matched receiving evidence. Apply cr_waste and cr_chem; no disposal inferred from refund or negative waste on reentry. Derive A_waste_slip under cr_waste/cr_source/cr_drivers/a_layers and normalize once A_waste_slip/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_treat_slip | treatment | treat_slip | foreground_record | receiver/stage/technology/permit scope; original carrier/member ID; net accepted kg; held inventories; actual processed P kg; rejects/returns; operation time/capacity; all independent resource/capital/maintenance/emission X; all beneficiaries; U/D | Obtain actual stage intake/return/stock/run/processed records and independently verified full resource source by carrier composition/technology; reconcile cr_waste and fixed cr_drivers. Each stage and its transport has one exclusive owner; no generic treatment fee factor, unprocessed acceptance or second treatment after same-stage returned waste. Derive A_treat_slip under cr_treatment/cr_source/cr_drivers/a_layers and normalize once A_treat_slip/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_dust | retail | dust | foreground_record | spill/sample/source/lot/time; enclosure/compartment; sampled air volume/temperature/pressure; particulate concentration/composition/size; capture mass; background; dry/wet basis | Quantify real release using calibrated air sampling or validated spill/capture/material balance with composition and uncertainty; distinguish collected solid residue from environmental air release. Closed intact route requires complete spill/incident and capture records to support absence. No SDS hazard statement or AP42 dryer factor proves retail release. Derive A_dust under cr_emissions/cr_source/cr_drivers/a_layers and normalize once A_dust/Q under cr_final; output is1 Item(s). | kg | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |
| cp_retail_service | retail | retail_service | foreground_record | h/final configuration; original g/member IDs; physical release/conformity; accepted policy versions/clocks/timezone; claim/refund/replacement closure; Q; late version history | Join order, actual handover/conformity and all linked history at b_clock closure; count h once only when fulfilled under b_gates. Retain all other resource-bearing histories including Q=0; refund alone establishes neither physical fate nor automatic disqualification. Derive A_retail_service under cr_final/cr_source/cr_drivers/a_layers and normalize once A_retail_service/Q under cr_final; output is1 Item(s). | Item(s) | Each actual event/interval/lot/source and every applicable stage; meter interval retained. | Full prospectively fixed cohort with late original-history corrections under b_clock. | Actual responsible sites/providers/household return tasks and all beneficiaries at every source layer. | per reference flow | Original source/version/hash; calibrated meters/scale and uncertainty; complete raw log/stock/beneficiary evidence; prove occurrence or absence, never missing-as-zero. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cr_final | all inventory rows | For each source-stratum and native exchange let A be attributable native activity, X_k its independently derived source component, and Q the count of final fulfilled h. Keep original source f_s[k]=U_s[k]/D_s, n=A/Q and target exchange q=A/Q; X_k is the final target-attributed resource component, not a second unallocated source total. Its exact matched coefficient is X_k/A and component result is (X_k/A)*(A/Q) only when A>0 and same native scope, exactly once. Original upstream U_s/D_s is applied only to its actual native component quantity inside this X_k; do not multiply X_k again by a whole-provider factor or add a parallel complete-source result. A is not reduced by a capital/lifetime/resource fraction. For Q=0 do not divide: carry every positive original numerator into canonical cohort sum(original attributable numerators)/sum(Q), including zero-Q strata. Positive-resource A=0 cannot be removed by the displayed ratio: retain direct X_k/Q separately with its causal standing/empty history. Q-total=0 has no unit result. Portfolio diagnostics must disclose composition and never imply different capacities/assays/entitlements functionally equivalent. Reference output is exactly1 Item(s) per reference flow; other rows use A/Q. | A; X_k; U_s; D_s; Q; cp_retail_service | native exchange per final reference flow and separate source vector result |  |
| cr_source | all inventory rows | Before cr_final derive each exact source-native A from raw records using a_layers and fixed drivers; obtain matching actual source model original U and independently observed native denominator D, same configuration/state/gate/period/unit. A full source includes its explicit operation/standing/capital/maintenance/reject/treatment scopes, inventory of atomic subexchanges and complete all-beneficiary evidence. Own operations need real responsible owner/source model; contracted services require actual same-contract service/native meter scope. A bounded service card is not permission to omit its source subinventory or choose a method later. Do not substitute a generic event/fee/hour for unmatched source D. Record scopes already included by another row, export them once and exclude duplicate components. D<=0 with positive source burden is unresolved, never zero factor. | all collection protocols; source U; source D; a_layers; cr_drivers | exact native A and complete same-source independent resource model |  |
| cr_drivers | all inventory rows | Fix each component driver before collection. Custody native bay h uses actual half-open occupied/reserved cell intervals; common bay capacity resources use mapped m3*h. Person native h uses unique person task/reservation unions; workplace operating resources use actual serving m2*h, device use its mapped operating h. Digital operation uses measured physical-core*s, actual storage byte*h and transferred bytes; standing resources use respectively reserved mapped physical-core*h, reserved storage byte*h and reserved bandwidth*time. Obtain real virtual-to-physical mappings, not1vCPU=1core. Transport native loaded t*km is independent; operating X uses actual leg vehicle energy/km/time then all-beneficiary occupied capacity share r_b=max(m_b/M_capacity,v_b/V_capacity), then w_b=r_b/sum(r_all), real capacity/load and empty-tour causal beneficiaries, never invented load. Waste treatment native A is actual processed kg; operating X uses measured run/throughput then actual same-technology processed dry-mass shares; standing capacity uses reserved kg/h*time. Asset capital uses actual mapped capacity*time and a_capital. Union overlapping reservations and occupied subsets, add only unreserved occupancy; retain idle ownership. Never sum task+reserved+idle twice or use storage byte*h for compute/network or all assets. | actual intervals; component-native meters; mappings; capacities; beneficiaries; a_layers; a_capital | independent native activity A and component X with dimensional closure |  |
| cr_stock | goods; retail_service | At each exclusive custody gate reconcile original counts O+new receipts+external reentry+internal transfers in = physical releases+supplier/secondary/waste transfers out+internal transfers out+C. Paired internal movements cancel at cohort level; external reentry occurs only at a real outer gate and is not new manufacture. Keep warehouse/carrier/provisional-recipient custody exclusive; qualified release ends stock without demanding later normal consumption/disposal records. Separately reconcile EACH native source component vector V_open+V_new+V_transferred_in = V_attributed_to_h+V_terminal_transfer+V_remaining+V_open_liability. An intact-original count ledger admits only an actual complete original; a returned partial/open member enters its separate physical member/mass ledger, not one new intact original. Original count indicators never add kg/kWh vectors; partial returned member/lot/source histories retain their original nature. Physical member fractions alone do not divide joint original burdens. Real replacement may fulfil h once; repeated dispatch is no new entitlement. | cp_goods; cp_retail_service; original and member ledgers; source vectors | separate signed count/member and native-vector balances |  |
| cr_chem | goods; waste_fert; waste_original; dust | Measure actual net as-received fertilizer m_wet=whole gross minus same-state tare. With matched representative sample moisture mass fraction w, m_dry=m_wet*(1-w). Dry-basis component assay a_dry gives m_component=m_dry*a_dry; as-received assay a_wet gives m_component=m_wet*a_wet, NEVER both. Record sample method/temperature/time and all composition sums/uncertainties. Separate moisture gain/loss and absorbed water from product loss/transfer. Bulk density depends on particle packing and is not true density; no volume-to-mass conversion from SDS example. A solution/wash at a receiver records solution mass and measured solute mass fraction at actual temperature separately, m_solute=m_solution*c; supplied solution factor and solute factor are alternative source-native matching paths, never duplicate. Fertilizer N/S analysis describes nutrient content, not a second physical output or measured emissions. Unknown moisture/additive/concentration is not zero; compound-specific conversion needs actual stoichiometry and assay, never multiply a whole-mixture profile by its chemical fractions again. | cp_goods; cp_waste_fert; cp_waste_original; cp_dust; matched laboratory assay; tare; moisture | same-state wet/dry/component native quantities and source matching | gw-sds |
| cr_goods | goods | A_goods is actual whole original configuration count drawn from each original source g, retaining original contents and packaging coefficients; it is not Q or kg of a resource vector. Match actual whole-original D or convert an actual per-wet/dry-kg ingredient source using cr_chem and original material coefficients, original packing by its actual complete source, and common conversion scope by a_coproduct/a_goods. No assumed half-pack factor and no second raw-salt/primary-pack burden outside a complete whole source. Track failed, held, transferred and open source liabilities before final Q. | cp_goods; cr_chem; cr_stock; original source coefficients | original count-native A and separately matched resource vectors |  |
| cr_digital | web; auth; capture; settle; cancel; reverse; refund; dispute | Count deduplicated raw native operation events for each actual action/source/configuration/status including all failures/retries/cancellations; assign events directly by h or allocate only independently proved common operation residual by complete actual operation counts under a_layers. Do not capital-adjust A. Independently derive compute/storage/network operation and standing X with cr_drivers; same-provider different operation/contract must not reuse a generic factor. Retain zero-event reserved standing resources and worker/site support in their own dimensions; any manual work already included by provider is exported from handling to prevent duplicate scope. A positive X with zero-event A remains directly attributable standing liability, not nonexistent activity or an invented event. | cp_web; cp_auth; cp_capture; cp_settle; cp_cancel; cp_reverse; cp_refund; cp_dispute; actual complete provider profile | operation-native A independent of complete digital component X |  |
| cr_transport | road; rail; air; sea | For each actual loaded leg A=sum(attributable measured cargo kg/1000*actual km), carrying only members physically on that leg. Native A retains mode/configuration and no lifetime fraction. Independent operation/standing/empty-trip/capital/maintenance X uses cr_drivers, matched source U/D and all loads. For common parcel packaging apply a_pack before cargo weights; peeled liner stays at origin and actual wet carried matter is included. Whole vehicle source includes its own fuel/upstream/emission/maintenance/capital where declared; explicit leg model fills missing scope once. Empty or unsuccessful trips with no loaded t*km remain resource numerators in cr_final, never fabricated t*km or dropped. Paired outward/return movement and original supplier source transportation must not overlap. | cp_road; cp_rail; cp_air; cp_sea; actual leg mass and distance; cr_drivers | native loaded t*km A and independent source X |  |
| cr_packing | carton; tape; label; slip | A_material is attributable actual as-supplied kg drawn/consumed including rejected and failed preparations, derived from opening+receipts+real reentry+transfers_in-closing-transfers_out, with retained unused source liabilities separate. Apply a_pack direct/common attribution and complete original U/D/printing gate. Reuse changes manufacture responsibility, not physical carried mass; measured moisture/state governs source conversion. No full assembly plus constituent manufacture duplication. Own finished printing submodels use actual substrate/coating/printing resources and preacceptance rejects/treatment; later foreground waste is separate only after dated finished acceptance. | cp_carton; cp_tape; cp_label; cp_slip; signed material stocks; a_pack | as-supplied native A separate from carried/waste states |  |
| cr_waste | all inventory rows | For EACH exact origin/member/carrier/state stream retail custody satisfies O+new generation G+external reentry E+transfers_in = C+gross handoff H-receiver return R+transfers_out, using matched time and wet/dry basis. E excludes the receiver returns already represented by R; each receiver return appears only as R, never again as E or G. Other actual outer-gate reentry is E. Internal transfers cancel, held stocks are not G or handoff. For each waste output row A_waste is the attributable net outward mass H-R across its declared outer custody gate after a_layers, not new generation G or held stock C; preserve signed return corrections against the original history and do not create a new negative-disposal credit. Positive held waste retains its original goods and holding-resource liabilities and prevents terminal closure until a real fate is known. Net accepted H-R is not processed P. At receiver stage O_r+net intake+transfers_in = C_r+actually processed P+onward untreated/rejected transfers_out, with processed outputs/residuals separately reconciled; same-stage R cannot be processed again, genuinely later new stage requires a separate gate. Preserve every original physical source and custody ID. Whole contaminated carrier includes attached residue; subtract removed child before separate rows. New cleaning/rinsewater creates its actual chemically specific liquid/water exchanges inside receiver model, never zero resource or another solid-residue quantity. No inferred fate from financial events or generic recovery credit. | all waste and treatment protocols; O; G; E; C; H; R; P; paired transfers | signed actual carrier/member balances and stage-specific processed mass |  |
| cr_treatment | all inventory rows | Treatment A is actual processed kg P of the exact received carrier/formulation/state, not gross dispatched kg, accepted kg or generated kg. Derive component X independently by actual run/throughput, technology dry-mass shares, standing and capital drivers in cr_drivers, with actual receiver resources/water/emissions/secondary products/residuals and all beneficiaries. A known hazardous/wet/chemical state change requires its own exact receiver source and atomic subexchanges, no substitution of ordinary clean packaging. Unknown actual treatment remains open, never modeled as avoided disposal, generic incineration or second processing on reentry. Normalize once under cr_final. | actual treatment protocols; P; full receiver U/D; cr_drivers; cr_waste | actual processed native A and independent receiver component X |  |
| cr_emissions | dust | Use measured concentration times same-state sampled gas volume minus matched background, with actual sampling recovery and particulate chemical/species fraction applied once, or independently reconciled loss-minus-captured balance when that method is validated for the incident. Apply gas temperature/pressure/moisture correction only to the declared measured basis, not a second correction. Fertilizer lost kg is not all airborne ammonium sulfate; particulate fraction, actual chemical fraction and compartment must be established. Captured solid belongs once to waste, environmental emission once to its actual medium; no simultaneous whole-loss and component emission. SDS hazards/limits, nutrient content or historical dryer/control factor is not observed retail emission. | cp_dust; gas/sample basis; chemical analysis; spill and captured balance | actual medium-specific particulate kg | epa-as; gw-sds |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | Every concrete row/instance is unbound until exact official direct response AND receipt/hash identity evidence confirms official EN/ZH names, status/type, state/configuration, property/unit and compartment. Preserve per-instance source g even when final h changes; Count property/unit-group support binds no concrete flow. Keep all unresolved manifest names/directions/units/protocols synchronized. | Actual official dataset response AND receipt, hash audit and same-object comparison per source instance |
| dq_complete | all inventory rows | Collect all prescribed raw fields/methods at actual gates and frequency; calibrate weighing/meters and retain laboratory uncertainty, all-beneficiary closure, native A versus X, full original manufacturing/packaging and provider profile, stock/waste/physical-fate evidence. Unknown quantity, source gate, formulation, process occurrence or receiver is not zero. Prove absence from complete asset/configuration/log/incident coverage; positive missing components remain open and prevent a complete numerical dataset. The method and ownership are fixed here; future actual values and parties may be collected later. | Complete raw protocols, calibration/laboratory records, provider resource ledger, paired movement/receiver records and uncertainty/coverage table |
| dq_sources | all inventory rows | Use exact source edition/URL/gate/state/configuration and actual full U/D; primary product/SDS/policy cases establish only their stated facts, not industry assay, carrier acceptance, chemical completeness, measured mass, source LCI or legal/safety certification. AP42 historical process/factors do not identify actual route or measured release. Declare mass-allocation/cutoff choice and sensitivity, all unbound/source gaps and candidate maturity honestly. | Primary originals/version/hash, same-scope comparison, source component boundary and disclosed limits |
| dq_projection | all inventory rows | Normally generated structured and official guidance must preserve every supported boundary/allocation/inventory/protocol/calculation/quality/source duty and inherited context. Parse BOTH actual Markdown sources; verify full rule/inputs/output, requirement/evidence, source type/reference/used_for cells nonempty and equal their actual source cells. Compare bilingual objects, AND conditions, must/only-if/negations, units/formulas, gates/exclusions and all card/protocol IDs; IDs/count/hash alone establish neither translation nor business completeness. | Both actual source parses, normal projection and official-core guidance complete-field comparison |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_qualifiers | all inventory rows | Every required qualifier in section3 must appear explicitly in dataset metadata/process/reference-flow/product-description fields. b_class/b_exclude/b_gates/b_clock/b_manufacture/b_route/b_pack/b_examples, cr_final and the supported profile carry all substantive identity/function requirements into machine guidance. An omitted qualifier or source instance is incomplete. |  |
| v_balance | all inventory rows | Require complete finite measurement and all signed original-count/member/source-vector/waste-stage balances, full source/beneficiary/idle/lifetime closure and one final Q normalization. Reject unknown-as-zero, source/component or attached-content duplication, native A lifetime scaling, omitted failed/zero-Q/empty/standing burdens and changed original identity. Every actual process and source scope must be included or evidenced absent; unhandled state/configuration requires an extension, not a complete result. |  |
| v_status | all inventory rows | Check full bilingual source/projection/guidance duties, actual primary applicability and per-instance unbound completion. Candidate authored methodology and aligned translation record author work only, not independent scientific/translation review, compliance or publication. A pcr:check pass is finite consistency evidence, never methodology approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Goods-inclusive foreground retail methodology |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only completed same-class/configuration/route datasets with all source/identity/quantity and final-entitlement conditions satisfied. |
| excluded_use | Exclude urea/ammonium nitrate/NPK or pesticide formulations, intentional multi-active fertilizer blends, liquid/solution/loose repacking, retailer granulation/blending/dilution, wholesale/store-counter pickup, crop application, nutrient efficacy and normal customer use or downstream package disposal. Opened/damaged/partly consumed responsible returns remain in the original history and actual return/waste routes; they cannot become a new sealed reference output. New product/pack/process constructions outside b_pack require an authored extension before a complete result. |
| required_metadata | final entitlement h and original source g/member/lot IDs; actual ammonium-sulfate formulation and anticaking identity; wet/dry assay and actual pack masses; nominal net quantity and complete original configuration; source manufacturing/co-product route and original pack BOM; actual supplier and source gate/D; online channel and accepted contract/version; dispatch/seal/quantity/arrival/qualified physical release evidence; actual carrier modes/dangerous-goods acceptance and leg history; applicable policy triggers/durations/calendar/timezone and cutoff/claim closure; all beneficiaries and native A/resource X/source U/D; return/refund/replacement and member fates; goods-inclusive scope and unresolved conditions |
| required_quality_disclosure | Candidate scope, actual source/profile completeness and U/D, all unbound exchange instances, original g/final h relationship, zero-output histories, policy cutoffs/late version, assay/moisture/uncertainty, actual carrier and receiver, fixed allocations/cutoff and sensitivity; no compliance or functional-equivalence claim. |
| update_trigger | Changed formulation/source/state/pack/route/provider/policy, new responsible event, failed identity/source/stock check or revised evidence requires original-history update and extension where outside scope. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc62372 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62372 | Hierarchy6/62/623/6237/62372 and group346 goods support narrower fertilizer Internet retail, not complete leaf coverage. |
| gw-product | standard | https://www.greenwaybiotech.com/products/ammonium-sulfate-21-0-0-fertilizer | Real multi-size solid fertilizer offer, case nutrient analysis, two-bag possibility and anticaking disclosure limitation; no class numeric defaults. |
| gw-sds | handbook | https://cdn.shopify.com/s/files/1/0850/0900/files/Ammonium_Sulfate_21-0-0_SDS_Greenway_Biotech.pdf?v=1770091516 | February2 2026 v2 solid CAS/formulation/hygroscopic/handling/transport case; no pure-salt inference, lot assay or universal compliance. |
| gw-shipping | standard | https://www.greenwaybiotech.com/policies/shipping-policy | Actual merchant fulfilment/tracking/damaged/lost-item and mode-restriction case; actual leg/acceptance evidence still required. |
| gw-returns | standard | https://www.greenwaybiotech.com/policies/refund-policy | Actual merchant90day notification, opened/partial/no-return refunds, returns shipping and replacements/cancellations; case only. |
| gw-terms | standard | https://www.greenwaybiotech.com/policies/terms-of-service | September22 2026 merchant online-store/Shopify/order/accepted policy contract; no transaction or digital-resource proof. |
| epa-as | official_guidance | https://www.epa.gov/sites/default/files/2020-09/documents/8.4_ammonium_sulfate.pdf | AP42 section8.4 7/93 reformatted1/95 pages1-3: real route/crystallization/drying/recirculation/emission distinctions only; no historical factor or moisture/anticaking percentage adoption. |

