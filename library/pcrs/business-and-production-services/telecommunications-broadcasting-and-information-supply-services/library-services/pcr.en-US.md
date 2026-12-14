---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.library-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Library services

## 1. Scope and Applicability

UN CPC3.0 84510 includes collection, cataloguing, conservation and retrieval of books and the like, and lending of books and records. Cover physical and digital collections and actual library configurations across public, academic, specialist and other providers. Library service is not only a website or electronic checkout: acquisition/production of held materials, preservation, staffed and public spaces, access/retrieval, circulation, digital rights/ICT and physical retirement all need the actual attributable stages. UN excludes videotape rental73220 and book rental73290; actual supplied function, not a fee, public ownership or file format alone, distinguishes these neighbours. Archive operation84520 and standalone content/download/software/platform supply remain distinct; actual inputs may support the library function without a second final output.

Do not presume digital lending/collections are greener, borrow a fixed book lifetime/loan count, impose universal temperature/humidity or deduct offsets. IFLA2026 is practice/context guidance, not a PCR or comparative LCA: adopted scope is physical/digital collection infrastructure, digitisation/OCR, accessible formats, buildings/HVAC/materials/water/waste and measurement. Its general digital-impact claim, offsets and numerical paper-climate advice are not adopted as factors or universal limits. Actual material/condition/access requirements and measured environment/resources govern the declared quality. ICT guidance covers its ICT stages, not all physical library preservation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.library-services |
| classification_refs | CPC3.0 84510; `unsd-cpc3-2025` |
| covered_products | Actual collection/copy care, cataloguing/conservation, item and bibliographic retrieval, physical/digital lending and supported library-use space |
| excluded_products | Videotape/book rental73220/73290, archive operation84520 and standalone content/hosting/software products; not automatic reclassification of actual upstream library inputs |
| representative_product | One homogeneous observed collection-unit period, closed loan cycle, specified item retrieval, bounded search/reference result or actual patron-place hour |
| production_route | Work/copy/right acquisition → cataloguing/conservation/digitisation → actual storage/premises/ICT readiness → retrieval/lending/onsite use → required return/support and matched physical fate |
| market_state | Actual institution/collection/format/rights/environment and service-quality/endpoint in declared observed periods or complete event cohorts |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Exactly one profile_care_period, profile_loan_cycle, profile_item_retrieval, profile_search_result or profile_patron_place; holdings, seats, visits, loans and reading are not interchangeable |
| How much | 1 profile-specific Item(s), with D matching observed unit-period equivalents, eligible completed events or evidenced actual place-hours |
| How well | Physical copy/title/licensed unit/format/edition/condition and accessibility; actual care/preservation and availability criteria; lending term/rights/return; query/item/result scope; place capacity/quality; actual fulfilled endpoint and support |
| How long or cycle | Actual care observation period P and UTC intervals, completed lending/retrieval/support cycle, or occupied library-place time; future unlimited preservation is not claimed complete |
| reference_flow_link | `library_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Library service, declared functional profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | selected profile/mode; actual library-versus-rental/archive/content function; physical/digital unit, copy/work/volume/title/licence/concurrency and edition/condition; P/term/calendar/UTC; preservation quality and measured conditions; onsite/on-loan/offsite stock location/duty; loan start/renewal/return/loss/digital revoke/restoration; retrieval/search/place predicate; every outcome and required support closure; native supplier/work/copy/building lifecycle scope; original/update/physical-copy allocation and entire idle pools; user travel/reading extensions; mass/life/fate/gaps |

Declare every qualifier in metadata or equivalent fields. Count is only the scale for the specified library function, not a library-service product UUID or equivalence among a paper copy, digital title, seat-hour and completed loan.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| profile_care_period | library_service | Number of items | Item(s) | One defined homogeneous physical or digital collection unit under actual library care for one specified observation period P. D=sum_unit duration(union(actual eligible care-duty intervals) intersect P)/duration(P). Define volume-copy versus title/licensed-copy/concurrency, format/condition and care/availability quality separately; never mix unlike units or month/year period definitions. Use actual UTC/calendar endpoints, no fixed365days. Include observed nonloan storage/conservation and idle readiness even at zero loans; distinguish onsite, on-loan and outsourced locations/duties, never put all owned books in climate-controlled stacks by assumption. Report actual condition/damage/outage and fulfilled care/availability criteria, not automatic successful preservation. This finite observation function is complete only for evidenced duties within P, not perpetual future custody; it does not need an invented future loan denominator. |
| profile_loan_cycle | library_service | Number of items | Item(s) | One actual completed library lending cycle for a specified physical copy or digital right, same material/edition/function and declared actual loan-term convention. D counts unique eligible fulfilled cycles, not checkout clicks/downloads/renewal attempts. Include handover/access, agreed loan availability, actual physical return/check-in/required repair/reshelving or actual digital return/expiry enforcement/revocation and required access restoration/support as promised. Due date or forecast expiry alone is not actual closure. Renewals extend one cycle unless a genuinely distinct declared service; unresolved/open loans are partial/scenario, not returned by cutoff. Confirmed loss/failure has a real terminal but not a successful returned cycle; retain failed-cycle resources and any actual replacement/settlement duties in its cohort. No actual reading inferred. |
| profile_item_retrieval | library_service | Number of items | Item(s) | One specified collection item made available at the declared actual physical/digital endpoint, quality/accessibility/rights and request scope. D counts unique fulfilled retrieval outcomes, with required delivery and any promised return/reshelving/support closed; catalogue hit or queue/HTTP success alone is insufficient. Physical serving, authorised digital access and mere metadata delivery are separate strata, not equivalent items. Incomplete/unavailable requests remain workload, not successful retrievals; no patron comprehension or whole-book reading inferred. |
| profile_search_result | library_service | Number of items | Item(s) | One bounded catalogue/reference inquiry result set or documented answer meeting declared query scope, source coverage/quality and actual recipient endpoint. D counts unique eligible completed results, not every search request/result hit. A verified no-match response can satisfy a declared completed-search function but is not successful retrieval of a promised available book. Keep bounded search versus full resource delivery and unlike inquiry complexity separate. Required clarification/support closure must be evidenced; user learning/use is not inferred. |
| profile_patron_place | library_service | Number of items | Item(s) | Conditional one actually occupied supported library-use place-hour in a declared service/space/accessibility/quality class, not standalone commercial workspace rental. D=sum_place/person union eligible observed occupancy wall seconds/3600; keep identities/capacity and no double-counted overlaps. Reservation/door entry alone is not actual full occupancy; unattended reservations and empty spaces remain resource numerator. Declare place versus visit/person counting and actual library purpose; no seat=reader or reading/learning/productivity claim. At zero occupied time no per-place-hour ratio; collection care/premises inventory remains. |
| event_temporal_modes | lending, retrieval and inquiry events | Profile-specific count | Item(s) | Choose complete_cohort or period_throughput for event results. Complete C is every admitted eligible loan/request begun in W or fully specified finite population, including failed/no-output; D its own all-period fulfilled events and numerator all matched work/copy/preservation/delivery/client/travel/support resources. Every member has a real terminal and all mandatory returns/support/retention/settlement in promised scope close. Cutoff, missing data or supplier LCI cannot turn future return/support into fact; open/censored/unknown duties allow only partial/period/scenario. Period-throughput uses same-W resources/completions with carry-in/out/in-progress bridge, explicitly not complete per-event lifecycle. Observed care-period/place-time profiles use their evidenced actual period/state and due duties, not an unclosed infinite loan cohort. |
| measurement_equivalence | all library functions | Function/material/quality strata | Item(s) | Use one homogeneous profile/unit definition/period/format/condition/function/rights/endpoint/quality stratum. Physical copies, digital titles/concurrent rights, visits, place-hours, search results and closed loans are non-additive; one ISBN/title may have multiple volumes/copies/rights, not equal automatically. No forced borrowing frequency or fixed lifetime/reading conversion. Compare physical/digital only with matched actual function, content/access quality, periods, user travel/reading and full collection/building/ICT lifecycle boundaries. Separate indicators have separate D and reconciled complete resource shares, not multiple full footprints for one service. |
| measurement_units | native physical and digital quantities | Actual physical quantities | GB; kWh; kg; m2 | 1GB=10^9bytes,GiB=2^30bytes;1hour=3600seconds. Stored GB-month/title-month/instance-h and physical Item(s)/kg/floor m2 are distinct native inputs with actual calendar/configuration, not loans/readers. AC supply actual voltage/geography/mix; native MJ1,kWh3.6 once. Original gas/water volume converts once by evidenced finite positive density with actual pressure/temperature/composition, never fixed generic density. No universal kWh/GB/loan/visit/book or default device/book/building mass/life. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual institution, work/copy/right stock and physical/digital location/duty, declared observed care or other service profile |
| starting_condition_role | Foreground library function linked to full actual collection/premises/ICT resource stages |
| product_classification_scope | CPC3.0 84510 |
| recursive_input_rule | Same-category interlibrary or outsourced service enters once with actual function/native coverage, no recreated supplier work or duplicated whole library output |
| upstream_dataset_requirement | Actual work and copy manufacture, rights, cataloguing/digitisation/conservation materials, building/furniture/HVAC/ICT lifecycle, utilities/travel and compatible treatment |
| disclosure | Profile/unit/period/quality and due-duty closure, material/environment/stock location, work versus copy and premises/resource scope, native providers, patron/staff travel and optional actual reading, history/life/mass/fate and gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_collection` | work, physical copy and rights | Include actual held print/record production, transport, processing, conservation materials and withdrawals, plus digital content/rights/metadata/scanning/OCR/format checks/migration/replication and preservation. Original intellectual-work B_w, each physical copy manufacture and library digitisation/catalogue/update B_c are distinct histories; trace supplier coverage and allocate each once across all beneficiaries. Old/donated/public-domain stock is not zero by acquisition price, nor every loan a new copy. No invented future loan count or infinite life to erase manufacture. | `ifla-green-libraries-2026` |
| `boundary_physical` | building, preservation and onsite routes | Include actual library building construction/refurbishment, materials/BOM scope, furniture/shelving, lighting/HVAC/heating, water/cleaning/fire/backup and processing/accessible user equipment with actual attribution. Conservation needs vary by format, condition, climate and duty; record measured temperature/RH/light/contaminant condition and material-specific criteria, no universal IFLA setpoint adoption. Keep construction versus operational utilities and included versus separate HVAC/equipment disjoint; building floor-area LCI must match actual structure/phase/configuration. Physical preservation baseline remains even with no loans/visitors. | `ifla-green-libraries-2026` |
| `boundary_digital` | actual digital collection and endpoints | Digital access includes actual licences/concurrency/loan limits, platform/DRM/catalogue, storage/replicas/checks/migration/backup, network and declared receiving device stages. A catalogue hit/HTTP/download/licence expiry is not actual loan return, access restoration or reading. Required technical access/acceptance belongs main scope; optional subsequent reading/listening, personal lighting or analysis uses an explicit actual scenario, never equal to rights duration. Preserve physical source objects when digitised, do not assume disposal or automatic avoided-print benefits. | `ifla-green-libraries-2026`; `itu-l1410-2024`; `rfc9111-2022` |
| `boundary_baseline` | complete calendar pools and observations | Record all pre/inter-loan and pre/inter-request collection storage, conservation/climate, public/staff space, idle capacity/ICT and rights/reservation pools. Split each mutually exclusive actual calendar pool among care, lending, retrieval, places, other functions and unfinished/unresolved buckets using complete evidenced material-volume/area/time/capacity/responsibility weights. Assigned baseline enters each selected numerator before D once, not only active loans/traffic. Observed care-period has its actual finite duties, not perpetual future closure; zero loans do not erase preservation. Material residual blocks completeness, no invented future users/loans. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `boundary_fulfilment` | required returns/support versus models | All actual duty needed by selected function remains main: observed care/availability within P, loan return/check-in/digital revoke/restoration, reshelving/repair, promised access/retention/help as applicable. Complete event cohorts require every real terminal and actual mandatory fulfilment; a supplier LCI/forecast/cutoff is not return or support evidence. Whole supplier inventory can replace compatible resources for fulfilled duties, not actual fulfilment. Reasoned equipment/book/building life and model EOL are distinct inventory conventions, not proof of completed future service. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `boundary_transport` | procurement/interlibrary and people | Include actual procurement/interlibrary/outreach/return and staff/patron service-access transport within the declared function, with route/mode/occupancy and multipurpose attribution, not one trip per loan or assumed digitally avoided travel. Library parcel/package/fleet coverage and own packaging/fuel are disjoint. Where user journeys or reading are excluded/bounded, disclose the narrower result and match the same boundary for comparison; do not hide required service delivery or invent zero. | `ifla-green-libraries-2026` |
| `boundary_supply` | full versus disjoint lifecycle and physical fate | Choose compatible complete book/work/right/building/cleaning/digital/provider lifecycle OR documented disjoint stages. Trace native unit/reference and actual BOM, chemistry/configuration, collection/constructor/ICT/client/utility/treatment coverage, no duplicated whole package and components. Building construction and deconstruction native area requires compatible actual inventory, not an invented mass/area factor; absent scope remains gap. Add one specific card for actual omitted materials/chemicals/fuels/devices/wastes/emissions and compartment. All actual releases count regardless of permission/compliance; unknown amount/media not zero/freshwater. Actual reusable transfer versus waste/unknown fate distinct, no automatic credit. | `ifla-green-libraries-2026`; `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `collections` | Physical and digital collection acquisition | required | Actual collection types, works, copies and rights | Foreground or compatible supplier lifecycle | per reference flow |
| `processing` | Cataloguing, conservation and digitisation | required | Actual physical/digital processing and preservation work | Foreground or compatible supplier lifecycle | per reference flow |
| `services` | Physical circulation, retrieval and supported patron space | required | Actual lending/retrieval/reference and library-use functions | Foreground or compatible supplier lifecycle | per reference flow |
| `digital` | Digital preservation, catalogue access and actual receiving | conditional | Actual digital collection/ICT and endpoint routes, not substitution for all physical service | Foreground or compatible supplier lifecycle | per reference flow |
| `facilities` | Library building, preservation climate and utilities | required | Actual owned/attributed physical facility even with zero loans, or compatible supplied stages | Foreground or compatible supplier lifecycle | per reference flow |
| `retirement` | Matched physical collection and asset fate | conditional | Actual or explicitly modeled compatible lifecycle fate outside supplied EOL coverage | Foreground or compatible supplier lifecycle | per reference flow |

### Process: Physical and digital collection acquisition (`collections`)

#### Inputs

##### Product flows

###### Printed bound library book (`printed_book`)

Actual physical copy/edition/material/configuration. Trace paper/printing/binding and intellectual-work coverage in its upstream inventory; not a new book per loan. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Printed bound library book
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Vinyl phonograph record for library collection (`vinyl_record`)

Conditional actual physical record format and manufacturing/work scope; not all recordings are vinyl. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Vinyl phonograph record for library collection
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Audio compact disc for library collection (`audio_disc`)

Conditional actual audio-disc assembly and original-work scope, separate from vinyl/book. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Audio compact disc for library collection
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Perpetual electronic library book acquisition service (`perpetual_ebook`)

Actual work/version/file/rights grant and original-publication lifecycle, with actual grant/acquisition evidence. Observed-period access does not prove all future perpetual support fulfilled; calc_collection.

- Selected flow: Perpetual electronic library book acquisition service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_collection`
- Sources: `ifla-green-libraries-2026`

