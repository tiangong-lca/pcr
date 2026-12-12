---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-distribution-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Licensed electronic theatrical distribution of one film booking

## 1. Scope and Applicability

This PCR covers a film distributor's grant and fulfilment of one theatrical booking to an exhibitor, for one existing title and agreed composition at one cinema site in a named territory and performance window. The distributor or its supplier electronically delivers an existing encrypted digital cinema package (DCP) and supplies the applicable key delivery message (KDM) for the designated playback equipment and window. The service is complete once the grant is effective and the exhibitor has confirmed usable receipt of the matching package and timed authorization. Multiple authorized auditorium devices covered by the booking are recorded without multiplying its reference output. The theatre retains responsibility for exhibition and audience service.

Park Circus's public outbound terms define the Deal Memo, authorised premises, licence period and performance limits, and offer electronic DCP delivery as a distinct route. Its Arts Alliance Media service agreement distinguishes mastering from digital distribution and key services and reports that Casablanca was distributed on the UK Digital Screen Network. That broader deal and historical case establish the activity, without identifying the carrier, receipt logs or resource quantities for an individual Casablanca booking. Unique X documents an operating electronic DCP delivery service with KDM fulfilment and receipt tracking. DCI specifies package integrity and time-bounded key use. The method requires records of the actual eligible booking. Sources: `park-terms`; `park-case`; `uniquex-delivery`; `dci-spec`.

Frozen CPC 3.0 subclass 96140 covers distribution and permission to exhibit transacted between distributor and exhibitor. It excludes licensing by the copyright owner for reproduction, distribution or incorporation of originals (73320). Audience exhibition and projection fall under 96150. This method also excludes film production, preservation or mastering, physical prints or shipped drives, satellite delivery, home/streaming rights, audience marketing, and filings or settlement after distributor fulfilment. A transaction that combines those services requires a supported split. Source: `unsd-96140`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-distribution-services |
| classification_refs | CPC 3.0 96140, narrower. Distributor-to-exhibitor digital theatrical licensing and fulfilment. |
| covered_products | One distributor booking for one existing encrypted title composition at one cinema site and declared performance window, fulfilled by electronic DCP transfer and compatible KDM. |
| excluded_products | Pure IP or catalogue-right acquisition; projection and ticket sales; broadcast or online streaming; physical media and satellite; new master preparation; independent marketing. |
| representative_product | A repertory feature booked for one exhibitor site with matched title version, effective exhibition terms, verified DCP and valid KDM schedule. |
| production_route | Verify booking and rights → select existing DCP and confirm playback targets → dispatch package and matching KDM → confirm receipt, readiness and resolve activation defects. |
| market_state | Licensee has accepted a usable package and scoped permission for the agreed cinema slot, with documented distributor fulfilment. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Effective theatrical exhibition booking with electronically fulfilled DCP and time- and device-bounded KDM in the documented scope. |
| How much | One completed distribution booking identified by its order and the specified title, composition, cinema site and contracted booking window. Record authorised screenings and target devices separately. |
| How well | Confirm title/version/language, booking territory and time, all package assets required by the composition, and compatible KDM with correct device identity, composition and validity window. Verify exhibitor acknowledgement or equivalent evidenced receipt and readiness for that window. If the key window is in the future, verify its effective coverage and the receiving device record. Do not infer a public screening. |
| How long or cycle | Firm booking receipt to the later of effective authorization and accepted usable handover, including actual distributor remediation and replacements within the fulfilment gate. Capture distributor-side retention incurred through that gate. Define any separate after-handover service explicitly. |
| reference_flow_link | `accepted_film_booking` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fulfilled electronic theatrical film distribution booking |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Distributor and exhibitor site; title and composition IDs; territory and window with time zone; authorised performances and target devices; DCP and key receipt and readiness evidence; provider and transport route and storage boundary; retries and final closure; electricity and asset coverage. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `booking_quantity` | completed distribution | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one matching and accepted booking once. Copies, KDM renewals, retransmissions or changed device within the same contract are activities. Split additional sites or independent windows only when distinct contracted entitlements and activity boundaries can be verified. |
| `transport_and_storage` | volume and capacity over time | Data volume and capacity time | GB; GB·h | Convert actual bytes to decimal GB by dividing by 1,000,000,000. Measure unique transmission at a declared boundary per path including retries. For a shared multicast/cache path use the real shared traffic once and observe last-mile traffic separately; allocated bytes cannot exceed the actual measured pool. Storage uses occupied GB multiplied by actual hours, with real replicas and cutoff identified. |
| `key_time_and_energy` | activation and metered facilities | Time and energy | h; kWh | Record licence and KDM timestamps with time zone and verify the device and composition match. Use actual task/site electricity in kWh, or matched W × h divided by 1,000. Booked screen hours or GB used for physical attribution only with a measured relation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Distributor has authority to book the title and an existing encrypted DCP for the relevant composition. |
| starting_condition_role | Identifies rights and custody at entry; producing the original film, mastering the package and acquiring upstream copyright are separate inputs outside the incremental operation. |
| product_classification_scope | Licensed distributor-to-exhibitor digital delivery and secure timed access for one existing theatrical booking. |
| recursive_input_rule | Record corrupt/late package transfers, replacement keys and receiver configuration changes against the original order; separately identify new contracted bookings. |
| upstream_dataset_requirement | Link actual electricity, secure delivery/storage provider and covered endpoint and equipment stages with appropriate places, times, units and waste destination. |
| disclosure | Describe the distribution handover endpoint, included preflight, rights and device scope, preparation excluded, secure network and retention boundaries, shared loads and failures. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `booking_and_authority` | distributor office and package | Include checking bookability and capacity under distributor authority, preparing booking instructions and validating the existing composition and target metadata. Decline or segregate out-of-scope bookings. Pre-existing film, rights acquisitions, source mastering and publicity remain outside this incremental service. | `unsd-96140`; `park-terms`; `park-case` |
| `handoff_and_screening` | content and key delivery | Include use of existing package, staging and storage, provider network transfer, actual KDM requests, fixes, receipt/asset integrity and scope check, and any technical validation performed for distributor handover. Consumer showings, scheduling for projection, auditorium and downstream receiver storage/playback are cinema-operation activities. Use the rights and package handover record to establish the distributed service. | `park-terms`; `uniquex-delivery`; `dci-spec`; `unsd-96140` |
| `site_provider_cut` | equipment and service boundary | Include attributable offices, secure delivery or key services and supporting equipment lifecycle when actually employed. Separate or replace inventoried power, storage and network components that a compatible bundled provider dataset already includes. Track scope-limited or estimated activity and actual electronic waste treatment. | `park-case`; `itu-ict` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `book` | Exhibition booking and package assignment | required | Confirm grant, version and site/window before dispatch. | rights and material custody | per reference flow |
| `dispatch` | Electronic package and timed key fulfilment | required | Trace package and key independently and verify receiving readiness. | distribution output | per reference flow |
| `support` | Digital infrastructure and equipment treatment | required | Include actual local and contracted stages with matched boundaries. | enabling systems | per reference flow |

