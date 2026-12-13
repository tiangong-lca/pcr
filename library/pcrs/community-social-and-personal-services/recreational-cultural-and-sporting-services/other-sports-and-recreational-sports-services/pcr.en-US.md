---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-sports-and-recreational-sports-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Guided two-dive recreational shore excursion for a certified guest

## 1. Scope and Applicability

This PCR covers an independent dive operator's completed recreational outing for one certified scuba guest on a two-immersion day at a shore-accessible open-water site. The service uses ordinary compressed breathing air in open-circuit scuba. Include booking and operator preparation, guide-led site briefing, two actual shore-based dives separated by a surface interval, return and debrief, and attributable guide and equipment support. Identify the cylinder, breathing air, weights, thermal protection and other actually used client and guide gear separately. Transport from the dive shop or arranged meeting point to the site and back is attributable if the operator controls or buys it for the outing. Guest travel arranged independently, tuition or initial try-diving, refilling or rental as stand-alone products, vessel-based diving, mixed-gas and rebreather routes, and scientific or occupational diving are outside scope. Sources: `unsd-96590`; `nanaimo`; `ocean-quest`; `dive-manly`.

Nanaimo Dive Outfitters offers a priced day with a guide, generally two shore dives, two ordinary-air aluminium cylinders and lead weights. It allows suitable customer gear, rents optional gear and requires guests to drive themselves to the site. The same operator advertises air fills on site and offers rental packages with filled cylinders, creating a potential overlap in inventory. Ocean Quest independently lists two personalized shore dives and offers separate equipment rental and drysuit training. Dive Centre Manly lists two certified-guest shore dives with operator transport and rental where needed. Buddy Dive publishes separate shore-guiding offers with and without transport. The published offers establish how the service is configured and purchased. They do not establish anyone's actual completion, supplied gas mass, travel distance, installed compression plant or maintenance loads. Use actual operator and site records. Sources: `nanaimo`; `nanaimo-rentals`; `nanaimo-air`; `ocean-quest`; `dive-manly`; `buddy-dive`.