###### Licensed electronic library book access service (`licensed_ebook`)

Only actual provider-native title-month with edition, concurrency, loan cap, term/calendar, preservation/download/DRM and lifecycle coverage. Perpetual acquisition or other units need distinct compatible cards; calc_suppliers.

- Selected flow: Licensed electronic library book access service
- Flow property / unit: Licensed title duration / title-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Licensed digital library sound-recording access service (`licensed_recording`)

Actual native recording-title-month rights and preservation/access coverage; not observed listening or an assumed whole catalogue per loan; calc_suppliers.

- Selected flow: Licensed digital library sound-recording access service
- Flow property / unit: Licensed title duration / title-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Bibliographic catalogue record supply service (`catalogue_records`)

Actual identified accepted bibliographic record/set and scope/provenance, with upstream creation/update resources, not HTTP search count; calc_collection.

- Selected flow: Bibliographic catalogue record supply service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_collection`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_catalogue_records)
  - Upper: max(H_catalogue_records)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for catalogue_records
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library material parcel delivery service (`material_delivery`)

Actual provider-native parcel/route/mass/configuration, procurement/interlibrary/return legs specified; no default one parcel per loan or duplicate embedded packaging; calc_transport.

- Selected flow: Library material parcel delivery service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_material_delivery)
  - Upper: max(H_material_delivery)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for material_delivery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Cataloguing, conservation and digitisation (`processing`)

#### Inputs

##### Product flows

###### Library cataloguing and conservation electricity (`processing_electricity`)

Actual AC end-use in the true collection, service or support window; non-overlapping modes/meters include attributable lighting/IT/HVAC/charging/idle losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ifla-green-libraries-2026`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_processing_electricity)
  - Upper: max(H_processing_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for processing_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library processing workstation (`staff_workstation`)

Actual metadata, conservation, OCR or digital migration workstation; software roles do not multiply hardware. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library processing workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library book digitisation scanner (`book_scanner`)

Actual compatible scanner, calibration/resolution/OCR route and source handling; not mandatory for every holding. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library book digitisation scanner
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Acid-free cardboard library storage box (`storage_box`)

Actual durable conservation box, not duplicated as publisher packaging; observed stock/life and matched waste mass. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Acid-free cardboard library storage box
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_storage_box)
  - Upper: max(H_storage_box)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for storage_box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library book digitisation service (`outsourced_digitisation`)