Track booking, package and key identifiers as operational metadata. Physical supply, provider services and e-waste are represented separately by identity. Document any additional material exchange where actually present.

### Process: Exhibition booking and package assignment (`book`)

#### Inputs

##### Product flows

###### Existing encrypted digital cinema package in distributor custody (`existing_encrypted_dcp`)

Record the assigned title/composition and required assets of the existing package. Do not assign original production or mastering as a new input.

- Selected flow: Existing encrypted digital cinema package in distributor custody
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_booking_book`
- Sources: `park-case`; `dci-spec`

###### Grid electricity for distributor booking and package validation (`booking_electricity`)

Meter the operating workstation and related device activity for booking, metadata validation and preparing the dispatch. Match concurrent uses and periods.

- Selected flow: Grid electricity for distributor booking and package validation
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_book`
- Sources: `park-terms`; `itu-ict`

#### Outputs

### Process: Electronic package and timed key fulfilment (`dispatch`)

#### Inputs

##### Product flows

###### Purchased fixed-network digital cinema package delivery (`electronic_package_delivery`)

Use actual electronic transfer within the named provider boundary including retries. Account for shared traffic, cached files and receiver legs once. If purchased as a composite service, disclose included components and avoid repeating them.

- Selected flow: Purchased fixed-network digital cinema package delivery
- Flow property / unit: Data volume / GB
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data_dispatch`
- Sources: `park-terms`; `uniquex-delivery`; `itu-ict`

###### Purchased managed cinema key fulfilment service (`managed_timed_key_delivery`)

For separately purchased KDM delivery, count actual targeted service jobs including repeat or replacement issues. Match provider boundary. For in-house fulfilment measure site work instead, or include it once within a compatible bundled delivery inventory.

- Selected flow: Purchased managed cinema key fulfilment service
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_booking_dispatch`
- Sources: `park-case`; `uniquex-delivery`; `dci-spec`

###### Grid electricity for local dispatch and distributor handover validation (`dispatch_electricity`)