CPC 3.0 96590 explicitly includes scuba-diving services. This method covers a particular delivered guiding service, distinct from sports-club membership and facility operation. Equipment maker documentation distinguishes ordinary air compression from the cylinders that store the gas and shows why nameplate flow, cylinder size and actual net fill must be separate. Industry sources distinguish participant-supplied gear, operator-controlled preparation, and post-return rinse and disinfection where performed. These technical sources support the physical activities and measurement logic, without implying a specified equipment model, site certification, safety protocol or clinical outcome. Sources: `unsd-96590`; `bauer-air`; `luxfer-cylinder`; `dan-care`; `diving-tia`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-sports-and-recreational-sports-services |
| classification_refs | CPC 3.0 96590, narrower. Independent guided two-dive recreational open-circuit shore outing for a certified guest. |
| covered_products | Actual guide, checks, shoreline entry, two ordinary-air immersions, return, debrief and the evidenced supporting air, equipment, care and operator-controlled site logistics. |
| excluded_products | Training and try-diving, unguided hire, air filling alone, research or work diving, pool or vessel-based outing, other breathing-gas routes and customer-organized travel. |
| representative_product | One certified guest's completed recreational two-dive shore excursion with an assigned guide and documented service closeout. |
| production_route | Confirm guest and conditions → allocate verified air, cylinders, gear and any operator movement → guide first and second dives with a surface interval → return, reconcile and close. |
| market_state | The booked guide service actually delivered both shore-based dives for the certified guest, with verified return and closeout. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One certified participant's booked and completed recreational guided shore outing with two open-circuit compressed-air immersions and an intervening surface interval. |
| How much | One guest completing the defined outing. Two dives, two cylinders, guide movements, seats and any equipment add-ons do not multiply this item. In a group count each actual completed guest once. |
| How well | Verify the guest's applicable certification, authorised guide and site, actually delivered two shore-based guided immersions, return and operator closeout. Document alternative sites and real interruption, participant confirmation or equivalent delivery evidence. Wildlife sightings and bookings are not quality metrics. |
| How long or cycle | From case-specific preparation and issue through actual two guided immersions and their interval, return and the associated checked closeout. Record actual dive duration and date, equipment return, late care and any attributable shop-to-site and return legs separately. |
| reference_flow_link | `completed_guided_shore_day` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed certified-guest two-dive guided shore excursion |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Actual shop guide and excursion; guest certification and relevant equipment route; actual shore site and two-immersion duration; ordinary-air supply and quantity basis; actual issued gear and ownership; transport responsibilities and real legs; completion cancellations and use share; cleaning water and disposition. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `completed_certified_guest` | `completed_guided_shore_day` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count once when the identified eligible guest actually completed both guided shore immersions and the guided outing closed. Check actual guest count and immersion presence and duration separately. Paid, booked, issued-equipped, single completed dive or accompanying guides do not count as completed items under this method. |
| `gas_and_compression_measures` | `purchased_breathing_air`; `compressor_electricity`; `compressor_petrol`; `compressor_lubricant`; `air_purification_cartridge`; `spent_purification_cartridge`; `compressor_condensate`; `spent_compressor_oil` | Mass, energy and item count | kg; kWh; item | Express net gas only in mass or documented compatible free-air volume at stated reference conditions for the intermediate ledger and use verified conversion to the matching kg supply basis. Separate actual measured compression energy, fuel, cartridge and lubricant. Use stock and end-of-fill records, meters and actual receiver quantities. A cylinder water volume, cylinder nominal free-air rating, or displayed gauge step is not gas mass or electricity. |
| `mobility_care_and_assets` | `operator_van_travel`; `purchased_transfer`; `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater`; `cylinder_life_share`; `retired_cylinder_aluminium` and associated equipment rows | Distance, passenger distance, mass, volume and item share | vehicle-km; passenger-km; kg; m3; item | Keep actual eligible movements, filled-asset use and gas quantities distinct. Measure fresh water and collected rinse wastewater independently and state actual waste custody. Apportion identified reusable assets in fractional items over a compatible whole-life basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An independent operator accepts a certified guest for ordinary-air recreational shore diving and establishes actual staff, site eligibility and a two-immersion offer. |
| starting_condition_role | Established authorization and certified eligibility allow preparation. Quantities require actual excursion and resource records. Arranging a site no longer used still produces physical burdens where the crew already prepared or traveled. |
| product_classification_scope | Delivered two-dive guided public recreation, with documented air and equipment provision, separate fitting and care, and actual operator-controlled shore access. |
| recursive_input_rule | Reconcile contracted fill, shop inventories, customer and operator equipment, physical return, operator journey and any failed or repeated outings. Include actual incomplete work pools and transfer eligible tracked burdens once. |
| upstream_dataset_requirement | Match documented breathing-air transfer or instead actual compression and supplies, electricity/fuel and vehicle paths, matched reusable equipment/manufacturer scope, rinse/cleaning products and verified treatment. |
| disclosure | Identify the route, completed guest count, actual means of supplying air, issued versus owned kit, operator versus independent transportation, witnessed use, residual gas, treatment, shared uses and exact boundaries. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_and_actual_delivery` | `completed_guided_shore_day`; `operator_van_travel`; `purchased_transfer` | Follow guide and guest from documented preparation through two shore immersions and closeout. Include site-specific guides, operator-arranged equipment and attributable round trips or legs when physically supplied. Record customer self-arrival as a different boundary. Disallow replacing the outing with tuition, boat diving, club subscription or independent rental. | `unsd-96590`; `nanaimo`; `ocean-quest`; `dive-manly`; `buddy-dive` |
| `separate_fill_and_bottles` | `purchased_breathing_air`; `cylinder_life_share`; `compressor_electricity`; `compressor_petrol` | Count purchased net air with the documented upstream filling boundary or actual on-site fill inputs. Reconcile split supply by fill ID, not by cylinder capacity, price or issue count. Separate bottle asset shares, ordinary breathing air and actual guide and customer use. A rental or fill bundle with full inventory substitutes for exactly what it covers. | `nanaimo-air`; `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder` |
| `equipment_and_return_boundary` | `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater`; `retired_cylinder_aluminium` and all equipment rows | Record operator-supplied, hired and guest-owned items with distinct links and actual provision. Include the evidenced service-use share of essential equipment used by guests and guide, whether owned or hired, and the operator-attributed maintenance and cleaning it actually controls or procures. Exclude other uses or private upkeep outside the excursion, and disclose gaps for guest-supplied items. Disposal is based on real custody and treatment. | `nanaimo-rentals`; `nanaimo`; `dan-care`; `diving-tia` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `fill` | Air procurement, filling and station resource accounting | required | Distinguish actual supplier and on-site fills and stock transfer. Measure eligible station energy, supplies and residuals only for disaggregated scope. | compressed air supply | per reference flow |
| `dive` | Outing logistics and delivered guided shore dives | required | Verify actual site movement, guide and guest, both shore immersions, safe return and completion. | reference service | per reference flow |
| `equipment` | Allocated equipment, cleaning and return | required | Identify actually used cylinders, guide and customer kit and attributable life share, actual care and retirement. | reusable equipment and physical care | per reference flow |

Each inventory row identifies an individual material, equipment item class, energy, waste or completed service. The combined rental price and compressed-air equipment are only boundary evidence when actual physical quantities are absent.

### Process: Air procurement, filling and station resource accounting (`fill`)

#### Inputs

##### Product flows

###### Net supplied compressed breathing air for scuba (`purchased_breathing_air`)

Use actual net transferred air mass for externally purchased or other separately inventoried fill resources, with matched delivered-gas basis and provider fill coverage. Avoid counting a cylinder stock issue as a new purchase. If a pricing unit is one fill, require actual delivered mass or a provider-supported conversion, and keep cylinder manufacture or rental separately only where not covered.

- Selected flow: Net supplied compressed breathing air for scuba
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `nanaimo`; `nanaimo-air`; `nanaimo-rentals`; `luxfer-cylinder`

###### Electricity for verified onsite breathing-air compression (`compressor_electricity`)

For a confirmed electric installation use actual disjoint meter data or measured real duty and power. Assign eligible filling, ancillary loads and necessary standby by net gas produced, run duty or a measured allocation across station users. No additional compressor electricity is attributed for supplier-filled quantities already covered.

- Selected flow: Electricity for verified onsite breathing-air compression
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `nanaimo-air`; `bauer-air`

###### Petrol for an onsite breathing-air compressor (`compressor_petrol`)

Include only when the identified in-scope onsite compressor was actually petrol-driven. Record actual supply and consumption for the matched period and verified fuel type and density for any volume conversion. Model actual stationary combustion factors separately if omitted by the selected fuel inventory. An electric route makes no petrol consumption assumption.

- Selected flow: Petrol for an onsite breathing-air compressor
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `bauer-air`

###### Compressor lubricating oil (`compressor_lubricant`)

Collect the actual model-approved lubricant consumed through documented oil top-ups or changes, with mass from stock or density-based measured volume. Do not assume lubricant inputs for an undocumented plant or repeat oil in included maintenance.

- Selected flow: Compressor lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `bauer-air`

###### Breathing-air purification filter cartridge (`air_purification_cartridge`)

Record each installed consumable cartridge by actual replacement and duty record, using a matching type. Allocate over all effective filled air or measured loading over that cartridge life. Do not assume a manufacturer nominal life or number replaced from cylinder count.

- Selected flow: Breathing-air purification filter cartridge
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `bauer-air`

#### Outputs

##### Waste flows

###### Separately collected spent breathing-air filter cartridge (`spent_purification_cartridge`)

Count the measured mass of actually discarded cartridges and media covered by the matching period or tracked life share. Identify receiver and actual treatment classification. Keep the custody of returnable cartridges and collection separate from actual discard.

- Selected flow: Separately collected spent breathing-air filter cartridge
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `bauer-air`

###### Collected compressor condensate with oil contamination (`compressor_condensate`)

Record actual separated condensate as this class only when the installed equipment, analyzed or confirmed waste description, measured net mass and disposition support it. Do not assume all stations are oil-lubricated, that water purity is known, or that any condensed liquid goes to ordinary sewer.

- Selected flow: Collected compressor condensate with oil contamination
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `bauer-air`

###### Separately collected used compressor lubricating oil (`spent_compressor_oil`)

Only count actual used oil separately collected in a documented change or maintenance event, measured independently from condensate and filter media. Use its actual recorded custodian and receiving treatment. Retained oil in equipment is not immediately discarded.

- Selected flow: Separately collected used compressor lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_air`
- Sources: `bauer-air`