Actual provider-native accepted pages with page/frame convention, resolution/OCR/metadata/source handling and lifecycle, replacing included own scanner/work; no fixed pages per book; calc_suppliers.

- Selected flow: Library book digitisation service
- Flow property / unit: Digitised page / page
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_outsourced_digitisation)
  - Upper: max(H_outsourced_digitisation)
  - Unit: page
  - Basis: Per reference flow, independently screened by qa_matched_records for outsourced_digitisation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Acid-free paper for library conservation (`repair_paper`)

Actual measured repair/interleaving use; original book paper already in book manufacture is not added again; calc_materials.

- Selected flow: Acid-free paper for library conservation
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ifla-green-libraries-2026`

###### Prepared wheat-starch conservation paste (`starch_paste`)

Actual ready-prepared paste composition/use; if mixed onsite, separate actual powder/water cards instead of duplicating paste and ingredients; calc_materials.

- Selected flow: Prepared wheat-starch conservation paste
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_starch_paste)
  - Upper: max(H_starch_paste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for starch_paste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cotton bookbinding thread (`binding_thread`)

Actual measured conservation/rebinding thread, not an unspecified chemical/material group; calc_materials.

- Selected flow: Cotton bookbinding thread
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ifla-green-libraries-2026`

###### Polypropylene book-protection film (`book_film`)

Only actual polypropylene chemistry/use, other polymers separate; count actual after-acquisition conservation, not original cover twice; calc_materials.

- Selected flow: Polypropylene book-protection film
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ifla-green-libraries-2026`

###### Library RFID identification tag (`rfid_tag`)

Actual new/replacement tag and configuration, distinguish embedded tags in purchased processed books; calc_materials.

- Selected flow: Library RFID identification tag
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ifla-green-libraries-2026`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste conservation paper offcuts (`paper_offcut`)

Actual measured paper-only residue to evidenced treatment, not all conservation waste; calc_materials.

- Selected flow: Waste conservation paper offcuts
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_offcut)
  - Upper: max(H_paper_offcut)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_offcut
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste polypropylene book-protection film (`film_offcut`)

Actual separate film residue/removed film; avoid duplicate contained film inside a complete discarded-book waste flow; calc_materials.

- Selected flow: Waste polypropylene book-protection film
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film_offcut)
  - Upper: max(H_film_offcut)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for film_offcut
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Physical circulation, retrieval and supported patron space (`services`)

#### Inputs

##### Product flows

###### Library circulation and patron service electricity (`service_electricity`)

Actual AC end-use in the true collection, service or support window; non-overlapping modes/meters include attributable lighting/IT/HVAC/charging/idle losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ifla-green-libraries-2026`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_service_electricity)
  - Upper: max(H_service_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for service_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library circulation service terminal (`service_terminal`)

Actual staff/self-check terminal, no extra physical machine per software role. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library circulation service terminal
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library circulation RFID reader (`rfid_reader`)

Actual separate reader not integrated in complete self-check terminal. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library circulation RFID reader
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Steel library shelving unit (`bookshelf`)

Actual durable collection shelving, not one shelf per title. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Steel library shelving unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Wooden library reading table (`reading_table`)

Actual table and place/capacity scope, not presumed human reading. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Wooden library reading table
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Wooden library reading chair (`reading_chair`)

Actual chair stock, sharing and condition, not one new chair per visit. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Wooden library reading chair
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Passenger bus transport service (`patron_bus`)

Actual attributed patron/staff access trips within declared scope, real mode/distance/purpose; no one dedicated trip per loan; calc_transport.

- Selected flow: Passenger bus transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ifla-green-libraries-2026`

###### Passenger rail transport service (`patron_rail`)

Actual rail trip/occupancy/class and multipurpose allocation, not assumed avoided by digital provision; calc_transport.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ifla-green-libraries-2026`

###### Passenger car transport service (`patron_car`)

Actual car route/occupancy and library-purpose share; no vehicle-to-passenger conversion without observed occupancy; calc_transport.

- Selected flow: Passenger car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ifla-green-libraries-2026`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Library service, declared functional profile (`library_service`)

One selected observed collection-care unit-period, complete loan cycle, specified item retrieval, bounded catalogue/reference result or actual library-use place-hour. These functions are not interchangeable with holdings, visits or reading.

- Selected flow: Library service, declared functional profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_function`
- Sources: `unsd-cpc3-2025`; `ifla-green-libraries-2026`

##### Waste flows

##### Elementary flows

### Process: Digital preservation, catalogue access and actual receiving (`digital`)

#### Inputs

##### Product flows

###### Library digital service electricity (`digital_electricity`)

Actual AC end-use in the true collection, service or support window; non-overlapping modes/meters include attributable lighting/IT/HVAC/charging/idle losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ifla-green-libraries-2026`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_digital_electricity)
  - Upper: max(H_digital_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for digital_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library catalogue and preservation server (`library_server`)

Actual server roles/configuration; catalogue/loan/DRM/storage functions share real hosts. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library catalogue and preservation server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library digital preservation storage appliance (`digital_storage`)

Actual separate storage/replica assembly, checks/migration/retention scope, no duplicate server drives. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library digital preservation storage appliance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library network router (`network_router`)

Actual physical library network device outside full supplier coverage. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library network router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library Ethernet cable (`network_cable`)

Actual physical installed length/configuration, not network route distance. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library Ethernet cable
- Flow property / unit: Length / m
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library public-access computer (`public_computer`)

Actual public client, separating catalogue/use/other workloads and power states. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library public-access computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_public_computer)
  - Upper: max(H_public_computer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for public_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Refreshable braille library terminal (`accessible_terminal`)

Conditional actual accessibility device and supported format, not a universal extra terminal. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Refreshable braille library terminal
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library loan electronic reading device (`loan_reader`)

Actual loaned reader stock and ownership/window; borrowed work and physical device are distinct, no new reader per title. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library loan electronic reading device
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Remote library user laptop (`remote_laptop`)

Actual technical receiving/required access or explicitly declared reading scenario, share versus other/offline use. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Remote library user laptop
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Remote library user smartphone (`remote_phone`)

Actual compatible user endpoint and correct mobile/fixed-Wi-Fi access; no one device equals one reader. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Remote library user smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Reserved library virtual-machine service (`hosted_compute`)

Actual native configuration/region/instance-hours with idle and full/disjoint lifecycle; calc_suppliers.

- Selected flow: Reserved library virtual-machine service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Hosted library preservation object storage service (`hosted_storage`)

Actual native stored GB-month, replica/class/retention/migration and actual partial-month convention; no zero-use erasure; calc_suppliers.

- Selected flow: Hosted library preservation object storage service
- Flow property / unit: Stored data duration / GB-month
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Reserved electronic library platform service (`library_platform`)

Actual platform-hours/capacity/rights/DRM/support and lifecycle; native licence/title service coverage must not overlap; calc_suppliers.

- Selected flow: Reserved electronic library platform service
- Flow property / unit: Platform reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Library Internet data transport service (`data_transit`)

Actual provider-native data GB/interface/layer and life, not a download/loan/read count; calc_suppliers.

- Selected flow: Library Internet data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Library fixed Internet access reservation service (`fixed_access`)

Actual connection-hours/quality/capacity and native lifecycle, including idle; full supply replaces embedded CPE/network; calc_suppliers.

- Selected flow: Library fixed Internet access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Library mobile access reservation service (`mobile_reservation`)

Conditional actual native hours for reserved coverage/capacity/readiness including zero use, disjoint from full data-service baseline; calc_suppliers.

- Selected flow: Library mobile access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

###### Library mobile data transport service (`mobile_access`)

Actual mobile GB/quality/lifecycle, with actual complete provider baseline or disjoint reservation, never assumed zero at idle; calc_suppliers.

- Selected flow: Library mobile data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Library building, preservation climate and utilities (`facilities`)

#### Inputs

##### Product flows

###### Library facility electricity (`facility_electricity`)

Actual AC end-use in the true collection, service or support window; non-overlapping modes/meters include attributable lighting/IT/HVAC/charging/idle losses once; calc_energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ifla-green-libraries-2026`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_electricity)
  - Upper: max(H_facility_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library building construction service (`library_building`)

Actual matching gross-floor-area building construction inventory, including material/construction scope but separate foreground operation. Whole lifecycle including EOL OR disjoint construction plus building_eol, never both. Preserve actual structure/renovation/ownership and BOM/native-area compatibility. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library building construction service
- Flow property / unit: Gross floor area / m2
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library building refurbishment service (`building_refurbishment`)

Actual separate capital refurbishment project/native area and evidenced project life, disjoint from whole building construction/maintenance; included treatment versus extra material waste declared. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library building refurbishment service
- Flow property / unit: Refurbished floor area / m2
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_building_refurbishment)
  - Upper: max(H_building_refurbishment)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for building_refurbishment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library air-handling unit (`air_handler`)

Actual ventilation/preservation/occupancy air handling, not automatically required in passive buildings. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library air-handling unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library compression chiller (`chiller`)

Actual cooling assembly and refrigerant/charge scope; include separate refrigerant only for actual disjoint transfers. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library compression chiller
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library heating boiler (`heating_boiler`)

Actual own boiler, separate from purchased district heat and integrated building equipment coverage. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library heating boiler
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Library LED ceiling luminaire (`led_luminaire`)

Actual lighting fixture and count not already embedded in chosen building construction package. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Library LED ceiling luminaire
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_led_luminaire)
  - Upper: max(H_led_luminaire)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for led_luminaire
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Stationary lead-acid backup battery (`backup_battery`)

Actual chemistry/net stock not embedded in a complete UPS assembly; other chemistries separate. Measured actual stock and evidenced calendar life at the matching window; calc_assets.

- Selected flow: Stationary lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ifla-green-libraries-2026`

###### Hot-water district heating supply (`purchased_heat`)

Actual metered purchased heat/temperature/supply boundary with compatible provider lifecycle; not duplicated with own boiler fuel and distribution loss; calc_utilities.

- Selected flow: Hot-water district heating supply
- Flow property / unit: Energy / MJ
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_heat)
  - Upper: max(H_purchased_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas fuel for library heating (`natural_gas`)

Actual own-boiler gas, measured mass or one evidenced pressure/temperature/composition-specific volume-density conversion; no universal gas density; calc_utilities.

- Selected flow: Natural gas fuel for library heating
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_natural_gas)
  - Upper: max(H_natural_gas)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for natural_gas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library facility cleaning service (`building_cleaning`)