Meter actual preparation, host-side key operations, integrity or readiness check, and response work. Exclude electricity or equipment included in purchased services, and audience-side projection loads.

- Selected flow: Grid electricity for local dispatch and distributor handover validation
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_dispatch`
- Sources: `uniquex-delivery`; `dci-spec`; `itu-ict`

#### Outputs

##### Product flows

###### Fulfilled electronic theatrical film distribution booking (`accepted_film_booking`)

Count one independently accepted effective booking with usable matching DCP and KDM. Key deliveries, files, screenings, tickets sold and ticket buyers do not substitute for the number of completed distribution bookings.

- Selected flow: Fulfilled electronic theatrical film distribution booking
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_booking_dispatch`
- Sources: `unsd-96140`; `park-terms`; `dci-spec`

### Process: Digital infrastructure and equipment treatment (`support`)

#### Inputs

##### Product flows

###### Purchased temporary staged DCP file storage (`contracted_dcp_storage`)

Where separately purchased, use actual authorized working copies and occupancy time. Keep included transfer and receipt stages separate and exclude archive or playback after the gate.

- Selected flow: Purchased temporary staged DCP file storage
- Flow property / unit: Capacity time / GB·h
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data_support`
- Sources: `park-case`; `uniquex-delivery`; `itu-ict`

###### Grid electricity for separately metered distributor office lighting (`site_support_electricity`)

Use only separately measured loads and an evidenced driver such as covered area-hours where causal. Add separate actual cooling or storage circuit loads if material, without overlap with the operations meter.

- Selected flow: Grid electricity for separately metered distributor office lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power_support`
- Sources: `itu-ict`

###### Installed distributor booking workstation share (`booking_workstation_share`)

Apply actual distinct device scope and whole-life attributed duty. Integrated chips, disks and attached devices already included in the input configuration are not separately counted.

- Selected flow: Installed distributor booking workstation share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

###### Installed independent dispatch file storage appliance share (`dispatch_storage_device_share`)

Use only a distinct physically installed local appliance and an appropriate lifetime allocation driver such as evidenced occupied capacity time. Omit any supplier or workstation duplicate.

- Selected flow: Installed independent dispatch file storage appliance share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

#### Outputs

##### Waste flows

###### Retired distributor workstation sent to electronic equipment treatment (`retired_distribution_workstation`)

Where actual retirement is separately linked, weigh or document net device mass, receiving route and real treatment. Include a proportional lifetime share only if upstream inventory does not already cover it.