### Process: Outing logistics and delivered guided shore dives (`dive`)

#### Inputs

##### Product flows

###### Local passenger van operation for a guided shore outing (`operator_van_travel`)

Record actual operated service vehicle legs, including equipment or guide carriage and any operator-supplied guest transfer. Include verified haul back and relevant positioning or empty distance once. Use actual vehicle class, fuel/power, purpose and occupancy where relevant; independently arranged guest travel is not included.

- Selected flow: Local passenger van operation for a guided shore outing
- Flow property / unit: Distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_trip`
- Sources: `nanaimo`; `dive-manly`; `buddy-dive`

###### Purchased passenger road transfer for the guided outing (`purchased_transfer`)

If a travel leg is purchased as accountable passenger transport, multiply actual covered passengers by actual distance on the supplier's unit basis. Include any vehicle return in its compatible scope only once. If precise contract coverage is a hired whole vehicle, document the vehicle-based exchange rather than also adding passenger transport for the same run.

- Selected flow: Purchased passenger road transfer for the guided outing
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_trip`
- Sources: `dive-manly`; `buddy-dive`

#### Outputs

##### Product flows

###### Completed certified-guest two-dive guided shore excursion (`completed_guided_shore_day`)

Count one eligible guest only when actual two guided ordinary-air shore dives, return and debrief are confirmed. Separately track certification, conditions, duration, operator confirmation and service acceptance without assuming commercial booking completed the work.

- Selected flow: Completed certified-guest two-dive guided shore excursion
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_excursion_dive`
- Sources: `unsd-96590`; `nanaimo`; `ocean-quest`; `dive-manly`

### Process: Allocated equipment, cleaning and return (`equipment`)

#### Inputs

##### Product flows

###### Reusable aluminium scuba cylinder lifecycle share (`cylinder_life_share`)

Use each actual aluminium cylinder ID, inspected physical configuration and assigned duty over matching lifetime duty. Count independent cylinder manufacture and service only where not embedded in a complete fill/rental inventory. Air mass and usable supplier gas capacity remain separate.

- Selected flow: Reusable aluminium scuba cylinder lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo`; `nanaimo-rentals`; `luxfer-cylinder`

