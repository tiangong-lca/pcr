---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.meat-processing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract cut-and-wrap service for chilled beef

## 1. Scope and Applicability

Use this PCR for a fixed plant that charges a processing fee to turn already prepared, chilled beef carcass sides into a declared assortment of wrapped raw chilled cuts, for return to the same customer. The customer owns the sides and resulting cuts throughout. Match the paid order, ownership and custody records, incoming side identifiers, cut specification, and first qualified plant release. Division 88 and subclass 88110 of CPC 3.0 establish the fee and ownership test. U.S. federal and state custom-preparation examples substantiate the distinction between owner-return processing, slaughter, and processing goods for sale. Record the facility's applicable pathway and the provenance and eligibility evidence for the received sides. Eligibility varies by jurisdiction and input provenance.

The service begins at accepted custody of prepared chilled sides and ends at the first documented conforming release for the owner at the plant gate. Exclude cattle raising, slaughter, dressing, and initial carcass chilling, even where contracted with the same provider. Exclude stand-alone packing of already finished cuts, own-account meat production, ground or formulated products, freezing as a production or release route, cooking, curing, smoking, and post-release storage, freight, retail, preparation and use.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.meat-processing-services |
| classification_refs | CPC 3.0 subclass 88110, Meat processing services, narrower route under Division 88 |
| covered_products | Fee-based plant cut-and-wrap processing of prepared chilled beef carcass sides owned by the customer |
| excluded_products | Separate slaughter or carcass preparation, stand-alone packaging, own-account meat goods, other species, ground or formulated products, frozen and further-transformed products, and post-release services |
| representative_product | Contract cut-and-wrap service for chilled beef, measured by accepted net cut mass |
| production_route | Accept and identify chilled sides, stage under documented chilling, cut and trim to order, wrap, verify and release for owner return, and account for attributable cleanup and residuals |
| market_state | Declared raw chilled cuts in identified wraps at first plant release under continued customer ownership and a separately identifiable processing fee |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted plant cut-and-wrap service for customer-owned prepared chilled beef carcass sides |
| How much | Service for 1 kg of accepted net cuts at first plant release in the declared raw chilled state |
| How well | The accepted release meets the contract's cut assortment and bone-in or boneless specification, identification, wrapping integrity and documented site release criteria |
| How long or cycle | One matched plant, line, specification and reporting cohort from accepted receipt through first qualified release, with attributable staging, deviations, rework, cleanup and residual closeout recorded |
| reference_flow_link | `chilled_beef_cut_wrap_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract cut-and-wrap service for chilled beef |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer title continuity and fee; site and line and cohort period; input lot and prepared chilled side provenance; intake and release gate evidence; cut assortment with bone-in or boneless specification; raw chilled state and observed product and room conditions; wrap specification and supplied-by party; scale and tare method; accepted release identifier and disposition; utility and residual responsibility |

The quantitative reference is the service. The cut mass establishes its magnitude. Record the same customer's returned cut mass as a distinct physical transfer without a second quantitative reference or credit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_net_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a calibrated scale at the declared raw chilled release state. Weigh net cuts directly or deduct measured tare for the matching wrap, label and carrier configuration from measured gross mass. Include bone integral to an accepted bone-in cut. Exclude separately removed bone, fat and trim, held or rejected items, samples withheld from the agreed assortment, and free purge excluded by the declared weighing method. Record the actual weighing point, state and uncertainty. |
| `release_uniqueness` | accepted packages | Mass | kg | Count each separately identified package or weighed release sublot once at its first qualified release that remains valid after disposition closeout. Re-packed or reworked units contribute only the final accepted net mass and only once. Gross mass, package count, input-side mass, invoiced weight and nominal cut yield cannot replace measured accepted net mass. |
| `matched_reference_basis` | all inventory rows | Mass | kg | Divide attributable cohort exchange totals by the strictly positive accepted net cut mass in the same cohort. Keep each numerator in its native unit unless a documented conversion is needed. Retain loads from failed orders and zero-output runs for attribution or explicit gap reporting. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified, already prepared and chilled beef carcass sides accepted at the fixed plant's custody gate with owner, origin, net mass and documented state |
| starting_condition_role | Opening condition and physical customer-material custody transfer to the provider |
| product_classification_scope | Paid processing of another unit's physical inputs with its ownership retained through release of the resulting cuts |
| recursive_input_rule | Tag customer materials and their physical return separately from the provider's service. Transfers between staging, cutting, wrapping and authorized rework remain internal. Avoid recursive linkage from the service output back to itself. |
| upstream_dataset_requirement | Link attributable provider supplies, utilities and documented residue treatment to the service. Retain incoming carcass and owner-supplied wrap quantities for linkage once in the separate customer goods model. |
| disclosure | State the site and evidence for its regulatory pathway, custody and release events, contract title and supply terms, observed chilled states, utilities, residual destinations and location of customer-material burdens. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_title_gate` | service eligibility | Verify customer title to the received sides and resulting cuts and a fee for physical conversion. Require a linked source record showing that prepared sides arrive chilled and a documented first qualified plant release for that owner. Apply only the site's documented acceptance and release pathway. An upstream slaughter invoice or a stand-alone packing order does not establish this processing scope. | `unsd-cpc-3-2025`, `usda-custom-preparation`, `mda-custom-processing`, `cdfa-cut-and-wrap` |
| `boundary_plant` | included operations | Include attributable intake, chilled staging and room load, cutting and trimming, wrapping, release checks, rework, equipment and workspace cleanup, and residual management. Include attributable startup, downtime and failed runs on the same cohort. Record observed product and room temperatures, units, observation locations and times, declared chilled status and evidence of exceptions at intake and release. Isolate nonconforming or different-state lots. Obtain site criteria from the release documentation. | `ec-jrc-fdm-bref-2019`, `epa-meat-effluent-2004` |
| `boundary_burdens` | upstream and downstream | Keep cattle production, slaughter, dressing, initial chilling, transport to the plant, and customer-owned upstream carcass burdens in the owner-side goods system. Include actual provider-purchased wrap, auxiliary supplies, attributable utilities and documented treatment of service-generated waste. Document responsibility for owner-supplied wrap, and link it once in the owner-side model. Keep subsequent freight, storage, retail, use and the end of life of accepted wrapping outside the service. | `unsd-cpc-3-2025`, `epa-meat-effluent-2004` |
| `boundary_destinations` | residuals and emissions | Verify each residual's mass and actual status and destination using owner-return records, receiver tickets or treatment records. Distinguish internal transfers, waste consignments, sewer transfer and measured direct environmental releases. When wash-water branches combine, retain the branch records and account for the final outlet or treatment once. Assign elementary emissions only to documented substance, compartment and release route. | `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `cut_wrap_release` | Prepared-side intake, chilled staging, cutting, wrapping and release | `required` | Eligible orders at the declared fixed plant through first qualified release | Customer-material custody and transformation, chilled utility, and delivery of the service | 1 kg reference flow |
| `cleanup_and_effluent` | Attributable cleanup and wash-water routing | `required` | Include cleanup work attributable to the matched cohort, with supplies and outlets conditional on actual site records | Cleaning resources, solid capture, and documented water fate | 1 kg reference flow |

