---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-precious-and-other-non-ferrous-metal-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll conversion of copper concentrate to accepted copper cathode

## 1. Scope and Applicability

Apply this PCR to a paid service converting declared conventional sulfidic copper concentrate into qualified electrolytic copper cathode at a named, operating, permitted integrated industrial smelter and refinery. Verify the actual fee settlement and continuing customer title to the concentrate and resulting products. The service starts at documented concentrate intake into the provider's custody and ends when the first conforming net cathode mass is accepted and available at the agreed site handoff gate. The reference product is the paid conversion service. The received concentrate and accepted cathode are separate custody movements of customer property. [unsd-cpc3-copper-service, fcx-10k-2023]

CPC 3.0 subclass 88602 on PDF p. 480 refers to Division 88 on p. 473, where outsourced manufacturing depends on ownership of the physical inputs and resulting goods and the service fee. ISIC Rev. 4 class 2420 includes copper production from ores and also covers a wider range of non-ferrous production. This method covers a narrower service within 88602. Exclude merchant concentrate purchases and cathode sales by the processor on its own account, mine and beneficiation operations, standalone smelting to matte or anode, standalone refining of purchased or separately processed anode, scrap-only and oxide-leach/electrowinning routes, other non-ferrous metals as primary products, and downstream precious-metal refining, copper semifabrication, fabricated goods and off-site transport past the gates. Standalone contract stages require their own boundaries even where they fall in the same CPC subclass. [unsd-cpc3-copper-service, unsd-isic4-2420]

Freeport-McMoRan's Form 10-K describes PT Freeport Indonesia's switch from concentrate sales on 1 January 2023 to paying PT Smelting to smelt and refine its concentrate, with PT Freeport Indonesia retaining title to all products. The Indonesian energy ministry confirms concentrate conversion and cathode production at the existing PT Smelting operation at Gresik and distinguishes it from PT Freeport Indonesia's separate JIIPE facility in Manyar. The presidential record dates PT Smelting's expansion inauguration to 14 December 2023. The environmental approval register identifies the Roomo, Manyar, Gresik smelting and refining site and its 2022 environmental feasibility addendum. These documents establish a historical route and business model. For any modeled cohort, obtain the applicable permit coverage and dated contract, settlement, lot, balance and release evidence. [fcx-10k-2023, id-esdm-gresik-2024, id-presidency-pt-smelting-2023, id-klh-pt-smelting-2022]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-precious-and-other-non-ferrous-metal-manufacturing-services |
| classification_refs | Narrower scope within CPC 3.0 88602. See the canonical classification mapping for any accepted edge. |
| covered_products | Fee-based integrated conversion of customer-owned conventional sulfidic copper concentrate to the first accepted customer-owned copper cathode at one site. |
| excluded_products | Processor-owned metal, trading, upstream ore and concentrate production, separate smelting or refining services, secondary-only or oxide-leach routes, refined products of associated metals and downstream copper goods. |
| representative_product | One documented integrated concentrate-to-electrolytic-cathode toll service with named customer, site, grade and acceptance gate. |
| production_route | Concentrate custody and stock accounting, integrated smelting and electrorefining, attributable environmental controls and rework, cathode inspection and first acceptance. |
| market_state | Completed paid conversion at the agreed first conforming cathode handoff, before off-site dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the contracted conversion of customer-owned conventional sulfidic copper concentrate into qualified electrolytic copper cathode. |
| How much | Service for 1 kg net accepted cathode of the declared grade at the first conforming site handoff. |
| How well | Meet the contract's cathode grade, specification and revision, physical form and applicable impurity and assay limits. Link the measured results and authorized acceptance of each counted portion. For an LME Grade A claim, verify the applicable allowed composition standard and, if exchange deliverability is claimed, current brand eligibility. |
| How long or cycle | Matched intake-to-acceptance campaign, or a reconciled operating interval with traced carry-in and carry-out. |
| reference_flow_link | copper_toll_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll conversion service for accepted copper cathode |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | order and actual fee settlement; feed and product owner and custody gates; site and permit coverage; concentrate origin and lots with moisture and copper and sulfur assay basis; route and permitted blending basis; matched cohort and inventory cutoffs; cathode grade and revision; quality methods and limits with results; first-acceptance ID and date with calibrated net mass; co-output and residue title and destination with allocation |

