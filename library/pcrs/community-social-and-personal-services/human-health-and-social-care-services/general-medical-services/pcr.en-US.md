---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.general-medical-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# General medical services

## 1. Scope and Applicability

This PCR covers general medical prevention, diagnosis and treatment of physical and/or mental diseases by doctors of medicine, including consultations and physical check-ups. The category is not limited to one disease, anatomical region, provider, institution or brand. It includes general practitioners' practices, hospital outpatient clinics, homes, firms, schools, telephone, Internet and other actual delivery settings. General mental-health assessment, prevention and treatment remain in scope; specialist psychiatric consultation is a different service. Remote delivery does not by itself make a service specialized (`un-cpc-2025`).

Exclude hospital inpatient services (9311), specialist outputs such as specialty consultation/therapy (93122), dental services (93123), and independent non-doctor nursing or childbirth outputs. Classify actual professional function and supplied output; a general medical contact may use an external specialist, laboratory or imaging contribution without relabelling every contact as specialized. Independently delivered laboratory analysis (93195) and diagnostic imaging (93196) remain distinct outputs; inputs included under the general provider's declared responsibility are bounded and counted once. Uncertain functional boundaries require review rather than choosing by room, channel or payment label.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.general-medical-services |
| classification_refs | CPC 3.0 five levels: 9 Community, social and personal services → 93 Human health and social care services → 931 Human health services → 9312 Medical and dental services → 93121 General medical services. Semantic exact scope; accepted mapping is separate governance. |
| covered_products | Whole general medical function across preventive check-up, assessment/diagnosis, treatment and general follow-up, physical and mental conditions, all stated settings/channels. |
| excluded_products | Hospital inpatients; independently delivered specialist/dental/non-doctor outputs; laboratory/imaging outputs as independent final products. A referral is not itself proof that referred care occurred. |
| representative_product | One documented delivered general medical service event with declared clinical function, case/context and channel; no particular clinic or condition is representative of the entire category. |
| production_route | Request and clinical triage → general medical assessment/prevention/diagnosis/treatment → actual sampling/testing or medicine supply if included → documented advice, results handling/referral and event closure; physical, digital and travel support as used. |
| market_state | Delivered medical service; not cure, a disease-free year, an appointment booking, an app message or a prescription alone. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared general medical preventive/diagnostic/treatment function, including the event's specified records, results and handover responsibilities. |
| How much | 1 delivered service-event Item(s). Q is the finite positive number of unique delivered events in one comparable function/channel/case-mix stratum. |
| How well | Declare doctor role, intended clinical function, presenting need/complexity, actual supplied care/outcome, channel, setting and physical/digital adjunct scope. Equal counts or minutes do not prove clinical equivalence. |
| How long or cycle | One traceable event from accepted clinical work through documented closure, including defined linked administrative/results/referral and asynchronous work. Retention and waste/asset tails have explicit assigned scope. |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | General medical service event |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | clinical function and event grouping rule; doctor professional role; condition/need, complexity and risk; clinic/outpatient/home/firm/school setting; face-to-face/home-visit/telephone/video/asynchronous channel; delivered/failed/cancelled status and actual outcome; event timestamps; included medicine/test/referral responsibilities; supplier native references; clinician/patient endpoint and travel responsibility; physical/digital capital and retention tails; geography/year and cohort |

Declare every qualifier. A service event is not every call/message: predefine which connected tasks/results form one delivered function and reconcile duplicates, retries, transfers and separately commissioned follow-up. Cancelled/no-show/failed attempts are not successful output events; retain their incurred burdens in the responsible cohort/readiness ledger rather than deleting them. Clinical failure within a delivered event remains in Q. Do not pool function, complexity or channel strata into a comparative average without an explicit composition model. Count-property support is only a dimension; it does not verify service-flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| event_count | service_output | Number of items | Item(s) | Use cp_event; unique delivered events in the same declared stratum, Q > 0 and finite. Minutes, messages, patients, prescriptions and tests are not automatically service events. |
| native_units | all inventory rows | Native exchange dimension | native unit | Collect full attributable event and support-period quantities, preserve native dimensions and divide by Q once. Supplier reference R and allocation-driver totals must be finite positive; bridge other dimensions with actual evidence. |
| stocks_and_life | all inventory rows | Consumption and lifetime fractions | native unit | Use consumed external batches rather than all purchases; preserve unused closing stock and internal recovery. Capital uses an evidenced positive same-driver lifetime denominator and cumulative disjoint fractions; no default reuse, device life or travel/ICT factor. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined request and patient baseline, provider responsibility, event/task linkage and opening material/asset stocks; prior illness is context, not a manufactured input. |
| starting_condition_role | Entry to the supplied general medical function; no assumed cure or substitution for another channel. |
| product_classification_scope | Complete CPC 93121 general medicine across stated settings and channels, physical and mental health. |
| recursive_input_rule | A purchased same-category professional contribution has one disjoint task and native supplier reference; do not add a complete supplier event and duplicated own activities or count two final outputs for one delivered function. |
| upstream_dataset_requirement | Cradle-to-delivery actual medicines/consumables, utilities, communications and transport; responsibility-assigned clinical/ICT/vehicle/building manufacture, maintenance and end-of-life; record retention and actual waste treatment, with overlap controls. |
| disclosure | Function/channel/case mix, adjunct delivery, supplier and medicine boundaries, endpoints/travel, capital lifetime, idle/failed resources, future stocks, retention and uncertainties; missing is not zero. |

A face-to-face contact can still use digital records and laboratory logistics; a remote contact can require clinician workspace, both endpoints, networking/hosting, connected devices, medicine delivery, sampling or subsequent referral. A home/firm/school visit uses actual provider travel and portable resources. No channel establishes zero physical or digital input (`un-cpc-2025`; `who-telemedicine-2022`).

Core care includes actual provider-supplied/administered medicines, sampling/tests and required results/referral coordination within the declared commissioned function. A prescription or referral alone creates no assumed medicine consumption or completed specialist care. Patient-filled prescriptions and downstream specialist/inpatient treatment outside that responsibility are separately bounded extension scenarios; they are neither silently included nor assigned zero actual burdens if the chosen package includes them. Purchased complete laboratory/hosting/transport services and their own component inventories are alternative representations for the same supplied contribution.