Only actual provider-native cleaned area and actual service events/quality, including defined chemical/water/energy/waste lifecycle. Remove overlapping foreground supplies; no assumed cleaning frequency; calc_suppliers.

- Selected flow: Library facility cleaning service
- Flow property / unit: Cleaned floor area / m2
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_building_cleaning)
  - Upper: max(H_building_cleaning)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for building_cleaning
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water for non-cooling library use (`sanitary_water`)

Actual non-cooling sanitation/cleaning/conservation supply with whole-meter/submeter balance, excluding cooling and included supplier water; calc_water.

- Selected flow: Tap water for non-cooling library use
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_water)
  - Upper: max(H_sanitary_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Library building deconstruction and treatment service (`building_eol`)

Conditional compatible project-native floor-area EOL resource model with actual building/BOM and complete fate/treatment scope, only outside building LCI EOL coverage. Annual-equivalent model distinct from actual dated completed project; no unspecific mixed demolition waste flow or fixed kg/m2; calc_retirement.

- Selected flow: Library building deconstruction and treatment service
- Flow property / unit: Gross floor area / m2
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_building_eol)
  - Upper: max(H_building_eol)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for building_eol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Light commercial vehicle transport service (`maintenance_transport`)

Actual initial asset deployment, observation-period maintenance and recovery stages recorded separately; calc_transport.