PT Smelting identifies its Gresik cathode as LME Grade A. The LME physical contract specification names acceptable composition standards, including BS EN 1978:2022 Cu-CATH-1. A laboratory result or brand statement alone cannot establish a particular lot's acceptance. Use the contract edition and lot release evidence. Declare the required qualifiers in the dataset or linked auditable records. Report incomplete qualifiers and identity support. [ptsmelting-quality, lme-copper-physical]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_mass | copper_toll_service; accepted_cathode_return | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Sum Q from positive, unique portions approved at first handoff. Use calibrated direct net weights or gross minus the matched measured tare. Exclude straps, carriers, free water, rejected or held material and repeat releases. Use actual net cathode mass for Q and its measured Cu fraction only for the elemental balance. |
| concentrate_bases | copper_concentrate_in; concentrate_return; stock | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Keep physical as-received mass, dry-solids mass and contained copper distinct. Record whether moisture is wet-basis and assay is dry-basis. Convert like with like per lot and carry basis and uncertainty through blended and carried-over inventory. |
| purchased_energy | grid_electricity; natural_gas | Declared energy or physical gas property | kWh, MJ, m3 | Preserve observed meter units and interval. Convert 1 kWh to 3.6 MJ once when needed. For gas-based energy conversion use matched supplier calorific value and document net or gross basis and normal conditions. |
| observed_release | source-specific air or water pollutant | Mass and measured concentration/volume basis | kg, mg/Nm3, mg/L | Aggregate only compatible concentration and volume observations for the same outlet and interval. Preserve detection limits, standard conditions, dry or wet basis and reference oxygen basis where applicable, and distinguish missing coverage from measured zero. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared conventional sulfidic copper concentrate at documented customer-to-provider custody intake, with named owner, lot, origin, measured net as-received mass, moisture and assays. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower CPC 3.0 88602 paid integrated non-ferrous conversion of customer-owned copper concentrate to customer-owned accepted cathode. |
| recursive_input_rule | Track internally returned anode material, rejected cathode, dust, slag and other recirculation within the foreground stock ledger when present. Carry prior attributable burdens once through opening stock and allocate closing stock to its later cohort. Reject untraceable external copper-bearing substitutes from the applicable cohort. |
| upstream_dataset_requirement | Link concentrate production and upstream transport once in the customer's goods model. Link actual purchased supplies and off-site waste treatment attributable to the conversion once, using separately identified datasets and compatible exchanges. Exclude cathode datasets that already include the same conversion. |
| disclosure | Record the site, applicable decision and permit/outlet limits, intake and release gates, fee and title evidence, feed route and grade, date and inventory cutoff, shared assets and attribution, co-output and residue fates, monitoring coverage, uncertainty and unresolved links. |

### Custody, operations and releases

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_custody | Toll contract and cohort | Reconcile signed order and customer title clauses with paid settlement, intake, internal moves and first handoff. A toll fee, physical custody movement and later customer goods sale are distinct ledger events. Exclude periods or streams with an unproven title path, undocumented blending or processor purchases of the feed. | unsd-cpc3-copper-service; fcx-10k-2023 |
| b_integrated | In-scope site | Include concentrate intake, pre-release storage and handling, smelting and refining, testing and handoff preparation, internal rework, shared utilities, pollution control, and in-scope residual handling attributable to the cohort. Include startup, shutdown, outage and incident burdens that belong to the cohort and use actual permits and monitoring points. End cathode operations at first accepted handoff and track residual responsibility to its documented outlet or transfer. | id-klh-pt-smelting-2022; id-esdm-gresik-2024; ptsmelting-process; jrc-nfm-bref-2017 |
| b_stock_cohort | Concentrate and intermediate inventory | Prefer traceable lots or auditable segregated campaigns. Recognize a contract-permitted fungible blend only with matched dry mass and assay by qualified lot, customer share and ownership register, documented dispatch entitlement, and reconciled period opening and closing stocks by material state. Exclude mixed merchant, scrap-only or untraceable external feed from the study cohort unless the qualifying service and its burdens can be independently separated. | fcx-10k-2023; unsd-cpc3-copper-service; jrc-ilcd-lci |
| b_residual_gate | Co-outputs, residues and releases | Start from actual lot status and receiving records. Track a captured stream to in-plant recirculation, qualified transfer, external treatment or final discharge. Classify an elemental release only for the fraction entering the environment, with receiving medium and evidence. Assign treatment responsibility once and retain uncertain destination or loss as a gap. | ptsmelting-products; jrc-nfm-bref-2017; eu-nfm-bat-2016 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| copper_conversion | Integrated concentrate-to-cathode toll service | required | One eligible operating site and attributable order cohort, with the intake, permit, stock, release and outlet evidence in Sections 5 and 8. | foreground | copper_toll_service |

### Process: Integrated concentrate-to-cathode toll service (`copper_conversion`)

Keep attributable records for intake and inventory, conversion and refining, acceptance and environmental controls within one reported foreground unit process. Internal recirculation and intermediate transfers stay in supporting ledgers and cancel at the site boundary. The conditional rows below illustrate separate exchanged substances and fates. Extend the inventory for each other observed supply, packing material, waste or pollutant with its own identity, unit, amount and destination. Use standalone evidence ledgers in Section 8 for activity data. A missing identity stays unresolved even when its measured amount is available.

#### Inputs

##### Product flows

###### Customer-owned sulfidic copper concentrate (`copper_concentrate_in`)

Record each custody receipt at the as-received net mass. Carry separate dry mass, Cu and S assays and qualifying inventory into the balance. Keep this material transfer paired with the customer ledger.

- Selected flow: Customer-owned sulfidic copper concentrate
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-copper-service; fcx-10k-2023; ptsmelting-process

###### Grid electricity (`grid_electricity`)

Use site import meters and matched submeter intervals for conversion, refining, controls and attributable standby. Record grid location and voltage level.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017

###### Purchased natural gas (`natural_gas`)