Required clinician travel and supplied diagnostic-sample logistics belong to the service. Declare responsibility for necessary patient/companion trips and necessary patient endpoints; report their actual attributable quantities when within the chosen service-access boundary and separately disclose an extension when outside the core provider boundary. Do not replace actual trips with assumed avoided journeys, or assume an existing phone, shared room or household connection has no service-attributable manufacture, use or readiness. Unrelated residence/commuting and background household activity are outside only when the boundary and share rationale are explicit.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_category | whole category | Preserve general physical/mental medical function and all channels; separate actual inpatient/specialized outputs by function. | un-cpc-2025 |
| b_primary | care delivery | Comprehensiveness, continuity and coordination are service-context qualities; primary health care as a whole is broader than this doctor-delivered product category. | who-primary-care-2026; un-cpc-2025 |
| b_digital | digital and hybrid contribution | Map actual clinical workflow, scope, channels, hardware, records, sampling and referral links; telemedicine is integrated service delivery, not a zero-resource alternative. | who-telemedicine-2022 |
| b_lifecycle | all processes | Use complete disjoint supply and capital boundaries, actual stock consumption and downstream treatment; missing/proxy data remains disclosed. | ghg-product-2011; who-waste-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_clinical | General medical function and actual adjuncts | required | Each supplied event; individual clinical products/tests only if actually supplied | Disjoint contribution to delivered event | 1 Item(s) |
| p_digital | Clinical communication, records and endpoints | conditional | Actual communication/records/hosting or endpoint use in any channel | Disjoint contribution to delivered event | 1 Item(s) |
| p_support | Clinical premises and support | conditional | Actual facilities, utilities, hygiene, cold chain and capital responsibility | Disjoint contribution to delivered event | 1 Item(s) |
| p_mobility | Service travel and logistics | conditional | Actual own or purchased visits, access and specimen logistics; conditional own combustion | Disjoint contribution to delivered event | 1 Item(s) |
| p_waste | Segregated downstream waste handling | conditional | Actual service-owned waste and wastewater | Disjoint contribution to delivered event | 1 Item(s) |

Cards identify concrete candidate exchanges; they are not mandatory treatment or a complete bill of materials. Confirm actual occurrence or evidenced absence for each card. Add separate atomic cards/protocols for every other actual medicine, vaccine, test reagent, diagnostic device, fuel, refrigerant, packaging, transport/telecom service, waste and elementary pollutant before claiming completeness. No grouped placeholder or source title establishes a Tiangong identity. No industry intensity or clinical dose range is prescribed.

### Process: General medical function and actual adjuncts (`p_clinical`)

#### Inputs

##### Product flows

###### Paracetamol tablets (`paracetamol`)

Actual supplied/administered product only; record strength, formulation and product mass; a prescription alone is not proof of dispensing.

- Selected flow: Paracetamol tablets
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual supplied/administered product only; record strength, formulation and product mass; a prescription alone is not proof of dispensing.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Amoxicillin capsules (`amoxicillin`)

Actual supplied/administered product only; record formulation, strength, batch and discarded stock separately.

- Selected flow: Amoxicillin capsules
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual supplied/administered product only; record formulation, strength, batch and discarded stock separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Inactivated influenza vaccine suspension (`influenza_vaccine`)

Only for actual preventive vaccination in the supplied service; record formulation, net filled volume, density, cold-chain scope and wastage; no default vaccine or schedule.

- Selected flow: Inactivated influenza vaccine suspension
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Only for actual preventive vaccination in the supplied service; record formulation, net filled volume, density, cold-chain scope and wastage; no default vaccine or schedule.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Sodium chloride irrigation solution, 0.9% (`saline`)

When used for actual general medical treatment; separate formulation mass, dilution if any and container.

- Selected flow: Sodium chloride irrigation solution, 0.9%
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used for actual general medical treatment; separate formulation mass, dilution if any and container.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Medical oxygen (`oxygen`)

When actual rescue/support use occurs before handover; record species mass or volume with pressure/temperature/density evidence; do not infer routine use.

- Selected flow: Medical oxygen
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When actual rescue/support use occurs before handover; record species mass or volume with pressure/temperature/density evidence; do not infer routine use.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Ethanol hand-disinfectant solution, 70% by volume (`ethanol`)

Only when this exact formulation is used; record actual formulation concentration, density and consumption; other disinfectants are separate exchanges.

- Selected flow: Ethanol hand-disinfectant solution, 70% by volume
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Only when this exact formulation is used; record actual formulation concentration, density and consumption; other disinfectants are separate exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Single-use nitrile examination glove (`glove`)

When used; count individual gloves and convert using measured/supplier net mass per glove, not per pair.

- Selected flow: Single-use nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used; count individual gloves and convert using measured/supplier net mass per glove, not per pair.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Sterile cotton gauze swab (`gauze`)

When used; record dry supplied swab mass apart from packaging and eventual contaminated wet waste.

- Selected flow: Sterile cotton gauze swab
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used; record dry supplied swab mass apart from packaging and eventual contaminated wet waste.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Single-use polypropylene syringe without needle (`syringe`)

When used; record body mass separately from steel needle.

- Selected flow: Single-use polypropylene syringe without needle
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used; record body mass separately from steel needle.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Stainless-steel hypodermic needle (`needle`)

When used; record each supplied needle mass separately.

- Selected flow: Stainless-steel hypodermic needle
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used; record each supplied needle mass separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### PET blood-collection tube with EDTA additive (`blood_tube`)

When sampling is supplied within this event; record this complete tube product mass and supplier scope, not all laboratory consumables as one flow.

- Selected flow: PET blood-collection tube with EDTA additive
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When sampling is supplied within this event; record this complete tube product mass and supplier scope, not all laboratory consumables as one flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Single-use urine reagent test strip (`urine_strip`)

When point-of-care testing actually occurs; record one specific strip formulation and count-to-mass bridge.

- Selected flow: Single-use urine reagent test strip
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When point-of-care testing actually occurs; record one specific strip formulation and count-to-mass bridge.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Single-use polyethylene specimen transport bag (`sample_bag`)

When collected samples are transported; reconcile packaging already included by laboratory/transport suppliers.

