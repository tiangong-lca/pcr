---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-pharmaceutical-products
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Specialized pharmacy-store retail of original sealed acetaminophen caplet bottle-cartons

## 1. Scope and Applicability

This candidate methodology covers original complete cartons each containing one factory-sealed bottle of single-active acetaminophen immediate-release film-coated caplets of the declared labelled strength, ambient physical pharmacy-specialist final-consumer counter retail under the supported b_scope and class_scope rules. Brand/product registration/NDC, region/label revision, actual excipient/coating formulation, caplet count, full carton/bottle/seal/closure/BOM and actual manufacturing/release are g fields; no TYLENOL/NDC50580-937-15/225count/US-only gate. The actual labelled strength is a configuration parameter, not assumed assay, actual caplet mass or complete ingredient fraction; require actual lot release against declared applicable specification and source-specific complete original background. One intact carton/bottle original is one service, not caplet count; no loose dispensing, prescription/clinical work or cold chain. This retail method gives no clinical-use, safety or legal-conformity approval. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. Scope remains a narrower classification subset; field/source and independent scientific completion are explicit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-pharmaceutical-products |
| classification_refs | CPC 3.0 62273; narrower actual service scope |
| covered_products | original complete cartons each containing one factory-sealed bottle of single-active acetaminophen immediate-release film-coated caplets of the declared labelled strength, ambient physical pharmacy-specialist final-consumer counter retail; actual homogeneous g and physical specialist-counter route, no literal brand/model gate |
| excluded_products | Modified-release medicines; Other active/dosage-form or incompatible pack route; loose/repacked dispensing, cold chain, compounding/prescription/clinical services; internet/mail/delivery/wholesale/general-store |
| representative_product | US NDC 50580-937-15, one original carton containing one sealed bottle of 225 TYLENOL Extra Strength caplets, labelled acetaminophen 500 mg each; evidence example only, no universal product/quantity/LCI or actual site default |
| production_route | Store receiving from supplier; verified natural ambient holding; non-destructive seal/label/expiry inspection; in-store checkout and hand-carried on-site acceptance |
| market_state | Actual intact original carton and bottle/seal, full homogeneous configuration with final-valid acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | In-store retail service for one accepted sealed acetaminophen caplet bottle original carton |
| How much | One final-valid original-package retail service |
| How well | Actual full b_scope/b_ambient configuration, label-compatible history and valid acceptance, not medicine efficacy |
| How long or cycle | One prospective reporting pool plus complete original history and all late corrections |
| reference_flow_link | retail_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | In-store retail service for one accepted sealed acetaminophen caplet bottle original carton |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual branch and specialized assortment; physical in-store channel and final consumer; actual region and applicable registration/label revision/lot/expiry; actual caplet count per one original bottle-carton; declared labelled acetaminophen strength per caplet; actual original carton/bottle/seal/BOM; actual label storage criterion and continuous history; start/end gates and final-valid acceptance; prospective homogeneous pool and Q; original S/F/T/O and physical custody; actual source extents/native D and stage exclusions; returns/losses/revisions and unresolved evidence; configuration_ID; actual authorised regional product and label, immediate-release film-coated acetaminophen caplet strength, excipient/coating formulation, actual count in one sealed bottle and original carton; configuration_source_ID; configuration_BOM_revision |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | Number of items | Item(s) | 1 Item(s) denotes one final-valid complete original-carton service, not caplet count or active-ingredient mass; apply a_pool/c_goods. |
| m_count_mass | failed_original; medicine_carrier; opened_supplier_return |  |  | Do not use labelled active amount times actual caplet count as complete medicine/formulation/bottle/carrier kg; actual mass requires same-state calibrated measurement or matched original supplier source. |
| m_normalization | all inventory rows |  |  | All final cards report the same per-reference-flow basis; restore raw numerators under c_complete then divide by Q once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Store receiving from supplier of the actual complete original carton |
| starting_condition_role | Entry to incremental RETAIL; independent original W/I responsibility retained under c_goods |
| product_classification_scope | One narrower specialized-store pharmaceutical retail service within CPC 3.0 62273 |
| recursive_input_rule | Do not recurse a retail-service input into itself or count merchandise custody satellites as new manufacture; actual F original source input remains under c_goods |
| upstream_dataset_requirement | Matched complete original W, independent I, and all actual named source-native B/D with exact stage exclusions |
| disclosure | Actual pool/channel/configuration/gates; source/native extent and unresolved identities/fates; RETAIL versus separate GOODS |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | The category admits separately evidenced configurations of actual authorised regional product and label, immediate-release film-coated acetaminophen caplet strength, excipient/coating formulation, actual count in one sealed bottle and original carton. Brand, catalogue model, cultivar name, numerical size and pack count are traceability parameters, not exclusive eligibility gates. Keep the stated product class, retail channel, care/handling, facility and containment route constraints. Freeze configuration_ID=g and its actual complete BOM, original source/denominator and acceptance specification before collection; a changed configuration requires its own identity, source and quantity records. One reference service remains one final-valid complete original handover; internal parts, pills, sheets or pillowcases do not multiply service Q. Bind every concrete product/waste row to one actual g, physical state, flow identity and property/unit; do not bind a multi-configuration mixture to one exemplar UUID or reuse exemplar mass, composition, source vector, performance or emission factor. Additional real materials, carriers or resource routes require their own atomic cards and fixed methods before completeness; unknown is not zero. Reconcile stock, failures, returns and S/F/T/O separately per original and g. Within each homogeneous g use its attributed raw numerator and its own reconciled Q_g; any disclosed mixed-class summary combines only compatible raw exchange identities/properties/units after source ownership, then divides once by the total final-valid services, preserving each g and the mix. It does not establish equal product performance. Q_g=0 has no unit result; its actual attributable failed/idle burden must remain in the original responsibility pool and any applicable mixed total, not be dropped. The classification relation remains narrower; this candidate scope change does not establish accepted mapping, independent scientific approval or resolved flow identity. |  |
| b_scope | all inventory rows | Admit physical specialized pharmacy/store shelf selection and onsite checkout/customer handover to final consumers of original cartons containing one factory-sealed bottle of single-active acetaminophen immediate-release film-coated caplets of the declared labelled strength. Brand/NDC/region/caplet count vary only under actual g. Verify actual manufacturer/regional authorization/label revision and lot release/potency specification, full active/excipient/coating and carton/bottle/seal/closure BOM, actual net contents and supplier source scope, branch/specialized assortment/transaction/consumer purpose. Kenvue page/submitted label is a case specification only, not actual lot composition, stock, pack BOM, measured mass, legal conformity or acquired LCI. The labelled active amount is not measured full tablet mass/assay or an allocation factor; no225count default. Exclude other actives/forms, loose/repack/compound/open-demo, prescription/clinical/cold-chain, remote/mail/delivery/wholesale/general-store. Conditional exchanges need observed occurrence or complete absence evidence; unknown stays incomplete. Brand/model/code/region and nominal dimensions, capacity, mass or pack size are actual traceability/configuration parameters unless the physical class expressly fixes a construction or reference grouping. Manufacturer cases are not exclusive eligibility. Retain existing process-specific collection, allocation, QA, return/loss, source-stage de-duplication and complete service-vs-goods responsibility rules. | un-cpc; kenvue-caplets; kenvue-label |
| class_scope | all inventory rows | Reusable class: original complete cartons each containing one factory-sealed bottle of single-active acetaminophen immediate-release film-coated caplets of the declared labelled strength, ambient physical pharmacy-specialist final-consumer counter retail. Brand/product registration/NDC, region/label revision, actual excipient/coating formulation, caplet count, full carton/bottle/seal/closure/BOM and actual manufacturing/release are g fields; no TYLENOL/NDC50580-937-15/225count/US-only gate. The actual labelled strength is a configuration parameter, not assumed assay, actual caplet mass or complete ingredient fraction; require actual lot release against declared applicable specification and source-specific complete original background. One intact carton/bottle original is one service, not caplet count; no loose dispensing, prescription/clinical work or cold chain. This retail method gives no clinical-use, safety or legal-conformity approval. Define homogeneous configuration g before collection by manufacturer/site/region, actual recipe and species/material identity, manufacturing/preservation route, lot, original container/BOM/closure, nominal and measured net/gross fill, released storage/life and acceptance specification. Each admitted manufacturer, model or size supplies its own actual labels/release, BOM, measured quantities and original source/provider/stage version; case dimensions, masses, composition, density and upstream vectors are never defaults. Keep g and source versions separate with their own goods/background W/I, stock and S/F/T/O histories, waste state, freight and shared-support drivers; apply the existing fixed collection, allocation and calculation methods within each stratum. Aggregate only actual attributed totals divided by the matching final-valid service Q once, disclosing the mix; no mean specimen or repeated normalization. Unknown class evidence blocks applicability and missing quantity/identity remains explicitly incomplete, never zero. The commercial examples do not establish actual local lots, entire-leaf coverage or compliance limits. | un-cpc; kenvue-caplets; kenvue-label; ghg-product |
| b_gates | all inventory rows | RETAIL starts at store receiving from supplier and includes receiving, stock reservation, ambient holding, label/seal/expiry inspection, checkout, failed/reverse events and actual resulting treatment resources. W is the complete original manufacture and original primary carton/bottle/closure/inner seal/label/caplets at supplier dispatch, with independently evidenced original native extent and D_W. Independent inbound I covers dispatch-to-receiving transport/handling with its own activity and native D_I; exact W-contained I and separate I are exclusive. Successful S W/I is excluded from RETAIL and may be added once in a separately named GOODS system; failed F W/I remains an actual input here. Do not add contained original cartons/bottles again as new store packaging. | kenvue-label |
| b_ambient | retail_service; electricity; logger_life | This narrowly admitted route has no serving heating/cooling plant, purchased heat/cold, stationary combustion or refrigerant equipment in any direct/shared/leased/landlord/temporary/standby served zone throughout open/closed/idle/maintenance periods. Verify complete asset/lease/bill/isolation records; actual or unknown serving plant requires a separately authored matching route, not electricity-only camouflage. Independently verify continuous actual label-compatible storage: the manufacturer currently states 20–25 degC and intact carton/inner seal but warns website and actual package may differ. Record actual region/lot label, criterion and time basis, complete calibrated zone temperature history, qualified cadence, gaps, clock and excursion disposition. No averaging away excursions or assuming this range is a generic legal limit. Unknown condition history blocks qualifying acceptance. c_temperature fixes the actual qualification and conservative interval acceptance algorithm; response-qualified cadence is not a self-attestation. Unknown/failed qualification or an interval uncertainty bound overlapping a label threshold prevents qualifying acceptance, with no invented legal excursion duration. | kenvue-caplets; kenvue-label |
| b_support | all inventory rows | Include the named actual routine capital, lighting, local ICT/network/security, records/payment, cleaning, sanitary access and inspection/incident sources with the fixed methods below. Bounded complete services are admitted only after actual original contract/native D, executed and consumed nonprocessing scope and constituent/stage evidence are verified; no contract or complete provider is claimed to exist now. Unknown source or scope is incomplete, never zero. Actual incompatible additional exchanges require named atomic bilingual extensions before completeness; future collection may establish quantities/suppliers/recipients but cannot choose methodology. Exclude customer travel, commuting, meals and personal physiology. Prospectively separate incremental LCA-method research instruments can be excluded only while actual separate purpose/interval proof persists; later ordinary/mixed use enters existing asset histories without a new manufacture. |  |
| b_carrier | medicine_carrier; treat_medicine; partial_medicine; failed_original | A damaged/opened/expired/recalled returned original is not automatically waste or failed acceptance. Verify actual acceptance revocation, discard decision, holder and recipient. A physical contained contaminated solid carrier may include actual solid caplets/fragments and their actual original carton/bottle/closure/seal plus actual dry cleanup absorbent only with signed receiver admission of every constituent/state and a matching whole-carrier treatment boundary. Whole current carrier kg, original caplet formulation kg and original-package counts remain different quantities. Do not duplicate a carrier and contained acetaminophen as elementary release. This route excludes free liquid, washing of medicine, dispersal or actual external release until corresponding physically specific cards/methods are authored; missing fate is incomplete. Routine waste/return handling resources persist even with no final treatment or sale. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | Receiving, ambient holding and in-store checkout | required | Actual b_scope and b_ambient route | Actual source and ownership | per reference flow |
| packing | Transport carton and receipt-paper ownership | conditional | Actual additional admitted carton or receipt source | Actual source and ownership | per reference flow |
| capital | Named complete physical-object life-cycle provision | required | Actual source object present; proved absent object omitted, unknown incomplete | Actual source and ownership | per reference flow |
| support | Named network, digital and routine retail services | required | Actual source scopes proved under b_support; absent conditional service needs evidence | Actual source and ownership | per reference flow |
| residual | Actual returns, carriers and treatment resources | conditional | Actual movement, waste or consumed handling/treatment resources | Actual source and ownership | per reference flow |
| transport | Uncontained post-receiving carriage | conditional | Actual uncontained carriage under a_transport | Actual source and ownership | per reference flow |