Record net attributable natural gas crossing the gate, including verified in-gate nonburn losses after returns, retransfers and unused stock. Reconcile actual combustion separately and retain measured gas quantity, reference conditions and calorific basis.

- Selected flow: Purchased natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017

###### Purchased industrial oxygen (`industrial_oxygen`)

Record purchased oxygen withdrawn for the cohort using meter or supply and stock records. If produced on site, account for the actual external inputs to that supply.

- Selected flow: Purchased industrial oxygen
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017

###### Piped industrial water (`piped_industrial_water`)

Use measured external industrial-water intake attributable to the cohort. Track reused volumes inside the site ledger and identify other actual water origins separately.

- Selected flow: Piped industrial water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Purchased sulfuric acid solution (`refining_acid_purchase`)

Use when the site consumes externally purchased acid solution. Record actual issued solution and its concentration. Keep on-site recirculated acid in the internal ledger.

- Selected flow: Purchased sulfuric acid solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017

###### Silica flux (`silica_flux`)

Record the actual lot and issued mass if the site uses purchased silica flux. Declare its assay and stock correction.

- Selected flow: Silica flux
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017

###### Calcium hydroxide (`lime_purchase`)

Record actual issued calcium hydroxide where used for site water treatment. Preserve the supplied form and solids fraction for any slurry.

- Selected flow: Calcium hydroxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017

###### Steel strapping (`steel_strapping`)

Record steel strapping if applied by the provider before acceptance. Use consumed strapping mass and exclude it from cathode mass.

- Selected flow: Steel strapping
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: lme-copper-physical

#### Outputs

##### Product flows

###### Toll conversion service for accepted copper cathode (`copper_toll_service`)

Deliver the paid processing service expressed by first accepted net cathode mass. Verify the settlement against the same qualified releases. This reference exchange carries no material in the elemental balance.

- Selected flow: Toll conversion service for accepted copper cathode
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-copper-service; fcx-10k-2023; ptsmelting-quality

###### Accepted customer-owned electrolytic copper cathode (`accepted_cathode_return`)

Record the physical return at first authorized acceptance for the customer using the same positive Q as the service. Match mass, assay, grade and release ID.

- Selected flow: Accepted customer-owned electrolytic copper cathode
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fcx-10k-2023; ptsmelting-quality; lme-copper-physical

###### Unprocessed customer-owned sulfidic copper concentrate (`concentrate_return`)

Record the net mass and associated moisture and assays when usable feed is returned to customer custody. Link it to its incoming lot and keep it out of Q.

- Selected flow: Unprocessed customer-owned sulfidic copper concentrate
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-copper-service; fcx-10k-2023

###### Qualified sulfuric acid solution (`acid_transfer`)

Record only a qualified, accepted outgoing solution as product. Record solution mass and assay and trace title, destination and customer or receiver acceptance.

- Selected flow: Qualified sulfuric acid solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ptsmelting-products; eu-nfm-bat-2016

###### Qualified gypsum (`gypsum_transfer`)

Record outgoing gypsum as product where its specification, assay, lawful status and recipient acceptance are documented. Track water and sulfur bases.

- Selected flow: Qualified gypsum
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ptsmelting-products; jrc-nfm-bref-2017

###### Qualified copper smelter slag (`slag_product`)

Record a product transfer only for a qualified slag lot with lawful status, specified use and evidenced receipt. Record net mass, assay and owner by lot.

- Selected flow: Qualified copper smelter slag
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ptsmelting-products; jrc-nfm-bref-2017

###### Qualified copper-refinery anode slime (`anode_slime_transfer`)

Record the accepted outbound metal-bearing slime at the actual receiving gate. Verify title, physical condition and Cu and other relevant assays. Leave subsequent precious-metal refining outside this service.

- Selected flow: Qualified copper-refinery anode slime
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: fcx-10k-2023; ptsmelting-products

###### Qualified copper telluride (`copper_telluride_transfer`)

Record separately where qualified copper telluride is actually transferred. Keep measured mass, assay, title and destination.

- Selected flow: Qualified copper telluride
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ptsmelting-products

##### Waste flows

###### Copper smelter slag sent to treatment (`slag_waste`)

Use the actual weighed waste lot, water basis, composition, documented waste status and receiving treatment. Reconcile with slag sold or returned internally so each portion has one fate.

- Selected flow: Copper smelter slag sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ptsmelting-products; jrc-nfm-bref-2017

###### Captured copper smelter filter dust sent to treatment (`filter_dust_waste`)

Record captured dust exported as waste by measured mass, assay and receiving treatment. Preserve internally returned dust in the stock ledger and track emitted particulate separately.

- Selected flow: Captured copper smelter filter dust sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Copper-site wastewater treatment sludge (`wwtp_sludge`)

Use outbound sludge mass, moisture, measured composition and verified destination. Keep retained on-site sludge in inventory.

- Selected flow: Copper-site wastewater treatment sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Industrial wastewater transferred to external treatment (`industrial_wastewater`)

Use measured transfer volume and receiver records. Track its pollutant load for treatment linkage and reconcile with any direct discharge.

- Selected flow: Industrial wastewater transferred to external treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Rejected copper cathode waste sent to treatment (`rejected_cathode_waste`)