###### Reusable scuba lead ballast lifecycle share (`lead_weight_life_share`)

Use actual assigned lead weight mass and actual duty over evidenced whole-life service. Verify the material and duty, distinct from any integrated weight pockets. Loss is documented as an actual separate event only where supported, and no lead release or loss factor is presumed.

- Selected flow: Reusable scuba lead ballast lifecycle share
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo`; `nanaimo-rentals`

###### Open-circuit scuba regulator lifecycle share (`scuba_regulator_life_share`)

Identify actual open-circuit regulator set and its supply and measured service time, distinguishing service coverage, owned and rented alternatives, and matched life duty. Do not re-add accessories covered by the identified regulator inventory.

- Selected flow: Open-circuit scuba regulator lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo-rentals`; `dan-care`

###### Scuba buoyancy compensator lifecycle share (`buoyancy_device_life_share`)

Record actual buoyancy device identifiers, actual issued days or relevant wet-duty periods and all lifetime uses on the same basis. Account separately for a replacement with its own lifetime when verified, and no overlap with rental service coverage or ballast.

- Selected flow: Scuba buoyancy compensator lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo-rentals`; `dan-care`

###### Scuba drysuit lifecycle share (`scuba_drysuit_life_share`)

Use only the actual drysuit used, and separately disclose rental or existing customer-owned gear. Verify garment identity and which integral components are included, compatible life use and actual duty. An unused fit returned to stock is not an immersion but any documented preparation remains attributable.

- Selected flow: Scuba drysuit lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo`; `nanaimo-rentals`; `ocean-quest`

###### Scuba wetsuit lifecycle share (`scuba_wetsuit_life_share`)

When the actual outfit is a wetsuit, model one physical wet garment or verified integral outfit match. Verify component boundary and whole-life matched use. Dry and wet suits reflect actual distinct guests or staff and verified use, without inventing alternate consumptions.

- Selected flow: Scuba wetsuit lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo`; `nanaimo-rentals`

###### Scuba dive computer lifecycle share (`dive_computer_life_share`)

Identify an actually used owned or rented dive computer and attributable use, including guide use when relevant. Capture model-specific battery or maintenance only if separately material and outside the matched supplier/device inventory.

- Selected flow: Scuba dive computer lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo-rentals`; `ocean-quest`; `diving-tia`

###### Pair of scuba fins lifecycle share (`fin_pair_life_share`)

Model a pair as one documented equipment unit using the matching supplier definition and time in service. Record individual pieces if that is the actual supply unit and convert consistently. Distinguish actual equipped guests from spare shop stock.