Each card specifies one exchange. For a documented alternative or additional wrap material, utility, cleaning supply, refrigerant, residual or pollutant, record a separate atomic row with its actual identity, unit, and evidence. Treat an unobserved amount as missing; use zero or inapplicable only when records establish absence. A row described as return and a row described as waste are distinct fates for separate portions. In-plant movements use the lot ledger and are excluded from external exchange totals.

### Process: Prepared-side intake, chilled staging, cutting, wrapping and release (`cut_wrap_release`)

#### Inputs

##### Product flows

###### Prepared chilled beef carcass side (`chilled_beef_side_receipt`)

Record accepted net input mass for an identifiable owner's side with custody, provenance and observed chilled state.

- Selected flow: Prepared chilled beef carcass side
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `usda-custom-preparation`, `cdfa-cut-and-wrap`

###### Polyethylene meat wrapping film (`wrapping_film_input`)

If used, record the attributable issue by weight or measured component mass and count. Record supplier responsibility and separate alternative wrap materials.

- Selected flow: Polyethylene meat wrapping film
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-fdm-bref-2019`

###### Pressure-sensitive paper label (`paper_label_input`)

If used, measure label issue by weight or measured unit mass and count. Keep separately handled carrier liner out of the label mass.

- Selected flow: Pressure-sensitive paper label
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-fdm-bref-2019`