- Selected flow: Single-use polyethylene specimen transport bag
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When collected samples are transported; reconcile packaging already included by laboratory/transport suppliers.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Complete blood count laboratory analysis service (`cbc_service`)

When this named external test is within the supplied event scope; preserve one supplier test reference and its collection/transport/reagent/capital boundary; an independent laboratory output remains distinct.

- Selected flow: Complete blood count laboratory analysis service
- Flow property / unit: Number of analyses / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When this named external test is within the supplied event scope; preserve one supplier test reference and its collection/transport/reagent/capital boundary; an independent laboratory output remains distinct.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Uncoated medical-record paper (`paper`)

When actually printed; measured sheets and grammage/net mass; digital delivery does not imply paper use or zero paper automatically.

- Selected flow: Uncoated medical-record paper
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When actually printed; measured sheets and grammage/net mass; digital delivery does not imply paper use or zero paper automatically.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

###### Subcontracted general medical consultation service (`subcontract`)

When provider-to-provider general medical contribution is purchased within event responsibility; specify task and native supplier reference without counting another complete output.

- Selected flow: Subcontracted general medical consultation service
- Flow property / unit: Number of service items / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When provider-to-provider general medical contribution is purchased within event responsibility; specify task and native supplier reference without counting another complete output.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

###### General medical service event (`service_output`)

One delivered event in the stated function/channel/case-mix stratum; clinical outcome is disclosed.

- Selected flow: General medical service event
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_event`
- Sources: `un-cpc-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Clinical communication, records and endpoints (`p_digital`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`endpoint_electricity`)

Only for actual verified low-voltage endpoint power; meter clinician and necessary patient endpoint use with declared responsibility; exclude supplier-contained/clinic-meter overlap.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Only for actual verified low-voltage endpoint power; meter clinician and necessary patient endpoint use with declared responsibility; exclude supplier-contained/clinic-meter overlap.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

###### IP data transmission service (`network_data`)

When event traffic occurs; record actual bytes and supplier GB convention, network boundary and reference; no universal energy-per-GB assumption. Report decimal GB in inventory and keep supplier-native quantities separate under calc_digital.

- Selected flow: IP data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When event traffic occurs; record actual bytes and supplier GB convention, network boundary and reference; no universal energy-per-GB assumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

###### Voice telecommunication service (`voice_call`)

When a telephone/audio service is supplied; record actual connected seconds and supplier scope; exclude the same audio stream if already in another connectivity service.

- Selected flow: Voice telecommunication service
- Flow property / unit: Call duration / min
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When a telephone/audio service is supplied; record actual connected seconds and supplier scope; exclude the same audio stream if already in another connectivity service.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

###### Virtual-server computing service (`cloud_compute`)

When platform computation is used; record actual attributed vCPU-seconds and matched supplier native reference; complete hosting includes its declared energy/capital once.

- Selected flow: Virtual-server computing service
- Flow property / unit: Compute service / vCPU h
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When platform computation is used; record actual attributed vCPU-seconds and matched supplier native reference; complete hosting includes its declared energy/capital once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

###### Digital medical-record storage service (`cloud_storage`)

When record retention is service-attributable; record stored bytes and duration, redundancy and supplier month convention; include declared retention tail. Report decimal GB in inventory and keep supplier-native quantities separate under calc_digital.

- Selected flow: Digital medical-record storage service
- Flow property / unit: Storage service / GB month
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When record retention is service-attributable; record stored bytes and duration, redundancy and supplier month convention; include declared retention tail.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

###### Desktop computer (`desktop`)

When an own clinician endpoint is used; allocate manufacture, maintenance and end-of-life by evidenced lifetime use; exclude complete hosting/endpoint services already containing it.

- Selected flow: Desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When an own clinician endpoint is used; allocate manufacture, maintenance and end-of-life by evidenced lifetime use; exclude complete hosting/endpoint services already containing it.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

###### Smartphone (`smartphone`)

When an actual clinician or necessary patient endpoint uses this device; record ownership, lifetime utilization and service-attributable share, not an entire new phone per call.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When an actual clinician or necessary patient endpoint uses this device; record ownership, lifetime utilization and service-attributable share, not an entire new phone per call.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`; `who-telemedicine-2022`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final service output; contributions belong once to service_output.

##### Waste flows

##### Elementary flows

### Process: Clinical premises and support (`p_support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`clinic_electricity`)

Actual verified low-voltage clinic/support demand only; include attributable readiness and cold-chain power; remove endpoint and supplier-contained overlap.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual verified low-voltage clinic/support demand only; include attributable readiness and cold-chain power; remove endpoint and supplier-contained overlap.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Potable mains water (`water`)

When actual clinical, hygiene or cleaning water is supplied; reconcile metered allocation and supplier-contained water.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m3
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When actual clinical, hygiene or cleaning water is supplied; reconcile metered allocation and supplier-contained water.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Purchased district heat (`heat`)

When actual purchased heat is supplied; use native delivered heat and matched supplier boundary; not also own boiler fuel for the same heat.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / MJ
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When actual purchased heat is supplied; use native delivered heat and matched supplier boundary; not also own boiler fuel for the same heat.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Natural gas for clinic heating (`natural_gas`)

When own heating burns this fuel; record meter and matching net-calorific/moisture basis; combustion emissions separate.

- Selected flow: Natural gas for clinic heating
- Flow property / unit: Energy / MJ
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When own heating burns this fuel; record meter and matching net-calorific/moisture basis; combustion emissions separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Reusable cotton examination-couch sheet (`couch_sheet`)

When used; allocate new-sheet equivalent mass by verified lifetime use; own washing is separate.

- Selected flow: Reusable cotton examination-couch sheet
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used; allocate new-sheet equivalent mass by verified lifetime use; own washing is separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Sodium dodecylbenzene sulfonate detergent (`detergent`)

Only when this detergent is actually used for own cleaning/laundry; record formulation and consumption.

- Selected flow: Sodium dodecylbenzene sulfonate detergent
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Only when this detergent is actually used for own cleaning/laundry; record formulation and consumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Reusable clinical examination couch (`couch`)

When used; allocate a fractional asset by documented complete lifetime utilization/readiness and keep a cumulative ledger.