Use if a rejected cathode lot actually leaves as waste. Retain its measured mass, assay and treatment evidence. Record in-plant rework internally and exclude unaccepted mass from Q.

- Selected flow: Rejected copper cathode waste sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; ptsmelting-quality

##### Elementary flows

###### Sulfur dioxide to outdoor air (`so2_air`)

Sum substantiated stacks and separately released fugitive contributions. Keep captured sulfur and sulfur in transferred co-products on the material ledger.

- Selected flow: Sulfur dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Nitrogen oxides as nitrogen dioxide to outdoor air (`nox_air`)

Use outlet observations on the declared NO2-equivalent mass basis and retain the original reporting basis.

- Selected flow: Nitrogen oxides as nitrogen dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-nfm-bat-2016

###### Total suspended particulate matter to outdoor air (`particulate_air`)

Report observed total particulate as its measured category. Keep the size and speciation convention and avoid adding overlapping size fractions or species to the total.

- Selected flow: Total suspended particulate matter to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Copper to outdoor air (`copper_air`)

Use speciated copper measurements and paired gas volume for releases. Keep the link to any measured total particulate series.

- Selected flow: Copper to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Arsenic to outdoor air (`arsenic_air`)

Use speciated arsenic measurements and compatible volume and detection-limit records for the actual outlets.

- Selected flow: Arsenic to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017; eu-nfm-bat-2016

###### Sulfuric acid mist to outdoor air (`acid_mist_air`)

Use actual acid-mist emission observations where applicable. Keep this series distinct from sulfur dioxide and record the declared concentration basis.

- Selected flow: Sulfuric acid mist to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-nfm-bat-2016

###### Fossil carbon dioxide to outdoor air (`fossil_co2_air`)

Use verified actual fossil CO₂. Identify combustion, process or mixed outlet coverage as supported and count the verified fossil CO₂ at that outlet and interval once.

- Selected flow: Fossil carbon dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-nfm-bref-2017

###### Fossil methane to outdoor air (`combustion_methane_air`)

Use a verified fossil methane mass from an actual in-gate fired source. Quantify any independently evidenced nonburn gas methane separately by source and final air outlet and reconcile overlaps.

- Selected flow: Fossil methane to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable released mass A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### Nitrous oxide from combustion to outdoor air (`combustion_nitrous_oxide_air`)

Include only for an actual evidenced in-gate fuel-fired unit with applicable chemical measurement or factor and matching operating and abatement data.

- Selected flow: Nitrous oxide from combustion to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable released mass A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### Carbon monoxide to outdoor air (`combustion_carbon_monoxide_air`)

Include material CO for an evidenced in-gate fired source using actual source data. For a mixed outlet use the covered measured pollutant mass once and allocate source shares only when independently supported.

- Selected flow: Carbon monoxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable released mass A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement; jrc-nfm-bref-2017

###### Copper to surface water (`copper_water`)

Use the declared total or dissolved copper basis consistently with the measured final direct-discharge volume and actual receiving water.

- Selected flow: Copper to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-nfm-bat-2016

###### Arsenic to surface water (`arsenic_water`)

Use compatible arsenic results and measured final direct-discharge volume. Preserve the actual recipient and limit of quantification.

- Selected flow: Arsenic to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-nfm-bat-2016

###### Sulfate to surface water (`sulfate_water`)

Use the sulfate basis and final direct-discharge volume for the same outlet and interval. Convert to elemental sulfur only in the separate sulfur balance.