###### Low-voltage electricity for cutting and wrapping (`cut_wrap_electricity`)

Use dedicated or reconciled metering for cutting, wrapping and release equipment. Exclude refrigeration and cleanup loads already assigned elsewhere.

- Selected flow: Low-voltage electricity for cutting and wrapping
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-fdm-bref-2019`

###### Low-voltage electricity for refrigerated staging (`refrigeration_electricity`)

For on-site refrigeration, measure or reconcile relevant circuit electricity, including attributable idle and defrost. Match circuit, time, occupancy and observed state.

- Selected flow: Low-voltage electricity for refrigerated staging
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-fdm-bref-2019`

###### Externally delivered refrigeration energy (`purchased_cooling`)

Include only documented metered external cooling. Exclude the supplying plant's electricity, refrigerant makeup and refrigerant releases for the same cooling when the supplier data already include those stages. Record absent stage coverage separately and require matched evidence before adding an exchange.

- Selected flow: Externally delivered refrigeration energy
- Flow property / unit: Energy / MJ
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-fdm-bref-2019`

###### Anhydrous ammonia supplied as refrigeration makeup (`refrigeration_ammonia_makeup`)

Use only for verified new anhydrous ammonia, R717, added to a documented on-site cooling circuit serving eligible chilled staging. Link to production and delivery of the verified grade, accounting for those stages once. Reused recovered charge and a stock purchase held for later use do not constitute makeup. Distinguish actual added ammonia from air release, recovery and transfer.

- Selected flow: Anhydrous ammonia refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributable net kg of new anhydrous ammonia actually charged, divided by the matched accepted net cut mass in kg.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-fdm-bat-2019`

#### Outputs

##### Product flows

###### Contract cut-and-wrap service for chilled beef (`chilled_beef_cut_wrap_service`)

The sole quantitative reference is the contracted service for 1 kg of accepted net cuts at first qualified plant release.

- Selected flow: Contract cut-and-wrap service for chilled beef
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-2025`, `usda-custom-preparation`, `cdfa-cut-and-wrap`

###### Released raw chilled beef cut (`accepted_beef_cut_return`)

Record the lot-identified physical meat released for the same owner at its accepted net mass. Preserve the cut mix and bone-in or boneless status as cohort properties and record wrap separately in the packaging ledger.

- Selected flow: Released raw chilled beef cut
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `usda-custom-preparation`, `cdfa-cut-and-wrap`

###### Separated beef bone returned to owner (`returned_beef_bone`)

Record separate net bone only where an owner receipt confirms its actual return. Keep bone integral to accepted cuts in the cut mass.

- Selected flow: Separated beef bone returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-custom-preparation`, `ec-jrc-fdm-bref-2019`

###### Separated beef fat returned to owner (`returned_beef_fat`)

Record separately weighed fat where owner receipt confirms return and status.

- Selected flow: Separated beef fat returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-custom-preparation`, `ec-jrc-fdm-bref-2019`

###### Separated beef trim returned to owner (`returned_beef_trim`)

Record separately weighed trim outside the contracted cut assortment where owner receipt confirms its return.

- Selected flow: Separated beef trim returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-custom-preparation`, `ec-jrc-fdm-bref-2019`

###### Customer-returned unprocessed chilled beef side (`refused_side_return`)

For a side accepted into plant custody and later returned unprocessed, record its net mass and return evidence separately from accepted cuts.

- Selected flow: Customer-returned unprocessed chilled beef side
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-custom-preparation`, `cdfa-cut-and-wrap`

##### Waste flows

###### Discarded separated beef bone (`discarded_beef_bone`)

Weigh bone consigned as waste and verify the receiver and treatment. Exclude bone in accepted cuts or returned to the owner.

- Selected flow: Discarded separated beef bone
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

###### Discarded separated beef fat (`discarded_beef_fat`)

Weigh the separate fat waste and link receiver and treatment. Exclude returned fat and the fat already represented in another waste flow.

- Selected flow: Discarded separated beef fat
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

###### Discarded separated beef trim (`discarded_beef_trim`)

Use net consigned trim mass when it goes to documented waste handling. Exclude returned trim and solids already represented in another stream.

- Selected flow: Discarded separated beef trim
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

###### Discarded nonconforming beef cut (`discarded_rejected_cut`)

Record rejected cuts only when a waste disposition is documented. Exclude internally reworked units and record any discarded wrap separately.

- Selected flow: Discarded nonconforming beef cut
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

###### Discarded polyethylene meat wrapping film (`discarded_wrapping_film`)

If separately discarded, record its actual waste mass and receiver. Account for each combined packaging waste transfer only once.

- Selected flow: Discarded polyethylene meat wrapping film
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-fdm-bref-2019`