- Selected flow: Reusable clinical examination couch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used; allocate a fractional asset by documented complete lifetime utilization/readiness and keep a cumulative ledger.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Reusable manual blood-pressure monitor (`bp_monitor`)

When used for examination; allocate manufacture, maintenance and end-of-life by documented lifetime use.

- Selected flow: Reusable manual blood-pressure monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When used for examination; allocate manufacture, maintenance and end-of-life by documented lifetime use.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Medical vaccine refrigerator (`fridge`)

When an actual preventive vaccination supply chain uses it; allocate complete asset lifetime and actual cold-chain use; electricity and refrigerant overlap checked.

- Selected flow: Medical vaccine refrigerator
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When an actual preventive vaccination supply chain uses it; allocate complete asset lifetime and actual cold-chain use; electricity and refrigerant overlap checked.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### General medical practice accommodation service (`building`)

When a clinic, shared outpatient room, school/firm room or provider home-office space is used; assign actual service area-time with whole-life supplier boundary; no universal room or building.

- Selected flow: General medical practice accommodation service
- Flow property / unit: Area-time / m2 year
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When a clinic, shared outpatient room, school/firm room or provider home-office space is used; assign actual service area-time with whole-life supplier boundary; no universal room or building.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Refrigerant R134a (`r134a_input`)

Only when the actual clinic/medical cooling system uses R134a; use external-origin batch consumption, not all period purchases; internal recovery is not new supply.

- Selected flow: Refrigerant R134a
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Only when the actual clinic/medical cooling system uses R134a; use external-origin batch consumption, not all period purchases; internal recovery is not new supply.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`

###### Corrugated cardboard packaging (`cardboard`)

When actual procurement is unpacked; record net material and remove upstream packaging overlap.

- Selected flow: Corrugated cardboard packaging
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When actual procurement is unpacked; record net material and remove upstream packaging overlap.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final service output; contributions belong once to service_output.

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`clinic_combustion_co2`)

Actual own clinic-heating fossil combustion only; use matching measured carbon/NCV or an evidenced applicable factor, not a default per-visit factor.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual own clinic-heating fossil combustion only; use matching measured carbon/NCV or an evidenced applicable factor, not a default per-visit factor.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### R134a to air (`r134a_air`)

Only corroborated atmospheric release from the complete stored-plus-installed charge balance; negative or unexplained residual requires review, not zero or top-up default.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Only corroborated atmospheric release from the complete stored-plus-installed charge balance; negative or unexplained residual requires review, not zero or top-up default.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`

### Process: Service travel and logistics (`p_mobility`)

#### Inputs

##### Product flows

###### Petrol for provider home-visit car (`petrol`)

When provider-controlled actual travel uses this fuel; measure consumed stock, not all receipts; do not also count a full purchased passenger-transport inventory.

- Selected flow: Petrol for provider home-visit car
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When provider-controlled actual travel uses this fuel; measure consumed stock, not all receipts; do not also count a full purchased passenger-transport inventory.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

###### Diesel fuel for provider vehicle (`diesel`)

When an actual provider or required specimen route uses diesel; allocate consumed fuel by actual route and disjoint beneficiaries.

- Selected flow: Diesel fuel for provider vehicle
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When an actual provider or required specimen route uses diesel; allocate consumed fuel by actual route and disjoint beneficiaries.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

###### Passenger transport by car (`patient_transport`)

When clinician or required participant travel is purchased as a complete transport service; record actual legs/occupancy and supplier responsibility; no own fuel/capital duplication.

- Selected flow: Passenger transport by car
- Flow property / unit: Passenger transport / passenger km
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When clinician or required participant travel is purchased as a complete transport service; record actual legs/occupancy and supplier responsibility; no own fuel/capital duplication.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

###### Road freight transport for diagnostic specimens (`specimen_transport`)

When necessary collected specimens are shipped under this event responsibility; actual payload/legs and packaging basis; exclude lab-contained logistics.

- Selected flow: Road freight transport for diagnostic specimens
- Flow property / unit: Freight transport / t km
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When necessary collected specimens are shipped under this event responsibility; actual payload/legs and packaging basis; exclude lab-contained logistics.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

###### Passenger car for provider visits (`vehicle`)

When an own vehicle actually supports home/firm/school visits; allocate complete manufacture/maintenance/end-of-life by evidenced lifetime driver; purchased complete travel is an alternative boundary.

- Selected flow: Passenger car for provider visits
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When an own vehicle actually supports home/firm/school visits; allocate complete manufacture/maintenance/end-of-life by evidenced lifetime driver; purchased complete travel is an alternative boundary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final service output; contributions belong once to service_output.

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`travel_combustion_co2`)

Actual provider-vehicle fossil combustion only; use matching measured carbon/NCV or an evidenced applicable factor, not a default per-visit factor.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual provider-vehicle fossil combustion only; use matching measured carbon/NCV or an evidenced applicable factor, not a default per-visit factor.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

### Process: Segregated downstream waste handling (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final service output; contributions belong once to service_output.

##### Waste flows

###### Blood-contaminated cotton gauze waste (`infectious_gauze`)

When generated; weigh this segregated infectious material separately and preserve actual treatment route.

- Selected flow: Blood-contaminated cotton gauze waste
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When generated; weigh this segregated infectious material separately and preserve actual treatment route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Used stainless-steel hypodermic needle waste (`sharps`)

When generated; segregated sharps mass excluding separately recorded container tare.

- Selected flow: Used stainless-steel hypodermic needle waste
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When generated; segregated sharps mass excluding separately recorded container tare.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Used blood-contaminated PET collection tube waste (`tube_waste`)

When locally discarded; distinguish material/container and retained sample; exclude laboratory supplier treatment already included.

- Selected flow: Used blood-contaminated PET collection tube waste
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; When locally discarded; distinguish material/container and retained sample; exclude laboratory supplier treatment already included.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Unused amoxicillin pharmaceutical waste (`amoxicillin_waste`)

Actual discarded formulation only; distinguish active ingredient and container and do not add its manufacture again.

- Selected flow: Unused amoxicillin pharmaceutical waste
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual discarded formulation only; distinguish active ingredient and container and do not add its manufacture again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Discarded corrugated cardboard (`cardboard_waste`)

