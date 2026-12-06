---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pulp-paper-and-paperboard-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of uncoated unbleached kraftliner reels

## 1. Scope and Applicability

Apply this PCR to fee-based papermaking at a non-integrated mill. The operator receives solid bales of customer-owned unbleached kraft wood pulp and turns them into reels of one contract-specified grade of uncoated unbleached kraftliner for packaging. The customer's title to the pulp and paper continues through the agreed plant handoff. The service runs from accepted bale receipt, through stock preparation, papermaking and reel finishing, to release and custody handoff of reels accepted against the grade specification. The net paper mass measures service performance. The physical paper is a customer material transfer. The fee and retained ownership establish the classification, as specified by the UNSD Division 88 note for subclass 88321 (`unsd-cpc3-papermaking-services-2025`).

Exclude pulp manufacture and bleaching upstream, integrated pulp-and-paper production, recovered-paper processing and recovered-fibre grades, other paper grades, coated or laminated reels, and merchant production and sale of goods owned by the operator. Corrugating is a different manufacturing service (88322). Downstream printing, box or other paper-article conversion, transport outside the mill, and packaging use and disposal lie beyond the accepted reel gate. This route uses externally supplied steam for drying. Model on-site steam generation only under an expanded route with its own inventory and boundary. The JRC describes papermaking separately from pulp manufacture. FEFCO reports base-paper and corrugating/converting boundaries separately (`jrc-pulp-paper-bref-2015`, `fefco-lci-2024-boundaries`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pulp-paper-and-paperboard-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88321, narrower subset limited to the retained-title kraftliner reel route (`unsd-cpc3-papermaking-services-2025`) |
| covered_products | Fee-based non-integrated conversion of customer-owned unbleached kraft wood pulp to one contract grade of uncoated unbleached kraftliner |
| excluded_products | Upstream pulping and bleaching, integrated manufacture, other paper grades, own-account goods and downstream converting |
| representative_product | Uncoated unbleached kraftliner from externally made kraft pulp, wound to the agreed reel specification |
| production_route | Accepted pulp receipt, bale pulping and refining, web forming and pressing, steam drying, reeling and any specified rewinding and trimming, inspection and handoff |
| market_state | Completed service at the agreed plant handoff, with conforming reels accepted and in customer custody before corrugating or other conversion |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll papermaking service for customer-owned unbleached kraft wood pulp |
| How much | Service delivering 1 kg of net accepted kraftliner paper at its measured handoff moisture |
| How well | The accepted reels meet the specified grade, grammage and test conditioning, width and winding condition, moisture, and the contract's strength and defect limits |
| How long or cycle | A closed contract lot or traceable same-grade campaign from accepted bale intake to accepted reel handoff, including attributable setup, cleanup and rework |
| reference_flow_link | `completed_papermaking_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacture service for uncoated unbleached kraftliner reels |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | fee agreement and title to pulp and paper; mill, line, lot and dates; incoming pulp grade and furnish; reel grade, width, winding condition and acceptance limits; grammage and conditioning method; accepted net mass, tare and wet-basis handoff moisture with test method; steam supply and condensate boundary; acceptance and custody point; treatment responsibility |

Declare each qualifier in the foreground package. Use one service reference and preserve the accepted physical reel transfer separately in the custody ledger.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_reel_basis` | service output and exchange normalization | Mass | kg | Weigh each accepted reel at handoff on a calibrated scale. Subtract core, plugs, wrap, strapping and any pallet tare. Count each dispatched and accepted reel once on its actual handoff moisture basis. Exclude rejected, staged and unhanded stock. |
| `wet_to_dry_solids` | pulp bales, accepted paper and residues | Mass and mass fraction | kg and kg water/kg wet material | Pair each weighed stream with a representative sample from the same material state and lot. Use ISO 287:2017 or a validated equivalent for accepted paper lot moisture. Use representative dry-matter testing, such as ISO 638-1:2022 for applicable solid pulp specimens, without treating a specimen result as a pulp lot saleable mass. Convert each stream with its own fraction and disclose samples, time and uncertainty. Keep dry solids for balance and yield, and retain actual net handoff kg as the denominator (`iso-287-2017`, `iso-638-1-2022`). |
| `utility_measurement` | electricity, purchased steam and condensate | Energy and mass | kWh, MJ and kg | Retain electricity meter readings and convert at 3.6 MJ per kWh if needed. Record gross steam and separately metered condensate in kg. If the supplier dataset uses delivered energy, calculate it from measured supply and return states and flows under the documented billing or delivery convention. Keep units traceable and one purchased-steam supply link (`jrc-pulp-paper-bref-2015`). |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer's solid unbleached kraft pulp bales accepted at the mill with lot, grade, custody, net mass and moisture evidence |
| starting_condition_role | Entry of externally manufactured pulp to the toll service foreground |
| product_classification_scope | Fee-based wet-end and dry-end papermaking ending at accepted handoff of the single contract kraftliner grade |
| recursive_input_rule | Keep white-water circulation and reuse of compatible same-customer, same-grade broke within the same foreground ledger. Verify that reused broke retains its grade and custody. Cancel recirculating amounts when aggregating gate exchanges, retaining opening and closing stock and actual boundary transfers. A mixed furnish or uncertain custody falls outside this method. |
| upstream_dataset_requirement | Link applicable conversion utilities, chemicals and service-attributable treatment once. Retain externally made pulp's upstream burden in the customer product system. Assign any outsourced treatment and material links to one system by documented responsibility. |
| disclosure | Record customer title, start and end locations, cohort and work in progress, utility sources, stock changes, actual discharges and residue destinations and attributable support activity. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `ownership_and_reel_gate` | contractual eligibility and ownership | Verify the service fee and customer title to both pulp and paper. Match accepted bale intake and reel acceptance and handoff to the same contract. Stop the service at the agreed plant reel handoff, before corrugating, printing, converting and off-site haulage. | `unsd-cpc3-papermaking-services-2025`; `fefco-lci-2024-boundaries` |
| `paper_machine_foreground` | line and service support | Include attributable receiving, stock preparation, forming, pressing, drying, reeling, specified winding or trimming, inspection and handoff, as well as losses, rework, startup, grade change, shutdown, cleanup, utility distribution and handling of wastes up to the documented transfer. | `jrc-pulp-paper-bref-2015` |
| `external_boundary_comparison` | evidence reuse | Use the FEFCO parent reel boundary only to locate base paper before conversion. Its published air-dry net saleable basis and wider inventory can include pulping, on-site utility production and different tare. Derive this service's amounts from its own measured cohort and handoff state. | `fefco-lci-2024-boundaries`; `fefco-lci-definitions`; `jrc-pulp-paper-bref-2015` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `pulp_intake` | Pulp intake and custody | required | Every covered cohort | Receipt, storage, issue and documented return | 1 kg reference flow |
| `paper_machine` | Stock preparation and papermaking | required | Every covered cohort | Repulping, refining, forming, pressing, drying and broke and white-water circulation | 1 kg reference flow |
| `mill_services` | Utility supply and residuals | required | Every covered cohort | Metered supplies, condensate, wastewater and residual handling | 1 kg reference flow |
| `reel_release` | Reel finishing and release | required | Every covered cohort | Winding and trimming as specified, inspection, acceptance and custody handoff | 1 kg reference flow |

The cards describe exchanges at the aggregated gate, assigned to the activity that uses or generates them. The pulp slurry, pressed web, white water, rewound web and stock of reusable broke stay within the mill. Add site-specific atomic exchanges for verified ancillary chemicals, core materials other than the paperboard specified below, wrap, other power or water supplies, actual discharges and separate residues where applicable. Distinguish water supply from abstraction and wastewater transfer from direct environmental discharge. For direct discharge, record only actual elementary emissions as separate species and receiving compartments using measured volume and representative concentration. Distinguish treatment sludge, screen rejects and exported broke, and use the actual treatment provider for each.

### Process: Pulp intake and custody (`pulp_intake`)

#### Inputs

##### Product flows

###### Unbleached kraft wood pulp (`kraft_pulp_in`)

Weigh accepted customer-owned pulp bales, subtract their wrap and handling tare, and record source, grade, bale identity, and dry-matter evidence by lot. Issue from recorded stock.

- Selected flow: Unbleached kraft wood pulp
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

#### Outputs

##### Product flows

###### Unused unbleached kraft wood pulp (`unused_kraft_pulp_return`)

Record the net mass and condition of unused pulp returned across the gate under retained title. Keep remaining on-site pulp in closing stock.

- Selected flow: Unused unbleached kraft wood pulp
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-papermaking-services-2025`

### Process: Stock preparation and papermaking (`paper_machine`)

#### Inputs

##### Product flows

###### Cationic starch (`cationic_starch_in`)

Where the specified furnish uses cationic starch, record its issued commercial-form mass and dry fraction from dosing and batch records. Measure its preparation water separately from the starch.

- Selected flow: Cationic starch
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

#### Outputs

##### Waste flows

###### Kraft pulp stock screen reject (`stock_screen_reject`)

When screening rejects leave the gate for treatment, record their measured wet net mass, representative solids fraction and destination. Material sent to the same line's internal recovery has no gate transfer.

- Selected flow: Kraft pulp stock screen reject
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

##### Elementary flows

###### Water vapour to air (`dryer_water_vapour`)

Quantify dryer vapour using defensible exhaust or balance evidence when within the chosen inventory's elementary-flow scope. Track evaporation in the water ledger even if no elementary link is supported. Keep direct exhaust and condensed or internally recovered water separate.

- Selected flow: Water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

### Process: Utility supply and residuals (`mill_services`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Allocate net metered electricity for stock preparation, machine drives, drying auxiliaries, finishing and attributable mill support. Reconcile overlapping meters and reconcile the attributed amounts to the import meter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

###### Purchased process water (`process_water_in`)

Record metered supplied water for preparation, wire and press showers, cleanup and attributable support under the actual provider interface. Count only fresh boundary entry and track reused white water separately. If the site instead abstracts water, record the actual abstraction as its own elementary exchange.

- Selected flow: Purchased process water
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

###### Purchased steam (`purchased_drying_steam`)

Meter gross supplied steam serving the paper-machine dryers and attributable heating. Preserve the supply conditions, time interval and provider link. When required, convert the measured supply and return to delivered heat without adding a second supply burden.

- Selected flow: Purchased steam
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

#### Outputs

##### Product flows

###### Returned steam condensate (`condensate_return`)

Record condensate only when it actually crosses the supplier return gate. Use measured kilograms and the return state. Account separately for condensate reused on site or sent to wastewater.

- Selected flow: Returned steam condensate
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

##### Waste flows

###### Papermaking wastewater to sewer (`paper_machine_wastewater`)

Where the service sends wastewater to sewer, record attributable volume, sampled composition, and accepted transfer to the external treatment provider. Keep pretreated discharge, treatment solids and any water emissions from a separate direct outlet distinct.

- Selected flow: Papermaking wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

###### Papermaking wastewater treatment sludge (`onsite_treatment_sludge`)

If on-site treatment generates sludge that crosses the gate, use weighed wet net mass, sampled solids and the actual destination. Keep it separate from screenings, exported broke and sludge produced after sewer transfer.

- Selected flow: Papermaking wastewater treatment sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

### Process: Reel finishing and release (`reel_release`)

#### Inputs

##### Product flows

###### Paperboard winding core supplied by the mill (`paperboard_winding_core_in`)

Use for mill-procured paperboard cores actually drawn from fresh stock for the matched work. Reconcile issuance, usable cores put back into stock and new cores left on open work. Allocate confirmed consumption to the corresponding cohort, including attributable trials and rejects. Do not count each cycle of an existing reusable core as new supply.

- Selected flow: Paperboard winding core supplied by the mill
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_winding_core`
- Sources: `sonoco-paperboard-mill-core`; `fefco-reel-finishing-2017`

###### Customer-owned paperboard winding core received (`customer_paperboard_winding_core_in`)

Record an actual customer-supplied core only as a physical custody receipt. Use net core mass, track title, and keep it out of the mill's purchased core supply. Link prior core production in the customer's model only when warranted and once.

- Selected flow: Customer-owned paperboard winding core received
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_winding_core`
- Sources: `sonoco-paperboard-mill-core`; `fefco-reel-finishing-2017`

#### Outputs

##### Product flows

###### Toll manufacture service for uncoated unbleached kraftliner reels (`completed_papermaking_service`)

Set the single quantitative reference from net accepted paper at the documented handoff and actual moisture.

- Selected flow: Toll manufacture service for uncoated unbleached kraftliner reels
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-papermaking-services-2025`

###### Uncoated unbleached kraftliner reel (`accepted_kraftliner_transfer`)

Record the accepted paper mass and reel identity separately as a customer-owned custody transfer. Match the same records and moisture basis to the service. The transfer carries no second service or co-product credit.

- Selected flow: Uncoated unbleached kraftliner reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fefco-lci-2024-boundaries`

###### Paperboard winding core handed over inside an accepted reel (`paperboard_winding_core_with_reel`)

Record the net mass of identified cores actually crossing the gate within accepted reels. Match each core to the accepted reel and record who owns and supplies it. Keep core mass out of the accepted paper mass and any paper-only material balance. A carrier transfer is not an additional service or a co-product credit.

- Selected flow: Paperboard winding core handed over inside an accepted reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_winding_core`
- Sources: `fefco-reel-finishing-2017`

###### Paperboard winding core separately returned to the owner (`returned_paperboard_winding_core`)

Use only for an actual separate return of an unused or reusable core, with net mass, owner, condition and return receipt. Exclude cores on accepted reels and internal transfers or reusable stock awaiting the next run.

- Selected flow: Paperboard winding core separately returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_winding_core`
- Sources: `fefco-reel-finishing-2017`

##### Waste flows

###### Discarded paperboard winding core (`discarded_paperboard_winding_core`)

Record separately identified rejected or retired paperboard cores and separately collected core trim actually sent to a documented waste destination. Weigh core material only. If attached paper cannot be separated or reliably quantified, identify and weigh the actual combined waste separately and do not report it again as exported broke or core waste.

- Selected flow: Discarded paperboard winding core
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `record_winding_core`
- Sources: `fefco-reel-finishing-2017`

###### Off-grade kraftliner paper for recycling (`exported_paper_broke`)

Record wound rejects or trim only when actually shipped as one segregated kraftliner waste to a documented recycling destination. Track internally returned broke by lot and solids separately. Material disposed by a different route needs a distinct evidenced exchange.

- Selected flow: Off-grade kraftliner paper for recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-pulp-paper-bref-2015`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `assign_shared_mill_loads` | lots, grades and utilities | Assign direct readings and identified batch events first. Subdivide shared uses where practical. Attribute residual load with a measured physical driver for that use, such as metered machine load and occupied time for drives, service-connected steam flow or validated drying duty for steam, and measured branch water or discharges for water and treatment. Reconcile each allocation to shared means of supply, declare assumptions and coverage, and test sensitive splits. Fee revenue does not measure energy, fibre or water demand. | `jrc-pulp-paper-bref-2015`; `fefco-lci-2024-boundaries`; `eu-pef-method-2021` |
| `exclude_internal_transfers` | losses, recirculation and rework | Reconcile broke generation, carryover, reuse and disposal in the job ledger. Keep the energy, water and labour-associated material inputs of attributable reprocessing in the service boundary. Internal white-water or broke reuse has no substitution credit or second input or waste entry at the gate. Open lots, downgraded reels and rejects are excluded from completed-service quantity and retain their assigned burdens or disposition. | `jrc-pulp-paper-bref-2015`; `eu-pef-method-2021` |
| `record_outbound_responsibility` | reel transfer, residuals and any co-product | Retain customer pulp and paper in a custody account and link material production separately in the customer model. Record residual receivers and paying or responsible party. If off-grade output is actually a distinct marketed co-product, document its quantity, title, independent function and handling under an explicit allocation rule before extending this dataset. Apply recycling or treatment modelling once under the applicable study method. | `unsd-cpc3-papermaking-services-2025`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collect linked site records before constructing a native inventory. The ledgers establish evidence for the service, while each native exchange requires separate identity and unit verification.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_pulp_stock` | `pulp_intake` | Pulp and custody ledger | Receipt, issue, return and stock register | contract, title, bale and batch ID, grade, supplier, gross and tare, solids tests, issue, returns, opening and closing stocks | Match accepted weigh tickets to inventory movements and lot dry-matter evidence | kg and kg dry/kg wet | Per receipt, issue, return and stock cut | Opening through closing the matched cohort | Bale store and boundary between receiving and stock preparation | Reconcile receipts, returns and net stock changes for the cohort | Weigh checks, traceable sampling and release or return slips |
| `record_stock_and_broke` | `paper_machine` | Machine and internal circulation ledger | Mill production and batch log | machine, run interval, grade, furnish, additive quantities and solids, broke generated, reused, stored or exported, white-water loop and associated auxiliary loads | Match run historian, batches, dosing and stock or mass records and retain any transfers across cohort cuts | kg, solids fraction, m3, machine hours | Per run and stock cut | Same lot or campaign, including startup, cleanup and interruptions | Wet end, paper machine, broke tank and winding trims | Assign once to the documented cohort and cancel internal turnover from gate totals | Run histories, balances, meter and sampling checks |
| `record_utilities` | `mill_services` | Electricity, water, steam and condensate | Meter logs, supplier and work records | meter point, units, timestamps, electricity, water source and volume, steam inlet mass and state, condensate return mass and state, shared operating events | Match meters and supplier records, exclude overlapping readings, and apply documented physical attribution to shared use | kWh, m3, kg and MJ where converted | By meter interval and billing reconciliation | Same campaign plus attributable setup, cleanup and outage portions | Covered line and assigned shared services at this mill | Reconcile allocated totals to parent meters and supply invoices on the same measurement basis | Calibration, meter hierarchy, steam and condensate documentation |
| `record_effluent_residues` | `mill_services` | Wastewater, dryer moisture and solid residues | Discharge, sampling and disposition records | outlet, receiver, discharge volume, sample time, concentration and basis, residue type and weight, solids fraction, applicable evaporation estimate, destination | Sample relevant stream and flow on a matched basis and reconcile waste weight tickets, applicable site treatment and outbound records | m3, concentration, kg and solids fraction | By discharge interval and waste movement | Same campaign and associated treatment interval | Actual sewer or direct outlet and identified solid residue receiver | Attribute loads by measured flow and representative concentration and sum separated residue amounts once | Sample coverage, calibration, waste tickets and receiving evidence |
| `record_winding_core` | `reel_release` | Paperboard winding core receipts and destinations | Purchase, issue, stock and custody ledger | Core material, grade, ID or lot, supplier and owner, confirmed net mass or verified piece mass, receipts, usable returns to stock, opening and closing new and reusable stock, attached reel ID, separate owner return, discarded quantities and receiver | Match supplier and custody records to individually weighed cores or verified piece masses by identical type. Trace each physical core at the first gate crossing or observed disposal. Verify material composition and separate paper from any waste core mass. | kg and item | Per receipt, issue, handoff, discard and stock cut | Same winding and accepted release cohort, with retained stock and open lots carried forward | Winding line and actual handoff or waste interface | per 1 kg reference flow | Supplier or custody evidence, stock counts, verified tare, reel handoff and waste receipts |
| `record_reel_acceptance` | `reel_release` | Accepted reel mass and contract completion | Reel weighing, inspection and handoff records | reel ID, lot, grade, gross mass, tare by item, width, winding condition, grammage and conditioning, strength and defect result, wet-basis moisture, acceptance and handoff time, receiver | Weigh accepted reels and match moisture and performance sampling to identified reels or representative lot. Retain failed trials, holds and replacements separately. | kg, g/m2 and kg water/kg wet | Per accepted reel with representative lot sampling | Only the closed cohort and actual handoff interval | Agreed plant gate after specified reeling and winding | Sum net mass of unique accepted and handed-over reels for the same contract and grade | Calibration, test records and signed acceptance and handoff |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `sum_accepted_reel_mass` | `completed_papermaking_service` | Sum accepted reel scale weights less all documented tare at handoff for the matched cohort. This sum of actual net handoff kilograms is the positive service denominator. Keep repeat acceptance records for a reel auditably linked and count the final valid handoff once. | `record_reel_acceptance` | Cohort net handoff mass in kg | `iso-287-2017`; `eu-pef-method-2021` |
| `normalize_service` | all inventory rows | Divide each attributable cohort exchange total by the cohort net handoff mass in kg. Aggregate like cohorts by the ratio of summed exchange to summed accepted mass, with the same grade, measurement basis and scope. Preserve attributable inputs, rework and losses for fulfilled lots in the numerator and explain burdens of cancelled and open jobs separately. | Net handoff mass and matched exchange totals | Exchange per 1 kg reference flow | `eu-pef-method-2021` |
| `reconcile_winding_core` | Paperboard winding core supply, custody and waste | Reconcile opening stock plus receipts to closing stock plus unique attached handoffs, separate owner returns, documented waste and other verified exits on the same mass basis, by material and ownership. Assign mill-procured fresh core issues to the matched cohort after deducting usable returns to stock. Carry new core issues on open work to its eventual release cohort and count the original issue once. Customer receipts are custody only. Cancel internal moves and reuse cycles. Keep the signed unexplained difference visible. Match core tare to reel records without placing core mass in the accepted paper denominator or paper-only water or dry solids balance. | `record_winding_core`; `record_reel_acceptance` | Attributable mass for each core exchange and separate stock difference | `fefco-reel-finishing-2017`; `sonoco-paperboard-mill-core` |
| `reconcile_dry_solids` | material and stock balance | For each stream multiply its wet net mass by one minus its measured wet-basis water fraction, or multiply by its documented dry-matter fraction. Sum dry inputs and opening stocks, then subtract dry outputs and closing stocks. Include accepted paper, unused pulp returns, exported residue solids and traceable solids borne by effluent. Use disjoint solids measurements and cancel recirculated broke and white-water solids. Exclude the nominal service output from the physical balance. Calculate dry-solids consumption as dry inputs plus opening dry stock, less closing dry stock and returned unused dry pulp. Divide accepted paper dry solids by that amount only if it is positive. Keep the signed unexplained residual and test against a site-specific tolerance supported by uncertainty. | `record_pulp_stock`, `record_stock_and_broke`, `record_reel_acceptance`, `record_effluent_residues` | Dry solids yield and signed residual | `iso-287-2017`; `iso-638-1-2022`; `jrc-pulp-paper-bref-2015` |
| `reconcile_water` | water ledger | For the same period convert volumes to mass on a documented density basis when needed. Record water in pulp, additives, externally supplied water, delivered steam and opening stock. Subtract water in accepted paper, returns, residues, condensate exports, wastewater, supported evaporation and closing stocks. Reconcile recirculation internally and count each release once. Report the signed residual and investigate unexplained difference separately from dry solids. | `record_pulp_stock`, `record_stock_and_broke`, `record_utilities`, `record_reel_acceptance`, `record_effluent_residues` | Water residual and steam and condensate reconciliation | `jrc-pulp-paper-bref-2015`; `iso-287-2017` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_matched_cohort` | Material, acceptance and utilities | Tie the contract, furnish, production log and unique released reels to common stock cuts and meter intervals. Disclose the portion of utility load outside direct measurement and how delayed releases, open lots, rejected runs and held stock are represented. | Contract and handoff records, metering map and attributable run histories |
| `quality_site_quantities` | Moisture, balance, uncertainty and ranges | Retain sampling, calibration and reconciliation records. Distinguish measurements, derivations and estimates. The public sources give process and boundary evidence. Derive all potentially representative ranges and signed balance tolerances from matched site records with a stated uncertainty basis. | Sample population, analytical basis, uncertainty assessment and measured lot history |
| `quality_providers` | Flow links and residual routes | Verify native type, unit and amount basis for each actual exchange, and the treatment receiver, destination and responsibility. Record scope-supported absence when using zero and flag material unmeasured or unverified exchanges as gaps. | Native records, provider evidence and residual manifests |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_title_and_gate` | applicability and reference | Require a fee, retained customer title, one eligible pulp and paper grade route, documented mill acceptance and physical reel handoff. Verify a single completed-service reference and positive net accepted kg excluding tare, rejects and pending stock, with a measured moisture basis. | `unsd-cpc3-papermaking-services-2025`; `iso-287-2017` |
| `validate_matching_and_balance` | quantities, rework and stocks | Check that accepted releases, material stocks and attributable exchange records refer to the same cohort. Confirm wet-basis fractions, dry solids, exclusion of credits for internal broke, and separate tests for dry-solids and water closure. Investigate signed residuals beyond the evidence-based tolerance. Report significant unresolved balances as incomplete. | `jrc-pulp-paper-bref-2015`; `iso-638-1-2022`; `eu-pef-method-2021` |
| `validate_meters_and_residues` | utilities, wastes and releases | Reconcile meter hierarchy and allocated totals and verify supply and return conventions for steam. Verify separate custody or disposal for off-grade reels and residue and actual destination and compartment for wastewater and direct releases. Prevent overlap of wastewater transfer and elementary emissions within the same accounting responsibility. | `jrc-pulp-paper-bref-2015`; `eu-pef-method-2021` |
| `validate_winding_core` | Paperboard winding cores and accepted paper | Compare matched types, stock and owner records with reel tares, first external handoffs and receiver receipts. Check that the same core is not counted again as fresh supply, separate return, or waste. Confirm separate core mass and paper denominator, and flag any unresolved material or disposal route. | `fefco-reel-finishing-2017`; `sonoco-paperboard-mill-core` |
| `validate_model_linkage` | customer and mill model linkage | Require verified native identities and units for service, physical materials and supported exchanges, and declare outstanding gaps. Count service and customer pulp production once each in a combined product model, and track which model owns each applicable residual treatment. | `unsd-cpc3-papermaking-services-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Mill-specific unit process for toll manufacture of the specified uncoated unbleached kraftliner grade through accepted reel handoff |
| downstream_use | Add the service once to the customer material model on the matching net as-handoff paper mass and moisture basis, with externally manufactured pulp linked separately |
| allowed_use | Model the declared service and accepted grade for compatible ownership, mill route, handoff, and data coverage |
| excluded_use | Complete pulp-to-paper product footprint, generic kraftliner averages, corrugated board or box inventory, different moisture basis without documented conversion, and comparison without demonstrated equivalence |
| required_metadata | Contract scope and title, grade and furnish, plant and line, accepted lots and performance evidence, weights and tare, release moisture, utility and treatment providers, shared-load method and dates |
| required_quality_disclosure | Cohort and allocation coverage, metered and estimated amounts, sampling conditions, dry yield and both balance residuals, uncertainties and unresolved exchanges |
| update_trigger | Change to ownership, fibre or grade, coating or other finishing, mill route, steam or water source, acceptance and handoff basis, or residual treatment |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-papermaking-services-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 477, Division 88 and subclass 88321 and 88322](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Fee and customer title requirements and distinction between papermaking and corrugating services |
| jrc-pulp-paper-bref-2015 | official_guidance | [European Commission JRC, Production of Pulp, Paper and Board BREF, JRC95678, Chapter 7, §§ 7.1.1–7.1.4, 7.1.8, 7.1.10–7.1.11, and 7.2](https://publications.jrc.ec.europa.eu/repository/handle/JRC95678) | Non-integrated paper manufacture, machine and broke loops, water, electricity and steam, effluent and residues |
| fefco-lci-2024-boundaries | dataset | [FEFCO and Containerboard Europe, European Database for Corrugated Board Life Cycle Studies, 2024 data, Boundaries and declared unit, Figs. 9–10](https://www.fefco.org/lca/methodology-questions/boundaries) | Base paper before corrugating, air-dry declared unit, limits of boundary comparison, mill inputs and causal attribution |
| fefco-reel-finishing-2017 | extension_guidance | [FEFCO and Cepi ContainerBoard, Reel Identification and Finishing Guidelines, December 2017, §§3–4](https://www.fefco.org/sites/default/files/documents/GuidelinesReelIdentificationFinishing%282017%29.pdf#page=10) | Winding cores are separable from paper for identification, dimensions and use. Actual material, mass, ownership and fates are taken from site evidence. |
| sonoco-paperboard-mill-core | extension_guidance | [Sonoco Europe, M-Core paper mill cores](https://sonocoeurope.com/industrial-solutions/paper-tubes-and-cores/paper-mill-cores/m-core/) | Manufacturer evidence of paperboard cores used in paper mill winders. Establishes no lot-specific quantity or reuse. |
| fefco-lci-definitions | extension_guidance | [FEFCO, European Database for Corrugated Board Life Cycle Studies, Definitions](https://www.fefco.org/lca/definitions) | Distinguishes the net saleable basis including core plugs from the paper-only handoff basis |
| iso-287-2017 | standard | [ISO 287:2017, Paper and board — Determination of moisture content of a lot](https://www.iso.org/standard/69063.html) | Paper lot moisture measurement and applicability limits |
| iso-638-1-2022 | standard | [ISO 638-1:2022, Paper, board, pulps and cellulosic nanomaterials — Determination of dry matter content — Materials in solid form](https://www.iso.org/standard/83614.html) | Dry-matter testing of representative solid pulp specimens, distinct from saleable mass of a pulp lot |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2.1–3.2.2 and 4.5–4.6](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32021H2279) | Functional unit, gate and physical allocation, primary data records and quality |