##### Elementary flows

###### Ammonia released to air from refrigeration (`refrigeration_ammonia_release`)

Include only verified ammonia released from the documented circuit to air. A new charge or unmatched balance alone does not prove air loss. Use `reconcile_ammonia` and disclose measured or evidenced fate, including recovery and any purchased cooling coverage. Record distinct verified refrigerant species separately.

- Selected flow: Ammonia released to air from refrigeration
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-fdm-bref-2019`

### Process: Attributable cleanup and wash-water routing (`cleanup_and_effluent`)

#### Inputs

##### Product flows

###### Municipal water supplied for plant cleanup (`cleanup_supply_water`)

Meter or reconcile mains water attributable to the cohort cleanup. Count fresh supply once, exclude internal recirculation, and identify other sources separately.

- Selected flow: Municipal water supplied for plant cleanup
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

###### Aqueous sodium hydroxide cleaning solution (`cleanup_alkaline_solution`)

If used, record issue of the actual solution and retain formulation and concentration evidence where active mass and formulated mass are distinguished. Record alternative supplies separately.

- Selected flow: Aqueous sodium hydroxide cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

###### Low-voltage electricity for plant cleanup (`cleanup_electricity`)

Record separately measured or site-reconciled electricity for attributable cleanup. Reconcile line and refrigeration meter overlaps and add actual external heat or fuel separately when present.

- Selected flow: Low-voltage electricity for plant cleanup
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Beef solids captured from wash-water (`captured_beef_solids`)

Where captured separately on site, measure wet solids and document their destination. Exclude source-segregated trim and the final wastewater transfer from this row.

- Selected flow: Beef solids captured from wash-water
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

###### Meat cutting wash-water sent to treatment (`wash_water_to_treatment`)

Record the volume transferred to the documented sewer or treatment receiver. Reconcile combined branches to the final outlet. Keep any on-site treatment transfer internal and represent verified direct environmental releases separately.

- Selected flow: Meat cutting wash-water sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted net cut mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-meat-effluent-2004`, `ec-jrc-fdm-bref-2019`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | job and stage attribution | Subdivide with order measurements, activity logs and submeters first. Match cutting, wrapping and cleaning to measured job use or causal occupied equipment time, and chilling to measured use or documented compartment occupancy, duration and actual operating load. Validate the proxy against the shared metered total, include attributable idle and cleanup loads, and reconcile all assigned shares without double counting. If the driver is unsupported, disclose the gap and sensitivity. | `ec-jrc-fdm-bref-2019` |
| `allocation_returns` | physical customer returns and residues | Distinguish finished cuts and retained wrap, accepted owner-returned separated material, and waste using actual custody and destination evidence. The owner's returned materials do not alone establish a co-function or earn a credit. If an independent co-function is documented, first subdivide, then justify the causal physical relationship for any remaining shared burden. Report any documented fallback separately with sensitivity. Assign verified waste treatment to the attributable service with no presumed recovery or substitution credit. | `unsd-cpc-3-2025`, `usda-custom-preparation`, `ec-jrc-fdm-bref-2019`, `epa-meat-effluent-2004` |
| `allocation_rework` | rejected, held or repeated work | Retain actual utility, wrap, cleanup and residual burdens for held, rejected or reworked units in their order or a justified compatible cohort. Track rework and release identity without duplicating physical input or service output. Unattributable failure loads remain a disclosed issue. | `ec-jrc-fdm-bref-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_custody_release` | `cut_wrap_release` | owner, side intake, wrapped cuts and release | matched order, weight and release ledger | fee and title evidence; provenance; side and package IDs; intake mass; gross and tare or direct net mass; cut mix; observed intake and release states; disposition; first release ID and time | Reconcile order and custody records to calibrated scale readings, measured tare and plant release decisions. Keep separately tagged bone-in specification, exclusions, and held and reworked lots. | kg | each receipt, weigh event and release | all matched jobs over a declared interval including opening and closing holds | named plant, line and owner lots | sum measured net accepted mass at first qualifying release | scale calibration, itemized release register and traceable custody evidence |
| `cp_wrap` | `cut_wrap_release` | packaging issues, retained wrap and wrap waste | component issue and consumption ledger | supply responsibility; material; component lot; issued, retained, unused returned and discarded mass; opening and closing stock; item mass and counts, where used | Match stores and line records to actual weighed issue or measured representative component tare and verified count. Reconcile separate wrap uses and discards. | kg | per order with stock reconciliation each reporting period | same matched cohort and stock interval | scoped line and wrapping stock point | sum each actual component quantity attributable to the cohort | supply records, scale or verified count and mass sample, and waste tickets |
| `cp_utilities` | `cut_wrap_release` | cut line, chilled room and purchased cooling | meter and activity log | equipment and meter IDs; readings; interval; occupied space and duration; room and product temperature, unit, location, time and chilled-state record; basis of measured load; outage and defrost; refrigerant identity and service reconciliation where applicable | Use dedicated metering where available. Match shared readings to logged causal activity and observed duty, reconcile to site totals and identify delivered cooling separately from on-site electricity. Check refrigeration service records for loss evidence. | kWh, MJ, kg, h | per shift or cooling interval and refrigerant event | same cohort from intake to release with attributable idle time | scoped line, room and actual chilled utility circuits | assign and sum by separate carrier and use on the cohort basis | meter calibration, interval coverage, duty log and reconciled energy and service records |
| `cp_refrigerant_balance` | `cut_wrap_release` | R717 charge, retained stock and measured or otherwise evidenced release | refrigerant purchase and stores records, charge/service logs, recovered charge disposition and signed provider coverage | actual refrigerant and supply grade, circuit ID, served loads, date and calibrated kg, opening and closing unused stock, new receipts and cylinder returns, new charge, reused recovered mass, circuit opening and closing charge, recovery and receipt, documented emission compartment | Reconcile stores separately from the installed circuit. Trace recovery to reuse, retained stock or verified external receipt and distinguish unallocated differences from confirmed atmospheric loss. Check cooling provider boundaries against each circuit and period. | kg refrigerant, MJ delivered cooling or other validated load basis | per service event and reporting period | matched cohort and all served loads in the reconciled period | actual on-site circuit and individually identified purchased cooling coverage | assign direct events first or apportion common events to independently evidenced served-load share | refrigerant safety data or equipment records, metered loads and weights, circuit and recovery ledger, site and supplier disclosure |
| `cp_residuals` | `cut_wrap_release` | separated bone, fat, trim, and nonaccepted cut disposition | residual and recovery ledger | lot; material; gross and tare; stock change; actual status; destination; receipt; separately observed purge | Weigh and reconcile each separate portion by material and destination, follow the downstream receiver record and match it to the plant loadout. Record separately measured purge with the basis used. | kg | each lot, return and waste transfer | same orders including open or closed residual stock over the reporting period | scoped line, residual staging and first recipient | sum net mass by actual material and fate once | tagged weights, owner-return receipt, receiver ticket or service invoice, and stock reconciliation |
| `cp_cleanup` | `cleanup_and_effluent` | wash-water, cleaning supplies, energy and outlet | cleanup log, supply record and outlet register | event and linked jobs; water and energy readings; formulation and amount issued; solution concentration as used for conversion; outlet and receiver; transfer volumes and any measured pollutant data | Reconcile dedicated readings or verified causal share to site meters and treatment records. Keep fresh supply, internal recirculation, captured solids, combined outflow and verified direct emissions distinct. | m3, kg, kWh, MJ | each cleanup and reconciled outlet period | matched production and attributable cleanup through closeout | line equipment, room, cleanup circuits and relevant outfalls | sum each actual input and final outlet once by identity and fate | utility records, cleaning log, treatment documentation and applicable monitoring |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_released_kg` | accepted service mass basis | For each unique eligible first release, use direct net cut mass or subtract measured matching gross-weight tare from gross weight. Sum all eligible net masses in kg over the cohort. A nonpositive sum cannot support normalization. Include only integral bone specified in accepted cuts, and apply the declared free-purge convention consistently. | cp_custody_release; gross and tare or direct net mass; unique release IDs and dispositions | accepted net cut mass in kg | `usda-custom-preparation`, `mda-custom-processing` |
| `service_intensity` | non-reference inventory rows | Assign each observed exchange total to the matched cohort before dividing by accepted net cut mass in kg. Exclude internal movements from external totals. Reconcile the direct and shared allocations to measured totals. Record any use of 1 kWh = 3.6 MJ and the basis of measurement; keep wrap quantity and site waste quantity distinct from cut mass. | net_released_kg; cp_wrap; cp_utilities; cp_residuals; cp_cleanup | attributable exchange quantity per 1 kg reference flow | `ec-jrc-fdm-bref-2019`, `epa-meat-effluent-2004` |
| `reconcile_ammonia` | refrigeration_ammonia_makeup; refrigeration_ammonia_release | Reconcile opening unused stock plus receipts less closing unused stock and returns to new charge and any separately documented fate. Reconcile opening circuit charge plus new and reused charges to closing charge plus distinct recovered and released amounts. Report direct air loss when measured or when a closed balance and event evidence identify the receiving compartment. Keep unreconciled loss unknown and avoid counting measured and balance-derived releases for the same event. Allocate common circuit quantities using a validated share of total served cooling load, then divide each by accepted net cut kg. Exclude stages already represented for the same delivered cooling. | cp_refrigerant_balance; cp_utilities; net_released_kg | kg new anhydrous ammonia and kg verified ammonia to air per accepted net cut kg, with gaps disclosed separately | `eu-fdm-bat-2019`, `ec-jrc-fdm-bref-2019` |
| `side_reconciliation` | beef material ledger | Compare net input plus opening beef stock with accepted cut mass, separate transfers and wastes, closing stock, and independently observed purge or other losses. Remove internal rework movements and do not assign the difference to any output. Investigate differences against a documented uncertainty tolerance reflecting scales, tare and observed chilled conditions. | cp_custody_release; cp_residuals; measured stock changes and losses | reconciliation difference and unresolved disposition evidence | `usda-custom-preparation`, `epa-meat-effluent-2004` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_title_and_gate` | eligibility and denominator | Trace each release to its uniquely identified owner, signed or equivalent release, input provenance and contract specification. Record sufficient chronology and chilled state evidence for comparability, with identifiable held and reworked quantities. | matched fee order, custody and release records, condition observations and scale calibration |
| `dq_utility_extent` | site attribution | State the metering scope, period completeness, shared allocation driver and unreconciled utility load. Report measured and calculated portions separately, including missing or nonapplicable exchanges and supporting conditions. | meter map, duty and occupancy logs, supplier bill or relevant service log |
| `dq_mass_and_outlet` | physical balances and fates | Reconcile beef and wrapping ledgers separately. Verify each residual status and destination, and trace wash-water from observed branches to the final outlet without double counting. Investigate gaps and leave unresolved quantities or destinations explicitly unknown. | checked weight and tare records, dated recipient tickets, water and outlet records, reviewed uncertainty tolerance |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_service` | contract and boundary | Reject a service claim without evidence of the fee, unchanged customer title, eligible prepared chilled beef intake, and first plant release of the agreed raw chilled cut assortment. Reject stand-alone packing, own-account goods and jobs that combine external stages without a documented separation of their inventories. | `unsd-cpc-3-2025`, `usda-custom-preparation`, `mda-custom-processing`, `cdfa-cut-and-wrap` |
| `validate_release_mass` | reference flow and calculated exchanges | Require one service reference with the accepted net kg basis, separate physical return, verified tare or direct net weight, unique releases and a positive denominator. Check that rejects and rework loads remain in scope and that no unqualified or repeat-release mass enters the denominator. | `usda-custom-preparation`, `mda-custom-processing` |
| `validate_fates_and_units` | inventory consistency | Check separate meat and wrap reconciliations, supporting meter or causal allocation evidence, unique external exchanges and dated treatment or recipient records. Flag missing load, material disposition or outfall evidence as incomplete. Reject conversion to a default yield, assumed disposal or recovery, or direct emissions inferred from wastewater transfer alone. | `ec-jrc-fdm-bref-2019`, `epa-meat-effluent-2004` |
| `validate_coverage` | result and disclosure | Identify each check performed, skipped or inconclusive and the supporting evidence. Disclose major inventory gaps and resulting limits on use as a representative dataset. A schema, balance or documentation check does not establish regulatory eligibility or satisfy the plant's release decision. | `usda-custom-preparation`, `cdfa-cut-and-wrap`, `epa-meat-effluent-2004` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate processing service for the documented plant, route and release cohort |
| downstream_use | Secondary dataset or background service input for a matching customer beef product model with verified applicability |
| allowed_use | Link actual service quantity on accepted net cut mass to the owner-side beef goods model with customer-material burdens included once and physical custody separate from the service |
| excluded_use | Stand-alone beef product footprint, slaughter or cattle production, stand-alone packaging, frozen or further-transformed products, post-release supply chain, and claims of regulatory eligibility or representative generic yield |
| required_metadata | Verified scope qualifiers, release and condition basis, cohort and site identifiers, supply responsibility, allocation basis, physical return and documented residual destinations |
| required_quality_disclosure | Coverage of release, scale and tare, meter and proxy evidence, discrepancy and inventory gaps, residue and wash-water routing, and limits of any secondary or background use. Source sector averages do not establish transferable site ranges. |
| update_trigger | Change in ownership or contractual scope, intake preparation or release state, cut mix or wrap, verified release criteria, utility or waste route, or material metering and allocation changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 473](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Division 88 and 88110, customer ownership of inputs and outputs and fee-based classification; the cut-and-wrap route is a subset. |
| usda-custom-preparation | standard | [9 CFR 303.1(a)(2) and (b)(3), Custom preparation and records](https://www.ecfr.gov/current/title-9/chapter-III/subchapter-A/part-303/section-303.1) | U.S. example distinguishing custom preparation of qualifying owner-delivered material and owner-use restrictions, with owner and quantity records. Eligibility depends on provenance and the applicable provision. |
| mda-custom-processing | official_guidance | [Minnesota Department of Agriculture, Custom Exempt Meat Processing, “What is Custom Exempt Processing?”](https://www.mda.state.mn.us/food-feed/custom-exempt-meat-processing) | Independent state program evidence for processing for the animal owner, separation from sale and the declared program context. |
| cdfa-cut-and-wrap | official_guidance | [California Department of Food and Agriculture, MPES FAQ, “Meat and Poultry Processing” and “Licensed Mobile Slaughter Operations and Registered Livestock Producers”](https://www.cdfa.ca.gov/ahfss/MPES/MPES_FAQ.html) | Independent evidence of separate cut-and-wrap facilities and owner-directed handoff under the cited California pathway. Jurisdiction-specific provisions apply. |
| ec-jrc-fdm-bref-2019 | official_guidance | [European Commission JRC, Food, Drink and Milk Industries BREF, JRC118627, 2019, §§ 10.2.1–10.2.2 and 10.3.1.1–10.3.1.5](https://publications.jrc.ec.europa.eu/repository/handle/JRC118627) | Technical context for cutting, trimming, refrigeration, cleaning, water, solid outputs and emissions. The installations and denominators are broader than this service. |
| eu-fdm-bat-2019 | official_guidance | [Commission Implementing Decision (EU) 2019/2031, Annex BAT 9](https://eur-lex.europa.eu/eli/dec_impl/2019/2031/oj/eng) | Identifies ammonia as a food-industry refrigeration option. Actual refrigerant grade and circuit as well as quantities require site evidence. |
| epa-meat-effluent-2004 | official_guidance | [U.S. EPA, Technical Development Document for Meat and Poultry Products Effluent Guidelines, 2004, §§ 4, 5 and 8](https://www.epa.gov/sites/default/files/2015-11/documents/meat-poultry-products_tdd_2004_0.pdf) | Independent technical evidence distinguishing plant-only cutting from slaughter and documenting cleanup water, solid residues, and treatment pathways. Plant figures and regulatory applicability depend on the facility and jurisdiction. |