Actual separate recycling/disposal route; no automatic avoided-product credit.

- Selected flow: Discarded corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual separate recycling/disposal route; no automatic avoided-product credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Medical-practice wastewater to treatment (`wastewater`)

Actual wastewater crossing to treatment with quality and volume records; treated direct discharges need separate elementary pollutant rows.

- Selected flow: Medical-practice wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual disjoint native quantity for full declared events/support period / Q; Actual wastewater crossing to treatment with quality and volume records; treated direct discharges need separate elementary pollutant rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

##### Elementary flows

## 7. Allocation and Co-product Handling

Directly assign event-specific supplied products, tests, digital transactions and actual visit legs. Subdivide clinical rooms, endpoints and support meters where possible. A complete shared pool B is one native exchange quantity in one stated unit; A_j = B × w_j / W with finite nonnegative w_j and finite W = sum(w_j) > 0. All beneficiary shares, including other services, failed/cancelled work, standby and losses, reconcile to the complete pool. Validate a physical relation for each driver: measured load/time for power, actual network traffic or validated platform workload for communications, room area-time for premises, measured use for consumables and actual disjoint legs/load for travel. A visit count or provider revenue is not automatically a physical driver (`ghg-product-2011`).

Capital and reusable items use the same-unit evidenced lifetime driver and cumulative fractions, not one new device or vehicle per contact. Shared physician/patient endpoints and hybrid service components are assigned once. Readiness, rework and actual failed attempts retain a responsible beneficiary. Economic allocation is a disclosed sensitivity only when a defensible physical relation cannot be established. Do not award avoided travel/clinical-service credits without a separately evidenced equivalent counterfactual.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all shared pools | Prefer direct assignment/subdivision, then demonstrated physical drivers with positive complete denominators and all-recipient conservation. | ghg-product-2011 |
| a_channels | hybrid contributions | A clinical function and its digital/physical adjuncts form one declared output; do not double count supplier scopes or presume cross-channel clinical equivalence. | un-cpc-2025; who-telemedicine-2022; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_event | p_clinical | delivered function and stratum | clinical event ledger | pseudonymous event/task IDs; doctor role; intended function; need/complexity; setting/channel; start/closure; supplied care/outcome; retries/cancellations; task/result/referral joins; cohort | Reconcile appointment, medical record, call/message, dispensing, testing and handover logs against predefined event grouping; count delivered functions once | Item(s) | each event | full connected event and assigned tails | all declared sites/channels and comparable strata | per reference flow | deduplication; grouping; function/channel mix; outcome and failed-work ledger |
| cp_clinical | p_clinical | individual clinical input | material and clinical records | event; product/lot/formulation/strength; opening/closing unused batch stock; receipts/transfers/returns; administered/dispensed/discarded quantities; counts; net mass or gross/tare; actual volume; density/temperature; concentration mass/volume basis; supplier native R and scope; fulfilled test/medicine proof  oxygen volume unit, T_K, absolute P_abs, phase, moisture, composition and same-condition density evidence; | Reconcile dispensing/stock and actual event records; derive formulation kg from measured net mass or evidenced count/volume bridge; independent suppliers retain actual native test references | native unit | each supply/test and stock period | full event and matched consumption period | actual clinical/material/test responsibility | per reference flow | batch closure; no purchase/dispensing inference from prescription; no test-scope overlap |
| cp_digital | p_digital | connectivity, compute, storage and endpoints | session/meter/supplier/asset records | event/session IDs; provider/patient endpoint; connected seconds; actual bytes; GB convention; vCPU-seconds; stored bytes×time; retention/redun­dancy; supplier month seconds/R/native scope; measured AC supply W/seconds or Wh and measurement point; DC/battery readings tagged separately; matched recharge, charging losses and charge-stock changes if used; device ID, lifetime driver, readiness, stock/retirement and cumulative share. Original byte log, decimal GB and separate supplier-native units, byte factors and time basis. | Join actual clinical workflow to network/hosting logs and endpoint measurements; reconcile native supplier boundaries and disjoint own assets/power; protect patient identifiers | native unit | each session; meter interval; retention period | full event plus actual assigned retention/readiness | declared provider/patient endpoints, networks and hosting | per reference flow | no universal network intensity; duplicate audio/data/hosting checks; finite native R and lifetime |
| cp_support | p_support | utilities, reusable items and premises | meter, supplier and lifetime ledger | zone area/m2; start/end seconds and supplier-year convention; kWh/heat/fuel native units; stock consumption; sheet ID/dry kg/cohort and lifetime cycles; couch/BP/fridge ID and same-unit use/readiness/lifetime; manufacture/maintenance/end-of-life scope; cumulative/remaining shares; supplier R and full-life service denominator; fuel carbon/NCV or applicable factor/capture evidence; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Submeter and reconcile responsibility; derive each dimensioned row and native supplier scaling; preserve whole-life conservation and unused stock | native unit | meter/stock period and each asset event | actual event/support period and lifecycle tails | all actual premises/support recipients | per reference flow | positive lifetime/R; pool closure; annual and lifetime reconciliation; no supplier utility overlap |
| cp_transport | p_mobility | visit/access/specimen transport and combustion | trip, fuel, supplier and vehicle records | event/route/leg IDs; actual km; purpose and passengers; payload kg; shared recipients; fuel opening/receipts/closing/unused returns/transfers; volume/density; vehicle ID/lifetime same-unit driver/readiness; purchased-service native R/scope; fossil carbon/NCV/oxidation or applicable factor and capture proof; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Reconcile actual legs/odometer, consumption and recipient allocation; purchased complete transport excludes own fuel/vehicle burdens for the same leg; preserve physical and supplier dimensions | kg; km; passenger km; t km; Item(s) | each route and stock/asset period | actual supplied event/logistics and assigned vehicle life | provider-controlled and declared access/logistics responsibility | per reference flow | no assumed avoided trips; shared-leg closure; native R; fuel and capital not double counted |
| cp_gas | p_support | specific cooling refrigerant | batch and storage/installed-system balance | species/system/period; S_open/S_close storage kg incl recovered gas; C_open/C_close installed charge kg; P_new free-gas purchases; T_in other inflows/equipment charge; disjoint O_return/O_export/O_other; verified D_inside destruction; internal top-up/recovery; external batch ID/B_ext_open/B_ext_close unused stock/U_return/U_transfer_out; current withdrawals/losses; beneficiaries; initial-charge supplier overlap | Close storage plus installed charge and separate unused external-origin batch consumption; internal recovery is not new purchase; negative/unexplained residual needs review, never zero-clamping | kg | each refill/recovery/installation and period | same system/period and actual service beneficiaries | actual R134a systems only | per reference flow | complete disjoint boundary terms; no top-up leakage default; unused stock retained |
| cp_waste | p_waste | each segregated stream | weighing and treatment records | event/zone; material/hazard; gross/tare/net kg or m3; sample retention; transfer/date/destination; actual treatment native R; supplier overlap; wastewater quality | Weigh segregated streams, reconcile actual consignments/treatment receipts and supplier-contained disposal; separate direct discharges by pollutant | kg; m3 | each collection/discharge | same events including actual waste tail | all actual waste routes | per reference flow | hazard/route proof; no generic waste percentages; no treatment duplication |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | all inventory rows | A = direct complete-event quantity + disjoint allocated support in the same native dimension; I = A / Q; Q is finite positive. Divide once; fixed service_output remains 1 Item(s). Keep failed/readiness resources in the assigned pool. | A; Q; cp_event | native quantity per reference flow | ghg-product-2011 |
| calc_pool | all shared contributions | A_j = B × w_j / W; W = sum(w_j) > 0 and finite; B is one complete native exchange in one stated unit, all w_j finite nonnegative, sum(A_j) = B. Include every beneficiary and validate physical relation. | B; w_j; W; cp_support; cp_digital; cp_transport | disjoint native quantity | ghg-product-2011 |
| calc_formulation | paracetamol; amoxicillin; influenza_vaccine; saline; ethanol; glove; gauze; syringe; needle; blood_tube; urine_strip; sample_bag; paper | For a liquid, m_form_kg = V_L × rho_kg_per_L, or V_L = n × v_container_L. For a dry counted product, m_form_kg = n × m_unit_kg; alternatively weigh gross minus tare. Use actual formulation/lot density, fill volume or unit mass with explicit unit conversion and supplier evidence; n and V_L are finite nonnegative and density/unit mass are finite positive. If converting active ingredient, m_active_kg = c × m_form_kg with documented mass fraction 0 <= c <= 1; the inverse m_form_kg = m_active_kg / c requires c > 0 and the same formulation. Volume concentration requires its stated dimensional bridge, not an assumed mass fraction. Exclude container/packaging mass. At the same provider stock boundary, m_consumed = stock_open + receipts_including_transfers_in - stock_close - returns_and_transfers_out; external receipt/dispatch categories are disjoint. It includes administered and discarded formulation: reconcile these components and do not add waste again. Reconstruct from administered plus discarded records only as an alternative complete route, not an added input. All stock/transfer terms use the same formulation kg. Divide the resulting attributable kg by Q once. | cp_clinical; n; V_L; rho_kg_per_L; v_container_L; m_unit_kg; c | formulation/product kg per reference flow | ghg-product-2011 |
| calc_energy | clinic_electricity; endpoint_electricity | E_MJ = E_kWh × 3.6 for the verified electricity identity. E_kWh is a finite nonnegative metered native quantity; retain meter period and supply scope. Allocate energy in MJ using one complete physical-driver pool, then divide by Q once. This is a unit conversion, not a supply emission factor. | cp_support; cp_digital; E_kWh | MJ per reference flow | ghg-product-2011 |
| calc_gas_volume | oxygen | m_species_kg = V_m3 × rho_kg_per_m3(T_K, P_abs, composition), with gas density established for the same actual or declared reference temperature, absolute pressure, phase, moisture and composition. If density is for a mixture, multiply mixture mass by its evidenced species mass fraction. Record volume-unit conversion, density source and meter reference conditions; T_K, P_abs and density are finite positive, volume and fractions finite nonnegative, and fractions reconcile to the whole mixture. Do not apply a standard-volume density to uncorrected actual volume or liquid-formulation density to a gas volume. Assign and divide kg by Q once. | cp_clinical; volume; temperature; absolute pressure; composition; density | species kg per reference flow | ghg-product-2011 |
| calc_linen | couch_sheet | For each identified sheet, f_linen = n_cohort_uses / n_lifetime_uses; attributable new-sheet equivalent mass a_linen_kg = dry_sheet_mass_kg × f_linen. Use the same use/cycle definition in both counts, evidenced lifetime and a cumulative asset ledger. n_lifetime_uses and dry_sheet_mass_kg are finite positive; cohort uses are finite nonnegative. Sum across sheets, apply supplier scaling in the same kg dimension, then divide by Q once. Manufacture and any supplier-contained repair/end-of-life follow this fraction; own washing stays separate. Early retirement, replacement and unused/wasted stock require reconciled lifetime/stock allocation, not an invented reuse count or zero denominator. | cp_support; sheet ID; dry_sheet_mass_kg; n_cohort_uses; n_lifetime_uses | kg of new-sheet equivalent per reference flow | ghg-product-2011 |
| calc_assets | couch; bp_monitor; fridge; desktop; smartphone; vehicle | For each physical asset a, f_a = u_a_cohort / u_a_lifetime; a_asset_items = f_a × 1 Item(s). Both u terms use the same documented physical driver and unit, such as validated occupied/use plus attributable readiness hours for a couch, monitor, cold-chain or digital asset, or a single documented lifetime time/distance driver for a vehicle. u_a_lifetime is finite positive and u_a_cohort finite nonnegative. For each asset, scale its matched supplier inventory vector by a_asset_items / R_items. Pool item quantities only for assets with identical supplier inventory, reference and covered stages. Sum the scaled inventory vectors, then divide the cohort total by Q once. Manufacture, maintenance and end-of-life already in that supplier inventory are not added again. Preserve asset identity, in-service/retirement dates, actual uses, beneficiary shares, lifetime basis and remaining allocation ledger. | cp_support; cp_digital; cp_transport; asset ID; u_a_cohort; u_a_lifetime; supplier R | fractional asset Item(s) per reference flow | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared clinical/support zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by Q once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_support; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_supplier | all inventory rows | For each supplier dataset, multiplier = attributable_native_quantity / R_native, where numerator and reference R_native have identical declared dimensions and scope. R_native must be finite positive; native quantity finite nonnegative. Multiply the supplier inventory vector by this dimensionless multiplier and normalize by Q only once. For common pools, B is one complete measured native exchange quantity with its stated unit, never a sum of kg, MJ, item and area-time; weights partition that one B. A full-lifecycle dataset and separate manufacture/maintenance/end-of-life components are mutually exclusive for the same burden. | cp_clinical; cp_support; cp_digital; cp_transport; cp_waste; native quantities; R_native | dimensionless multiplier; native exchange per reference flow | ghg-product-2011 |
| calc_combustion | clinic_combustion_co2; travel_combustion_co2 | For clinic heating and each self-operated transport route, reconcile each fuel and period separately before allocation. On a common mass basis, consumed_kg = burned_kg + noncombustion_loss_kg. Keep the full net consumption in fuel supply burdens. Use measured burner or engine input without a second deduction, or derive burned_kg by subtracting verified disjoint pre-combustion losses from net consumption. Reconcile transfers and reusable returns in stock first. Track leaks, spills and venting once by actual species and destination, separating recovery, treatment and release. Require finite nonnegative terms. Flag missing evidence or imbalance for review without assuming zero losses or inferring combustion from an unexplained residual. For both carbon and factor routes set m_fuel_kg = burned_kg and use only the corresponding burned energy for E_fuel_MJ. Use one evidenced route per fuel. Carbon route: for a fuel measured as energy, m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg on the matching net-calorific and moisture basis; for measured burned mass use it directly. m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C). Alternatively use a verified applicable EF_kgCO2_per_MJ × E_fuel_MJ or EF_kgCO2_per_kg × m_fuel_kg with matching native basis. Do not add alternative routes. Fuel amounts/factors are finite nonnegative; NCV and molar masses finite positive; fossil-carbon and oxidation fractions lie between zero and one. Retain composition/factor provenance, technology, geography/year, capture boundary and uncertainty; no default carbon fraction or factor is supplied. For the carbon route, formed CO2 minus verified captured/exported or retained CO2 gives atmospheric release; a net-release factor already including capture must not be reduced again. Capture destinations and any negative or unexplained balance require reconciliation. Keep biogenic CO2 separate and avoid upstream supplier combustion duplication. Allocate the actual own-combustion kg pool and divide by Q once. | cp_support; cp_transport; net consumption; pre-combustion losses and destinations; burned mass or corresponding energy; NCV; fossil carbon; oxidation; molar masses or applicable factor | fossil CO2 kg per reference flow | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | Use a single closed boundary and period for storage S and installed charge C, all in kg. E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside. P_new is externally procured free refrigerant; T_in is other external inflow including charge arriving in equipment. External outputs O_return, O_export and O_other are mutually exclusive dispatch categories; recovery/export is counted once. D_inside is verified destruction/transformation inside this boundary only; externally destroyed exported gas remains one external output, not a second D_inside deduction. Top-up from storage into equipment and recovery from equipment to retained storage are internal transfers: neither is P_new nor an external output. New installation charge remains in C_close; recovered gas retained on site remains in S_close. Record installation, replacement and decommissioning with the same terms. All masses are finite nonnegative; missing terms, a negative residual or any unexplained residual require review, never clamp to zero or infer leakage from top-ups alone. Only a reconciled, corroborated atmospheric release is assigned once to declared beneficiaries and divided by Q. For the separate r134a_input upstream quantity, use an external-origin batch consumption bridge: B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg. B_ext_open/B_ext_close are unused externally supplied batch stock available for future withdrawal, separately identified from internally recovered refrigerant. U_return and U_transfer_out are disjoint unused returns/external transfers, not amounts already subtracted in B_ext_close. Internal recovery and recharging create no new purchase and never enter P_new. Reconcile batch IDs and stock movements with the physical S+C ledger, but do not substitute this consumption bridge for that release balance. Assign only the resulting current-period externally supplied consumption, including its attributable losses, to beneficiaries of the same system and period, then divide by Q once; purchased stock still on hand belongs to future consumption, not the current delivered-event cohort. Missing, negative or unexplained batch residuals require review. If an initial-charge manufacture burden is already in an equipment/building supplier inventory, exclude that overlapping upstream burden from this input while retaining the complete physical batch and S+C quantity ledger; any separately modelled initial-charge manufacture follows the evidenced capital-life allocation once. | cp_gas; S_open; C_open; P_new; T_in; S_close; C_close; disjoint external outputs; D_inside; asset and maintenance ledger  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg; | separate externally supplied consumed kg and verified atmospheric-release kg per reference flow | ghg-product-2011 |
| calc_digital | endpoint_electricity; network_data; voice_call; cloud_compute; cloud_storage | Endpoint E_MJ = measured_AC_supply_W × active_or_assigned_ready_seconds / 1000000, or measured_AC_supply_Wh / 1000 × 3.6; do not add both routes. This formula applies at the verified AC supply point. Device/battery DC energy is not the same exchange: require actual attributable AC recharge measurement or a separately evidenced charging-loss/stock-change bridge; an unknown bridge remains a gap, not zero or assumed loss-free charging. Voice minutes = connected_seconds / 60. Data GB = actual_bytes / 1000000000. Compute vCPU h = sum(vCPU × seconds) / 3600. Storage GB month = sum_interval[(stored_bytes_interval / 1000000000) × interval_seconds / seconds_in_applicable_supplier_month]. Split intervals at storage-volume changes and supplier billing-month boundaries. Use a fixed denominator only when the supplier defines a fixed month, including declared retention and redundancy once. All quantities are finite nonnegative; GB/month conventions and supplier R are finite positive and explicit. Match native supplier boundary before scaling, allocate only actual attributable use, then divide by Q once; no assumed W per endpoint or kWh per GB. Inventory uses decimal GB (1 GB = 1000000000 bytes). For each supplier, reconstruct the same segments from original bytes using its evidenced positive bytes per native unit (1 GiB = 1073741824 bytes) and matching time basis. Divide only native demand by the matching finite positive native reference R. Never label GiB as GB or sum both representations. | cp_digital; measured power/time; bytes; vCPU/time; storage/time; native R | native digital service or MJ per reference flow | ghg-product-2011; who-telemedicine-2022 |
| calc_transport | petrol; diesel; patient_transport; specimen_transport; vehicle | Fuel consumed_kg = opening_external_batch_kg + receipts_kg - closing_unused_batch_kg - disjoint unused_returns_or_transfers_kg; volume converts with same-product finite positive density. Passenger km = sum(actual_leg_km × actual attributed passengers); t km = sum(actual_leg_km × attributed payload_kg / 1000). Allocate shared legs once across all recipients using an evidenced physical driver, not assumed equal stops. Own vehicle fraction uses same-unit cohort/lifetime driver under the asset rule; a complete purchased service instead uses actual native quantity / finite positive supplier R and excludes own fuel/capital for that same leg. Record zero only for evidenced absence, never assumed travel avoidance. Normalize by Q once. Use net fuel consumption for supply only. Reconcile actual combustion separately under calc_combustion. | cp_transport; route/leg km; passengers; payload; fuel stocks; density; lifetime; supplier R | kg, passenger km, t km or fractional asset per reference flow | ghg-product-2011 |