- Selected flow: Retired distributor workstation sent to electronic equipment treatment
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `shared_infrastructure` | pooled dispatch, title copies and offices | Attribute separately metered activity first. Where several sites or bookings share a staged copy or a network segment, count the actual physical load once, allocate among all users with causal occupancy-time, actual incremental transfer or metered duty, and separate receiver legs. Reconcile local energy, fleet of devices and shared baseload across all users and the period. Fees, licence values, runtime or theatre attendance do not replace physical evidence. | `uniquex-delivery`; `itu-ict` |
| `attempts_and_lifecycle` | failed bookings, work in progress and capital | Include retries, KDM replacements, unresolved or cancelled attempts attributable to the eligible route. Carry open work in a booking ledger and assign each accrued burden once at closure; only accepted fulfilled bookings enter the denominator. For each installed asset use attributable physical activity divided by whole-life activity for all uses including prior, current and supported remaining use. Apply matching upstream, repair and retirement scope and close lifetime shares to one at retirement. No separately sold copies or avoided physical shipment credit. | `park-terms`; `itu-ict` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_booking_book` | book | existing_encrypted_dcp | Booking and package assignment record | Order ID, approved Deal Memo, title/version and CPL, allowed territory and site, device identifiers, licensed window/time zone and package/PKL identity | Match the assignment and preflight package metadata to the signed order and rights window. Retain the selected composition and intended receiving credentials for dispatch under the same order ID. Do not count a prepared booking as an accepted service. | item; time with zone | each order, assignment and authorized revision | firm order through release to dispatch | distributor booking system and named receiving site | per reference flow | contract authorization and version-linked preflight record |
| `cp_booking_dispatch` | dispatch | managed_timed_key_delivery; accepted_film_booking | Package, key issuance and readiness log | Order ID, assigned package and authorized device and window, received package hash/PKL result, key release/update times and actual compatibility, readiness acknowledgment, replacements, failures and acceptance/cancellation | Compare actual dispatch, key recipient, dates and time zone to the approved booking record. Verify recipient readiness against the delivered package, eligible theatre device and valid key window. Assign retry and replacement burden to the same order and count its unique acceptance once. Keep key secrets out of dataset evidence. | item; time with zone | each dispatch, key change, receipt and closure | release to verified readiness, acceptance or cancellation | dispatcher and actual authoritative receiving interface | per reference flow | dispatch and validation logs, readiness acknowledgment and closure |
| `cp_data_dispatch` | dispatch | electronic_package_delivery | Dispatch link transfer log | Order and transfer IDs, path and boundary, direction, actual transmitted bytes, time and failed or resent segments; provider and already included transport | Measure bytes at one authoritative boundary for each physical transfer, including real resent segments. Reconcile sender, carrier and receiver IDs, and remove duplicate provider or cache readings. Link retained copies to the support storage record without converting byte counts into capacity-hours. | GB | each real transfer and retry | declared fulfilment window | dispatcher, actual contracted carrier and receiver interface | per reference flow | matched endpoint/provider evidence and disjoint path boundary |
| `cp_data_support` | support | contracted_dcp_storage | Staging capacity and provider register | Order and replica IDs, cached version, location, actual occupied GB and start/end times, storage tier and provider's bundled storage or transfer boundaries | Integrate evidenced occupied capacity and duration of each real staged replica. Reconcile cache identity to dispatch records and exclude storage or energy already included in matched provider coverage. Retain local/provider distinction and avoid using transmitted bytes as a proxy for actual occupancy. | GB·h | each documented occupied interval and replica change | bound fulfilment and preparation occupancy only | actual staging host or contracted storage facility | per reference flow | replica inventory and provider evidence of time, location and scope |
| `cp_power_book` | book | booking_electricity | Booking workstation meter log | Order ID, site, device/circuit and parent meter IDs, time intervals, measured kWh or W and hours, booking/idle state and coincident nonbooking loads | Assign measured booking and package-selection power and attributable standby by actual intervals. Link to the source meter and interval for shared reconciliation with dispatch, facility support and other uses. Count each measured load only once. | kWh; W; h | each measured booking or standby interval | booking and package selection | actual booking workstation or branch | per reference flow | matched booking log and synchronized calibrated power trace |
| `cp_power_dispatch` | dispatch | dispatch_electricity | Dispatch and verification meter log | Order and delivery IDs, device/circuit and parent meter, time intervals, metered kWh or measured power and time for preparation, transfer, KDM validation, retry and standby; carrier boundary | Assign only actual local dispatch and verification loads. Use the common meter and interval keys to close dispatch and all other allocations to the parent. Exclude carrier energy embedded in a supplier exchange and reject derivation from byte count or exhibition time. | kWh; W; h | each measured dispatch, retry or standby interval | actual dispatch through verified fulfilment | operator-controlled dispatch and verification equipment | per reference flow | matched event/meter logs, calibration and supplier scope |
| `cp_power_support` | support | site_support_electricity | Shared in-gate facility meter and allocation log | Parent and child meter IDs and readings, coincident time, actual shared use driver, included supplier services, traceable booking/dispatch loads, idle, other users and residual | Reconcile the parent reading to disjoint booking, dispatch, attributable common facility, and other or unexplained shares in the same interval. Allocate only measured compatible auxiliary use, documenting the driver and supplier exclusions. Do not add child readings to a parent already included. | kWh; W; h | each matched shared-load interval | same report window and fulfilment cohort | verified in-gate local/shared facilities | per reference flow | reconciled meter map, calibration and allocation evidence |
| `cp_assets` | support | equipment and treatment | asset registry and receiver proof | installed device/version, prior/current/remainder activity, boundaries and interdependencies, replacements, net mass and receiving route | Match supplier inventory and actual installed device. Determine causal usage or occupancy, complete scope and cumulative shares, and verify actual electronic treatment or supported lifecycle data. | item; h; GB·h; kg | install, active duty, repairs and retirement | entire life and nonoverlapping reporting cohorts | operator's local and independently modelled actual devices | per reference flow | configuration, manufacturer boundary, life and receiver evidence. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_fulfilment` | all measured foreground | Divide total directly assigned or physically allocated activity of the closed eligible cohort by its positive count of unique accepted bookings. Combine the same order's repeated copies and key jobs into its burden; bring opening in-progress burden once into closure. | cp_booking_book; cp_booking_dispatch; matched activity ledgers | exchange per reference flow | `park-terms`; `itu-ict` |
| `bytes_time_and_power` | carrier, staging and local meter | Convert byte counts to decimal GB, use actual storage-times-GB intervals for occupied GB·h and sum only distinct path loads. Integrate measured W over hours and divide by 1,000, or sum directly metered nonoverlapping kWh. Allocate each shared parent boundary and account for bundled inclusion. | cp_data_dispatch; cp_data_support; cp_power_book; cp_power_dispatch; cp_power_support | GB and GB·h and kWh in distinct exchanges | `uniquex-delivery`; `itu-ict` |
| `lifetime_attribution` | equipment and electronic waste | Multiply matching asset life-cycle inventory or documented retirement mass by attributed phase/cohort driver divided by its whole-life driver; normalize using the booking count. Close cumulative shares and exclude duplicate independently included stages. | cp_assets; cp_power_book; cp_power_dispatch; cp_power_support; cp_data_dispatch; cp_data_support | asset item share or disposal mass per reference flow | `itu-ict` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `usable_and_authorized` | delivered service | Require effective matching theatrical rights, actual receiving acceptance and evidence of package, device and validity compatibility. Missing KDM or path defect signifies incomplete fulfilment. | Deal Memo, composition and manifest verification, matched authorisation and acceptance. |
| `complete_operational_scope` | activity attribution and lifecycle | Reconcile actual device, carrier, occupancy, staff-workstation or support metering, cancelled work and all lifetime uses. Attribute measured losses and retries once. | meter and use logs, actual network and retention scope, asset histories and retirement proof. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | eligibility and uniqueness | Reject non-theatrical/physical routes, original-rights acquisition alone, mismatched title/device/window, inactive grant, evidence of mere upload without usable receipt or acceptance, and inflating output by keys, audiences or performances. | `unsd-96140`; `park-terms`; `dci-spec` |
| `validate_resource_balance` | quantities and comparator | Require finite positive accepted-booking denominator, matched geography and metering, total pool closure, supported paths, attributable failures and asset shares. Compare like territory/site/window and equivalent digital handling. Opaque provider coverage is an evidence gap. | `uniquex-delivery`; `itu-ict` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model one licensed electronic distribution booking of a supplied existing theatrical title. |
| allowed_use | Verified distributor-to-exhibitor DCP/KDM fulfilment at one exhibition location and agreement window. |
| excluded_use | Licensed original-rights assets, audience projection, physical media, streaming platforms and generic per-screen or per-GB emission factors. |
| required_metadata | Rights and package scope, device window, records of comparable delivery/readiness, metered resources and contracted ICT and asset boundaries. |
| required_quality_disclosure | Coverage and estimates for retry, storage, metering, shared paths and device life. |
| update_trigger | Change of rights, electronic carrier or encryption/activation route, delivery scope, comparison basis or site/provider data. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96140 | official_guidance | UN Statistics Division, Central Product Classification 3.0 Explanatory Notes, 30 June 2025, PDF pp. 524–525, 96140 and 96150. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Distribution between distributor and exhibitor, permission to exhibit, explicit original-rights exclusion (73320), and separate cinema projection (96150). |
| park-terms | dataset | Park Circus, Outbound Licence Terms, Deal Memo, §1 Rights and §4 Materials: Digital File Delivery, accessed 10 December 2026. https://parkcircus.com/terms_and_conditions | Commercial booking terms and electronic DCP fulfilment option. Terms describe rights and physical alternative without establishing a particular historical digital route or use. |
| park-case | dataset | Park Circus, Digital Cinema deal with Arts Alliance, page dated 12 June 2012, accessed 10 December 2026. https://parkcircus.com/latest/P1314-Digital%20Cinema%20deal%20with%20Arts%20Alliance | Signed agreement separating mastering from distribution and key management, and reported Casablanca distribution on a UK cinema network. Individual site, transport mode, receipt and activities are not disclosed. |
| uniquex-delivery | handbook | Unique X, MovieTransit Content Services, electronic delivery, delivery monitoring and KDM fulfilment, accessed 10 December 2026. https://uniquex.com/solutions/movie-transit/ | Operating supplier route with distributor/exhibitor endpoints, transfer and tracking, managed DCP/KDM and physical fallback. No resource or service-time default is adopted. |
| dci-spec | standard | Digital Cinema Initiatives, Digital Cinema System Specification v1.4.2, §§5.5.2–5.5.3 and 9.3.2 and 9.4.3.5. https://dcss.dcimovies.com/0c0cff34d231b516cb89ae3fad352d5cf37a9515/dcss.pdf | DCP and packing-list integrity and device/time-constrained key and composition. Confirm the actual version used and limit the citation to technical mechanisms. |
| itu-ict | standard | ITU-T Recommendation L.1410, November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Actual ICT and associated equipment activity, geographic and provider boundaries, causal allocation and lifecycle. No universal quantities. |