- Selected flow: Pair of scuba fins lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo-rentals`; `ocean-quest`

###### Scuba mask lifecycle share (`mask_life_share`)

Record actual mask supply and ownership and its attributed life share. Keep rinse and conditional disinfection for this and other indicated kit at the same actual cleaning batch boundary. No multiple counts for the same physical device from a supplied kit and a separate asset record.

- Selected flow: Scuba mask lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `nanaimo-rentals`; `dan-care`

###### Installed breathing-air compressor lifecycle share (`compressor_asset_share`)

Use the physically verified plant model and matched equipment inventory plus justified life duty. Attribute its own-shop share over all comparable station users and eligible service, where not in a supplier's air product. Use actual runtime and evidenced lifetime rather than nameplate output.

- Selected flow: Installed breathing-air compressor lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `bauer-air`; `nanaimo-air`

###### Freshwater supply for scuba equipment care (`gear_rinse_water`)

Measure actual operator-supplied fresh water for the matched equipment rinse and hygienic care, including initial fill, changes and top-up. Allocate any mixed batch to separate kit/activity users based on observed equipment duty or a defensible load, then match actual end disposition. Exclude independently done guest washing from operator inventory.

- Selected flow: Freshwater supply for scuba equipment care
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `dan-care`; `nanaimo-rentals`

###### Operator-used scuba gear disinfectant product (`gear_disinfectant`)

Identify the actual compatible product and the measured product mass used for verification. Separate a purchased concentrate from diluent water, or record the ready-to-use product on its matched basis. No universal formulation, dilution, residence time or quantity is assumed.

- Selected flow: Operator-used scuba gear disinfectant product
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `dan-care`

#### Outputs

##### Waste flows

###### Scuba equipment care wastewater (`rinse_wastewater`)

Record independently measured actual rinsate and cleaning liquid by fate, with identified chemical or contaminant coverage where actually known. Reconcile change in batch storage, retained liquid or evaporation and separate concentrates. Assign receiving treatment only on actual route records.

- Selected flow: Scuba equipment care wastewater
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `dan-care`

###### Separately treated discarded aluminium scuba cylinder material (`retired_cylinder_aluminium`)

Use actual retired aluminium cylinder mass after verified transfer and any identified separated valve/other components. Allocate matching life share where separately modelled; continued use, reassignment and cylinder return do not count as disposal. No substitution credit without verified method and route.

- Selected flow: Separately treated discarded aluminium scuba cylinder material
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `luxfer-cylinder`; `nanaimo-rentals`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_air_and_station` | `purchased_breathing_air`; `compressor_electricity`; `compressor_petrol`; `compressor_lubricant`; `air_purification_cartridge`; `spent_purification_cartridge`; `compressor_condensate`; `spent_compressor_oil`; `compressor_asset_share` | Assign identifiable supplier deliveries or direct fill activity first. For actual shared station operation record all excursion, rental, training and other users, and assign fill-specific kWh where measured. Split remaining eligible compressor operation, standby, residuals and supplies by verified common gas throughput or a justified like-for-like duty distinguishing different operating loads. Assign filter materials to actual life and effective loads. Record in-scope idle, test, rejected and purge activity even when it did not generate usable gas. Reconcile each parent operation and gas inventory before allocation. Do not charge the whole station to guided dispatch or assign by listed fill price. | `nanaimo-air`; `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder` |
| `allocate_kit_and_care` | `cylinder_life_share`; `lead_weight_life_share`; `scuba_regulator_life_share`; `buoyancy_device_life_share`; `scuba_drysuit_life_share`; `scuba_wetsuit_life_share`; `dive_computer_life_share`; `fin_pair_life_share`; `mask_life_share`; `compressor_asset_share`; `retired_cylinder_aluminium`; `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater` | Trace each real reusable item or known mass to use, custody and whether supplied, hired or guest-owned. Divide assigned service duty by all prior, current and evidenced remaining duty for that physical asset using matching cycles, days or hours, with full life shares reconciled across the actual user pool. A rented item does not receive its full burden per use. For actual shared rinse or disinfection, assign measured direct batches first, then use physically supported kit load or measured care time across all served items. Document waste capture and actual destination. Independently modelled end-of-life shares use the same compatible lifetime basis, with no assumed recycling credits. | `nanaimo-rentals`; `luxfer-cylinder`; `bauer-air`; `dan-care`; `diving-tia` |
| `allocate_operator_trips` | `operator_van_travel`; `purchased_transfer` | Attribute distinct necessary operator runs including gear return and verified empty legs. Confirm actual vehicle movement, who supplied it and its beneficiaries. For mixed trips use causal segments or documented compatible cargo/occupancy/activity shares across all purposes, counting each vehicle path once. Guide and guest seats on the same company vehicle are not additional purchased transport. Do not treat guest self-arrival as part of the provider's trip. | `nanaimo`; `dive-manly`; `buddy-dive` |
| `reconcile_incomplete_excursions` | `completed_guided_shore_day` and all associated exchange rows | Log cancelled, substituted, single-immersion or aborted services and their real preparation, gas loss, gear care and movement. Assign directly linked activity once to an accepted repeat when transferred; otherwise retain the attributable share in a documented comparable pool with actual passing completions. Track unused cylinders and portable kit returned to stock without second provisioning burden. A nonpositive completion denominator stays unnormalized. Evidence of a refund, late guest or full charge does not change actual output. | `nanaimo`; `ocean-quest`; `dive-manly` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_excursion_fill` | fill | Cylinder release and check records linked to the scheduled excursion and any failed preparation | Pre-excursion cylinder release and fill check | Excursion and cylinder IDs, eligible booked date/route, preissue check, air fill link, issued status and cancelled or failed preparations | Match issued cylinders and suitability to the actual planned day. Use fill IDs to reconcile purchased or operator air records in cp_air, and link preparation failures to the same excursion without counting an output. | item; record | Record each actual cylinder pre-issue check, release or refused issue, and update for any replacement, cancelled preparation or unused return. | From route-specific preparation and actual fill or stock assignment to cylinder dispatch to the guide, with failed preparations and unused issues traced to replacement, cancellation or return. | The responsible shop's cylinder issue and check station and any actual external fill provider handing cylinders into that inventory. | per reference flow | Dated pre-issue check and cylinder release or refusal log by excursion, cylinder and fill IDs; match to cp_air station records or supplier fill receipts and to the unused-return or substitution record. |
| `cp_excursion_dive` | dive | completed_guided_shore_day | Delivered guided excursion and completion log | Excursion and independent delivery IDs, anonymized guest ID, guide record, actual site/date, physical excursion scope, safety and eligible completion, incidents, retry links and disallowed outcomes | Check actual guided day against the booked route and eligibility. Count each qualifying combination of anonymized guest and independent outing delivery once. Link an earlier attempt and its retry to that same delivery, and count separately completed independent outings for the same guest separately. Tie fill, gear returns and follow-up via excursion ID while retaining attempted but incomplete outings. | item; min | For each participant and actual outing or repeat, record both immersion events, the interval, return and completion decision, including aborts and partial days. | From guide briefing and first actual shore entry through both immersions and the surface interval to verified return and linked closeout; retain actual timings and closure for interrupted or rescheduled outings. | The operated open-water shore site and its actual briefing, entry and return points, including any documented substituted site. | per reference flow | Match scoped booking, qualification check and assigned guide to the anonymized participant/run log with actual entry and return times, site, any interruptions and participant acknowledgement or equivalent delivery evidence linked to closeout. Retain the link from each retry to the same independent delivery and evidence of distinct deliveries where a guest completes more than one outing. |
| `cp_excursion_equipment` | equipment | Equipment return, incidents, and closeout entries linked to the same completed excursion | Gear return and excursion closeout record | Excursion, returned gear and cylinder IDs, returned states, actual missing/damaged items, incidents and unresolved actions | Link debrief, gear and cylinder returns to the matching excursion and equipment service record. Reconcile issued, returned and missing equipment; these records confirm closure without a second service count. | item; record | At each return, debrief or custody transfer, logging damaged, missing and unused items and updating at actual resolution where applicable. | From post-dive return through item reconciliation and debrief to actual hand-back or closure of outstanding equipment; trace delayed and unused returns to the original issue. | The actual operator gear return and debrief points and verified hand-back points for rented or other issued kit and cylinders. | per reference flow | Excursion-linked item and cylinder issue/return ledger with condition, unmatched quantity or incident records and any actual return receipt. Match outstanding items to resolved custody or applicable care and asset records without duplicating the excursion or gear provision. |
| `cp_air` | fill | purchased fills or on-site compressed breathing-air resources and separated residuals | fill receipt, cylinder issue logs, station metering, inventory and waste acceptance | gas type, supplier or machine, cylinder and fill IDs, bank and staged inventory, actual net gas/return residual, measured state and reference conditions, measured kWh or run W and h, fuel grade and mass, actual consumable changes, usable inventory and losses, treatment scope | Compare documented net gas transfer and matching inventory balance. Use independently verified weighing on matching tare or meter/provider net-gas data. Confirm same pressure, temperature and basis for any free-air volume conversion. Meter station segments, identify filter and oil, and track actual waste where separately accounted. Match cylinder fills and station inputs to the cylinder issue and return records under the same cylinder and fill IDs. Keep purchased fills distinct from onsite compression, reconcile allocated plus other station loads to metered totals, and count each delivered fill once. | kg; m3 at declared reference conditions; kWh; h; item | each actual top-up, job or fill batch and return; each meter interval and maintenance change | acquisition, fill, storage and effective dispatch/return with relevant losses | serving shop or external refill supplier and real receivers | per reference flow | supplier job and model evidence, gas and energy logs, stock reconciliation and actual measured receiving record. |
| `cp_trip` | dive | actual operator travel or purchased passenger leg | driving log, haul and transfer manifest | trip ID, vehicle and energy, segment length, actual occupants and equipment, trip purpose, guide pickup, storage-point transfer, return/positioning, multi-purpose uses and scope | Match odometer or actual mapped route with manifest and booking. Measure actual supply by vehicle or compatible purchased passenger basis. Attribute empty and shared segments, reconcile operator handoff and exclude independent guest travel. | vehicle-km; passenger-km; kg | each actual segment with vehicle-scope record | declared shop or meeting point through actual shore-site return | actual shop and shore route or supplier | per reference flow | disjoint trip log, company/supplier confirmation and actual role and tare/cargo data if needed. |
| `cp_assets` | equipment | physical kit provision and overall life allocation | asset, hire and issue-return register and component service work | serial or locally unique kit identifier, renter or owner class, device type and material, provider lifecycle scope, initial/return condition, comparable duty, previous, actual and expected use, repair visit, use destinations, withdrawal, real scrap mass and treatment | Reconcile serials across guide, guest and rental. Document use basis and check scope of supplier rental or equipment life to avoid duplicate manufacturing/service. Verify delivered service and separate transport where independently procured. Record onsite condition and actual end fate when separately modelled. Link actual filling and dive usage to the same equipment ID, part and state records. Close all users and the remaining share to the supported asset lifetime. Count third-party and operator equipment, parts and retirement burdens once. | item; kg; h; cycles; used-days | each issue/return, actual use allocation interval and repair/retirement | actual asset lifetime across all services and each excursion | operator fleet and demonstrably used rented or personal items | per reference flow | item-level register or supplier data, cycle counts and assumptions, actual receiving record where relevant. |
| `cp_care` | equipment | operator-attributed rinsing and care | water meter, dated rinse batch, product issue and receiver record | kit and users, treatment method source and product, actually added material, water supply and fresh/retained volume, batch timing, evaporation/retention where relevant, approved disposition, remediation and waste concentration | Measure disjoint batches and compatible rinse discharge independently, with observed product and stock differences. Document evidence of dilute vs concentrated waste and intended treatment only as actually used. Keep unrelated customer washing and offsite supplier care with their own boundaries. | m3; kg; item; h | each rinsing, treatment and changed batch or receiving record | actual post-return window and operator receiver date | operator care station or attributable service provider and verified destination | per reference flow | actual process and measuring records with waste destination and product identity, stock and procedure provenance. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_actual_dive_guests` | `completed_guided_shore_day` and all attributed inputs and wastes | Compute Q as the count of distinct anonymized guest and independent outing delivery pairs for which the defined two-immersion route was completed within the actual linked cohort. Count independent completed outings for the same guest separately, including repeat purchases on different dates. Link an attempt and its retry to the same delivery and count only the qualifying completion. Divide matched actual amounts by Q only when positive. Reconcile transferred or repeated cases once, incomplete outings, debrief and carryover equipment and gas. Keep cancellations, unrelated users or guests with only one successful dive outside Q even when some actual loads are attributed. | cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment; matched activity, stock and incomplete work ledger | attributed exchange per completed certified-guest two-dive outing | `nanaimo`; `ocean-quest`; `dive-manly` |
| `reconcile_compressed_air_and_station` | `purchased_breathing_air`; `compressor_electricity`; `compressor_petrol`; `compressor_lubricant`; `air_purification_cartridge`; `spent_purification_cartridge`; `compressor_condensate`; `spent_compressor_oil` | Use net recorded gas transferred, verified before/after weighed gas mass for the same tare, or free-air volume times verified density at the same declared reference conditions. Compare opening usable bank and cylinder stock plus gas added through the boundary to closing usable stock, net issued gas (issued less measured returned gas), and real documented losses and other outgoing gas. Keep transfers within that boundary once and components of rejects and purge in the measured balance only once. Support net allocated kWh by metering or sum real W × hours ÷ 1,000. Sum matched net fuel, lubricant, spent solids and condensate on their actual bases, and cartridge replacements by item and share. | cp_air; actual common supply and measurements; cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment | separately attributed gas kg, energy kWh, kg wastes and consumable items per completed guest | `nanaimo-air`; `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder` |
| `sum_operator_legs` | `operator_van_travel`; `purchased_transfer` | Sum documented actual vehicle kilometres for each nonduplicated operated leg, including attributable return or deadhead. For actual purchased passenger service use the matching route's verified distance times actual covered passengers, and report the measure separately. Apply measured shared scope before division by completed guest outings. | cp_trip; cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment; driver/provider trip boundaries | operator vehicle-km or purchased passenger-km per completed guest | `nanaimo`; `dive-manly`; `buddy-dive` |
| `apportion_gear_and_retirement` | `cylinder_life_share`; `lead_weight_life_share`; `scuba_regulator_life_share`; `buoyancy_device_life_share`; `scuba_drysuit_life_share`; `scuba_wetsuit_life_share`; `dive_computer_life_share`; `fin_pair_life_share`; `mask_life_share`; `compressor_asset_share`; `retired_cylinder_aluminium` | For each identified physical asset multiply its unit inventory by assigned duty divided by comparable verified or evidenced whole-life duty. Sum item shares, or actual mass shares for lead. Calculate separately observed end-of-life material as documented treated mass times the same compatible life share where no asset or rental already covers it. Keep unassigned stock and temporary loan return outside this retirement calculation. | cp_assets; cp_excursion_fill; cp_excursion_dive; cp_excursion_equipment; asset and rental coverage | item fractions, ballast kg and separate retired mass per completed guest | `nanaimo-rentals`; `luxfer-cylinder`; `bauer-air`; `diving-tia` |
| `reconcile_physical_care` | `gear_rinse_water`; `gear_disinfectant`; `rinse_wastewater` | Compare batch fresh-water inputs, any separately purchased solution water and opening liquid, actual retained liquid, evaporative losses, carry-forward and discharged or separately collected fluid. Do not infer wastewater solely from water input. Sum known disinfection product mass and measured compatible flows after operator-boundary attribution. | cp_care; cp_assets; matched actual receivers | freshwater and wastewater m3 and compatible actual product kg per completed guest | `dan-care`; `nanaimo-rentals` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `actual_qualifying_day` | `completed_guided_shore_day` | Require actual certified guest and guide, shore rather than boat route, both guided immersions, return, actual time and completed closeout. Record moves, weather cancellations, retries, partial days and unused issues. Payment or published pricing is insufficient. | authorization and booking, actual guide excursion and participant record, handover and debrief |
| `chain_of_custody_and_bounds` | all supporting exchanges and waste | Disclose purchased/supplied and owned gear, actual fill and trip boundary, station duty, transport links, matched whole-life basis, receipt and waste destinations. Identify uncertainty in residual gas, allocated activity, tare and lifetime. Compare independently measured and estimated totals before transfer. | metering and gas supply, asset work orders and duty records, actual trip log, rinse and disposal measurements |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `check_shore_guest_delivery` | `completed_guided_shore_day` | Reject course or trial sessions, only one dive, use of a boat, alternate gas, independent gear hire/refill, unqualified or planned-only guest and any use of cylinder issue or passenger seats as the denominator. Confirm ordinary-air open-circuit operation, recorded both immersions and verified actual return. | `unsd-96590`; `nanaimo`; `ocean-quest`; `dive-manly` |
| `check_loading_return_and_allocation` | all attributed inputs or wastes | Reject overlapping fill or asset coverage, rated or water container volume as actual net gas, inconsistent physical units, untracked residual or recipient, and travel attributed to guests without operator provision. Require compatibility of issued gear, life shares, actual two-dive duration, transport boundary, gas supply and care for comparison. | `nanaimo-rentals`; `bauer-air`; `luxfer-cylinder`; `dan-care`; `buddy-dive` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributional model of one completed certified-guest two-immersion ordinary-air shore outing with an independent guide operator. |
| allowed_use | Compare comparable completed two-dive shore excursions with declared equipment, gas, transfer, actual site/activity and care obligations. |
| excluded_use | Beginner training, trial dive, solo rental or refill, charter/boat, professional marine work, dive equipment sale and participant self-transport. |
| required_metadata | Real operator, site, certification check, completed dives and elapsed time, cylinder and air roles, guide and guest kit provenance, operator journey and treatment. |
| required_quality_disclosure | Any incomplete or weather-affected work, carryover, equipment source/ownership, actual net gas and station allocation, lifetime and treatment assumptions and uncertainties. |
| update_trigger | Material change in shore or vessel access, output quality, gas technology, gear supply, after-care and treatment boundaries or briefing and operator transport. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96590 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.528, subclasses 96512, 96520 and 96590. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Scuba diving is an explicit service within 96590, distinct from club and facility service. |
| nanaimo | official_guidance | Nanaimo Dive Outfitters, Guided Dives, What to Expect and Guided Dives FAQ, retained operator page. https://www.nanaimodiveoutfitters.ca/guided-dives/ | Commercial guide, certified guest, shore delivery, ordinary-air cylinders and lead, own or hired equipment, customer self-transport and alternate site or cancellations. Offer and examples are not individual service records. |
| nanaimo-rentals | official_guidance | Nanaimo Dive Outfitters, Scuba Diving Gear Rentals, What We Rent, Packages and FAQ. https://www.nanaimodiveoutfitters.ca/dive-gear-rentals/ | Identified rental types, paired supply and air fill, equipment pickup and return, and rotating inventory. No service life, measured use, or waste fate. |
| nanaimo-air | official_guidance | Nanaimo Dive Outfitters, SCUBA Dive Gear Sales, Why shop for dive gear. https://www.nanaimodiveoutfitters.ca/dive-gear/ | Operator advertises actual shop air fill provision alongside separately offered gases. No installed equipment, net fill mass or kWh. |
| ocean-quest | official_guidance | Ocean Quest Dive Centre, Personalized Guided Shore Dives, Experience Overview and What’s Needed. https://diveoceanquest.com/experience/personalized-guided-shore-dives/ | Independent Canadian example of two guided shore dives with optional rental and a separate drysuit course. Actual customer history not published. |
| dive-manly | official_guidance | Dive Centre Manly, Snorkeling and Scuba Diving Questions, Guided Shore Dives. https://divesydney.com.au/snorkeling-and-scuba-diving-questions/ | Commercial certified-guiding variant including return site transport and conditional equipment. Case-specific service terms, not evidence for travel distances or Canadian provision. |
| buddy-dive | official_guidance | Buddy Dive Resort, Your Buddies on Bonaire, 2026–2027 brochure, PDF p.24, guided shore service options. https://buddydive.com/wp-content/uploads/2026/08/Brochure-2026-2027-WEB.pdf | Includes variants of two guided shore dives with air cylinders and gear, with or without transportation. No load, mileage, capacity or job completion from price list. |
| bauer-air | handbook | BAUER KOMPRESSOREN, JUNIOR II Premium Line, Technical Data and Details and Features. https://www.bauer-kompressoren.de/en_en/junior-ii | Observed equipment designs and manufacturer characteristics for electric/petrol drive, operating duty, oil/water separation, filter and condensate. Numerical ratings and configuration are not assumed on site. |
| luxfer-cylinder | handbook | Luxfer Gas Cylinders, Scuba Applications Brochure, July 2025, PDF p.2, L6X Aluminum PED table. https://www.luxfercylinders.com/wp-content/uploads/2025/07/Scuba-application-A4-July-2025-USA-V11.pdf | Separate rated free-air and water volumes, dry cylinder mass and service rating. The offered AL80 name does not verify a Luxfer model or actual fill. |
| dan-care | handbook | Divers Alert Network, Dive Operation Safety, Infection Control, operator preparation, rinsing and storage. https://dan.org/safety-tips-for-dive-operators/dive-operation-safety/infection-control/ | Operator evidence framework for fresh-water rinse, documented product, drying and recorded disposal. No quantities, prescribed chemistry or receiving fate adopted. |
| diving-tia | handbook | Tourism Industry Aotearoa, Diving Activity Safety Guideline, June 2016 v1.2, PDF p.34, Participant Equipment. https://www.supportadventure.co.nz/assets/Dive-ASG-v2.2.docx.pdf | Industry distinction of guided service and own equipment, plus context of equipment issue and suitability. No Canadian legal conclusion or clinical guidance adopted. |