These are authored foreground protocols, not clinical prescriptions or industry default factors. Densities, supplier R, time conventions, lifetime/driver totals and Q must be finite positive; actual amounts and shares finite nonnegative. All conversions, supplier scaling, shared allocation and Q normalization occur once. For capital, sheets and premises, cumulative disjoint beneficiary/period shares cannot exceed 1; at actual full-life closure all shares, including standby, loss and early retirement, sum to 1. Predicted life remains a disclosed scenario with remaining share; reconcile replacements/early retirement against prior and remaining allocation instead of repeating full manufacture. Unsupported lifetime, missing stock or unexplained negative residual requires review, not forced unit share, default zero or an invented service life.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | whole category | Verify actual doctor-delivered general function; retain mental/physical needs and all channels; distinguish broader PHC and specialist/inpatient output. | un-cpc-2025; who-primary-care-2026; cp_event |
| dq_event | reference and cohort | Unique event grouping, delivered function, actual outcome and channel/complexity strata; cancelled/failed overhead retained; no message/minute equivalence. | cp_event |
| dq_actual | all inventory rows | Occurrence or documented absence, dimensioned raw fields and consumption; add actual unlisted atomic exchanges. Missing does not establish zero. | cp_clinical; cp_digital; cp_support; cp_transport; cp_gas; cp_waste |
| dq_supplier | suppliers and assets | Native R and complete boundary/lifetime evidence, disjoint capital/use/retention and clinical/transport/hosting scope; negative or unexplained stock residuals reviewed. | ghg-product-2011; cp_support; cp_gas |
| dq_context | public dataset | Geography/year, clinical and channel mix, proxy differences, uncertainty and missing identities disclosed; pseudonymous linkage only, no patient identifiers; no clinical safety approval inferred. | cp_event; who-telemedicine-2022 |