- Selected flow: Light commercial vehicle transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ifla-green-libraries-2026`

###### Diesel fuel (`backup_diesel`)

Actual backup generator diesel from fuel balance, disjoint from purchased generated electricity; calc_utilities.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water for library cooling (`cooling_water`)

Actual external makeup water, preserve whole solution mass and evidenced water-component fraction; calc_cooling.

- Selected flow: Tap water for library cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane refrigerant (R134a) (`r134a_input`)

Only separately purchased bulk R134a makeup or a separately evidenced equipment-stage charge excluded from the equipment LCI. Factory precharge already embodied in complete equipment LCI is a contained-stock import, not another bulk input here. Other refrigerants are distinct cards; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant (R134a)
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Withdrawn reusable printed library book (`reusable_book`)

Actual usable transfer/donation/sale with measured identity/condition and downstream responsibility, not waste recycling or automatic avoided-book credit; calc_retirement.

- Selected flow: Withdrawn reusable printed library book
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_reusable_book)
  - Upper: max(H_reusable_book)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for reusable_book
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered usable R134a refrigerant (`r134a_product`)

Only externally transferred product with evidenced usable specification and recipient; classify once rather than waste, no automatic avoided-production credit; calc_cooling.

- Selected flow: Recovered usable R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_product)
  - Upper: max(H_r134a_product)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_product
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Library sanitary wastewater to external treatment (`sanitary_wastewater`)

Actual characterized wastewater solution to external treatment only; not direct receiving-water release or all inlet tap water by assumption; calc_water.

- Selected flow: Library sanitary wastewater to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_wastewater)
  - Upper: max(H_sanitary_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown wastewater to external treatment (`cooling_blowdown`)

Waste solution transferred to identified external wastewater treatment only; direct environmental discharge is not this waste flow; calc_cooling.

- Selected flow: Cooling blowdown wastewater to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste R134a refrigerant for recovery (`r134a_waste`)

Actual external waste batch for recovery, not the same batch as usable returned product or internal recovery; calc_cooling.

- Selected flow: Waste R134a refrigerant for recovery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Water vapour to air from non-cooling library use (`noncooling_vapour`)

Only actual measured/balanced water evaporation to air from the specified non-cooling scope. Water contained in materials or transferred with them remains a separate stock/transfer in cp_water/calc_water, not vapour unless it actually evaporates; unknown remains gap; calc_water.

- Selected flow: Water vapour to air from non-cooling library use
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_noncooling_vapour)
  - Upper: max(H_noncooling_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for noncooling_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon dioxide, fossil, to air (`combustion_co2`)

Actual fossil combustion to air measured or evidenced fuel-carbon balance; 44/12 is derived CO2/C mass stoichiometry, not an ITU emission factor; calc_utilities.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_combustion_co2)
  - Upper: max(H_combustion_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for combustion_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water vapour to air from cooling (`water_vapour`)

Actual water-component evaporation to air, distinct from entrained liquid drift; calc_cooling.

- Selected flow: Water vapour to air from cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquid water to air from cooling drift (`water_drift`)

Actual drift water-component kg to air; solutes need separate actual elementary cards, not hidden in water mass; calc_cooling.

- Selected flow: Liquid water to air from cooling drift
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_drift)
  - Upper: max(H_water_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquid water to surface freshwater from cooling (`water_discharge`)

Actual evidenced direct release to surface freshwater in water-component kg, irrespective of permission/compliance status, including unauthorized or accidental releases. Record compliance separately if relevant. Unknown amount or receiving compartment stays an explicit unresolved release/balance gap, never zero or automatically this freshwater flow. Other receiving bodies and actual solutes/pollutants need separate elementary cards; external wastewater treatment transfer remains a waste flow; calc_cooling.

- Selected flow: Liquid water to surface freshwater from cooling
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_discharge)
  - Upper: max(H_water_discharge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_discharge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a) to air (`r134a_air`)

Actual measured/balanced R134a release to air over the full equipment-plus-cylinder boundary; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a) to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

### Process: Matched physical collection and asset fate (`retirement`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste printed bound library book (`retired_printed_book`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste printed bound library book
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_printed_book)
  - Upper: max(H_retired_printed_book)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_printed_book
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste vinyl phonograph record for library collection (`retired_vinyl_record`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste vinyl phonograph record for library collection
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_vinyl_record)
  - Upper: max(H_retired_vinyl_record)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_vinyl_record
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste audio compact disc for library collection (`retired_audio_disc`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste audio compact disc for library collection
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_audio_disc)
  - Upper: max(H_retired_audio_disc)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_audio_disc
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library processing workstation (`retired_staff_workstation`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library processing workstation
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_staff_workstation)
  - Upper: max(H_retired_staff_workstation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_staff_workstation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library book digitisation scanner (`retired_book_scanner`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library book digitisation scanner
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_book_scanner)
  - Upper: max(H_retired_book_scanner)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_book_scanner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste acid-free cardboard library storage box (`retired_storage_box`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste acid-free cardboard library storage box
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_storage_box)
  - Upper: max(H_retired_storage_box)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_storage_box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library circulation service terminal (`retired_service_terminal`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library circulation service terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_service_terminal)
  - Upper: max(H_retired_service_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_service_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library circulation RFID reader (`retired_rfid_reader`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library circulation RFID reader
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_rfid_reader)
  - Upper: max(H_retired_rfid_reader)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_rfid_reader
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste steel library shelving unit (`retired_bookshelf`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste steel library shelving unit
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_bookshelf)
  - Upper: max(H_retired_bookshelf)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_bookshelf
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste wooden library reading table (`retired_reading_table`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste wooden library reading table
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_reading_table)
  - Upper: max(H_retired_reading_table)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reading_table
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste wooden library reading chair (`retired_reading_chair`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste wooden library reading chair
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_reading_chair)
  - Upper: max(H_retired_reading_chair)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_reading_chair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library catalogue and preservation server (`retired_library_server`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library catalogue and preservation server
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_library_server)
  - Upper: max(H_retired_library_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_library_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library digital preservation storage appliance (`retired_digital_storage`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library digital preservation storage appliance
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_digital_storage)
  - Upper: max(H_retired_digital_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_digital_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library network router (`retired_network_router`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library network router
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_network_router)
  - Upper: max(H_retired_network_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_network_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library Ethernet cable (`retired_network_cable`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library Ethernet cable
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_network_cable)
  - Upper: max(H_retired_network_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_network_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library public-access computer (`retired_public_computer`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library public-access computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_public_computer)
  - Upper: max(H_retired_public_computer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_public_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste refreshable braille library terminal (`retired_accessible_terminal`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste refreshable braille library terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_accessible_terminal)
  - Upper: max(H_retired_accessible_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_accessible_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library loan electronic reading device (`retired_loan_reader`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library loan electronic reading device
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_loan_reader)
  - Upper: max(H_retired_loan_reader)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_loan_reader
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste remote library user laptop (`retired_remote_laptop`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste remote library user laptop
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_remote_laptop)
  - Upper: max(H_retired_remote_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_remote_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste remote library user smartphone (`retired_remote_phone`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste remote library user smartphone
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_remote_phone)
  - Upper: max(H_retired_remote_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_remote_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library air-handling unit (`retired_air_handler`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library air-handling unit
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_air_handler)
  - Upper: max(H_retired_air_handler)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_air_handler
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library compression chiller (`retired_chiller`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library compression chiller
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_chiller)
  - Upper: max(H_retired_chiller)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_chiller
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library heating boiler (`retired_heating_boiler`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library heating boiler
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_heating_boiler)
  - Upper: max(H_retired_heating_boiler)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_heating_boiler
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste library LED ceiling luminaire (`retired_led_luminaire`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste library LED ceiling luminaire
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_led_luminaire)
  - Upper: max(H_retired_led_luminaire)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_led_luminaire
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste stationary lead-acid backup battery (`retired_backup_battery`)

Matched actual asset/copy only, external waste fate fraction and measured net mass bridge; usable transfers/unrecovered/unknown are not silently this waste. Calendar model versus actual-period disposal of same asset/stage never add; calc_retirement.

- Selected flow: Waste stationary lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow using the linked collection protocol and row-specific calculation in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ifla-green-libraries-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_backup_battery)
  - Upper: max(H_retired_backup_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_backup_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_collection` | work, copies, digitisation and metadata | Trace original intellectual work, each manufactured copy and actual library digitisation/catalogue/conservation increments separately, including supplier boundaries. Resource-to-work and work-to-all-beneficiary partitions each apply once on complete totals; actual copy/calendar manufacturing share is distinct from content reuse and service allocation. Old/donated/fully depreciated in financial accounts is not automatic zero LCI; evidence life/cohort histories, not price. Do not assign full original creation or a new physical book per loan, nor invent total future loans/life to divide away stock. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `allocation_pools` | collection/premises/ICT idle and users | Use direct records/meters/assets first. Partition each complete disjoint calendar space/conservation/lighting/HVAC/copy/rights/storage/ICT pool across actual care/lending/retrieval/place/other functions and unfinished/residual responsibility, with justified material-volume/area-time/capacity/reservation/load keys and all beneficiaries. Assigned fixed baseline enters selected numerator before D once, even zero loans/traffic. Do not use successful transactions alone to erase empty-stack/closed-day or idle digital preservation; unresolved material pools remain incomplete. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `allocation_lifecycle` | full supply, physical fate and comparisons | Whole compatible work/copy/right/building/cleaning/ICT resource lifecycle substitutes included components once; actual fulfilment records still required. Physical same-asset/stage calendar model EOL and actual-period disposal are alternative coherent modes, not summed; reusable transfer, unrecovered/unknown and waste destinations distinct with no automatic avoided-production credit. Actual collection/facility supports zero-use care, whereas reading/visits/loans are distinct; match content, quality, periods, travel/use and full boundaries for physical/digital comparisons, never assume digital is lower impact. | `ifla-green-libraries-2026`; `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_function` | collections; services; digital | care, loan, retrieval/search and place outcomes | holdings/circulation/catalogue/rights/occupancy and support records | profile/mode; actual library versus rental/archive/content function; unit/copy/work/volume/title/licence/concurrency/format/edition/condition; actual P/term/UTC and care/location/duty intervals; measured preservation quality/availability; loan checkout/renewal/physical return/check-in/repair/reshelve/loss/digital revoke/restoration; admitted cohorts incl failed/open; query scope/result/coverage/actual endpoint; place-person actual occupancy not reservation alone; every terminal and mandatory support; D | Reconcile physical census/right ledger and interval unions with actual care/loan/query/place evidence. Care P is observed finite duty, not future loan estimate; separate onsite/on-loan/outsource condition. Complete event cohorts require actual return or other real failure terminal and every required support fulfilled; due date/cutoff/forecast/LCI alone cannot prove it. Actual reading is separate, not holdings/loan/seat count | Item(s); wall s; actual calendar time | each stock/duty/loan/query/occupancy/support event and period reconciliation | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_collection` | collections; processing; digital | work/copy/rights history and library increments | acquisition/provenance/edition and production/digitisation records | original work B_w and publisher coverage; physical copy material/manufacture/transport; library B_c catalogue/scans/OCR/migration/conservation; actual historic windows/meters/asset dates/life/EOL/travel; grant/rights and accepted record/page scope; all versions/copies/formats/beneficiaries and separate reuse/material/service shares; actual fulfilment versus resource models | Build historical original and library increments from true source windows before allocation; trace complete supplier versus own stages, no assumed zero by old age/donation/copyright status. Physical copy manufacture remains distinct from intellectual creation and digital conversion; provider LCI does not prove acquisition/support actually fulfilled. Preserve uncertainty, never invent universal book life/loan count | Item(s); page; physical units | each work/copy/right acquisition and actual processing increment | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_assets` | collections; processing; services; digital; facilities | copy/equipment/building stock and calendar life | physical stock/asset/cohort/BOM and actual building records | asset/copy/model/edition/material/assembly; actual native count/net kg/physical m/floor m2; real dates/stock changes/location/ownership; construction/refurbishment/operation/EOL phase coverage; original/manufacture history; true source/service calendar intersection T/evidenced life L; collection condition/cohort survival evidence, no financial depreciation substitution; all beneficiary shares | Reconcile actual on-site/on-loan/outsourced stock and complete assemblies, reused/donated/rented history. In-service calendar includes idle/off/sleep and care with no loans, not powered hours/historical age. Source B_c uses its own dates before reuse, never current-P clipping. Floor-area LCI must match actual building/BOM and included equipment/transport/EOL; otherwise gap or disjoint actual material cards. Missing life/history not zero or assumed infinite | Item(s); kg; m; m2; calendar time | each physical stock change and actual source/observed period | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_materials` | processing | actual conservation/tag inputs and residues | purchase/stock/work-order and measured material balances | specific paper/paste/thread/film/tag product and formulation; opening/receipts/closing/external transfers; actual repair/use kg or tag count; retained-in-book versus removed residues; new versus embedded product coverage; net waste mass/character/destination; service/cohort share | Measure actual consumption and net residues separately, retained repair material remains stock not immediate waste. Complete processed-book product excludes embedded tag/cover duplicate; offcuts/removed residues distinct from later whole-book waste. Different chemicals/polymers/other actual materials require their own cards | kg; Item(s) | each acquisition/use/repair/waste event and stock reconciliation | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_energy` | processing; services; digital; facilities | lighting/HVAC/collection/ICT and client electricity | calibrated meters, mode samples and environmental/location records | site/device/meter/AC supply; actual period/source windows; interval kWh/mode-hours/population; heating/cooling/lights/IT/scanner/charging; measured material-specific climate/light/condition and duty; on-site versus loaned books; closed-day/idle pools, all material-volume/area-time/user/workload shares; grid/generator/provider scope | Reconcile whole facility/device meter hierarchy and representative actual modes, no IT/lighting/HVAC/charging or grid/generator double count. Keep observed protection/available-space/ICT baseline at zero loans/visits; material climate criteria are site-specific, not copied setpoints. Historic processing source windows before reuse, actual user-reading scenario separate from licence duration | kWh; h | interval/season/open/closed/mode samples across actual P/windows | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_suppliers` | collections; processing; digital; facilities | rights/digitisation/hosting/access/cleaning native services | actual contracts/grants/acceptance, provider LCI and counters | provider/product/version/stage; native title-month/calendar/concurrency/loan cap/right, digitised page/frame/resolution/OCR, instance-h/configuration, GB-month/replica/retention, platform/access h/capacity, GB/layer and cleaned m2/service events; actual fulfilled/support records; complete source/work/copy/building/ICT/client/water/energy/chemical/EOL coverage; actual pools/share and window | Verify native units and actual product/acceptance/support independently from LCI model. Whole supplier resource lifecycle OR disjoint stages/baseline/variable components, not embedded own stock/utilities again. Retain zero-use licensed/retention/reserved capacity and complete calendar pools. Other units such as perpetual grant or page count need actual matching cards, no invented term/page/traffic conversion | title-month; page; instance-h; GB-month; h; GB; m2 | each actual grant/acceptance/reservation/use/month/cleaning and full pool | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_transport` | collections; services; facilities | actual parcel, procurement/return and staff/patron journeys | carrier/work orders, route surveys and occupancy/purpose records | route/stage/date/work/asset/cohort; actual parcel count/mass/dimensions/provider-native reference, vehicle/passenger-km/mode/occupancy/class; procurement/interlibrary/outreach/return; staff/patron access and multipurpose library share; lifetime capital deployment/recovery versus actual period repair; T/L/ownership; packaging/fuel/provider coverage | Actual service/loan/collection/visitor legs and repairs direct in their true windows; no one visit/trip/parcel per loan, return/multipurpose allocation documented. Initial capital and annual-equivalent recovery follow matching asset T/L; actual event recovery needs consistent manufacture/EOL mode. Native parcel/vehicle/passenger units separate; no load or occupancy conversion without actual basis, no embedded packaging/fuel duplicates | Item(s); vehicle-km; passenger-km | each actual shipment/trip/project and declared sampling period | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_utilities` | facilities | purchased heat, actual fuels and combustion | heat/gas/fuel meters, stock and carbon/stack records | district heat MJ and supply/return boundary; gas/diesel original mass/volume and actual pressure/temperature/composition/density; fuel opening/receipts/closing/transfers; own boiler/generator versus purchased supply; fossil carbon/oxidation or measured stack kg; all pollutant and share records Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile real metered heat and gas/fuel mass balance, one evidenced volume-to-mass conversion if needed. Own fuel combustion versus bought heat/electricity disjoint; no default density/carbon/oxidation/emission factor. Carbon dioxide measured or specific carbon balance, other actual pollutants separate cards Reconcile source-specific releases with the net total on the same boundary. | MJ; kg; m3 | each meter/fuel event and actual-period reconciliation | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_water` | facilities | non-cooling water, wastewater and evaporation | whole/submeters, solution/composition and treatment/stock records | disjoint non-cooling subsystem inlets/outlets/stocks; original m3/kg solution, temperature/composition/density and water fraction; mains versus material-bound/reused inputs, cooling and supplier coverage; sanitary external-treatment kg, vapour, contained/retained/transferred water, actual direct release/pollutants/medium, unknown gaps; share | Define non-overlapping whole/subsystem boundary. Convert m3 to solution kg once with actual finite positive density then water-component kg by evidenced fraction[0,1]; retain whole wastewater solution kg as a waste output/transfer to external treatment. Keep material-contained water as separate stock/transfer, not vapour unless actual evaporation is evidenced. All water components reconcile with stock/evaporation/other transfers; do not assume all tap water drains or reuse creates new external water. Actual direct releases regardless permission require specific medium/pollutant cards, unknown remains gap not zero/freshwater | kg; m3 | each actual transfer/use and monthly/observed-period balance | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_cooling` | facilities | water-component and chemical stocks | meters, composition/density and whole-system charge/transfer records | all inlets/outlets/stocks; solution kg or original m3; actual temperature/composition/density kg/m3; water fraction; water-component kg; vapour/drift/blowdown/direct freshwater and pollutants; equipment+cylinder R134a opening/closing, separately purchased bulk versus equipment-contained precharge, equipment LCI charge coverage/gaps, charge-inside-equipment imports/exports versus recovered bulk usable/waste batches and recipient, internal recovery; share | One complete equipment-plus-store boundary. Convert m3 to solution kg once by evidenced finite positive density, then water kg by evidenced finite water fraction[0,1]; balances use water-component kg, waste solution flow retains full mass. Equipment-contained charge included in equipment LCI enters stock reconciliation only, not a second bulk purchase. Trace each exported batch as charge still inside equipment OR separately recovered usable/waste bulk, never both. Internal chemical recovery/recharge cancels, never subtract twice | kg | each transfer/service; monthly/W balance | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |
| `cp_retirement` | collections; facilities; retirement | copy/equipment/building fate and native bridge | net weighing, cohort/BOM and actual transfer/treatment records | specific copy/asset/assembly/cohort/stage; native count/kg/physical cable m and matched measured kg/item or kg/m versus direct net kg; building actual floor-area/BOM compatible complete deconstruction resource scope and EOL inclusion; chosen annual-equivalent T/L or actual dated event/manufacture reconciliation; reusable/donated/unrecovered/unknown/waste fractions and destinations; original responsibility/history/provider overlap; shares | Choose one measured net mass bridge for each physical waste, no fixed copy/device weight or route-to-cable conversion. Whole retired assembly versus removed paper/film/tag parts mutually exclusive. Actual reusable books are product transfers, not waste/automatic credits. Same asset/stage model EOL versus actual-period disposal never add. Building native-area complete treatment model requires actual matched BOM/stages; if unsupported, obtain disjoint specific material streams/LCI or retain gap, never assume mixed demolition kg or future treatment fulfilled | kg; Item(s); physical m; m2; calendar time | each actual/modelled fate record and matched source/service window | True work/copy/source and selected observation/service windows; all-period complete events or labelled partial same-W ratio; samples/gaps explicit | All selected collection/material/profile and actual premises/owned/provider/user resources | per reference flow | Original census/contract/duty logs, calibration, material/BOM and complete pool/provider/cohort reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_function` | library_service | Care-period D=sum actual homogeneous collection-unit eligible care intervals inside P/duration(P); actual occupied library-place D=sum eligible place/person interval unions/3600. Neither assumes loans or human reading. Event D counts actual fulfilled loan cycles, item retrievals or bounded inquiry results separately. Complete C includes all admitted attempts, its own all-period outputs/resources and every real terminal/required return/support; unknown/open/cutoff/forecast is partial/scenario only. Period ratio same-W inventory/output with carry-over/in-progress, not complete per-event life. Finite observed care/place function uses actual P/state and due duties, not infinite future loan closure. No mix physical copy/title/right/seat/visit or month/year conventions. Output fixed1Item(s). | cp_function | one selected library function | `unsd-cpc3-2025`; `ifla-green-libraries-2026` |
| `calc_collection` | actual work/rights/metadata and library increments | Build historic intellectual work B_w and library cataloguing/digitisation/conservation increment B_c using actual source-window physical resources and records before reuse. Resource-to-work and work-to-all-format/copy/product beneficiaries each partition complete totals once, final combined attribution/D once. Physical copy manufacturing/calendar stock is separately matched in calc_assets, not recreated original per loan. Whole supplier stage excludes identical own records; price/donation/age not zero footprint. Observe actual grant/acquisition/processing/maintenance fulfilment; LCI alone does not prove it. Assigned work share matches actual care P or full event cohort, or same-W partial scope with historic omissions explicit. | cp_collection; cp_assets; cp_energy; cp_function | specific work/service resources per reference flow | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_assets` | printed_book; vinyl_record; audio_disc; staff_workstation; book_scanner; storage_box; service_terminal; rfid_reader; bookshelf; reading_table; reading_chair; library_server; digital_storage; network_router; network_cable; public_computer; accessible_terminal; loan_reader; remote_laptop; remote_phone; library_building; building_refurbishment; air_handler; chiller; heating_boiler; led_luminaire; backup_battery | Each input=sum_s(net native stock Item(s)/kg/physical m/actual construction-or-project floor m2 in disjoint slice s×T_s/L_s×one attributable share)/D. T_s actual in-service calendar intersection with true work/copy/source or selected care/event/place window, including off/sleep/idle/no-loan stock; never historical age/powered hours. L_s supported material/copy/equipment/building/project calendar useful life in identical units, not financial depreciation or invented loans. Track original history, actual changes and whole assemblies/provider stages; content reuse separate from physical life, built B_w/B_c factors not reapplied. Care stock location/loaned state differs from HVAC shelf occupancy; building complete construction vs fixtures/transport/EOL only once. Missing life/history retains gap, no zero/infinite default. | cp_assets; cp_collection; cp_function | native copy/asset/building input per reference flow | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_materials` | actual conservation materials and residues | For each specific material input=opening+receipts-closing-external unused transfers, reconciled to actual consumed kg or new/replacement tag count×one share/D. Whole processed-copy inputs exclude embedded materials/tags. Residue output=actual measured specific net kg×one share/D, distinguishing retained repair material, reusable stock and removed offcuts/film. End-of-life complete book/box waste excludes separately posted removed parts. Unknown balance/destination not zero; actual other chemistry/material needs a separate card. | cp_materials; cp_function | each specific native input/residue per reference flow | `ifla-green-libraries-2026` |
| `calc_energy` | processing_electricity; service_electricity; digital_electricity; facility_electricity | Each electricity row=sum(non-overlapping actual interval kWh×one final resource/function share)/D, after actual measured mode power×mode/population time if sampled. Use historic processing/creation windows before reuse, actual care P including closed/no-loan periods, full matched event/support windows or partial same-W scope. Complete preservation/lighting/HVAC/space/ICT/client idle pools reconcile to all beneficiaries/residuals; assigned baseline enters once, not only checkout/request CPU. Actual material/condition environmental criteria and sensors, no fixed IFLA temperature/RH factor. No B_c/site-device/provider/grid-generator duplication or assumed reading hours from licence duration. | cp_energy; cp_assets; cp_collection; cp_function | kWh per reference flow | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_suppliers` | native rights/digitisation/hosting/access/cleaning | Each actual title-month/page/instance-h/GB-month/platform-or-access h/GB/cleaned m2 input=matching-window actual native quantity×one share/D. Preserve real term/calendar/concurrency/loan cap/accepted page/frame/quality/class/replication/cleaning-event conditions, no assumed page or loan count. Reconcile zero-use licensed/retention/idle/rights/storage pools; whole compatible supply OR disjoint stages, no embedded own scanner/collection/device/energy/water/EOL twice. Actual grants/accepted digitisation/cleaning/support evidenced separately; resource LCI and forecast future duties not fulfilment proof. Missing native/provider scope remains gap, not arbitrary conversion. | cp_suppliers; cp_function | native supplied input per reference flow | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `calc_transport` | actual materials and staff/patron transport | Actual parcel counts or native passenger/vehicle distance in true acquisition/loan/return/service/source windows×one attributable share/D; no assumed trip/parcel/visit per loan, passenger/vehicle occupancy and multipurpose attribution actual. Initial capital deployment=lifetime matched route×linked asset/cohort T/L×share/D; replacement deployment follows replacement asset. Actual-period repair not re-amortized. Recovery uses matching lifetime route×annual-equivalent T/L OR actual dated route with coherent manufacturing/event EOL, never both. Actual return/mobilisation once, no embedded fuel/packaging/full-supplier duplicates. | cp_transport; cp_assets; cp_retirement; cp_function | native transport input per reference flow | `ifla-green-libraries-2026` |
| `calc_utilities` | purchased_heat; natural_gas; backup_diesel; combustion_co2 | Purchased heat input=actual metered MJ×one share/D, disjoint from own fuel heat. Each gas/diesel use=opening+receipts-closing-external transfers - pre-combustion leakage and discard, measured kg or original volume×evidenced actual-state density once; input×one share/D. CO2 to air=sum chosen measured stack kg OR each fuel kg×evidenced fossil-carbon fraction×oxidation fraction×44/12, then one share/D; select non-overlapping sources/methods.44/12 is CO2/C stoichiometric mass derivation, not an IFLA/ITU emission factor. No purchased generated electricity plus its same fuel, actual other pollutants separate cards. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_utilities; cp_function | specific MJ/kg exchange per reference flow | `ifla-green-libraries-2026` |
| `calc_water` | sanitary_water; sanitary_wastewater; noncooling_vapour | For disjoint non-cooling water subsystem, convert original m3 once to solution kg by actual temperature/composition density>0, then water-component kg=solution kg×evidenced fraction[0,1]. Opening+all external water-component inputs=closing+water in external-treatment wastewater+vapour+actual contained/exported/other evidenced outlets, all kg; internal reuse cancels. Material-contained water is a separate stock/transfer and enters vapour only to the extent of evidenced actual evaporation. Keep complete solution kg for sanitary waste transfer, not only water, no assumption all inlet becomes drain. Whole/submeter cooling and supplier-covered water not duplicated. Actual direct release/pollutants need specific medium/cards regardless permission, unknown quantity/medium remains gap not zero/freshwater. Each actual exchange×one share/D. | cp_water; cp_function | specific kg exchange per reference flow | `ifla-green-libraries-2026` |
| `calc_cooling` | all cooling cards | For every water inlet/outlet/stock convert measured m3 once to solution kg by actual evidenced temperature/composition density>0, then component-water kg=solution kg×evidenced water fraction[0,1]. Water balance: component opening+all component inputs=component closing+vapour+liquid drift+water in treatment blowdown+direct-water discharge+other evidenced water outlets; all terms kg. Waste solution product/waste amount retains whole solution kg, not only water. Record every actual water/pollutant release irrespective of permit/compliance status, including unauthorized or accidental releases; compliance is separate metadata and cannot remove physical balance terms. Unknown amount/medium remains an explicit unresolved release/balance gap, never zero or an assumed freshwater destination. Pollutant/solute outputs and actual other receiving bodies need separate elementary cards; external-treatment wastewater is a waste transfer, not direct freshwater discharge. R134a release=opening equipment+cylinder stock+all external receipts/precharged imports-closing stock-external precharged exports-waste exports-usable-product exports-other evidenced external transfers. Factory precharge already represented in equipment manufacture LCI appears only as contained-charge stock movement, never a second R134a purchase; independently modelled missing charge must have evidence of equipment-stage non-overlap. External precharged equipment exports include only charge still inside equipment; separately recovered gas goes to usable-product OR waste bulk export once, not also that equipment export. Internal recovery/recharge cancels; classify every physical batch once. Each actual exchange×one share/D; negative/unclosed/unknown residual remains review, no default loss fractions/credits. | cp_cooling; cp_function | specific kg exchange per reference flow | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `calc_retirement` | physical collection/equipment and building fate | For each waste card choose one net bridge: calibrated net batch kg OR matched count×measured kg/item, actual physical cable m×measured kg/m, or native battery/material kg. No fixed book/device mass, packaging/removed parts counted twice or route/strand length as cable. Annual-equivalent physical waste=sum(native stock mass×same asset/calendar T/L×evidenced waste-fate fraction×one share)/D, coherent with manufacture. Actual dated disposal uses measured event mass×fate×share/D only with explicit manufacture/cohort/time reconciliation, no T/L again; same asset/stage modes never add. Reusable actual book output=count of evidenced usable transfers×share/D with condition/ownership/history, no waste or automatic credit; other usable formats need their own cards. Separate unrecovered/unknown/in-situ fates, no zero assumption. Building_eol uses compatible actual floor-area/BOM complete treatment resource quantity×matching T/L×share/D for model, OR actual completed project quantity×share/D under reconciled event mode; only outside included building EOL, no generic mass/area or unspecified mixed-waste substitute. Inventory model EOL does not prove future treatment/support actually completed. | cp_retirement; cp_assets; cp_function | specific waste/product/native treatment per reference flow | `ifla-green-libraries-2026` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | library_service | One actual library function/profile, homogeneous material/copy/right/unit/condition/accessibility/period/endpoint/quality. Distinguish care stock, holdings/title/volume/copy, licence concurrency, closed lending, retrieval, query result, occupied place, visit and actual reading; no unconditional conversion or combined D. Library versus rental/archive/content assessed by actual supplied function, not fees/public ownership/format. Compare physical/digital only with matched function/quality/travel/use and whole collection/building/ICT boundaries, never automatic digital advantage. | `unsd-cpc3-2025`; `ifla-green-libraries-2026` |
| quality_histories | original works, copies and durable physical collections | Keep a coverage matrix for original intellectual creation B_w, manufactured physical copy and library catalogue/digitisation/conservation B_c: each phase once across supplier/own records. If complete book/copy LCI already covers original creation or transport, do not add it again; missing upstream history not zero by age/donation/price. Use real historic source windows and actual physical stock/calendar-life evidence, never current-period clipping, invented copies/loan counts or financial depreciation. Content reuse, physical life and service allocation are distinct complete partitions. Permanent/heritage or beyond-nominal-life stock needs supported history/life scenario or explicit gap, not infinite zero share. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| quality_windows | observed care, event closure and full baseline pools | Observed care P requires actual finite care duties/quality/location and due support, not future loan closure; zero loans/visits retain preservation/premises/rights/ICT inventory. Complete event cohorts require every real terminal, actual return/revoke/restoration and mandatory support fulfilled; due date/forecast/cutoff/full supplier LCI does not prove it. Unknown/open/censored duties permit partial/period/scenario only. Same-W partial ratio keeps carry-in/out/in-progress bridge. All pre/inter-loan/request and care/space/climate/storage/idle/reserved pools reconcile to all functions/beneficiaries/residuals; assigned baseline enters numerator once. Material residual prevents complete claims, not invented future borrowers. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| quality_physical | native material/building/utility/fate and identity evidence | Actual physical copy/equipment/BOM/native-area/provider coverage, measured life/net-mass bridges and coherent model-versus-event EOL required; same asset/stage modes never add. Material-specific environment/condition from actual records, no universal IFLA temperature/RH or offset credit. Complete supplier resource model is not fulfilled duty; reasoned physical life/model EOL distinct from future support facts. All actual releases regardless permission, unknown amount/medium not zero/freshwater. Exact official direct identity/property/unit receipts support compatible UUID only, not new authentication, scientific approval or default book/device/building factors. | IFLA/ICT/chemical context and actual stock/measurement/fulfilment/direct identity records |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | reference and library profiles | Require fixed1Item(s), one homogeneous actual library profile and all qualifiers. Care P uses actual unit/duty interval unions and no loans needed; loan cycle needs actual handover/return or digital enforcement/restoration and support, not clicks/due dates; inquiry/retrieval and actual place occupancy have their own predicates. Holdings/title/copy/rights/seat/visit/loan/read are non-additive, unlike formats/periods/quality not automatically equivalent. Actual period/calendar homogeneous with real UTC boundaries, no month/year mixing or fixed365days. Explicitly match all physical/digital comparison boundaries and actual function; no automatic lower digital impact. | `unsd-cpc3-2025`; `ifla-green-libraries-2026` |
| `validate_history` | original, copy, observed period and support | Verify B_w/copy-manufacture/library-B_c stage coverage once and true historic resource windows before reuse, no current-P clipping or new copy/original per loan. Actual care P and due duties finite/evidenced, persistent holdings/premises preservation remain at zero loans. Complete events require every real terminal/mandatory return/support fulfilled, not forecast/cutoff/provider LCI; missing/open/censored duties partial/scenario only. All-period event numerator/D versus partial same-W ratio with carry-over/in-progress bridge. Whole calendar pools to all actual functions/residuals, no invented future loans/lifetime to erase stock or baseline. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `validate_finite` | all physical and functional calculations | All raw quantities finite nonnegative; resource/reuse/composition/carbon/oxidation/fate shares finite[0,1] with complete weights/fates reconciled. D, actual P/window/term/month/year durations, all calendar lives, actual floor/reference area when used as denominator, measured gas/water density and kg/item/kg/m bridges, allocation totals and every divisor finite strictly positive. Missing/nonfinite/zero-negative denominators or unsupported unit/time/mass/function conversions fail or remain explicit review, never default/pass. No zero-visit/loan intensity; keep actual care/facility resource inventory. | `ifla-green-libraries-2026`; `itu-l1410-2024` |
| `validate_lifecycle` | suppliers, physical preservation and fate | Verify actual material collection, building/BOM and whole-versus-component manufacture/operation/transport/EOL coverage; actual heat/gas/lighting/HVAC/water/ICT boundaries disjoint. Same asset/stage model EOL and actual-period disposal never summed, reusable donations/product transfers not automatically waste/credit, no unspecific mixed building waste or generic mass/area. Actual releases included irrespective permission including accidental, compliance separate, unknown amount/medium gap not zero/freshwater. Water component versus solution, external treatment versus direct release, full equipment-plus-store chemical stocks/contained precharge versus duplicate bulk purchase or equipment-export/recovered-gas duplication remain distinct; internal recovery cancels. Negative/unclosed/unknown balances do not pass; no fixed climate/life/loan count, offset/digital-greener/reading/productivity/scientific-approval claim. | `ifla-green-libraries-2026`; `epa-refrigerant-2020` |
| verify_fossil_origin | combustion_co2 | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |
| verify_fuel_draw | natural_gas; backup_diesel | PCR-defined check. For natural gas and diesel separately, reconcile stock movements, supply, burner feed and pre-combustion losses on a common mass basis. Reject cross-fuel offsets and leave unexplained differences unresolved. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional actual physical/digital library service in one declared profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched observed care or actual completed service/place profile, collection unit/material/quality/period/rights/support and premises/ICT/user boundary |
| excluded_use | Rental/archive/content substitution, holding/loan/visit/read conversion, automatic digital superiority, universal book life/loans/device or climate/offset factors, unsupported fulfilled returns/support |
| required_metadata | All qualifiers, actual material/copy/right/date/condition and work/manufacture/digitisation matrix, observed duty/cycle/occupancy and D, all calendar pools, supplier native and building/BOM scope, life/mass/fate |
| required_quality_disclosure | Measured/modelled/partial care/environment/availability and actual loan/return/search/place/support coverage, original histories/life gaps, pre/inter-loan storage/idle at zero use, user travel/reading scope, provider overlap/native mass/chemical and UUID gaps |
| update_trigger | Collection/copy/rights/condition or preservation quality change; new P/period/profile/loan/query/place/support scenario; building/HVAC/licence/provider/ICT/native unit/life/fate or allocation change |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF443,84510/84520. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete collection/cataloguing/conservation/retrieval and lending scope; explicit videotape/book rental exclusions and archive neighbour, not fee-based or digital-only rule |
| ifla-green-libraries-2026 | official_guidance | IFLA Guidelines for Green Libraries,January2026,§§1.2–1.5,3.1–3.4,4.1–4.2,7.1–7.5,8.1. https://repository.ifla.org/bitstreams/9b71fdb8-0d95-492a-8236-dab027791382/download | Practice context for accessible physical/digital collections, preservation/digitisation/OCR, buildings/materials/lighting/HVAC/water/waste and actual measurement; no comparative LCA, digital advantage, offset or universal climate/life/loan factors adopted. Detailed collection/pool/history/profile equations authored |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Actual ICT service/goods/software/network/client lifecycle and calendar/shared allocation only, not a physical conservation standard or all-library default factor; actual duty evidence separate |
| rfc9111-2022 | standard | RFC9111 HTTP Caching,June2022,§§2,3.3–3.4,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional digital cache/variant/partial/range/304 context, not actual whole work access, loan expiry/revocation, human reading or energy proof |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/acquisition/disposition records only; complete actual contained/precharge and water balances authored, no default leakage/GWP factors |