### Process: Receiving, ambient holding and in-store checkout (`retail`)

#### Inputs

##### Product flows

###### Complete sealed single-active acetaminophen film-coated caplet bottle-carton at supplier dispatch (`failed_original`)

Only original F count enters; match each actual complete original W and independent I under c_goods once. Damaged descendant carrier mass never becomes original-package count. Proved N_F_h=0 omits W_F_h/N_F_h before evaluation.

- Selected flow: Complete sealed single-active acetaminophen film-coated caplet bottle-carton at supplier dispatch
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_F_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: kenvue-caplets; kenvue-label

###### Alternating-current electricity supplied to admitted retail circuits (`electricity`)

Actual receiving, storage/checkout, lighting, local ICT/security/logger and routine inspection electricity uses c_energy; exclude proved provider-contained identical source/intervals. No thermal plant is admitted under b_ambient.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: E_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources:

#### Outputs

##### Product flows

###### In-store retail service for one accepted sealed acetaminophen caplet bottle original carton (`retail_service`)

One final-valid acceptance of one whole actual original bottle-carton configuration is the service; apply a_pool, b_ambient and c_goods. It is not the actual caplet count in services, one dose, active-ingredient mass as whole medicine, or treatment efficacy.

- Selected flow: In-store retail service for one accepted sealed acetaminophen caplet bottle original carton
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_goods`
- Sources: un-cpc; kenvue-caplets; kenvue-label

### Process: Transport carton and receipt-paper ownership (`packing`)

#### Inputs

##### Product flows

###### Complete corrugated transport carton with verified original closures (`carton_source`)

Actual complete transport cartons only when excluded from original W. c_packing fixes first-use/pre-use-loss, source/BOM and inbound ownership; original retail carton is not this source.

- Selected flow: Complete corrugated transport carton with verified original closures
- Flow property / unit: Number of items / Item(s)
- Amount rule: CARTON_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_packing`
- Sources:

###### Complete coated receipt-paper roll supply including original paperboard core and polyethylene wrapper, measured as net paper (`receipt_source`)

One actual complete same-original roll supply includes coated paper, actual paperboard core and actual polyethylene original wrapper manufacture and independent inbound, with independent net-paper-kg source denominator under c_packing. Core/wrapper mass is excluded only from net-paper metrology, not from the complete source. Verified absent components may be omitted; other actual materials/states require explicit matching extensions. No duplicate separate core/wrapper manufacturing input.