## 9. Validation Rules

Reject normalization when Q or any applicable supplier R, density, lifetime or total driver is missing/nonfinite/nonpositive. Verify one unique service_output, complete event grouping, required qualifiers and EN/ZH denominator agreement. Check every card is one atomic exchange; retain unresolved identities explicitly. Reconcile batch consumption, all beneficiaries, whole-life capital history, actual digital native dimensions, travel legs and complete stored/installed refrigerant balance. Unused procurement belongs to future consumption; internal recovery is not new supply. Clinical products, tests and referred care require actual fulfilment/scope evidence rather than inference from a prescription or referral.

Keep prevention/check-up, assessment/diagnosis, general treatment and follow-up functions, physical/mental needs, complexity and face-to-face/home/telephone/video/asynchronous channels visible. A case-mix-weighted composition may describe the declared population only with its weights and component inventories; it does not establish equal clinical function or replace stratified reporting. No mechanical pass is clinical, scientific or methodology approval. Sources: `un-cpc-2025`; `ghg-product-2011`; `who-primary-care-2026`; `who-telemedicine-2022`; `who-waste-2024`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | General medical service LCA within matched clinical function, channel, case mix and responsibility boundary. |
| allowed_use | Native quantities and declared component/stratum inventories with compatible supplier and event definitions. |
| excluded_use | Clinical prescribing; ranking channels/providers from unadjusted averages; assuming avoided journeys, equal outcomes or no physical/digital burden. |
| required_metadata | All qualifiers, Q, grouping and strata; actual supplied medicine/test/referral scope; native supplier R; endpoints/travel/capital/stock/retention; geography/year. |
| required_quality_disclosure | Unverified identities, missing/proxy quantities, data uncertainty, failed/idle burdens, clinical/channel composition and incomplete supplier scope. |
| update_trigger | Changed function/channel mix, clinical delivery, digital/travel/supplier boundary, capital lifetime, stock/retention, waste route or verified source. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–508, especially 507; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole classification function and settings/adjacent boundaries; not clinical quantities or LCA factors. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, printed pp. 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General function, lifecycle, data and physical allocation principles. Specific inventory candidates, stock/dimension/lifetime equations are declared foreground protocols, not empirical hospital/general-practice defaults. |
| who-primary-care-2026 | official_guidance | WHO, Primary care: Integrated primary care for UHC, core functions and relation to PHC, official web original snapshot 9 December 2026; https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/primary-care | Service context of comprehensiveness, continuity and coordination only; primary care/PHC is broader than CPC 93121 and does not establish a candidate drug/test identity or dose. |
| who-telemedicine-2022 | official_guidance | WHO, Consolidated telemedicine implementation guide (2022), ISBN 9789240059184, printed pp. 2–4, 7, 11–12, 19 (PDF 10–12, 15, 19–20, 27); https://www.who.int/publications/i/item/9789240059184 | Actual channels, integration, scope/workflow, equipment, sampling and referral links; not ICT intensity, remote/onsite equivalence or avoided-travel evidence. |
| who-waste-2024 | official_guidance | WHO, Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Hazard segregation and actual treatment context; global proportions and bed-day averages are not used as primary-care defaults. |