- Selected flow: Sulfate to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-nfm-bat-2016

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | Shared site and utilities | Use metered or documentable subdivision first. Assign identifiable acceptance, handling, control and recovery burdens to the operation that causes them, including co-product-specific finishing when in scope. Attribute shared flow separately by a measured causal driver such as submetered duty, treatment load or verified active interval. Reconcile shares to site totals with outage and idle coverage. | jrc-ilcd-lci; jrc-nfm-bref-2017 |
| a_material_fates | Acid, gypsum, slag, anode slime and copper telluride | Record separate customer-property transfers or other co-products only where title, specification, legal status, quantity and actual accepted destination are evidenced. An operator's product catalogue supplies candidate identities and does not classify each lot. Keep one fate per portion. Slag and captured solids returned to the plant are internal, qualifying accepted portions are product transfers, and quantities sent for treatment are managed waste. Waste treatment burdens stay with the attributable operation and contractually responsible system, counted once. | fcx-10k-2023; ptsmelting-products; jrc-nfm-bref-2017; jrc-ilcd-lci |
| a_residual_joint | Remaining jointly incurred burdens | State the functions of the delivered service and any verified co-functions. For unseparated burdens use a defensible quantitative physical relationship. Use a documented alternative only when the study method permits it and physical causation cannot be supported. Preserve fee and commodity values as separate facts. Use comparable bases if an economic alternative is justified, including fee adjustments, point of valuation and period, and assess sensitivity. Site-wide sales, contained metal, and gross mass of acid solution alone do not establish causation. Reconcile fractions to one across modeled functions and retain gross numerators and the service's assigned share. | unsd-cpc3-copper-service; jrc-ilcd-lci |
| a_no_double_count | Customer product model and treatment | Keep the cathode custody ledger distinct from the service exchange. Attach the conversion burdens once in a linked customer product model. Use attributional inventory without avoided-product credits. Any separate consequential analysis must disclose its claims and eliminate overlap between co-function allocation, substitution and recycling or treatment credits. | unsd-cpc3-copper-service; fcx-10k-2023; jrc-ilcd-lci |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_toll_title | copper_conversion | Toll fee, ownership and gates | Contract, settlement and custody ledger | Processor, customer, owner, site, order, fee basis and settlement ID, effective dates, product ownership, mixing and return terms, receipt and handoff IDs | Cross-check signed contract and redacted actual payment, fee invoice plus settlement entry, or equivalent completed fee reconciliation against the movement ledger | Record | Per order, settlement and amendment | Effective terms at receipt, intervening inventory and acceptance | Named site and customer orders | Join order, lot, release and settlement IDs. Separate any merchant period or stream. | Contract terms, recognized invoice and settlement record, custody signatures and auditable customer ledger |
| cp_concentrate_stock | copper_conversion | Feed, intermediate stocks, blends and rework | Weighbridge, assay and inventory ledger | Lot, owner, origin, timestamp, gross and tare or net, water and assay method/basis/result, blend components, Cu, S and relevant metal assays, movement type, stock state, source and destination IDs | Match calibrated weights and representative laboratory samples by lot or documented homogeneous group, then verify physical stocktake or supported estimates | kg and mass fraction | Each receipt, movement and assay series, with opening and closing stocktake | Same cohort including carry-in and closing inventory cutoffs | Customer stock and integrated facility stock, work in progress and rework | Reconcile lots and owner-specific dry mass and element masses by state. Cancel internal moves against their matched entry and preserve earlier attributable burdens. | Scale calibration, sample chain, laboratory and duplicate records, stocktake, customer entitlement and stock reconciliation |
| cp_first_acceptance | copper_conversion | First accepted net cathode mass Q | Weighing, inspection and release register | Release and portion IDs, parent and child lot links, sample method and results, grade and revision, physical condition, authorization, timestamp, net mass or gross and tare, holds and retests | Reconcile calibrated scales and matching tare to certificate or equivalent inspection and the first approved site handoff, before dispatch | kg | Each portion, retest and handoff | First conforming releases of the matched cohort, including traceable earlier work | Declared integrated site, grade and gate | Sum each accepted physical portion once and exclude holds, unaccepted rejects or repeated releases. | Scale evidence, certificate of analysis or equivalent inspection, signed release and customer receipt or acceptance |
| cp_supplies | copper_conversion | Purchased energy, water and other supplies | Supply, meter and consumption ledger | Meter or item IDs, supply source and voltage or fuel basis, interval, opening and closing readings and inventory, amount issued, calibration, recipients and driver, gaps and outages | Reconcile boundary bills and receipts with submeter data, consumption and stock adjustments. Verify shared-meter attribution against measured driver and run-state log. | kWh, MJ, m3 or kg by item | Each meter interval, delivery, issue and stock cutoff | All applicable states in the matched cohort, including controls and attributable rework | Integrated site's metered branches and external supply points | Sum direct and supported shared quantities by distinct supply and reconcile to total available meters or supplies. | Calibration, meter group reconciliation, delivery evidence, issue records and uncertainty estimate |
| cp_coproducts_fates | copper_conversion | Co-output, waste and uncertain destinations | Residual, assay and handoff ledger | Portion ID, originating lot, physical form, measured net mass or volume and basis, composition, legal status, ownership, receiving party, date, fate and treatment | Trace each weighed outgoing stream to acceptance or waste manifest and treatment receipt. Link recirculated quantities to stock moves and document any incident. | kg or m3 and mass fraction | Each lot or transfer and stock cutoff | Same attributable period including later evidence for earlier residue handling | Site recovery, waste inventories and first documented destination | Allocate each portion to one fate with consistent element basis. Keep unresolved evidence outstanding. | Assay, sale or transfer and licensed waste record, receipt, incident record and stock reconciliation |
| cp_air | copper_conversion | Direct stack and fugitive air releases | Monitoring interval and incident ledger | Outlet and source, pollutant, concentration or mass rate, gas volume or rate, sampling duration, dry or wet and standard conditions, oxygen basis, detection limit, coverage, uptime, fugitive and bypass status | Match concentration and usable volume for each interval, or verified direct rates. Track startup, shutdown, abnormal release, and justified time-weighted estimates for gaps separately. | mg/Nm3, Nm3, kg/h or kg | Valid meter intervals and representative tests or events | Matched operating window including outages and controlled or bypass periods | In-scope actual stacks and fugitive sources, including acid and refining controls | Integrate each pollutant over compatible measurements and distinct sources. Exclude duplicate stack, captured and fugitive entries. | Applicable monitoring plan, instrument and laboratory QA, gap log and provenance of any supported estimates |
| cp_device_firing | copper_conversion | Actual fuel-fired devices and air outlet coverage | Calibrated supply and branch meters, flow map, operating and emission records | smelter, refinery or auxiliary unit and outlet IDs, actual technology and material or heat function, fuel grade, reference state and calorific basis, active firing interval and load, starts/stops, returns, bypass and purge, nonburn fate, recovered heat, pollutant monitoring and control coverage | Match actual unit, supply and operating evidence to burned activity and external supply. Record process gas, internal recirculation, recovered or purchased heat, and evidenced mixed outlets separately. Reconcile shared equipment and beneficiaries. | reference m3, kg, MJ and kg per species | Each actual firing and outlet interval or state change | Matched cohort including attributable starts, idle and treatment periods | Actual in-gate fuel-burning units and connected air outlets | Net supply, actual burn, nonburn fates and disjoint pollutant mass by unit and outlet | Meter, fuel specification, operating and control records, coverage and attribution evidence |
| cp_water | copper_conversion | Direct effluent and wastewater transfers | Discharge, sampling and destination ledger | Intake, outlet ID and recipient, time and measured volume, pollutant and analytical fraction, concentration, detection limit, separate transfers, recirculation or storage change | Match monitored concentration and measured final effluent volume by outlet and time. Verify off-site transfers against recipient records separately. | m3, mg/L or kg | Meter interval, sample and each distinct transfer | Same cohort including runoff or incident discharges attributable to operations | Site water boundary and actual environmental recipient or external treatment intake | Sum each direct pollutant mass and each managed transfer separately after reconciling coverage. | Sample chain, discharge measurement, QA and calibrated meter, incident or transfer evidence |
| cp_shared_load | copper_conversion | Subdivision, attribution and joint burdens | Operations and assessment register | Direct and shared meters, operation, recipient and operating state, driver observations and shares, product or service functions, valuation if used, uncertainty | Match interval drivers to measured balances and documented co-functions and review all remaining allocations with actual fates. | Native quantity, fraction or documented currency basis | Each assignment period and co-output event | Same cohort and same market period for any comparable values | Meter group or unit operations and assigned functions | Reconcile fractions and totals across recipients. Preserve the unallocated gross inventory. | Meter and denominator proof, calculation review and sensitivity evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_first_acceptance | copper_toll_service; accepted_cathode_return | Q is the sum of unique first accepted portions in kg net according to Section 4. Require Q greater than zero. The service amount is 1 kg reference flow and the companion physical return is Q / Q and remains unallocated. Keep both ledger entries and count physical mass once. | cp_toll_title; cp_first_acceptance | Q, reference service and matched physical cathode transfer | fcx-10k-2023; ptsmelting-quality; lme-copper-physical |
| c_dry_assay | Feed, returns, stocks and co-output assays | For each wet-basis lot, dry mass equals as-received net mass times (1 − wet-basis moisture fraction). Contained Cu, S or another element equals physical mass on the same assay basis times its mass fraction. Convert assay percentages to fractions before multiplying. Carry independently measured moisture and uncertainty for each stock state or approved blend. | cp_concentrate_stock; cp_coproducts_fates; cp_first_acceptance | Separate physical, dry-solids and element-mass values | ptsmelting-process; jrc-ilcd-lci |
| c_balance | Copper and sulfur cohort balances | For Cu and S separately, reconcile external inputs plus opening stock against accepted cathode, unused feed returns, shipped co-products, managed wastes, observed releases and closing stock on an elemental-mass basis. Convert measured compound concentrations or assay to contained element using the documented composition and corresponding factors. Cancel internal movement and exclude the service entry. Retain the unexplained difference and measured uncertainty, without assigning it to air or water. | cp_concentrate_stock; cp_first_acceptance; cp_coproducts_fates; cp_supplies; cp_air; cp_water | Element-specific residual and test against stated measurement and stock uncertainty | jrc-nfm-bref-2017; eu-nfm-bat-2016; jrc-ilcd-lci |
| c_fuel_burn | Actual in-gate smelter, refinery or auxiliary devices | Reconcile net supply and actual burned fuel by unit and active firing interval. Use device fuel readings for actual burn only during verified firing and after reconciling meter-downstream bypass, purge, returns, leakage and stock or other nonburn paths. Trace nonburn loss to its actual final fate. Use matched final release measurement or multiply actual fired activity by a species factor compatible with fuel, unit, duty and controls. Verify reference state, heating-value and factor bases. Quantify emitted fossil CO₂ from supported actual fuel or process carbon and verified fate. Trace heat from sulfide oxidation, process sulfur and metal-bearing fume through the process ledger and recovered heat to its source. Link external fuel supply and purchased heat upstream once each. | cp_device_firing; cp_supplies; cp_air; cp_shared_load | Reconciled actual combustion, nonburn fates and direct releases by unit | jrc-nfm-bref-2017; epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006 |
| c_outlet_mass | Direct air and water emissions | Sum matched concentration times integrated volume over observed intervals. Divide mg/Nm3 times Nm3 by 10^6 for kg, or mg/L times m3 by 10^3 for kg. Use matching flow and concentration conditions and compatible oxygen reporting bases, or direct kg rates integrated over measured time. Retain estimated and unmeasured coverage. Use the measured combined process and combustion amount once per pollutant, outlet and interval, or use independently evidenced disjoint components. Use only the verified fossil share for fossil CO₂ when carbon origins are mixed. Track acid-plant routing, bypass and dust or metal capture to their actual final destinations and reconcile other measured or estimated release coverage. | cp_air; cp_water; c_fuel_burn | Pollutant mass by source, compartment and coverage | jrc-nfm-bref-2017; eu-nfm-bat-2016 |
| c_shared_assignment | Supplies, releases and co-functions | Assign direct quantities first. Multiply each remaining shared interval quantity by its supported recipient fraction and sum with the direct amounts. For inventory subject to co-function allocation, apply the supported function share to the remaining joint burden once. Preserve unallocated custody and fate quantities for material reconciliation. | cp_supplies; cp_shared_load; cp_air; cp_water; cp_coproducts_fates | Attributable numerator A_i and reconciled gross amount for each exchange | jrc-ilcd-lci; jrc-nfm-bref-2017 |
| c_exchange_basis | All inventory rows | Normalize each attributable A_i by the same positive accepted Q in kg. Carry traceable opening-stock burdens once, defer closing stock to the later cohort, and preserve unallocated physical custody and fate records per kg alongside allocated conversion burdens. | cp_first_acceptance; cp_concentrate_stock; cp_supplies; cp_coproducts_fates; cp_air; cp_water; cp_shared_load; cp_device_firing; c_fuel_burn | Exchange quantity per 1 kg reference flow plus auditable custody, stock and fate reconciliation | unsd-cpc3-copper-service; fcx-10k-2023; jrc-ilcd-lci |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_site_title | Route, site and orders | Verify the actual service settlement, continuing title, integrated site coverage and applicable permit for the modeled period. Match contemporaneous material and order evidence to the release. | Contract and settlement, permit documents, custody and release records |
| dq_cathode_release | Reference mass and grade | Check the approved grade specification and measured assay, accepted physical form and any other contract limits. Link each first acceptance, calibrated net weight and matched tare. Reconcile duplicate, split, merged and retested portions before summing Q. | Specification and revision, certificate or inspection, signed acceptance, mass and cross-check |
| dq_stock_metals | Cohort continuity and balance | Compare wet, dry and elemental results on like bases, including S and Cu across period cutoffs. Document stock and assay uncertainty, explain significant residuals, and retain unknowns with their nature and potential significance for review. | Reconciled inventory and assay ledger, uncertainty and signed stock handoff |
| dq_monitoring | Metering and site emissions | Reconcile supplier, use, meter and discharge coverage. Report observation completeness and separately identify estimated or uncovered intervals, detection limits, gas normalizations, fugitive sources and direct or managed water endpoints. | Monitoring and receipt records, calibration, quantity reconciliation and documented gap treatment |
| dq_fate_and_links | Co-output, waste, assignment and native data | Check mutually exclusive actual fates and defensible allocations. Use one verified exchange identity and compatible unit support for each native data-package row and reference. Keep missing site data or native identities explicit. Public sources provide no transferable inventory ranges or default fees or yields. | Proof of acceptance, waste and release records, allocation sensitivity, verified identities and data gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Feed, ownership and fee | Require eligible concentrate and integrated permitted site, qualifying order, actual fee and continuous customer title. Flag undocumented blending or merchant streams and out-of-boundary upstream, downstream or independent conversion. | unsd-cpc3-copper-service; unsd-isic4-2420; fcx-10k-2023; id-klh-pt-smelting-2022 |
| v_reference | copper_toll_service; accepted_cathode_return | Check one positive matched Q, 1 kg service reference, and matched actual physical acceptance. Match the release and test proof, remove tare, holds and duplicates and verify the service and custody entries have distinct semantic roles and native identities when claimed. | fcx-10k-2023; ptsmelting-quality; lme-copper-physical |
| v_stock_balance | Inventory, residues and release | Compare receipts and carry-in with outputs, releases and carry-out using compatible element masses and documented uncertainty. Flag impossible quantities, duplicated returns or stock burdens and ambiguous fate. Report residuals as unresolved where the observations do not establish fate. | jrc-nfm-bref-2017; eu-nfm-bat-2016; ptsmelting-products |
| v_coverage | Quantities, monitoring and allocation | Check numerators and Q for the same interval and inventory cohort, sensor and sampling coverage, actual destination, gap handling, allocations and valid data/flow links. Distinguish completed and skipped checks, report findings and remaining uncertainty, and reject a complete dataset claim with material missing records, incompatible measures or double-counted co-product credits. | jrc-nfm-bref-2017; eu-nfm-bat-2016; jrc-ilcd-lci |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate unit process for paid concentrate-to-cathode conversion per kg of first accepted cathode, eligible for secondary use once supporting evidence and identities are verified. |
| downstream_use | Add the conversion service once in the matching customer concentrate-to-cathode goods model. Retain separate custody accounting, co-output and waste destinations and link the customer's upstream concentrate chain once. |
| allowed_use | Declared operator, site, fee and title terms, feed route, grade, acceptance gate, reporting period, attribution and monitoring coverage. |
| excluded_use | Merchant cathode, upstream mining or beneficiation, secondary-only conversion, independent smelting or refining, downstream goods, plant-average defaults or claims of grade, environmental permit or LCA verification beyond documented scope. |
| required_metadata | Site and permit timing, customer title and settlement evidence, lot identity and measured mass bases, blend and stock method, quality grade and release, Q, linked exchanges, actual fates, records and allocation method. |
| required_quality_disclosure | Sampling, meter and weighbridge coverage, gaps and estimated share, uncertainty and balance residuals, data and flow identity gaps, legal status and documented endpoints for residuals, and confidentiality conditions for verifiable records. |
| update_trigger | Change to commercial ownership, site or permit perimeter, feed route or blend eligibility, grade or acceptance method, source or destination, measured boundary, shared load methods or native mapping. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-copper-service | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 480](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 physical-input ownership and service fee, and exact subclass 88602. |
| unsd-isic4-2420 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2420](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2420) | Copper from ores within the broader basic non-ferrous manufacturing activity. |
| fcx-10k-2023 | literature | [Freeport-McMoRan, SEC Form 10-K for 2023, Smelting Facilities and Note 3](https://www.sec.gov/Archives/edgar/data/831259/000083125924000011/fcx-20231231.htm) | Actual switch on 1 January 2023 to an integrated paid PT Smelting service, PT-FI retained title, and historical site and cathode output context. |
| id-esdm-gresik-2024 | official_guidance | [Indonesian Ministry of Energy and Mineral Resources, May 2024 smelter visit](https://www.esdm.go.id/id/media-center/arsip-berita/mei-2024-wapres-ri-optimis-smelter-pt-freeport-mulai-beroperasi) | Independent corroboration of PT Smelting's Gresik concentrate-to-cathode route, the distinct JIIPE facility in Manyar and anode slime disposition at the time. |
| id-presidency-pt-smelting-2023 | official_guidance | [Indonesian Presidential Secretariat, PT Smelting expansion, 14 December 2023](https://presidenri.go.id/siaran-pers/resmikan-ekspansi-pt-smelting-presiden-jokowi-tingkatkan-kapasitas-produksi-dan-nilai-tambah/amp/) | Date and location of the existing site's expansion inauguration. |
| id-klh-pt-smelting-2022 | official_guidance | [Indonesian environment ministry approval register, entry 445, SK.792/MENLHK/SETJEN/PLA.4/7/2022, 28 July 2022](https://statistik.kemenlh.go.id/dataset/eyJpdiI6ImxIV1RRdVhDb3YwMWRPKzhuZGpDSmc9PSIsInZhbHVlIjoiTHRCL21TVVJKL0daUmxSb0VsWUdOcFkrajdWZlk1TThITVNNZkQyc29Zbz0iLCJtYWMiOiJkMDdiMTFhNjIxOTMzMDM0ZWZlMDQxMWJlZjBhNmQ5ZjY2ZTJhMDViOGI0OTBmNGU4M2YzZjAyZTQyMjVkMWE3IiwidGFnIjoiIn0%3D?type=priority) | Historical environmental approval addendum for the Roomo, Manyar, Gresik integrated smelting and refining site. |
| ptsmelting-process | literature | [PT Smelting, Gresik Smelter and Refinery process overview](https://www.ptsmelting.com/process) | Operator evidence of the site's integrated scope and environmental control interfaces. |
| ptsmelting-products | literature | [PT Smelting, Product list](https://www.ptsmelting.com/daftar-produk) | Site-specific product and co-output examples for identity and fate questions. |
| ptsmelting-quality | literature | [PT Smelting, Quality Assurance](https://www.ptsmelting.com/quality-assurance) | Gresik cathode Grade A context and operator quality evidence. |
| lme-copper-physical | standard | [London Metal Exchange, Copper contract specifications, Physical](https://www.lme.com/en/metals/non-ferrous/lme-copper/contract-specifications) | Cathode form and accepted composition standards for any applicable Grade A claim. |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [US EPA AP-42 §1.4 Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §§1.4.2–1.4.4 and Tables 1.4-1 and 1.4-2 | Conditional species and control evidence for matching actual fuel, equipment and operating mode. Verify metallurgical process gas separately. |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 2 Chapter 2 Stationary Combustion](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf), §2.3.1 and Eq. 2.3 | Actual combustion and matched technology greenhouse gas accounting. |
| jrc-nfm-bref-2017 | official_guidance | [European Commission Joint Research Centre, Non-Ferrous Metals Industries BREF, 2017, §§3.1.1.1.1, 3.2 and Chapter 11](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC107041_NFM_bref2017.pdf#page=247) | Environmental measurement context for copper sector utilities, air emissions, wastewater and residues. |
| eu-nfm-bat-2016 | official_guidance | [Commission Implementing Decision (EU) 2016/1032, BAT 10, 12, 16 and copper section](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32016D1032) | Environmental monitoring context for air and water, captured sulfur and actual emissions. Use the modeled site's permit and measurements. |
| jrc-ilcd-lci | method_factor | [European Commission Joint Research Centre, ILCD General guide for LCA, 2010, sections 6.5 and 7.9](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | General attributional inventory, subdivision, allocation, data quality and reconciliation principles. |