- Selected flow: Complete coated receipt-paper roll supply including original paperboard core and polyethylene wrapper, measured as net paper
- Flow property / unit: Mass / kg
- Amount rule: PAPER_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_packing`
- Sources:

### Process: Named complete physical-object life-cycle provision (`capital`)

#### Inputs

##### Product flows

###### Complete building structure and fixed fittings life-cycle provision (`premises_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete building structure and fixed fittings life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_premises_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete ambient pharmacy storage rack life-cycle provision (`rack_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete ambient pharmacy storage rack life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_rack_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete pharmacy checkout counter life-cycle provision (`counter_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete pharmacy checkout counter life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_counter_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete POS and receipt-printer unit life-cycle provision (`pos_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete POS and receipt-printer unit life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_pos_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete local router and CPE unit life-cycle provision (`router_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete local router and CPE unit life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_router_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete security camera unit life-cycle provision (`camera_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete security camera unit life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_camera_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete network video recorder unit life-cycle provision (`nvr_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete network video recorder unit life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_nvr_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete ambient-temperature logger and integral probes life-cycle provision (`logger_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete ambient-temperature logger and integral probes life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_logger_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete electric luminaire life-cycle provision (`light_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete electric luminaire life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_light_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete manual stock trolley life-cycle provision (`trolley_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete manual stock trolley life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_trolley_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete calibrated carrier-weighing balance life-cycle provision (`balance_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete calibrated carrier-weighing balance life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_balance_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

###### Complete reusable external weighing-holder bin life-cycle provision (`weighing_bin_life`)

One actual complete same-model/BOM object life-equivalent under c_asset; record its own physical instance set, native manufacture and event stages, exclusions, actual exposure and matching lifetime history. Distinct models/BOMs require atomic extensions, never an aggregate material-mass proxy.

- Selected flow: Complete reusable external weighing-holder bin life-cycle provision
- Flow property / unit: Number of items / Item(s)
- Amount rule: LIFE_weighing_bin_life_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources:

### Process: Named network, digital and routine retail services (`support`)

#### Inputs

##### Product flows

###### Fixed internet access connection availability (`network_access`)

Actual physical connection h under c_network; local router/CPE life and operating electricity are excluded here while verified remote provider stages remain.

- Selected flow: Fixed internet access connection availability
- Flow property / unit: Time / h
- Amount rule: NETWORK_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_network`
- Sources:

###### Original card-payment authorization attempt service (`payment_attempt`)

Actual unique authorization attempts including failures under c_digital/c_job; not successful payments or cloned basket lines.

- Selected flow: Original card-payment authorization attempt service
- Flow property / unit: Number of items / Item(s)
- Amount rule: PAY_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Executed retail-record processing service (`records_processing`)

Actual executed provider processing h under c_digital/c_job, with separately retained actual consumed nonprocessing stages; local POS life/electricity excluded exactly.

- Selected flow: Executed retail-record processing service
- Flow property / unit: Time / h
- Amount rule: ADMIN_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Original security-frame capture service (`security_capture`)

Actual distinct original frames and original capture FOV owner map under c_digital/c_job; source native D is actual frame count. Local camera/NVR life/electricity is excluded exactly.

- Selected flow: Original security-frame capture service
- Flow property / unit: Number of items / Item(s)
- Amount rule: CAPTURE_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Security-frame data retention service (`security_storage`)

Measured decimal GB*h and independently matched native storage scope under c_digital/c_job, not capture production; preserve actual idle resources independently of bytes.

- Selected flow: Security-frame data retention service
- Flow property / unit: Data storage time / GB*h
- Amount rule: STORAGE_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources:

###### Booked pharmacy-surface cleaning service (`cleaning_service`)

Original contracted reserved surface m2 under c_job includes actual failed/setup/aborted resources; actual complete source covers its own chemicals/water/tools and carrier treatment only after verified signed scope, not a fictitious mixed-material flow.

- Selected flow: Booked pharmacy-surface cleaning service
- Flow property / unit: Area / m2
- Amount rule: CLEAN_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources:

###### Original worker on-site sanitary-access occasion service (`sanitary_service`)

One actual worker ingress-to-egress original occasion, independently counted native D, with fixed disjoint all-purpose clock ownership under c_job; not undefined person-hours or a cleaning bundle.

- Selected flow: Original worker on-site sanitary-access occasion service
- Flow property / unit: Number of items / Item(s)
- Amount rule: SAN_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources:

###### Original packaged-medicine condition-inspection request service (`label_qa`)

Actually issued original condition-inspection request under c_job, covering non-destructive seal/label/expiry inspection and actual storage/logger qualification under c_temperature when applicable, with complete actual reference-instrument/native resource scope. Retain failed/consumed reserved stages. Destructive testing consumes a separately identified F original with actual specimen fate, never sale stock twice.

- Selected flow: Original packaged-medicine condition-inspection request service
- Flow property / unit: Number of items / Item(s)
- Amount rule: QA_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources:

###### Original contained solid-medicine incident response request service (`incident_service`)

Actually issued original contained dry handling/containment request under b_carrier/c_job; final carrier dispatch and treatment remain separately named unless exact stages are proven contained and excluded once.

- Selected flow: Original contained solid-medicine incident response request service
- Flow property / unit: Number of items / Item(s)
- Amount rule: INCIDENT_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources:

### Process: Actual returns, carriers and treatment resources (`residual`)

#### Inputs

##### Product flows

###### Complete treatment service for receiver-admitted pharmaceutical-contaminated solid carrier (`treat_medicine`)

Only unique actually completely treated ORIGINAL pre-treatment intake kg with matching native D/B under c_waste. Rejects/partial resources remain separately measured, no default receipt-to-completion factor.

- Selected flow: Complete treatment service for receiver-admitted pharmaceutical-contaminated solid carrier
- Flow property / unit: Mass / kg
- Amount rule: U_medicine_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Original pharmaceutical-contaminated solid carrier handling request service (`partial_medicine`)

Actually issued original handling request only, never cloned from a joint request. c_job/c_waste retain actual directly subdivided partial/pre-intake/nonprocessing resources even at zero request count; scalar count never substitutes for actual native resource extents.

- Selected flow: Original pharmaceutical-contaminated solid carrier handling request service
- Flow property / unit: Number of items / Item(s)
- Amount rule: PARTIAL_medicine_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Complete treatment service for receiver-admitted coated-paper/paperboard/polyethylene-film mixed carrier (`treat_paper`)

Only unique actually completely treated ORIGINAL pre-treatment intake kg with matching native D/B under c_waste. Rejects/partial resources remain separately measured, no default receipt-to-completion factor.

- Selected flow: Complete treatment service for receiver-admitted coated-paper/paperboard/polyethylene-film mixed carrier
- Flow property / unit: Mass / kg
- Amount rule: U_paper_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Original coated-paper/paperboard/polyethylene-film mixed carrier handling request service (`partial_paper`)

Actually issued original handling request only, never cloned from a joint request. c_job/c_waste retain actual directly subdivided partial/pre-intake/nonprocessing resources even at zero request count; scalar count never substitutes for actual native resource extents.

- Selected flow: Original coated-paper/paperboard/polyethylene-film mixed carrier handling request service
- Flow property / unit: Number of items / Item(s)
- Amount rule: PARTIAL_paper_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

#### Outputs

##### Product flows

###### Intact sealed acetaminophen caplet bottle-carton returned to supplier (`sealed_supplier_return`)

Actual physical supplier-return events only under c_goods/c_waste; movement does not itself prove T source transfer, revoked service or completed treatment. This custody satellite has no extra manufacturing characterization.

- Selected flow: Intact sealed acetaminophen caplet bottle-carton returned to supplier
- Flow property / unit: Number of items / Item(s)
- Amount rule: N_sealed_return_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Contained opened or damaged medicine-and-original-package carrier returned for supplier custody (`opened_supplier_return`)

Actual measured returned carrier kg with signed constituent/state admission; not intact-carton count, automatic waste or automatic T. Keep original W/I parent lineage and continuing responsibility.

- Selected flow: Contained opened or damaged medicine-and-original-package carrier returned for supplier custody
- Flow property / unit: Mass / kg
- Amount rule: M_opened_return_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

##### Waste flows

###### Contained solid pharmaceutical-contaminated carrier admitted by receiver (`medicine_carrier`)

Actual whole dispatch kg under b_carrier/c_waste, including only signed-admitted actual constituents/states. Custody-only; no duplicate contained chemical or treatment burden.

- Selected flow: Contained solid pharmaceutical-contaminated carrier admitted by receiver
- Flow property / unit: Mass / kg
- Amount rule: D_medicine_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

###### Receiver-admitted coated-paper, paperboard and polyethylene-film discard carrier (`paper_carrier`)

Measure actual whole physical carrier kg only after signed receiver admission covers EVERY actually present named constituent and its actual state: coated paper, paperboard roll cores, corrugated cartons, polyethylene original wrappers and polyethylene closures. Each genuinely absent component needs complete absence evidence and is omitted solely on that proof. This is one admitted actual mixed carrier, never a paper-only name hiding unknown plastic. Medicine-contaminated portions belong only to medicine_carrier. Other actual materials/states require an explicit matching extension before completeness. Core/wrapper portions retain original roll IDs and c_packing owner history; no repeated manufacturing or treatment.

- Selected flow: Receiver-admitted coated-paper, paperboard and polyethylene-film discard carrier
- Flow property / unit: Mass / kg
- Amount rule: D_paper_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residual`
- Sources:

### Process: Uncontained post-receiving carriage (`transport`)

#### Inputs

##### Product flows

###### Loaded road-freight transport service (`loaded_transport`)

Actual loaded matching payload-distance activity under a_transport/c_transport; scalar native activity, never an already expanded freight vector.

- Selected flow: Loaded road-freight transport service
- Flow property / unit: Transport performance / t*km
- Amount rule: L_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources:

###### Empty road-freight vehicle movement service (`empty_transport`)

Actual empty vehicle distance under mode-specific frozen capacity-distance source/consignment/event/owner shares in c_transport; keep original native provider denominator independent.

- Selected flow: Empty road-freight vehicle movement service
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: E_h_transport/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources:

###### Powered stationary road-freight vehicle service (`idle_transport`)

Actual powered stationary vehicle h under c_transport with same-mode reserved-capacity*time shares at every remaining layer, not zero distance or successful cargo as a proxy.

- Selected flow: Powered stationary road-freight vehicle service
- Flow property / unit: Vehicle time / vehicle*h
- Amount rule: H_h/Q_h
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all inventory rows | Freeze original-ID population, homogeneous configuration, branch, prospective period and all-beneficiary pool h before outcomes. Q_h counts distinct original_ID having final-valid complete qualifying acceptance at most once per original; revocation revises original Q and all original numerators/fates/versions, while financial refund/discount or quarantine with still-valid acceptance does not. Keep late returns, failed/zero-sale cohorts, idle/closed periods and repeated actual work in the original pool. Q_h=0 retains raw unnormalizable records, never shifts them to a successful pool. |  |
| a_source | all inventory rows | For each exact source/event/stage restore raw exchange vector R_x=activity_x*B_x/D_x, or activity_x*z_x when z_x is per one identical native unit with original D/version retained. Activity is a scalar and B is a raw vector with independent positive finite D. Preserve already-final-owner actual raw quantities; partition B_all=B_unassigned+sum_all_h B_exact_h and apply only remaining documented layers to B_unassigned. Direct measured subdivision precedes fixed same-unit causal shared drivers. Positive shared sources require complete finite positive all-beneficiary drivers including failed/unused reservations; direct-only/proved-absent branches omit undefined ratios before evaluation. Unknown is incomplete. A different provider name is not source-stage disjointness. | ghg-product |
| a_transport | loaded_transport; empty_transport; idle_transport | Assign each actual freight/handling stage once to ORIGINAL_I, ASSET_SOURCE, PACKING_SOURCE, JOB_SOURCE or uncontained post-receiving RETAIL. Restore each stage in its own actual unit/native B/D; I follows original S/F/T/O, asset freight enters original V before lifetime, packing freight enters original packing source before first-use, and actual job freight enters its own job before its one owner allocation. Only uncontained retail/reverse/waste carriage uses standalone transport cards. Contained native records remain QA, never second expansions. Preserve source/consignment/event/final-owner applied-layer proof; actual stage assigned to consignment is not yet assigned to its final owner. For original-roll core/wrapper terminal carriage, PACKING_SOURCE retains the separate actual terminal native activity/B/D and original roll-owner history under c_packing; do not insert this terminal stage into the manufacture/inbound SUPPLY V_s. Expand the independent terminal carriage only once, with the actual assigned scalar/applied-layer proof and the same original owner/Q/version, or preserve exact proved contained terminal extent without a second standalone expansion. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | Supplier identity, original configuration and receipt evidence | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | Before admission record the actual label, complete supplier BOM and source scope for each configuration; verify original receipt, component count and packaging state. Record every parameter required by scope_parameters and the reference qualifiers; verify rather than copy a catalogue example. | Actual declared dimensions/counts; independently measured same-state kg where applicable; each source native unit retained | Every original receipt and configuration/source/BOM revision | Full original cohort, including failed/returned/held originals and corrections | Actual admitted specialist-store route and its source suppliers | Stratify by configuration_ID and original source; reconcile each original once and preserve failed/zero-output strata. No nominal-to-actual mass substitution or averaging across incompatible source identities. | Matched lot/label/BOM, independent measurements, source boundaries, original IDs and recorded unresolved gaps |
| cp_goods | retail | failed_original; retail_service | Original measurement and matched source ledgers | original_ID; a_W_o; D_W_o; B_W_o; I_stage_activity; I_stage_B; I_stage_D; full_BOM; label_lot; S_o; F_o; T_o; O_o; final_acceptance; event_ID; event_class; event_time; physical_holder; parent_child_ID; K_open; received; customer_returns; internal_in; customer_handovers; supplier_returns; internal_out; condemned_on_site; confirmed_missing_on_site; entry_0to1; exit_1to0; condemned_last_child_on_site; confirmed_missing_last_child_on_site; observed_close; original_pool; version; actual_label_ID; lot_ID; lower_C; upper_C; actual_label_time_basis; storage_zone_configuration; actual_sensor_position; logger_serial; logger_firmware; reference_serial; reference_calibration_certificate; reference_response_bound; decision_budget_C; decision_budget_scientific_basis; declared_max_gap_s; qualification_protocol_frozen_time; qualification_source_request_ID; qualification_instrument_BOM; qualification_stage_native_extent; qualification_stage_B; qualification_stage_D; challenge_ID; heldout_trial_ID; challenge_command_time; challenge_command_temperature_C; challenge_ramp_or_step_state; challenge_regime_ID; challenge_spatial_position; raw_reference_temperature_C; raw_reference_time_s; raw_logger_temperature_C; raw_logger_time_s; T_raw_i; c_T_i; t_raw_i; reference_clock_pair_start; reference_clock_pair_end; clock_rate_ratio; clock_offset_s; clock_error_s; reset_segment_ID; reference_stable_criterion; reference_hold_criterion; observed_response_tail; physical_rate_bound_C_s; independent_physical_rate_envelope_proof; actual_interval_regime_evidence; response_lag_bound_s; calibration_error_C; reference_error_C; resolution_error_C; spatial_error_C; heldout_crossing_time_error_s; heldout_temperature_error_C; missed_crossing_flag; qualified_configuration_valid_start; qualified_configuration_valid_end; configured_sampling_interval_s; interval_start; interval_end; endpoint_sample_ID; gap_start; gap_end; actual_disposition; qualification_original_record_ID; qualification_source_original_record_ID; original_record_ID; branch_address; specialized_assortment; transaction_channel; consumer_purpose; original_label_image; actual_NDC; region; expiry_date; seal_status; carton_status; actual_caplet_count; actual_storage_criterion; criterion_time_basis; logger_ID; zone_ID; timestamp; temperature_C; configured_cadence_s; cadence_qualification; clock_check; excursion_disposition; calibration_ID; independent_stock_count_ID; goods_ledger_ID; configuration_g_ID; manufacturer_site; actual_region_registration_type; actual_region_registration_ID; label_revision; manufacturing_route; active_ingredient_identity; labelled_strength_mg; actual_release_specification; lot_release_evidence; actual_excipient_coating_recipe; actual_complete_pack_BOM; measured_caplet_mass_kg; measured_original_net_kg; measured_original_gross_kg; actual_background_source_version; configuration_evidence_status | At supplier dispatch and store receiving read actual original region/lot/applicable-registration label and full original package/source records; independently count actual parent presence at opening/closing and record every unique custody, child, acceptance/status, sample or missing event at its actual gate/time. Use continuous calibrated actual served-zone temperature logging at prospectively response-qualified cadence over all storage intervals; record exact gaps, clock checks and actual label criterion/time basis. Preserve observed excursions and signed disposition, not average compliance. Label strength is not actual whole-product mass. Use c_goods and b_ambient, including original one-hot responsibility and late replacement histories. c_temperature fixes the actual independent raw reference/step/ramp/clock/threshold qualification, physical operating-envelope proof and conservative whole-interval uncertainty decision. Preserve all challenge and held-out data, actual qualified configuration validity and every corrected interval boundary; missing/gapped/outside-envelope data is incomplete with no interpolation or average-temperature substitute. Qualification records use their original qualification_source_request_ID; no second collection or source expansion. In the qualification view, original_record_ID=qualification_original_record_ID with its one-to-one qualification_source_original_record_ID/source request linkage under c_temperature. Both protocols read the same immutable underlying record once; generic goods-event IDs remain distinct and no second measurement/activity/allocation is created. Before admitting each configuration_g_ID and at every supplier/lot/label/recipe/pack/source revision, inspect its own manufacturer-site and regional registration/authorization and current lot-release/specification originals. Record single-active labelled strength separately from measured potency and complete-caplet/net/gross mass; obtain actual excipient/coating recipe and complete pack BOM plus actual manufacturing and source version. NDC is recorded only where that actual region uses it, with actual_region_registration_type/ID otherwise; no US or 225-count requirement. Preserve actual evidence status, reviewer and linked raw originals; a missing recipe, release, source scope or class fact blocks admission rather than borrowing the Kenvue case. Weigh only genuine separately allocated measurement/specimen originals, never open a unit later counted as intact service. | Item(s) original/event counts; degC actual temperatures/absolute error bounds; degC/s physical rate bound; s samples/clocks/response/intervals; dimensionless clock_rate_ratio; each actual qualification/original source native unit and B exchange unit | Every receipt, actual event and status correction; independent opening/closing counts; continuous configured temperature cadence | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Supplier dispatch, store receiving/storage/shelf/checkout and actual external holder | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_energy | retail | electricity | Original measurement and matched source ledgers | meter_ID; segment_ID; interval_start; interval_end; open_raw; close_raw; open_correction; close_correction; reset_before; reset_after; parent_contains_submeter; mean_raw_W; correction_W; delta_s; active_MJ; idle_MJ; facility_MJ; E_direct_h; target_reserved_device_s; all_reserved_device_s; target_served_floor_m2_s; all_served_floor_m2_s; stage_ID; calibration_ID; gap_ID; meter_replacement_ID; raw_register_unit; interval_coverage_proof; logger_ID; qualified_mean_interval; source_partition_proof | At every actual circuit/import meter retain raw same-meter no-reset opening/closing registers and correction certificates by event-bounded segment; physically read before/after reset/replacement boundaries without subtraction across instruments. Fill only disjoint gaps with independently calibrated qualified interval-mean power/time records. Map actual source containment, direct subdivision and complete disjoint active/idle/facility beneficiary reservations before c_energy. Retain closed/failed/idle periods and reconcile parent/submeter source totals. | kWh registers; W means; s; MJ; device-capacity*s; m2*s | Each continuous segment boundary, reset/replacement and qualified logger interval | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Actual retail circuit/import meters and independently bounded included services | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_packing | packing | carton_source; receipt_source | Original measurement and matched source ledgers | source_ID; actual_native_extent_s; B_s; D_s; inbound_stage_ID; original_BOM; carton_ID; first_event_ID; first_event_state; prior_reserved_volume_time; all_prior_reserved_volume_time; roll_ID; before_net_kg; after_net_kg; job_ID; line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; original_source_kg; original_coordinate_ID; current_exclusive_portion_ID; cumulative_final_export_ID; confirmed_original_missing_kg; unused_stock; WIP_ID; owner_history; roll_length_m; roll_width_m; complete_roll_gross_raw_kg; complete_roll_gross_correction_kg; core_raw_kg; core_correction_kg; wrapper_raw_kg; wrapper_correction_kg; complete_roll_supply_BOM; component_manufacturing_source_ID; component_native_extent; component_B; component_D; complete_roll_inbound_stage_ID; net_paper_native_D_kg; core_material; wrapper_material; core_wrapper_portion_ID; core_wrapper_original_kg; core_wrapper_open_kg; core_wrapper_received_kg; core_wrapper_handover_kg; core_wrapper_dispatch_kg; core_wrapper_confirmed_missing_kg; core_wrapper_observed_close_kg; original_roll_owner_history; terminal_source_ID; original_owner_Q; replacement_delta; core_wrapper_transfer_in_kg; core_wrapper_transfer_out_kg; component_reference_state_proof; original_prefill_mass_record_ID; line_rectangle_m2_h; exclusive_blank_cut_m2_h; original_coordinate_feed_registration; feed_calibration_ID; preuse_loss_original_area_m2; target_prior_roll_storage_footprint_m2_s; all_prior_roll_storage_footprint_m2_s; exclusive_roll_purpose_proof; calibration_ID; before_gross_kg; before_tare_kg; after_gross_kg; after_tare_kg; paper_ledger_ID; stock_observed_open; stock_observed_close; actual_customer_handover; actual_discard_kg; confirmed_missing_kg; source_portion_ID; original_pool; version | At original source receipt identify actual complete carton/closure BOM and independent whole-source native records, excluding original medicine packing already in W. Count unique carton first-use/loss and freeze actual prior cargo reservations. Weigh each actual roll and its independently weighed core/wrapper on calibrated scales, preserve each printing-job before/after net difference and actual complete line/blank/cut geometry with coating uniformity proof. Record all unused/printed/retained/handover/discard/missing source states independently and replace state transitions without reacquiring manufacture under c_packing. Verify complete original roll SUPPLY BOM and independent net-paper native denominator, component manufacturing/inbound quantities and exclusions. Measure actual core/wrapper material and raw/corrected mass, their separate stock/physical fate and same-roll original-owner ledger under c_packing; only paperboard/polyethylene states or evidenced absence are admitted here. Terminal source activity is restored separately and follows original roll ownership once. Raw roll_length_m/roll_width_m define A0_s; corrected complete gross minus actual corrected core/wrapper defines m0_s. A0_s/m0_s are derived from the listed original length/width and complete-roll/core/wrapper raw/correction fields, not independent substitute measurements. Original roll area attribution is calculated from actual original-coordinate line/exclusive/shared-area maps under c_packing; preserve all underlying geometry/owner records. | Item(s) cartons; kg paper/core/wrapper; m length/width; m2 area; m3*s reservations; native source and exchange units | Each source receipt, first event, printing job and state transition; independent opening/closing stocks | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Receiving/carton unpacking, actual printer/stock and source supplier gates | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_assets | capital | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; trolley_life; balance_life; weighing_bin_life | Original measurement and matched source ledgers | asset_ID; object_model; full_BOM; stage_ID; actual_native_extent_a_stage; B_a_stage; D_a_stage; native_unit; operational_exclusions; footprint_m2; clearance_m2; target_reserved_footprint_m2_s; physical_timeline_start_s; physical_timeline_end_s; L_a; expected_life_evidence; e_actual_a_h; all_history; original_Q; old_f; new_f; old_V; new_V; version; terminal_carrier_state; terminal_intake_kg; interval_ID; interval_start_s_i; interval_end_s_i; row_id; original_purpose_ID; reservation_ID; reservation_created_time; interval_mode; all_beneficiary_IDs; direct_only_proof; terminal_slot_ID; checkout_slot_s_h; target_original_issued_line_count; all_original_issued_line_count; checkout_idle_reservation_map; forwarding_bandwidth_bps_h; forwarding_reservation_configuration; forwarding_technical_capacity_bps; camera_position_ID; FOV_polygon_coordinates; FOV_geometry_calibration; camera_FOV_union_m2_s_h; nvr_capacity_reservation_ID; nvr_reserved_capacity_bytes_h; nvr_capacity_owner_map; light_served_polygon_coordinates; light_served_floor_union_m2_s_h; trolley_reserved_payload_kg_h; trolley_rated_payload_kg; trolley_actual_tare_kg; trolley_cargo_geometry_m3; trolley_mass_binding_proof; balance_slot_ID; balance_carrier_net_kg_h; balance_active_slot_s; balance_reserved_slot_s_h; bin_slot_ID; bin_carrier_net_kg_h; bin_occupancy_s; bin_reserved_slot_s_h; served_zone_union_m2_s_h; physical_timeline_coverage; reservation_absence_or_unknown_proof; original_pool; corrected_reference_clock_ID; physical_timeline_clock_uncertainty_s; source_record_ID; stage_quantity_evidence; footprint_measurement; direct_device_h; unused_reserved_device_h; purpose_change_ID; calibration_ID | Inspect actual complete object/model/BOM and stage-native sources at acquisition/installation and every repair/retirement. Directly measure building/rack/counter fixed geometry and timestamp actual reservations; measure each physical device timeline once and complete concurrent capacity or logger zone-union reservations. Independently establish expected same-unit lifetime, preserve actual all-owner history and each source correction before c_asset, then inspect actual terminal-carrier receiving/completion evidence. Maintenance actual event sources retain own B/D before assembly; nominal wattage or purchase date is not usage/lifetime proof. c_asset_drivers fixes actual POS slot clocks/issued-line maps, router configured bandwidth reservations, camera/NVR original FOV/capacity maps, measured luminaire served polygons, trolley mass-capacity reservations and actual balance/bin active carrier/idle slot metrology. Independently inspect original pre-use reservation creation timestamps and full physical-object timeline closure; no generic capacity field or retrospective schedule is accepted. class_share_a_i_h and all_class_driver_sum_i are calculated aliases from the raw per-beneficiary class records, not independently collected substitute values; stored historical e/f/V records retain their original raw links. Record interval_start_s_i/interval_end_s_i by actual interval_ID/asset_ID on the same corrected reference clock as the one outer physical_timeline_start_s/end_s. c_asset_drivers derives duration_i/device_h_i/interval_s and the per-i share; sum only device_h_i*class_share_a_i_h, and independently verify disjoint full interval closure to the single outer span. These aliases are not separate raw durations or permission to repeat the outer timeline. | Item(s) actual complete objects; h device e/L; m2*h building/rack/counter e/L; s checkout/weighing slots; (bit/s)*s forwarding reservations; m2*s FOV/zone/light; byte*s NVR capacity; kg*s trolley/balance/bin active drivers; s balance/bin idle drivers; each actual stage native/exchange unit | Each acquisition, event/interval, purpose/BOM/lifetime correction and final retirement; complete all-history retention | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Actual admitted branch and each actual object-stage supplier/receiver | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_network | support | network_access | Original measurement and matched source ledgers | connection_ID; interval_start; interval_end; direct_connection_h; shared_connection_h; D_network; B_network; target_reserved_endpoint_connection_s; all_reserved_endpoint_connection_s; endpoint_ID; source_ID; excluded_local_stage_ID; owner_pool; version; contract_ID; actual_native_unit; interval_coverage_proof; direct_only_proof; calibration_ID | Read actual connection session start/end clocks and signed native provider source extent/unit/D. Match endpoint reservations and complete all-beneficiary connection timeline, including failures and idle; verify local CPE/energy exclusions against named capital/utility sources and execute c_network, not a bytes or sales proxy. | h physical connection; s endpoint reservations; each native provider D and B exchange unit | Every original connection interval and reservation/source revision | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Branch endpoint and actual network provider source boundary | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_digital | support | payment_attempt; records_processing; security_capture; security_storage | Original measurement and matched source ledgers | attempt_ID; original_issued_line_ID; target_original_issued_line_count; all_original_issued_line_count; D_pay; B_pay; processing_stage_ID; executed_processing_h; target_reserved_processor_s; all_reserved_processor_s; frame_ID; capture_native_frame_extent; D_capture; B_capture; FOV_target_m2_s; FOV_all_m2_s; capture_owner_map; retained_bytes; retained_start; retained_end; D_storage; B_storage; reserved_idle_capacity_s; all_reserved_idle_capacity_s; source_ID; original_pool; version; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; original_Q; source_contract_ID; original_capture_time; data_deletion_time; actual_frame_bytes; processing_clock_correction; source_extent_conservation; correction_delta | Retain unique original authorization/basket lines before use, provider processing stage clocks/capacity, original frame counts and mapped time-stamped FOV polygons, and each frame retention byte/time history. Independently reconcile original native provider denominators and performed/nonprocessing/idle source quantities, exact-owner/unassigned partitions and local-stage exclusions under c_digital/c_job. Preserve failed attempts/empty storage and actual raw data, not downloaded summary invoices alone. | Item(s) original attempts/lines/frames; h executed processing; bytes and s; GB*h storage; m2*s FOV; capacity*s; source-specific native/exchange units | Each original attempt, actual stage/clock cell, capture and retention interval and correction | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Branch POS/security records and actual digital provider source boundaries | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_services | support | cleaning_service; sanitary_service; label_qa; incident_service | Original measurement and matched source ledgers | source_ID; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; original_pool; original_Q; version; cleaning_reserved_m2; worked_m2; completed_m2; sanitary_person_ID; ingress_time; egress_time; disjoint_role_clock_cells; source_extent_conservation; actual_reserved_resource_evidence; tool_BOM; treatment_stage_proof; sample_original_ID; sample_fate_ID; absence_coverage; qualification_source_request_ID; qualification_instrument_BOM; qualification_stage_native_extent; qualification_stage_B; qualification_stage_D; qualification_original_record_ID; qualification_source_original_record_ID; original_record_ID | At actual original booking/request/worker arrival record independent issued native activity and all-owner D, original purpose and complete signed source stages. Measure reserved cleaning geometry at booking plus actual worked/outcome area separately; observe sanitary ingress/egress and fixed all-purpose role clock cells; preserve actual QA/incident child attempts and all actually consumed resources even if no result/request. Verify tools/water/chemicals/carrier/transport scope and source-native quantities and exact local exclusions under c_job; no signed scope means incomplete, not a fictional complete contract. Actual label_qa condition-inspection scope includes routine independent reference/response/clock/spatial qualification resources under c_temperature. Read the same original qualification_source_request_ID/qualification_original_record_ID as cp_goods without recollection or duplicate allocation; retain real reference-instrument/BOM/native extents and consumed failed stages, excluding local logger/electricity only by exact stage proof. In the qualification view, original_record_ID=qualification_original_record_ID with its one-to-one qualification_source_original_record_ID/source request linkage under c_temperature. Both protocols read the same immutable underlying record once; generic goods-event IDs remain distinct and no second measurement/activity/allocation is created. | m2 original reserved cleaning surface; Item(s) original occasions/requests; s clocks/reservations; each actual stage native and exchange unit | Every original booking/request/visit, actual stage and late source correction | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Actual branch surface/sanitary/inspection/incident area and actual provider/recipient | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_residual | residual | sealed_supplier_return; opened_supplier_return; medicine_carrier; paper_carrier; treat_medicine; partial_medicine; treat_paper; partial_paper | Original measurement and matched source ledgers | carrier_ID; portion_ID; consignment_ID; event_ID; return_ID; carrier_state; constituent_BOM; receiver_admission; dispatch_gross_kg; dispatch_external_holder_tare_kg; receiver_gross_kg; receiver_external_holder_tare_kg; direct_target_D_kg; source_portion_kg; all_source_portion_kg; unique_original_U_kg; completed_source_set; layer_completed_U_kg; all_layer_completed_U_kg; D_treatment; B_treatment; completion_stage_ID; partial_native_extent; partial_native_unit; partial_stage_B; partial_stage_D; partial_subdivision_proof; partial_stage_clock; exact_owner_proof; full_partial_exclusion; P_open; actual_condemned_kg; actual_returned_kg; independent_same_retained_state_change_kg; retained_portion_ID; start_net_kg; end_net_kg; start_time; end_time; no_event_proof; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; P_observed_close; supplier_return_count; opened_return_kg; original_pool; original_Q; version; gross_raw_kg; tare_raw_kg; gross_correction_kg; tare_correction_kg; state_start_gross_raw_kg; state_start_tare_raw_kg; state_start_gross_correction_kg; state_start_tare_correction_kg; state_end_gross_raw_kg; state_end_tare_raw_kg; state_end_gross_correction_kg; state_end_tare_correction_kg; original_roll_ID; core_wrapper_portion_ID; core_wrapper_original_kg; original_roll_owner_history; original_owner_Q; replacement_delta; source_ID; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; observed_zero_drift_kg; goods_ledger_ID; original_record_ID; scale_ID; scale_range_kg; calibration_ID; boundary_photo; source_record_ID; request_absence_proof; actual_owner_ID; correction_delta | Independently weigh each actual dispatch and receiver intake at its own gate with calibrated actual gross/tare and corrections, preserving same physical carrier/constituent/state and original portion lineage. Independently count actual intact supplier returns and weigh opened returns; actual supplier acceptance/source responsibility is separate. Keep unique ORIGINAL pre-treatment completed portions and stage proof separate from all physical attempts/returns; directly measure/subdivide partial stage resources and clocks per c_waste, preserving actual no-request spent resources under c_job. Independently weigh opening/closing held stocks and same-retained-portion event-free start/end changes; never solve change/fate from closure. These are one-process views of goods_ledger_ID/original_record_ID where shared, not duplicate source collection. | Item(s) original intact returns/requests; kg carrier, intake, original U, stock and changes; s actual partial-stage clocks; actual stage-native and exchange units | Every physical event, independent intake/completion stage, state change and original-history correction | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Store held stock/dispatch, actual external holder/supplier and treatment receiver gates | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |
| cp_transport | transport | loaded_transport; empty_transport; idle_transport | Original measurement and matched source ledgers | trip_ID; segment_ID; source_ID; mode; loaded_payload_gross_kg; nontravelling_holder_tare_kg; vehicle_loaded_kg; matched_vehicle_tare_kg; noncargo_correction_kg; actual_distance_km; stationary_duration_s; payload_scope; excluded_travelling_objects; capacity_limit_kg; cargo_geometry_m3; actual_binding_unit; frozen_reservation_capacity; all_reservation_capacity; layer_target_loaded_payload_distance; layer_all_loaded_payload_distance; layer_target_empty_capacity_distance; layer_all_empty_capacity_distance; layer_target_idle_capacity_time; layer_all_idle_capacity_time; assigned_scope; actual_assigned_scalar; applied_layers; D_transport; B_transport; stage_owner; event_ID; original_pool; version; calibration_ID; odometer_start; odometer_end; GPS_route; driver_clock; source_extent_conservation; technical_capacity_proof; actual_cargo_geometry; original_Q | At actual loading independently weigh matched travelling payload/configuration and holder/vehicle tare; retain actual vehicle capacity document and measured cargo geometry to prove binding capacity before freezing complete causal reservations. Read actual route/odometer/GPS and disjoint powered stationary clocks, native provider unit/D and source→consignment→event→owner evidence. Use fixed mode-matching shares in c_transport at every remaining layer and a_transport stage routing; preserve empty/failed/manual stages and exact contained exclusions. | kg payload; m3 geometry; km distance; s clock; t*km loaded; vehicle*km empty; vehicle*h stationary; same-mode driver and native B exchange units | Each trip, segment, loading/tare, original reservation and stage-source correction | Prospective pool plus complete original/source history, closed/idle/failed periods and all late corrections | Actual source/consignment/recipient route gates and independent provider scope | per reference flow | Original timestamped records, independent count/weighing/source reconciliation, calibration range/corrections, coverage/gap proof, actual original contract and recipient receipts, full versions and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_goods | retail_service; failed_original | For each complete original o freeze one original manufacture W_o=(a_W_o/D_W_o)*B_W_o and independent inbound I_o=sum own-stage activity*B/D, with actual complete carton/bottle/caplets/BOM and same label/lot source proof. Use one-hot current original responsibility S_o+F_o+T_o+O_o=1: S final-valid qualifying service; F final failed/discarded/missing under retailer responsibility; T signed continuing original-source transfer to a named other system; O unresolved original responsibility wherever held. Physical location is independent. N_F_h=sum_o F_o; W_F_h=sum_o F_o*(W_o+I_o). failed_original is N_F_h/Q_h with matching per-original raw vector, or average W_F_h/N_F_h only when N_F_h>0; proved N_F_h=0 omits that ratio, not unknown. Never multiply W_F_h again by N_F_h. GOODS may add sum S_o*(W_o+I_o) once outside RETAIL. Same-original late corrections replace historical ownership/numerators/Q. K is on-site parent presence, counting an original_ID only while at least one actual non-discarded merchandise child remains, independently of completeness/acceptance. K_pred=K_open+entry_0to1-exit_1to0-condemned_last_child_on_site-confirmed_missing_last_child_on_site. Observe actual parent transitions: entry includes a real receipt/customer-return/internal-in only when absent-to-present; exit includes only actual physical last-child customer/supplier/internal departure, excluding separate condemnation/missing. Gross actual movements separately use unique(original_ID,event_ID); internal pairs cancel at rollup. Condemnation removes only the actual currently present last merchandise child once to held waste; an externally departed parent cannot be condemned out again and later waste dispatch does not remove goods again. Observed_close-K_pred is signed unexplained gain/shortage, never forced to zero. Opened/broken children retain parent lineage but cannot qualify as complete service; goods count and independent waste kg are not interchangeable. | original_ID; a_W_o; D_W_o; B_W_o; I_stage_activity; I_stage_B; I_stage_D; full_BOM; label_lot; S_o; F_o; T_o; O_o; final_acceptance; event_ID; event_class; event_time; physical_holder; parent_child_ID; K_open; received; customer_returns; internal_in; customer_handovers; supplier_returns; internal_out; condemned_on_site; confirmed_missing_on_site; entry_0to1; exit_1to0; condemned_last_child_on_site; confirmed_missing_last_child_on_site; observed_close; original_pool; version | Q_h; N_F_h; W_F_h; K_pred; goods_residual |  |
| c_energy | electricity | For each same-meter no-reset segment k, raw kWh=(close_raw+close_correction)-(open_raw+open_correction); sum disjoint segments, recording actual reset/replacement before/after boundaries without subtraction across meters. A disjoint gap logger uses sum[(mean_raw_W+correction_W)*delta_s]/1000000 MJ with actual qualified interval means, not instantaneous nominal power or another duration integral. Convert registered kWh by 3.6 MJ/kWh once. Parent-minus-submeter only for independently verified actual containment and matching intervals; direct disjoint meters are never subtracted again. First partition disjoint measured direct, active-device, idle-device and facility pools with complete parent conservation. E_h=E_direct_h+sum_active E_s*target_reserved_device_s/all_reserved_device_s+sum_idle E_s*target_reserved_device_s/all_reserved_device_s+sum_facility E_s*target_served_floor_m2_s/all_served_floor_m2_s. Drivers retain failed/unused/closed reservations and identical actual source scope; no unlike driver sums, nominal power or sales-count allocation. Positive shared sources need complete positive denominators; proved direct-only branches omit ratios. Every actual local circuit/source-stage contained in a complete service background is excluded once from that source or this meter, with exact proof. | meter_ID; segment_ID; interval_start; interval_end; open_raw; close_raw; open_correction; close_correction; reset_before; reset_after; parent_contains_submeter; mean_raw_W; correction_W; delta_s; active_MJ; idle_MJ; facility_MJ; E_direct_h; target_reserved_device_s; all_reserved_device_s; target_served_floor_m2_s; all_served_floor_m2_s; stage_ID; calibration_ID; gap_ID | E_h |  |
| c_packing | carton_source; receipt_source | Carton source is the actual complete transport carton including its actual closures/liner/print only if proved excluded from original W; receipt source is the actual complete original thermal-roll SUPPLY quantified by net coated-paper kg; only this net-paper measurement excludes the independently measured actual core and wrapper. Restore original complete source V_s=actual_native_extent_s*B_s/D_s plus independent source inbound once; never use contents kg for a whole-carton count. Attribute carton first use or disjoint pre-use loss to measured original prior reserved cargo occupied volume*time over all beneficiaries, with shared reservations frozen before use; each whole carton first event owns exactly once, later reuse does not buy another carton. For paper, measure actual original roll net kg by calibrated gross-minus independently weighed core/wrapper; obtain each job consumed paper by independent before/after roll net difference and reconcile used lengths/widths. Allocate shared jobs by measured printed-line rectangles including failed lines plus disjoint exclusive/shared blank/cut area; actual disjoint areas sum to whole job and qualified uniform coating/mass per area is required. Define independently measured original roll area A0_s=roll_length_m*roll_width_m with original coordinate/portion IDs and measured net original roll m0_s=(complete_roll_gross_raw_kg+complete_roll_gross_correction_kg)-(core_raw_kg+core_correction_kg)-(wrapper_raw_kg+wrapper_correction_kg), with signed true-minus-indicated corrections applied once and actual excluded components matching that gross object. Qualified actual same-original uniform mass/coating permits G_s_h=m0_s*attributed_original_area_s_h/A0_s; this route requires actual original uniformity/coordinate qualification, otherwise paper-source completeness fails. No unqualified segment fallback is permitted. Later job before/after net kg is independent physical QA, not a second ownership share or humidity correction. The original-coordinate lineage must establish complete disjoint unused/WIP/final-handover/discard/missing area or segment sets; unavailable dimension/state correction is incomplete, not inferred from closure. Original source conservation is m0_s=sum_all_current_exclusive_original_portion_kg+sum_cumulative_final_original_exports_kg+confirmed_original_missing_kg-signed_unexplained_original_residual; state transitions replace prior state, never add a used-and-rinsed intermediate twice. G_s_h is the resulting actual first-use/pre-use-loss original-source kg; PAPER_h=sum G_s_h, CARTON_h=sum attributed first-event carton counts. Expanded packing raw vectors are EXT_paper_h=sum_s (G_s_h/m0_s)*V_s and EXT_carton_h=sum_carton first_event_owner_fraction_h*V_carton, with V_s/V_carton restored in their own independent native B/D before ownership. Manufacturing and inbound follow identical source ownership once. Never-used stock/transfers retain original unassigned source; consumed printed WIP retains original paper and actual printing-electricity owner history across periods. Current physical dispatch/waste kg is independent and not a manufacture correction. The receipt source is one proven complete original roll SUPPLY, not paper-only manufacturing: V_s includes actual coated paper, same-original paperboard core and polyethylene wrapper manufacture plus independently restored inbound stages for the complete roll, with actual source/native D in net-paper kg. If the supplier provides only paper-only B, assemble the exact complete original roll from actual component manufacturing/inbound source quantities/B/D before use; these are provenance stages of the same physical roll, not duplicate new foreground inputs. Actual original core/wrapper gross/tare net kg and original roll ID are mandatory even though m0_s excludes them. Bare/unwrapped components require complete absence evidence; non-paperboard core or non-polyethylene wrapper is outside this admitted source until explicit matching methods/cards are added. Terminal paper/core/wrapper/transport-carton manufacture is not purchased again. Physical core/wrapper states must close independently: opening plus actual receipts/transfers minus actual handovers/dispatched discards/confirmed missing equals independently observed closing, with signed unexplained residual retained. Actual removed core/wrapper portion IDs, measured original kg and original roll ID follow into paper_carrier with signed whole-constituent/state admission and separately measured D/R/unique U. Complete roll SUPPLY V_s excludes terminal transport and treatment, which remains treat_paper/partial_paper only once. Core/wrapper terminal resource/transport raw quantities and actual completed-U portions follow the SAME original roll G_s_h/m0_s ownership history once, replacing all original owner/pool/Q/version records on later roll use or correction; any unassigned remaining source is retained explicitly, not shifted to current disposal sales. Paper portions already assigned to their original owner skip that owner layer with actual extent proof. A complete carrier shared across roll/carton owners uses the disjoint original measured constituent-portion map and remaining c_waste layers only, never a second manufacture fraction or whole-carrier copy. Every physical source-stage and every treatment source is included exactly once; a provider already containing terminal stages must be separated with evidence from the complete supply or independent terminal source before aggregation, otherwise incomplete. core_wrapper_pred_kg=core_wrapper_open_kg+core_wrapper_received_kg+core_wrapper_transfer_in_kg-core_wrapper_handover_kg-core_wrapper_dispatch_kg-core_wrapper_transfer_out_kg-core_wrapper_confirmed_missing_kg; core_wrapper_residual_kg=core_wrapper_observed_close_kg-core_wrapper_pred_kg, positive unexplained gain and negative unexplained shortage. Core/wrapper net masses must match the same original gross/reference state by traceable same-original prefill/assembly mass records or proven unchanged component-state measurement; later bare-core weight alone does not prove initial core mass. Missing such matching source proof is incomplete, no catalogue tare or sampled default. Define signed_unexplained_original_residual=sum_all_current_exclusive_original_portion_kg+sum_cumulative_final_original_exports_kg+confirmed_original_missing_kg-m0_s, positive unexplained original-source gain and negative unexplained shortage; it is reported independently, never added to the observed side to force closure. For each original printing job, target original-coordinate area A_job_h=line_rectangle_m2_h+exclusive_blank_cut_m2_h+shared_blank_cut_m2*(line_rectangle_m2_h+exclusive_blank_cut_m2_h)/all_line_and_exclusive_area_m2. The all-beneficiary denominator is the complete measured sum of those same line/exclusive areas including failed original line rectangles, with a positive finite value only for present shared blank/cut. Direct-only jobs assign their actual whole consumed original-coordinate area directly and omit that ratio. Positive shared consumption with no complete positive original-purpose area denominator is incomplete, never allocated to successful receipts. attributed_original_area_s_h sums these actual first-use original-coordinate portions plus disjoint measured pre-use-loss original portions; shared pre-use-loss portions use the same original roll prior reserved storage-footprint m2*s target/all map frozen before loss, including unused reservations, while a proved exclusive original roll assigns its real lost original area directly. This is one original-source owner map, not a second current waste-mass fraction. Keep actual original roll-coordinate feed registration/calibration and all-beneficiary geometry maps; missing uniformity/dimension/feed evidence remains incomplete. | source_ID; actual_native_extent_s; B_s; D_s; inbound_stage_ID; original_BOM; carton_ID; first_event_ID; first_event_state; prior_reserved_volume_time; all_prior_reserved_volume_time; roll_ID; before_net_kg; after_net_kg; job_ID; line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; original_source_kg; A0_s; m0_s; attributed_original_area_s_h; original_coordinate_ID; current_exclusive_portion_ID; cumulative_final_export_ID; confirmed_original_missing_kg; signed_unexplained_original_residual; unused_stock; WIP_ID; owner_history; roll_length_m; roll_width_m; complete_roll_gross_raw_kg; complete_roll_gross_correction_kg; core_raw_kg; core_correction_kg; wrapper_raw_kg; wrapper_correction_kg; complete_roll_supply_BOM; component_manufacturing_source_ID; component_native_extent; component_B; component_D; complete_roll_inbound_stage_ID; net_paper_native_D_kg; core_material; wrapper_material; core_wrapper_portion_ID; core_wrapper_original_kg; core_wrapper_open_kg; core_wrapper_received_kg; core_wrapper_handover_kg; core_wrapper_dispatch_kg; core_wrapper_confirmed_missing_kg; core_wrapper_observed_close_kg; original_roll_owner_history; terminal_source_ID; original_owner_Q; replacement_delta; core_wrapper_transfer_in_kg; core_wrapper_transfer_out_kg; component_reference_state_proof; original_prefill_mass_record_ID; line_rectangle_m2_h; exclusive_blank_cut_m2_h; original_coordinate_feed_registration; feed_calibration_ID; preuse_loss_original_area_m2; target_prior_roll_storage_footprint_m2_s; all_prior_roll_storage_footprint_m2_s; exclusive_roll_purpose_proof | CARTON_h; PAPER_h; core_wrapper_pred_kg; core_wrapper_residual_kg; A0_s; m0_s; A_job_h; attributed_original_area_s_h; all_line_and_exclusive_area_m2; signed_unexplained_original_residual |  |
| c_asset | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; trolley_life; balance_life; weighing_bin_life | Each a is exactly one independently identified actual complete physical object/model/BOM, count=1; the card counts fractional complete-object life-cycle provisions, not repair-material kg. Restore V_a=sum_stage actual_native_extent_a_stage*B_a_stage/D_a_stage from that same object manufacture/installation, independent inbound, actual event maintenance and matching terminal-carrier treatment, each with its own unit/D before summation of identical exchanges. Stage/native scope must be proved; original unallocated full-object stages are required for this assembly, and an already owner-allocated provider stage must be restored to its independently proved full original source before this method, otherwise incomplete. Local operating electricity is excluded from V_a and remains electricity; contained maintenance water/energy/transport/treatment is excluded elsewhere. Building includes complete structure/fixed fittings, actual lighting is separate, rack/counter/POS/router/camera/NVR/logger/balance/bin/trolley are separate and excluded from building source. Fix building footprint m2, rack actual projected occupied footprint m2 including its dedicated handling clearance, counter actual occupied footprint m2, and same whole-geometry expected lifetime m2*h. For these objects e_a_h=target_reserved_footprint_m2_s/3600 in m2*h, including unused reservations, with identical geometry L_a in m2*h. For every other physical device, each actual interval i has duration_i=interval_end_s_i-interval_start_s_i and device_h_i=duration_i/3600; interval_s is exactly the derived alias duration_i for that same interval, never an independently collected substitute. e_a_h=sum_i device_h_i*class_share_a_i_h. c_asset_drivers derives the per-interval share and fixes each physical class driver/direct/shared/idle method. Require positive actual duration_i, disjoint complete intervals and sum_i duration_i=physical_timeline_end_s-physical_timeline_start_s for the ONE original outer object timeline. Its start/end refer to that single observed outer clock span, never a repeated duration term within the interval sum. Preserve actual interval_ID, asset_ID and common corrected reference clock; gaps, overlap or unknown closure are incomplete, not extra/zero hours. Their L_a and e_a_h are both physical-device h, never raw driver units. No generic capacity or future driver choice is permitted. f_a_h=e_a_h/L_a while operating; L_a is independently evidenced expected total lifetime in the SAME unit and cannot be shorter than observed history. At final retirement replace every old historical allocation by f_final_a_h=e_actual_a_h/sum_all_history_h e_actual_a_h, with complete actual positive all-history denominator. Every expected-life/BOM/source correction replaces all histories using delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a at original Q/version, never restarts manufacture or assigns a residual to retirement-period sales. LIFE_row_h=sum_matching_a f_a_h. Physical terminal objects are actual measured receiver-admitted carriers within V_a; no extra whole-device foreground waste. Unknown asset/BOM/lifetime/exposure/stage coverage is incomplete. | asset_ID; object_model; full_BOM; stage_ID; actual_native_extent_a_stage; B_a_stage; D_a_stage; native_unit; operational_exclusions; footprint_m2; clearance_m2; target_reserved_footprint_m2_s; physical_timeline_start_s; physical_timeline_end_s; class_share_a_i_h; e_a_h; L_a; expected_life_evidence; e_actual_a_h; all_history; original_Q; old_f; new_f; old_V; new_V; version; terminal_carrier_state; terminal_intake_kg; interval_ID; interval_start_s_i; interval_end_s_i; device_h_i | LIFE_row_h; V_a; delta_a_h; e_a_h |  |
| c_network | network_access | Use actual original single internet-access connection intervals in hours with independent original native connection-hour D and actual provider source B, excluding local router/CPE manufacture and electricity already named here. Count physical connection timeline once, retaining idle/failed reservation intervals. NETWORK_h=sum direct_connection_h + sum_shared connection_h*target_reserved_endpoint_connection_s/all_reserved_endpoint_connection_s. Original endpoint reservations and all-beneficiary clock map are fixed before resource use; data bytes, retail sales and summed concurrent request times do not replace physical connection hours. Proved direct-only intervals omit shared ratios; actual positive shared intervals need complete positive denominators. Remote provider energy/capital remains unless exact stage overlap is proved; internet access never silently includes payment/admin/security services. | connection_ID; interval_start; interval_end; direct_connection_h; shared_connection_h; D_network; B_network; target_reserved_endpoint_connection_s; all_reserved_endpoint_connection_s; endpoint_ID; source_ID; excluded_local_stage_ID; owner_pool; version | NETWORK_h |  |
| c_digital | payment_attempt; records_processing; security_capture; security_storage | Payment counts actual unique original authorization attempts, including failed/aborted attempts; original issued basket-line IDs and their count are frozen at authorization purpose before resources: target attempt share=target_original_issued_line_count/all_original_issued_line_count, never cloned lines or later execution shares. D_pay independently counts all original attempts over all direct owners and shared sources. Admin records use actual executed provider processing h; fixed per-stage shared allocation is independently observed reserved processor-capacity seconds, not staff physiological burden or tasks mixed with hours. Security capture counts actual uniquely identified original frames; each capture source native frame extent/B/D is independent, its all-beneficiary map is actual disjoint field-of-view floor m2*time fixed at capture and preserved forever. Storage separately measures each capture actual retained bytes*seconds/1000000000/3600=GB*h (decimal GB; GiB=1073741824 bytes); shared storage source assigns by matching all-beneficiary GB*h, with its own independent original native D and B. An empty storage/capture source with real idle resources retains independently measured reserved physical-capacity*time numerator, not a zero-byte ratio. Every service source partitions actual performed versus actually consumed nonprocessing resources and exact-final-owner versus unassigned stages under c_job; activity scalar is never an expanded environmental vector. Old capture production is not reallocated by later storage time. | attempt_ID; original_issued_line_ID; target_original_issued_line_count; all_original_issued_line_count; D_pay; B_pay; processing_stage_ID; executed_processing_h; target_reserved_processor_s; all_reserved_processor_s; frame_ID; capture_native_frame_extent; D_capture; B_capture; FOV_target_m2_s; FOV_all_m2_s; capture_owner_map; retained_bytes; retained_start; retained_end; D_storage; B_storage; reserved_idle_capacity_s; all_reserved_idle_capacity_s; source_ID; original_pool; version | PAY_h; ADMIN_h; CAPTURE_h; STORAGE_h |  |
| c_job | payment_attempt; records_processing; security_capture; security_storage; cleaning_service; sanitary_service; label_qa; incident_service; partial_medicine; partial_paper | A genuine bounded service source keeps independently proved whole-original native D over ALL direct owners plus shared sources. Cleaning native unit is original positive contracted reserved surface m2 fixed at booking, not successful worked area; all actual booked/setup/travel/failed/aborted stages remain, actual worked/completed area is separate QA. Sanitary native unit is one actual worker site-ingress-to-egress original occasion, fixed before use; freeze complete disjoint clock cells and all-purpose reserved role time including failed/unused work before allocating that occasion. QA and incident native unit is one actually issued original request at earliest application/resource reservation, not later success/specimen/child attempt; joint requests cannot be cloned per sample/carrier. For each native source u, target scalar q_u_h=actual_direct_activity_u_h+sum_shared actual_native_activity_u*fixed_matching_target_driver/all_matching_driver, preserving independent D_u across all owners. Payment driver is original issued lines, admin actual reserved processor seconds, capture original FOV m2*s, storage actual GB*h, cleaning original reserved m2, sanitary original disjoint all-purpose reserved role seconds, QA/incident/partial requests prior causal reserved handling-capacity seconds. Direct-only/proved absent shared sources omit ratios. Source environmental expansion is R_u_h=sum_exact_owner actual_raw_stage_h + sum_unassigned_stage(actual_stage_native_activity*B_stage/D_stage)*remaining_same_stage_owner_share. Performed processing and actually consumed nonprocessing/pre-issue resources are independent actual stage extents, never deleted by zero successes/executed activity/request count. A direct-native no-issued-request branch uses actual source native activity/B/D and fixed same-stage remaining drivers in EXT_direct_h, without inventing a request or evaluating count0/D0. Exact already-final-owner stage raw quantities bypass already-applied layers; prove B_all=B_unassigned+sum_all_h B_exact_h for original source/extent. Native card scalar q/D does not re-expand exact-owner or zero-count direct-native resources a second time. Service full source covers actual remote/provider tools, water, chemicals, energy, freight and treatment only to its signed original boundary; local named asset/utility stages are excluded with exact IDs, never assumed. Actual contained transport/treatment/asset sub-sources first follow their physical methods and retain native D before job owner attribution; no generic processing-time override. | source_ID; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; original_pool; original_Q; version | R_u_h; q_u_h; EXT_direct_h |  |
| c_transport | loaded_transport; empty_transport; idle_transport | Measure each original vehicle trip and disjoint loaded/empty/powered-stationary segment. Loaded scalar tkm=actual matching loaded payload_kg/1000*actual_distance_km; weigh whole actual travelling object set with independent nontravelling-holder tare, or loaded vehicle minus matched operating-configuration tare with independently measured noncargo-state correction. Reconcile measured payload to native provider payload plus disjoint excluded travelling objects; excluded objects retain their own source responsibility. Empty scalar vehiclekm=observed empty route distance, powered stationary scalar vehicleh=observed stationary duration_s/3600, never zero tkm as their replacement. Before departure prove actual governing mass or volume capacity from vehicle technical limit/tare or measured usable cargo geometry and actual load; freeze all actual causal reservations including failed/unused reservations in that same binding unit. At EVERY remaining source→consignment→event→original-purpose-owner layer, use mode-matching drivers: loaded actual matching payload*distance, empty frozen reserved binding capacity*empty distance, idle frozen reserved binding capacity*stationary seconds. L_h/E_h_transport/H_h are sums of actual full-source mode scalar times only remaining matching ratios, or actual already-assigned scalar with applied-layer proof, never whole scalar with factor simply omitted. Independent native provider D/B stays in its matching tkm/vehiclekm/vehicleh scope. Positive source shares require complete positive same-unit all-beneficiary denominator; actual direct-only stages omit ratios. Unknown binding basis, empty/idle provider coverage or stage-owner mapping is incomplete. Preserve failed trips, returns and real manual handling in their actual native stage, never invent a truck movement. | trip_ID; segment_ID; source_ID; mode; loaded_payload_gross_kg; nontravelling_holder_tare_kg; vehicle_loaded_kg; matched_vehicle_tare_kg; noncargo_correction_kg; actual_distance_km; stationary_duration_s; payload_scope; excluded_travelling_objects; capacity_limit_kg; cargo_geometry_m3; actual_binding_unit; frozen_reservation_capacity; all_reservation_capacity; layer_target_loaded_payload_distance; layer_all_loaded_payload_distance; layer_target_empty_capacity_distance; layer_all_empty_capacity_distance; layer_target_idle_capacity_time; layer_all_idle_capacity_time; assigned_scope; actual_assigned_scalar; applied_layers; D_transport; B_transport; stage_owner; event_ID; original_pool; version | L_h; E_h_transport; H_h |  |
| c_waste | sealed_supplier_return; opened_supplier_return; medicine_carrier; paper_carrier; treat_medicine; treat_paper; partial_medicine; partial_paper | Measure each actual external custody movement once by unique carrier/portion/consignment/event/return ID and state. At each dispatch/intake/state endpoint, net_kg=(gross_raw_kg+gross_correction_kg)-(tare_raw_kg+tare_correction_kg); signed corrections are independently traceable true-minus-indicated corrections including applicable zero/drift once, so the recorded zero/drift observation is QA and not subtracted again. D=calibrated dispatch gross minus actual external nontravelling holder tare; R=independently measured matching receiver pre-treatment intake net kg; U=unique ORIGINAL pre-treatment intake portions actually completely treated under the matching whole-carrier source, not dispatch, receipt only, unfinished portions or wet treated-output mass. Whole direct D is never reduced by stock again; target D uses actual directly measured subdivision first or same-state source portion kg/all source portion kg once, preserving actual assigned scope. At every remaining shared complete-treatment layer use completed-original-U kg/sum identical completed-source-set U kg, never an unfinished denominator or a second target share. Treatment input is U_h/Q_h with matching independent source B/D; carrier output is custody-only and has no extra treatment/avoided-production credit. Partial/failed/rejected handling retains actual original request count under c_job plus actual directly measured stage-native resource extents assigned to the exact source/portion/purpose owner; this route requires independent physical subdivision/submeters and time logs for these partial resource stages, not an unmeasured shared pool or future choice of mass/time driver. If subdivision cannot be proved, partial source completeness fails. No-issued-request actual resources use EXT_direct_h under c_job without a fictitious count; a request count of zero never deletes performed/pre-intake/nonprocessing resources. Full-U versus partial exact source/event/stage sets are mutually exclusive; later full completion replaces earlier owner/raw vectors at original pool/Q/version. Held waste balance: P_pred=P_open+actual_condemned_kg+actual_returned_kg+independent_same_retained_state_change_kg-actual_dispatch_kg-actual_sample_exit_kg-confirmed_missing_kg. State-change kg requires independently measured same retained portion start/end net weights/times and no-event proof; it is never solved from closure or assumed emission. P_observed_close-P_pred is signed unexplained gain/shortage. Physically returned carrier kg is separate from status edits; supplier responsibility transfer needs c_goods T proof. For paper_carrier/treat_paper/partial_paper the admitted complete mixed carrier is actual coated paper/paperboard/polyethylene-film only, including verified original paperboard cores and polyethylene wrappers, with actual signed constituent/state acceptance. Unknown or other nonpaper wrapping cannot hide under a paper name. Retain original-roll core/wrapper portion and original-owner/Q/version linkage under c_packing before any remaining c_waste share; already assigned portions keep actual assigned kg and skip that layer alone. | carrier_ID; portion_ID; consignment_ID; event_ID; return_ID; carrier_state; constituent_BOM; receiver_admission; dispatch_gross_kg; dispatch_external_holder_tare_kg; receiver_gross_kg; receiver_external_holder_tare_kg; direct_target_D_kg; source_portion_kg; all_source_portion_kg; unique_original_U_kg; completed_source_set; layer_completed_U_kg; all_layer_completed_U_kg; D_treatment; B_treatment; completion_stage_ID; partial_native_extent; partial_native_unit; partial_stage_B; partial_stage_D; partial_subdivision_proof; partial_stage_clock; exact_owner_proof; full_partial_exclusion; P_open; actual_condemned_kg; actual_returned_kg; independent_same_retained_state_change_kg; retained_portion_ID; start_net_kg; end_net_kg; start_time; end_time; no_event_proof; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; P_observed_close; supplier_return_count; opened_return_kg; original_pool; original_Q; version; gross_raw_kg; tare_raw_kg; gross_correction_kg; tare_correction_kg; state_start_gross_raw_kg; state_start_tare_raw_kg; state_start_gross_correction_kg; state_start_tare_correction_kg; state_end_gross_raw_kg; state_end_tare_raw_kg; state_end_gross_correction_kg; state_end_tare_correction_kg; original_roll_ID; core_wrapper_portion_ID; core_wrapper_original_kg; original_roll_owner_history; original_owner_Q; replacement_delta | D_medicine_h; D_paper_h; U_medicine_h; U_paper_h; N_sealed_return_h; M_opened_return_h; PARTIAL_medicine_h; PARTIAL_paper_h; P_pred; waste_residual |  |
| c_complete | all inventory rows | Complete each identical exchange/property/unit x as RETAIL_h_x=(CORE_h_x+sum disjoint EXT_h_x)/Q_h, where CORE retains W_F_h and actual attributed E_h, and EXT restores packing, asset, network/digital/job, transport, complete treatment and actual zero-request/direct-native partial resources in their original native B/D. Native scalar cards are the activity links, not separately added environmental burdens beside their expansion. Preserve exact source/event/stage/extent/owner/version deduplication across CORE and EXT, independent original D and old/new Q; restore a normalized external z to raw original extent before summation, never add kg to MJ or normalized values to raw numerators. Whole-source responsibilities are never inferred from current waste mass. Q and every evaluated native D/L must be finite positive; proved absent unused ratios are omitted before evaluation, unknown quantities/identity/coverage/fate remain incomplete. No fabricated factors/default ranges or automatic credits. For the generic Inputs, native_activity, B_provider and D_provider are aliases of the identical actual source-stage activity/B/D already collected in its linked protocol (goods a_W_o/B_W_o/D_W_o or I_stage_activity/B/D, packing actual_native_extent_s/B_s/D_s, assets actual_native_extent_a_stage/B_a_stage/D_a_stage, network/digital/job or transport/treatment own native fields). They are not new independent measurements or a common numerical denominator. property and unit are the actual exchange property/unit metadata of those original vectors; preserve it at every sum. CORE_h_x is exactly the disjoint W_F_h plus attributed E_h exchange components; EXT_h_x/EXT_direct_h are the actual disjoint restored source exchange components defined above. old_version and new_version are the retained earlier and replacement source/owner/Q record versions, not a second activity. | CORE_h_x; W_F_h; E_h; EXT_h_x; EXT_direct_h; native_activity; B_provider; D_provider; property; unit; source_ID; event_ID; stage_ID; original_pool; original_Q; Q_h; old_version; new_version | RETAIL_h_x |  |
| c_symbols | all inventory rows | For each asset card r, LIFE_r_h=sum actual matching same-model objects f_a_h under c_asset. In c_job actual scalar aliases are PAY_h=q_payment_h; ADMIN_h=q_admin_h; CAPTURE_h=q_capture_h; STORAGE_h=q_storage_h; CLEAN_h=q_cleaning_h; SAN_h=q_sanitary_h; QA_h=q_label_qa_h; INCIDENT_h=q_incident_h; PARTIAL_medicine_h=q_partial_medicine_h; PARTIAL_paper_h=q_partial_paper_h. Each u is the actual native service type with precisely the driver and unit fixed in c_job/c_digital/c_network, not a selectable alternative. Method symbols with indices retain identical spelling across languages. | f_a_h; q_u_h | LIFE_r_h; PAY_h; ADMIN_h; CAPTURE_h; STORAGE_h; CLEAN_h; SAN_h; QA_h; INCIDENT_h; PARTIAL_medicine_h; PARTIAL_paper_h |  |
| c_asset_drivers | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; trolley_life; balance_life; weighing_bin_life | Build one independently timed physical-object timeline including powered/unpowered availability, active, idle, failed/unused reservations, maintenance and all actual beneficiaries. Disjoint intervals sum to observed elapsed seconds; off-site or unavailable intervals retain their actual named purpose, never vanish because no sale occurred. Direct-only actual object intervals have class_share_a_i_h=1 for their single documented beneficiary and 0 for others without a shared ratio. Shared intervals use the fixed class numerator divided by its complete same-unit all-beneficiary sum, including unused/failed reservations; unknown map or a positive shared interval with no positive denominator is incomplete, never a zero or successful-sales fallback. Keep device-instance sets and original purpose/version disjoint. Building/rack/counter use the measured geometry and target_reserved_footprint_m2_s already fixed in c_asset. POS/receipt-printer: driver checkout_slot_s_h is actual single-terminal checkout-slot seconds, with unique terminal_slot_ID, start/end and original purpose reservation before use. For a shared basket slot only, subdivide that one slot by frozen target_original_issued_line_count/all_original_issued_line_count, retaining failed/aborted issued lines; no cloned lines or repeated full slot. Idle/unused slots use their original pre-use signed checkout availability reservation map, never later sales. Router/CPE: driver forwarding_reserved_bps_s_h=sum configured reserved forwarding_bandwidth_bps_h*interval_s from actual router QoS/path reservation configuration and timestamps; reservations cover all forwarder capacity beneficiaries and technical throughput, retain idle/zero-byte reservations and do not copy one link reservation to each carried purpose. Camera: driver camera_FOV_union_m2_s_h is measured disjoint original field-of-view floor-purpose polygon union area*time from actual camera placement/calibrated geometry, including unchanged idle surveillance reservations; overlapping polygons are unioned once before beneficiary partition. NVR: driver nvr_reserved_bytes_s_h=sum actual independently issued recording/storage reserved capacity bytes*interval_s, including empty/failed reserved volumes. Freeze camera/capture-purpose ownership at capacity reservation using the original disjoint FOV map; retained bytes or later playback never reassign original capacity history. Luminaire: driver light_served_floor_union_m2_s_h uses measured actually served floor polygons and their pre-use disjoint beneficiary-purpose reservation clock; union overlapping illuminated polygons once and retain closed/idle lighting reservations, never nominal watts or whole floor copied to every SKU. Trolley: driver trolley_reserved_payload_kg_s_h is actual signed pre-movement reserved cargo kg*observed trolley interval seconds, retained through loaded, empty, idle and failed intervals. Independently verify rated allowable payload/tare and actual cargo geometry/physical eligibility; this shared trolley method admits only an evidenced mass-binding reservation regime, otherwise use direct-only evidence or this route is incomplete pending an explicit new method, not a modeller-selected volume substitute. Balance: separate actual active single-pan weighing slots from idle/unused availability slots. Active slot driver balance_carrier_kg_s_h is measured net actual carrier kg assigned to original purpose times observed slot seconds; one mixed carrier partitions its independently measured original same-state constituent portions once, not full slot copied to each owner. Idle driver balance_reserved_slot_s_h is the pre-use signed weighing-slot availability reservation seconds, retaining failed/unused requests. Weighing-holder bin uses its own independent actual bin timeline: active bin_carrier_kg_s_h follows actual independently weighed original carrier portions times actual bin occupancy seconds; idle bin_reserved_slot_s_h is its pre-use signed holder-availability slot reservation seconds. The pan and bin are separate physical objects; their own direct-only/shared/idle interval sets each close fully. Temperature logger: driver served_zone_union_m2_s_h uses actual mapped disjoint served-zone floor-purpose union*time over one device timeline, including idle reservations; integral channels/probes cannot each multiply a whole physical device h. Device class_share_a_i_h is calculated separately per disjoint active/idle mode, then only attributed physical-device h are summed, never unlike driver units. Every pre-use reservation is a real timestamped operational reservation with complete original purpose evidence; a retrospective convenient schedule is invalid. For each actual shared interval/mode define all_class_driver_sum_i=sum_all_beneficiaries fixed_same_unit_class_driver, then class_share_a_i_h=fixed_same_unit_class_driver_h/all_class_driver_sum_i. The same-slot basket subdivision occurs inside its checkout driver once. all_class_driver_sum_i and class_share_a_i_h are derived aliases, not independent raw fields. Index all actual interval records by i within asset_ID. Calculate duration_i=interval_end_s_i-interval_start_s_i, device_h_i=duration_i/3600 and interval_s=duration_i. Every bandwidth/byte/camera/light/trolley/bin driver containing interval_s uses this same per-i duration; active slot/occupancy seconds must be actual disjoint subintervals inside that i, not the outer full timeline. all_class_driver_sum_i and class_share_a_i_h belong to that identical i/mode and its full actual beneficiary set. Reconcile timeline_residual_s=sum_i duration_i-(physical_timeline_end_s-physical_timeline_start_s) against actual corrected reference-clock/uncertainty and complete observed interval boundary linkage; report residual/gaps/overlaps with actual source records rather than expanding or filling them. No interval may receive the whole outer physical timeline again. | asset_ID; row_id; original_purpose_ID; reservation_ID; reservation_created_time; interval_start_s_i; interval_end_s_i; interval_mode; all_beneficiary_IDs; direct_only_proof; terminal_slot_ID; checkout_slot_s_h; target_original_issued_line_count; all_original_issued_line_count; checkout_idle_reservation_map; forwarding_bandwidth_bps_h; forwarding_reservation_configuration; forwarding_technical_capacity_bps; camera_position_ID; FOV_polygon_coordinates; FOV_geometry_calibration; camera_FOV_union_m2_s_h; nvr_capacity_reservation_ID; nvr_reserved_capacity_bytes_h; nvr_capacity_owner_map; light_served_polygon_coordinates; light_served_floor_union_m2_s_h; trolley_reserved_payload_kg_h; trolley_rated_payload_kg; trolley_actual_tare_kg; trolley_cargo_geometry_m3; trolley_mass_binding_proof; balance_slot_ID; balance_carrier_net_kg_h; balance_active_slot_s; balance_reserved_slot_s_h; bin_slot_ID; bin_carrier_net_kg_h; bin_occupancy_s; bin_reserved_slot_s_h; served_zone_union_m2_s_h; all_class_driver_sum_i; physical_timeline_coverage; reservation_absence_or_unknown_proof; original_pool; version; interval_ID; physical_timeline_start_s; physical_timeline_end_s; corrected_reference_clock_ID; physical_timeline_clock_uncertainty_s | class_share_a_i_h; all_class_driver_sum_i; duration_i; device_h_i; interval_s; timeline_residual_s |  |
| c_temperature | retail_service; logger_life; label_qa | Before operation freeze the actual lot-label criterion lower_C/upper_C and its actual time basis, admitted storage-zone/pack configuration, actual sensor/logger/reference serials/positions/firmware and an engineering decision uncertainty budget decision_budget_C with scientific justification. The budget is not a label tolerance or legal excursion allowance. This PCR uses conservative every-interval containment for qualifying acceptance; it grants no unlabelled out-of-range duration or averaging allowance. Use an independently calibrated traceable reference temperature channel with documented response/error bounds, not the logger under test as its own reference. Retain all raw reference and logger temperature/time sequences and independently commanded actual rising/falling ramp and step challenges across BOTH actual label thresholds, stable levels, worst admitted spatial positions/door/occupancy/environmental regimes, start/end clock pairs and actual resets. Keep full input-crossing and response-tail windows until the predeclared reference-derived stable-state/hold criterion is met; reserve independent held-out challenge trials rather than fitting and validating on identical data. Calibration signed correction c_T_i means true-minus-indicated: T_i=T_raw_i+c_T_i, applied once. Correct logger time t_i=clock_rate_ratio*t_raw_i+clock_offset_s from independently paired reference-clock observations spanning the full actual interval and each reset segment, with actual conservative clock_error_s. Establish independently justified positive finite physical_rate_bound_C_s for the entire admitted environmental/spatial operating envelope from independent physical/control-envelope evidence and reference challenges. An observed maximum slope alone is NOT such a guaranteed bound. Prove actual operating regimes remain within that envelope for every interval; unknown coverage or a detected outside-envelope condition invalidates the affected interval. Obtain conservative response_lag_bound_s, calibration_error_C, reference_error_C, resolution_error_C and spatial_error_C from traceable calibration/response/spatial qualification plus held-out threshold-crossing recovery; these are absolute upper bounds covering actual instruments/configuration, not fitted standard deviations without coverage proof. For each held-out trial, map both corrected time series to independent reference times, measure upward/downward crossing-time discrepancy and full temperature error including delayed tails, and require both to lie inside the declared lag/clock/error envelope and decision budget; missed crossing, sign/clock ambiguity or failed recovery makes qualification incomplete. Define U_static_C=calibration_error_C+reference_error_C+resolution_error_C+spatial_error_C+physical_rate_bound_C_s*response_lag_bound_s. qualified_max_gap_s=min(declared_max_gap_s,(decision_budget_C-U_static_C)/physical_rate_bound_C_s-2*clock_error_s); it must be finite positive and the actual configured sampling interval cannot exceed it. All numeric limits come from actual predeclared scientifically justified instrument/configuration qualification, never an invented legal/default cadence. For adjacent corrected actual samples i/j in the SAME zone/configuration/continuous no-reset segment, delta_s=t_j-t_i must be positive and no greater than qualified_max_gap_s. Conservative bound for the entire interval is [min(T_i,T_j)-U_static_C-physical_rate_bound_C_s*(delta_s+2*clock_error_s), max(T_i,T_j)+U_static_C+physical_rate_bound_C_s*(delta_s+2*clock_error_s)]. Accept storage interval only when this whole interval bound is contained within the actual label-compatible [lower_C,upper_C], valid qualification/envelope/clock/calibration evidence covers it, and every receipt-to-handover storage instant including endpoints is covered by contiguous accepted intervals. A bound crossing either threshold is indeterminate/nonqualifying pending actual disposition; a point/mean inside range does not cure it and no grace period is invented. Gaps, missing endpoint/reset boundaries, expired qualification, unknown spatial regime or uncertainty are incomplete and may not be linearly interpolated, extrapolated, clamped or filled from average temperature. Actual label-incompatible intervals and unresolved condition histories prevent qualifying Q; revocation and original W/I/fate corrections follow c_goods/a_pool. The actual qualification/reference instrument and its consumed resources belong to the genuine original label_qa condition-inspection request under c_job with complete real instrument/BOM/native scope, local logger/electricity stages excluded once. No actual QA provider is asserted acquired; missing qualification-source scope remains incomplete. qualification_original_record_ID is the unique immutable underlying qualification record ID within qualification_source_request_ID; qualification_source_original_record_ID is its actual source-system original ID, with a one-to-one mapping retained in that same record. cp_goods and cp_services read this IDENTICAL qualification_original_record_ID/source pair. Their generic original_record_ID for this qualification view equals qualification_original_record_ID; unrelated goods event original_record_ID remains separately typed and is not relabelled. This is two one-process views of one measurement/source record, not two measurements, native activities or source expansions. | actual_label_ID; lot_ID; lower_C; upper_C; actual_label_time_basis; storage_zone_configuration; actual_sensor_position; logger_serial; logger_firmware; reference_serial; reference_calibration_certificate; reference_response_bound; decision_budget_C; decision_budget_scientific_basis; declared_max_gap_s; qualification_protocol_frozen_time; qualification_source_request_ID; qualification_instrument_BOM; qualification_stage_native_extent; qualification_stage_B; qualification_stage_D; challenge_ID; heldout_trial_ID; challenge_command_time; challenge_command_temperature_C; challenge_ramp_or_step_state; challenge_regime_ID; challenge_spatial_position; raw_reference_temperature_C; raw_reference_time_s; raw_logger_temperature_C; raw_logger_time_s; T_raw_i; c_T_i; t_raw_i; reference_clock_pair_start; reference_clock_pair_end; clock_rate_ratio; clock_offset_s; clock_error_s; reset_segment_ID; reference_stable_criterion; reference_hold_criterion; observed_response_tail; physical_rate_bound_C_s; independent_physical_rate_envelope_proof; actual_interval_regime_evidence; response_lag_bound_s; calibration_error_C; reference_error_C; resolution_error_C; spatial_error_C; heldout_crossing_time_error_s; heldout_temperature_error_C; missed_crossing_flag; qualified_configuration_valid_start; qualified_configuration_valid_end; configured_sampling_interval_s; interval_start; interval_end; endpoint_sample_ID; gap_start; gap_end; actual_disposition; original_ID; original_pool; version; qualification_original_record_ID; qualification_source_original_record_ID; original_record_ID | U_static_C; qualified_max_gap_s; temperature_interval_lower_C; temperature_interval_upper_C; storage_interval_acceptance |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | Before use bind each exact flow object/state/type/property/unit/medium to an official direct response and matching receipt/hash, or keep it explicitly unverified. Historical public observations are not fresh live checks. Manufacturer names and NDC/UNII are not Tiangong UUIDs. Unknown field quantities, suppliers and recipients are collected by these fixed methods; missing methods or unknown source extent cannot be delegated. | Official raw responses, hashes, original label and actual matched source boundaries |
| q_measurement | all inventory rows | Use traceable count/event IDs, independently calibrated gross/tare scales, continuous same-meter registers and qualified logger clocks/cadence. Record calibration range/correction, reset/replacement, timestamps, coverage, gaps and uncertainty; no nominal mass, count*labelled active amount conversion to whole product mass, mean-temperature acceptance or stock-closure inference. Verify independent source D, all-beneficiary drivers and full original history before normalization. Actual c_temperature reference/response/clock/physical-envelope qualification and conservative whole-interval decision are mandatory; self-declared cadence or a fitted maximum observed slope does not establish coverage. | Calibration certificates, original raw ledgers, independent reconciliations and gap/uncertainty register |
| q_range | all inventory rows | No quantitative empirical ranges are adopted. Retain unresolved range evidence needs for actual electricity, losses, packing and treatment; collect actual compatible observations with uncertainty before any benchmark is proposed. A label specification is identity/acceptance evidence, never a measured LCI/default performance/compliance interval. | Source applicability and unresolved evidence register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_reference | all inventory rows | Verify b_scope/b_ambient, c_goods and a_pool before any qualifying Q: one actual complete configuration and channel, continuous actual label-compatible storage, intact factory carton/seal and actual final-valid acceptance. Financial changes, quarantine, failed handovers and original source ownership remain separate. All card bases are reference_flow and share one final Q. |  |
| v_sources | all inventory rows | Check each actual scalar, native D/B, whole-object/service/BOM scope, fixed complete same-unit drivers, applied layers and historical replacements under a_source/c_asset/c_job/c_transport/c_waste/c_complete. Complete-U and partial resources, physical carrier versus original source, and local versus provider-contained stages remain disjoint. Unknown/negative unresolved residuals are investigated with uncertainty, never clamped, credited or treated as zero. |  |
| v_projection | all inventory rows | Compare actual English/Chinese parsed cards, every protocol field, raw/derived inputs, formulas, units, conditions, negation, boundaries and source uses. Keep all mandatory obligations in supported rule/protocol/quality fields and regenerate structured normally. Schema/fingerprint/finite check passing is integrity evidence, not scientific or publication approval. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Incremental specialized-store retail service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only actual compatible b_scope/b_ambient configuration with all source/collection/completion conditions satisfied |
| excluded_use | Clinical efficacy, medicine use/end-of-use, loose dispensing, cold chain, other channels and whole-leaf equivalence |
| required_metadata | All required qualifiers; actual original labels/pool/gates/native sources/ownership/version and exact exclusions |
| required_quality_disclosure | Unverified flow identities, missing data/scope/fate, storage gaps, uncertainty and scientific review needs; no zero substitution |
| update_trigger | Changed configuration/label/channel/plant/source/ownership, revised lifetime/late acceptance or new evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | United Nations Statistics Division, CPC 3.0 subclass 62273, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62273 ; retrieved 2026-11-23 | Official note points to pharmaceutical goods group 352; classification scope only, not whole-leaf PCR equivalence. |
| kenvue-caplets | handbook | Kenvue Brands LLC, TYLENOL Extra Strength Caplets, https://www.tylenol.com/products/headache-pain-relief/tylenol-extra-strength-caplets ; retrieved 2026-11-23 | Manufacturer 225 count and acetaminophen 500 mg per caplet, webpage 20–25 degC storage and carton/inner-seal condition; webpage warns actual pack may differ, so actual lot label/site records remain mandatory. No dosing or marketing claims adopted. |
| kenvue-label | official_guidance | Kenvue submitted label in DailyMed, setid 103d109d-f520-409c-8da2-eb6b0fbec891, https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=103d109d-f520-409c-8da2-eb6b0fbec891 ; label updated 2026-07-22; retrieved 2026-11-23 | Packaging table NDC 50580-937-15 states one carton with one bottle containing 225 tablets; product information identifies acetaminophen film-coated tablet with 500 mg per tablet. Other packs and generic pouch wording do not replace actual carton label; NDC/UNII are not Tiangong UUIDs and this source grants no compliance or site-LCI approval. |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapter 9 printed page 63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Actually read general subdivision/physical-relationship allocation principles; specific drivers/formulas are explicit PCR design, not standard-prescribed values/certification or a full conformity claim. |
