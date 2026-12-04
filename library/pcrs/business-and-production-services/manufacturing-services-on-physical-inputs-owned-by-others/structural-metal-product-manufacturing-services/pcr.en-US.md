---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.structural-metal-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract fabrication of customer-owned steel roof trusses

## 1. Scope and Applicability

This rule covers a separately paid factory service that fabricates a new, fully assembled, shop-welded carbon-steel roof truss from new customer-owned hot-rolled structural sections and customer-owned carbon-steel connection plate. The fabricator holds the principal steel and the completed truss in custody. The customer retains title from material issue through first accepted factory release. Incidental fabricator-supplied consumables are recorded separately from customer-owned steel. A shop-primer coat is part of the declared release condition for this route. Use one declared truss family and drawing revision per cohort. Record only the environmental inventory of completed work.

Confirm the commercial service with the order and its title/issue terms, a distinct fabrication fee and settlement line, and the matching first signed release at the factory. Physical supply, a quote, a theoretical bill-of-materials weight, or delivery to a building site alone cannot establish this combination. The physical truss is an identifiable structural article before leaving the plant. Scope ends before any off-site haul, site assembly, lifting or erection. Steelmaking, rolling, merchant sale of trusses, blanks or plate work sold separately, existing-truss repair, outsourced coating and installation are outside this route.

UNSD treats this branch as contracted production on inputs owned by another unit, with output title outside the service provider and service-fee valuation. ISIC Rev. 4 class 2511 names trusses as structural components, and CPC 3.0 subclass 42190 describes the physical structural article under goods. Metallfors separately quotes roof-truss fabrication with priming, offers work on customer-supplied steel and separates delivery and installation. The DS Stålkonstruktion declaration identifies the completed welded truss before subsequent finishing, and Severfield documents factory-assembled roof trusses at Shepperton South Studios. Hustal lists trusses among its structural steel products and priming among the reported finish states. These published records establish commercial availability and physical process context. Verify title, payment, and the release for every modeled order from its own records. The sources establish no transferable site ranges for this route.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.structural-metal-product-manufacturing-services |
| classification_refs | CPC 3.0 88711, narrower scope within structural metal product manufacturing services |
| covered_products | Separately paid first factory fabrication of one declared shop-welded, shop-primed steel roof truss family from customer-owned principal stock |
| excluded_products | Steelmaking and rolling, own-account truss sale, cut stock and separately sold plate work, first assembly at site, repair, separately contracted finishing, transport and erection |
| representative_product | Contract fabrication service for a complete identifiable new carbon-steel roof truss in the customer's ownership |
| production_route | Matched stock receipt and issue, in-factory stock preparation and joining, shop priming, recorded inspection and rework, first factory acceptance and net weighing |
| market_state | Uninstalled and factory accepted as one completed truss, with customer title, documented fee and a separately recorded physical custody output |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Separately paid factory fabrication service delivering a documented first accepted new carbon-steel roof truss in customer ownership |
| How much | Service corresponding to 1 kg of net accepted shop-primed truss at the fabrication factory gate |
| How well | The first release record identifies the complete article, declared drawing revision, documented stock genealogy, shop-primer state and customer acceptance under the service order |
| How long or cycle | One first accepted factory release per physical truss, covering the attributable job from matched incoming custody through that release, including in-boundary rework |
| reference_flow_link | `roof_truss_fabrication_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract fabrication service for a customer-owned steel roof truss |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Factory and geography, reporting period, customer title to principal stock and output, fabrication fee or separate settlement line, truss family and drawing revision, stock product forms and grades, heat and lot traceability, observed joining and primer state, first acceptance identifiers, calibrated net weighing, shared-resource allocation, stock reconciliation and residual fate evidence |

Declare the qualifiers in dataset metadata, process notes, reference flow comments or an equivalent field. The mass property and unit group establish the measurement basis. A compatible native service-flow identity remains unresolved. The service quantity represents the work performed for one net accepted kilogram. Track the truss itself as a linked physical custody transfer and count its mass once in the physical ledger.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_net_mass` | First accepted truss release | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a calibrated factory scale and matched gross and tare readings, or a traceable direct net reading. Include the retained joints and shop primer of the accepted article. Remove slings, fixtures, transport frames, dunnage and separately recorded packaging. A nominal or invoiced mass can serve only as a cross-check. |
| `same_release_cohort` | Eligible service and all exchanges | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Sum the net readings of uniquely identified first accepted trusses. Match the numerator to their attributable work, including recorded qualifying rework and rejects. Divide each attributed exchange total by the same positive cohort kg. |
| `electricity_unit` | Metered electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Keep the source readings and meter boundary in kWh and convert as 1 kWh = 3.6 MJ. Report power and time only as separately justified allocation evidence. |
| `consumable_identity_basis` | Joining and priming consumables | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Reconcile stock issued and returned on the stated as-supplied basis. For volumetric gas or primer records state the actual composition or supplier product, measured conditions and evidenced conversion before comparing with mass records. Keep retained primer solids, spent material and any measured release distinct. |

## 5. System Boundary

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_contract` | Scope and ownership | Require the actual separate charge for the shop service and evidence of customer title to the principal stock and completed truss. Match contract and settlement records to the stock issue and release. A material sale or unseparated construction package is ineligible. | `unsd-cpc-3-0-notes-2025`; `metallfors-steel-fabrication-fees`; `metallfors-roof-truss-offer` |
| `boundary_gate` | One factory and first release | Start at verified receipt of the customer stock at the declared fabrication factory. Include attributable internal transfer, stock preparation, shop joining and priming, inspection, material handling, rework and residual handling within that gate. End at first accepted shop release into customer custody before outbound haul. | `aisc-structural-steel-fabrication-epd`; `ds-steel-roof-truss-epd`; `severfield-shepperton-steelwork`; `hustal-load-bearing-steel-epd` |
| `boundary_upstream` | Steel, utilities and supplies | Record gross customer stock issues, eligible returns and closing/opening stock for attribution even where the customer bears the upstream steel. In a linked article model assign steel production and external inbound transport once using actual input forms and applicable supplier or regional evidence. Attribute shop utility and purchased consumable backgrounds once to their measured inputs. | `unsd-cpc-3-0-structural-goods`; `aisc-structural-steel-fabrication-epd` |
| `boundary_gas_combustion` | On-site gas and direct air releases | When actual pipeline gas serves in-boundary shop heating or primer-area equipment, link a supply-only dataset for the cohort's gas burned plus documented attributable unburned gas losses once. Keep the releases of that combustion and separately evidenced on-site leaks or vents in the fabrication inventory. Verify that upstream extraction, processing and delivery end at the site supply point. A combined heating or fuel-use dataset can provide a supply link only if its upstream supply is separable and its use-stage releases are excluded from that link. Steel production remains in the linked upstream article model. | `ipcc-2006-stationary-combustion`; `ipcc-2006-fugitive-gas` |
| `boundary_scope_change` | Different work or release state | Keep separately contracted finishing, steel production, merchant articles, component-only work, repair, transport, installation, use and end-of-life outside the inventory. If the first documented acceptance occurs after transport, erection, or external coating, this service boundary cannot be substantiated. Direct releases need site evidence that distinguishes emissions from collected residues. | `unsd-cpc-3-0-notes-2025`; `metallfors-steel-fabrication-fees`; `ds-steel-roof-truss-epd` |

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New customer-owned hot-rolled carbon-steel structural sections and customer-owned carbon-steel connection plate physically received and identified by supplier, stock form, grade, heat or lot, quantity and service order |
| starting_condition_role | Physical input handed into factory custody; linked article modelling can account separately for incoming stock production and inbound haul |
| product_classification_scope | Contracted work under structural metal product manufacturing services and a complete roof truss as a separately identified physical article |
| recursive_input_rule | An accepted truss or previously fabricated article presented for repair, modification, resale or separately subcontracted assembly is outside this original fabrication route. An internal work-in-progress transfer retains its job ID and adds no second service release. |
| upstream_dataset_requirement | Document consumed steel, attributable utilities, consumables and residual destinations with applicable technology, geography, status and supporting data. Keep responsibility for linking customer steel explicit and disclose proxy uncertainty. |
| disclosure | State title, charge, stock scope, article and revision, plant and dates, first supported release, actual observed operations, meter coverage, allocation, tare, rework, returns, residues, destinations and unresolved measurements. |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `factory_truss_fabrication` | Contract factory fabrication and truss release | `required` | One factory records qualifying receipt, complete fabrication and the first accepted uninstalled release of the same order cohort | Foreground conversion service and custody tracking | 1 kg net accepted roof-truss mass used to measure the service |

### Process: Contract factory fabrication and truss release (`factory_truss_fabrication`)

Use the following rows for this route. Capture facility-specific utility variants, consumables, wastes and direct emissions as separate atomic rows when present. Record scope and evidence for an actual absence. Unknown amounts remain explicit gaps. The published route examples and facility averages supply qualitative process evidence only.

#### Inputs

##### Product flows

###### Hot-rolled large section (`hot_rolled_section_input`)

Document customer title, heat, lot, grade and product form. Use this native exchange where the issued input is a matching large section and distinguish any other verified forms as separate inputs.

- Selected flow: Hot-rolled large section `cbeefeb8-2dfc-48f5-b643-f35aed0d52a1`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Measured stock issued to the job cohort by lot, with returns recorded separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stock`
- Sources: `aisc-structural-steel-fabrication-epd`; `metallfors-steel-fabrication-fees`

###### Unfabricated carbon-steel connection plate stock (`connection_plate_input`)

Record customer-owned plate stock that enters the fabrication job before it is shaped into connection parts. Keep it distinct from profile stock and previously fabricated fittings.

- Selected flow: Unfabricated carbon-steel connection plate stock
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Measured plate stock issued by lot to the job cohort, with returns recorded separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aisc-structural-steel-fabrication-epd`; `bhel-jagdishpur-steel-work-terms`

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`low_voltage_grid_electricity_input`)

Use this row when measured supply matches the verified low-voltage end-use flow. Check the delivery boundary and model the actual regional supply. Other electricity supply configurations retain their own rows.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ / `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Attributed meter kWh converted to MJ for the matched cohort, with local submeter coverage and any residual shared share disclosed. Carry the converted MJ amount into native reference property slot 0 (Net calorific value) at 1 MJ per 1 MJ of metered delivery only after verifying that the target exchange or its adapter preserves the MJ amount at the same end-use boundary. Record the property and unit mapping with the dataset. Leave the exchange link unresolved if this mapping cannot be verified.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `aisc-structural-steel-fabrication-epd`

###### Pipeline natural gas (`natural_gas_input`)

Record actual metered gas attributable to the cohort's shop heat or primer-area equipment. Reconcile the in-boundary fuel quantity burned and separately documented on-site unburned losses on the same volume basis. Retain any unexplained difference as a gap.

- Selected flow: Pipeline natural gas
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3 / `93a60a57-a3c8-12da-a746-0800200c9a66`
- Amount rule: Metered volume reconciled to the cohort's gas burned plus documented attributable unburned losses, at the declared volume reference conditions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gas`
- Sources: `aisc-structural-steel-fabrication-epd`; `ipcc-2006-stationary-combustion`; `ipcc-2006-fugitive-gas`

###### Flux Cored Wire (`flux_cored_wire_input`)

Use when the job records identify flux-cored wire as a supplied material. Record issued wire net of unused wire returned to stock and separate measured deposition and residues from total use.

- Selected flow: Flux Cored Wire `1b74a576-06e0-4764-97ce-11a73f8a4752`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Actual supplied net wire mass used by the matched cohort, excluding spool tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_consumables`
- Sources: `aisc-structural-steel-fabrication-epd`

###### Industrial argon shielding gas (`argon_shielding_input`)

Use only if a distinct supply of industrial argon is recorded for the job. A different gas or a supplied blend requires its own matching identity and basis.

- Selected flow: Industrial argon shielding gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed net mass of actual argon drawn, from calibrated readings or documented cylinder balance, including reportable job losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aisc-structural-steel-fabrication-epd`

###### Shop-applied structural steel primer (`shop_steel_primer_input`)

Identify the actual primer as one supplied formulation. Use a separate site row for each different formulation and separately identify any other consumed chemical. Track rework consumption on the same order.

- Selected flow: Shop-applied structural steel primer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Quantity issued less documented unused return, with supplier product, batch, measurement basis and as-supplied mass retained.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hustal-load-bearing-steel-epd`; `metallfors-steel-fabrication-fees`

#### Outputs

##### Product flows

###### Contract fabrication service for a customer-owned steel roof truss (`roof_truss_fabrication_service`)

Use only for an eligible first factory acceptance under the matched fee and title records. The accepted net truss mass measures the service quantity.

- Selected flow: Contract fabrication service for a customer-owned steel roof truss
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `metallfors-steel-fabrication-fees`; `ds-steel-roof-truss-epd`; `severfield-shepperton-steelwork`

###### Accepted shop-primed carbon-steel roof truss in customer custody (`accepted_truss_custody_output`)

This physical custody record links to the same first release. Keep the accepted article traceable to the customer's stock and use its mass a single time in the material balance.

- Selected flow: Accepted shop-primed carbon-steel roof truss in customer custody
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Calibrated net kg handed back for the accepted article, retaining the tare record.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hustal-load-bearing-steel-epd`; `ds-steel-roof-truss-epd`; `severfield-shepperton-steelwork`

###### Reusable hot-rolled structural section returned to the owner (`reusable_section_return`)

Record reusable steel sections only where lot identification and a signed receipt or stock acceptance support continued use in material stock.

- Selected flow: Reusable hot-rolled structural section returned to the owner
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Net weighed return by job and stock lot.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### Reusable carbon-steel plate stock returned to the owner (`reusable_plate_return`)

Report eligible returned plate separately from section returns and from discarded cutting scrap. Retain the owner receiving record.

- Selected flow: Reusable carbon-steel plate stock returned to the owner
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Net weighed reusable plate returned by job and stock lot.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### Rejected carbon-steel roof truss returned to owner for evaluation (`rejected_truss_custody_return`)

Report as a physical return only when the owner accepts custody for documented evaluation and the truss is outside both accepted release and discarded scrap. Pending fate remains open until evidenced.

- Selected flow: Rejected carbon-steel roof truss returned to owner for evaluation
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Net weighed rejected truss returned for evaluation under its unique unit ID, outside the accepted denominator.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bhel-jagdishpur-steel-work-terms`; `ds-steel-roof-truss-epd`

##### Waste flows

###### Discarded carbon-steel cutting offcut (`discarded_steel_offcut_output`)

Record segregated cutting offcuts relinquished as scrap, including transfers through the owner where the outlet is a waste route. Require weight, ownership at handoff, recipient and subsequent destination evidence.

- Selected flow: Discarded carbon-steel cutting offcut
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Net weighed discarded cutting offcuts matched to the cohort, without reusable returns.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### Discarded rejected carbon-steel roof truss (`discarded_rejected_truss_output`)

Record a rejected truss here only on documented discard. Keep it separate from rework in progress, evaluation returns and ordinary cutting offcuts.

- Selected flow: Discarded rejected carbon-steel roof truss
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Net rejected article mass matched by serial to the disposal or recovery docket.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd`

###### Captured steel grinding dust (`captured_grinding_dust_output`)

Use where fabrication records identify separately collected steel grinding dust. Keep captured residue distinct from environmental releases and account for the measured steel fraction separately if the collection contains nonmetal material.

- Selected flow: Captured steel grinding dust
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Net mass removed from the defined collection point, with actual batch attribution and waste handoff evidence.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aisc-structural-steel-fabrication-epd`

###### Discarded structural steel primer residue (`primer_residue_output`)

Keep segregated discarded primer residue distinct by formulation and condition. Record packaging tare and actual receiver without assuming a treatment or legal classification.

- Selected flow: Discarded structural steel primer residue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Net measured residue mass attributable to the job, with stock and receiver records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hustal-load-bearing-steel-epd`; `metallfors-steel-fabrication-fees`

##### Elementary flows

Where stationary equipment burns gas for this cohort, quantify each applicable greenhouse gas separately in mass of gas. Assess material combustion pollutants against the actual equipment, fuel and outlet evidence. Record any additional supported species or size fraction as its own exchange and avoid overlapping totals. Record an absent source only with evidence. Retain row-specific gaps when activity, release, factor suitability or identity remains unresolved.

###### Fossil carbon dioxide emitted to air from gas combustion (`gas_combustion_fossil_co2_output`)

Quantify whenever fossil gas is burned in eligible equipment. For a documented blend, use the fossil fraction on the same carbon or fuel basis as the quantification method.

- Selected flow: Fossil carbon dioxide emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or fossil fuel activity multiplied by the applicable fossil CO₂ factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `ipcc-2006-stationary-combustion`

###### Biogenic carbon dioxide emitted to air from gas combustion (`gas_combustion_biogenic_co2_output`)

Quantify separately where supply and fuel records substantiate a biogenic fraction of the gas combusted. Keep uncertainty about carbon origin explicit.

- Selected flow: Biogenic carbon dioxide emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed biogenic outlet mass or biogenic fuel activity multiplied by the applicable biogenic CO₂ factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `ipcc-2006-stationary-combustion`

###### Methane emitted to air in gas combustion exhaust (`gas_combustion_methane_output`)

Quantify CH₄ in exhaust where gas is burned. Include burner slip captured by the measurement or matched factor and keep separately documented leaks or vents outside this row.

- Selected flow: Methane emitted to air in combustion exhaust
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or combusted gas activity multiplied by the applicable CH₄ factor for the observed duty.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`

###### Nitrous oxide emitted to air from gas combustion (`gas_combustion_nitrous_oxide_output`)

Quantify N₂O where gas is burned and match the measurement or factor to the actual equipment, operating mode and controls.

- Selected flow: Nitrous oxide emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or combusted gas activity multiplied by the applicable N₂O factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`

###### Nitrogen oxides emitted to air from gas combustion (`gas_combustion_nitrogen_oxides_output`)

Quantify material NOₓ for the actual combustor and controls. Disclose the reported mass convention, such as NOₓ expressed as NO₂.

- Selected flow: Nitrogen oxides emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or combusted gas activity multiplied by the matching NOₓ factor, preserving its mass convention.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Carbon monoxide emitted to air from gas combustion (`gas_combustion_carbon_monoxide_output`)

Quantify material CO for the actual combustor. Cover significant changes in load and start-up or shut-down where they affect completeness.

- Selected flow: Carbon monoxide emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or combusted gas activity multiplied by the matching CO factor for each covered duty.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Sulfur dioxide emitted to air from gas combustion (`gas_combustion_sulfur_dioxide_output`)

Quantify material SO₂ where the fuel sulfur or outlet evidence supports applicability. Use the actual gas sulfur basis for a sulfur-dependent estimate.

- Selected flow: Sulfur dioxide emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or combusted gas activity multiplied by an applicable sulfur-adjusted SO₂ factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Fine particulate matter emitted to air from gas combustion (`gas_combustion_pm25_output`)

Quantify material PM2.5 when outlet evidence or an applicable source supports this size fraction. Keep filterable and condensable coverage explicit and distinguish combustion from metal dust or primer droplets.

- Selected flow: Fine particulate matter PM2.5 emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or combusted gas activity multiplied by a matching PM2.5 factor. Report overlapping size or fraction totals only once in the inventory.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Formaldehyde emitted to air from gas combustion (`gas_combustion_formaldehyde_output`)

Quantify material formaldehyde if evidence identifies it in gas combustion exhaust. Keep it distinct from primer emissions and avoid counting it again in an overlapping organic-compound total.

- Selected flow: Formaldehyde emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed outlet mass or combusted gas activity multiplied by a matching formaldehyde-specific factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Methane emitted to air from on-site gas loss (`site_gas_loss_methane_output`)

Use only with site evidence of attributable unburned gas escaping into air, such as a documented leak or vent. Keep it distinct from burner exhaust and losses already covered by the upstream gas supply.

- Selected flow: Methane emitted to air from on-site gas loss
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed measured CH₄ mass or evidenced released gas quantity multiplied by the site-specific methane content on a compatible unit basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `ipcc-2006-fugitive-gas`

###### Iron emitted to air (`iron_to_air_output`)

Report only iron measured or supported by documented site-specific speciation in an in-boundary air discharge. Captured grinding dust or undifferentiated fume cannot establish iron emitted to air.

- Selected flow: Iron emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Attributed measured iron mass released to the identified air compartment over the matched activity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `aisc-structural-steel-fabrication-epd`

###### Xylene emitted to air (`xylene_to_air_output`)

Record only if actual approved site evidence identifies xylene release from priming. Preserve isomer specificity and the measured air compartment. A total VOC measurement cannot identify xylene on its own.

- Selected flow: Xylene emitted to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg / `93a60a57-a4c8-11da-a746-0800200c9a66`
- Amount rule: Use the attributed mass measured at the outlet. Where a validated measurement precedes capture, account for documented capture once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `hustal-load-bearing-steel-epd`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_assign_job` | Shop activities and shared utilities | Prefer direct job or machine meters, stock issue records and timestamped work orders. For a shared pool reconcile readings after deducting directly measured uses and assign the remainder by a measured causal driver, such as logged occupied machine time within the same operating mode. Derive a different driver for loads with different behavior. Account for all jobs drawing from the pool and separately identify uncovered and idle quantities. Report driver coverage, the sensitivity to a reasonable alternative and any unresolved share. | `aisc-structural-steel-fabrication-epd` |
| `allocation_rework` | Rework and rejects | Retain actual burdens of attributable factory rework and terminal rejects that belong to the accepted production cohort. Preserve each retry and reject disposition, count each physical truss only once on first acceptance, and keep work in progress with its future cohort. Report wholly failed orders with no eligible mass separately, with the related burden and resulting effect on coverage. | `aisc-structural-steel-fabrication-epd`; `ds-steel-roof-truss-epd` |
| `allocation_title_residue` | Customer stock, stock returns and discard | Physical title and custody transfers do not create a co-product or authorize economic allocation. Record reusable section and plate as segregated owner returns. Separate discarded scrap, discarded rejected articles, captured dust and primer residue, even if the owner receives them. Require actual disposition evidence and account for any charging or sale arrangement separately from mass and from the service fee. | `unsd-cpc-3-0-notes-2025`; `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd` |
| `allocation_residual_fate` | Recycling, treatment and possible secondary output | Keep the factory inventory and externally linked treatment distinct. Record each measured waste mass, receiver, asserted route and evidence for final fate. Do not assume recovery, substitution, avoided production or zero burden from ownership, a scrap receipt or an outlet label. If a distinct secondary output is demonstrated, disclose its acceptance, handoff and accounting decision in the consuming study. | `aisc-structural-steel-fabrication-epd`; `bhel-jagdishpur-steel-work-terms` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These protocols are also standalone site ledgers. Retain linked raw records under the same order, truss, material lot and accounting period even where no formal identity-linked exchange can yet be published.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_contract` | `factory_truss_fabrication` | Service eligibility | Contract and settlement ledger | Order and fee item IDs, scope, title clauses, customer stock issue and custody IDs, charge and settlement reference | Join retained order, stock custody instrument and actual fee settlement to the factory release by order and customer | Record IDs | Each order and revision | From issue authorization through settlement | One fabrication factory and exact fee scope | One reconciled order record for each first-release service | Order terms, redacted invoice or settlement and matching title evidence |
| `cp_release` | `factory_truss_fabrication` | Service denominator and physical transfer | Acceptance and calibrated scale ledger | Article ID, order, drawing revision, shop-primer state, acceptance actor/date/site, gross, tare or direct net, scale ID and check, custody signature | Join signed first factory release and unique truss ID to its original calibrated scale ticket before external haul. Record all rejected, replaced, or repeated release IDs. | kg | Each physical truss and each release event | All eligible first releases for the cohort | Same factory gate and matched order | Sum unique first accepted net truss mass in kg and retain separate custody quantities | Raw weighing and tare evidence, calibration status, signed release, duplicate reconciliation |
| `cp_stock` | `factory_truss_fabrication` | Steel inputs, inventory and owner returns | Steel receipt, stock and recovery ledger | Product form, grade, heat and lot IDs, title, issue quantity, opening and closing work in progress, reusable return mass, scheduled transfer ID | Reconcile each measured job issue to returns, accepted article and residuals, retaining physical custody and job genealogy | kg | Each stock movement and period close | Full activity window for matched releases | Same factory and documented customer-owned stock | per 1 kg reference flow | Issue slips, weight evidence, heat/lot genealogy, closing stock and transfer receipts |
| `cp_utility` | `factory_truss_fabrication` | Utility and metered facility loads | Meter and job activity ledger | Supply identity, meter and circuit scope, time and unit readings, job and bay ID, direct and shared loads, driver times/mode, idle load, missing readings | Prefer job-specific meters, retain shared-meter boundary and reconcile attributable shares with measured total. Preserve actual data for each separate utility. | kWh, MJ and separately evidenced native units | Every logged interval or matching batch | Job window from arrival handling to first release, including documented rework | Plant and metered equipment serving the matched cohort | per 1 kg reference flow | Meter checks, time logs, bills, shared-pool validation and allocation sensitivity |
| `cp_gas` | `factory_truss_fabrication` | Gas use and direct air releases | Gas balance, equipment operation and air emission records | Meter, raw and corrected readings and conditions, gas composition and origin, supplier heating value and basis, equipment ID, purpose, firing class, rated heat input, operating interval and duty, actual controls, shared attribution, documented unburned losses, stack measurements and flow where needed, factor source and denominator, species and release compartment | Reconcile the source meter to equipment fuel use and separately evidenced unburned losses. Match outlet measurements or suitable factors to each covered equipment and duty. For a shared supply assign by the causal driver under the allocation rule and keep unresolved portions explicit. Sum attributable quantities on matching bases. Maintain separate burned, lost and unresolved quantities and prevent overlap between measured and estimated emission periods. | m3 at declared conditions, MJ where required, and kg of each emitted species | Each metered or documented operating interval, test window and recorded loss event | The matched fabrication and rework window for the accepted cohort | Same plant, supplying meter, in-boundary equipment and documented on-site loss points | per 1 kg reference flow | Meter and supplier records, equipment and control logs, outlet tests, factor applicability and unit conversions, loss evidence, shared-pool reconciliation |
| `cp_consumables` | `factory_truss_fabrication` | Joining, primer and packaging supplies | Issue and return log | Product and lot ID, owner, issue/unused return, tare, metered gas unit and conditions, supplier product properties, shift and purpose | Trace actual consumables to the matched job. Measure net withdrawals and maintain distinct rows for each used material or supplied formulation. | kg with recorded raw volume where applicable | Each issue, return and production shift | All releases and associated rework window | Job and actual factory stores or utilities | per 1 kg reference flow | Supplier labels or batch sheets, scale or cylinder logs and unit-conversion evidence |
| `cp_residues` | `factory_truss_fabrication` | Rework, residues and direct releases | Rejection, custody, waste and emission ledger | Job/truss IDs, operation interval, reject/rework state, net mass, sample or measurement basis, owner, consignee, waste docket, fate evidence, source and compartment | Link each outcome to its job and weigh each selected waste stream and stock return. Use actual site measurements or site-validated quantification for direct emissions from grinding, welding and priming. Distinguish captured from released mass. Use cp_gas for direct gas-related releases. | kg | Each exception or movement, measured emission interval | Full job and reporting period with subsequent fate confirmation dated separately | Same fabrication site and documented recipients | Sum attributable measured mass by distinct fate or emission, retain incomplete destination or measurement explicitly | Weighing and custody dockets, signed rework records, emission monitoring evidence and follow-up receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_first_accepted_mass` | `roof_truss_fabrication_service` and `accepted_truss_custody_output` | Net release mass equals gross article and tare-bearing items less the matching tare, or the traceable direct net reading. Sum one eligible positive reading for each unique first accepted truss. Use that matched sum as the denominator to report one net accepted kg. | cp_contract; cp_release | Positive net accepted cohort kg and matched release list | `metallfors-roof-truss-offer`; `aisc-structural-steel-fabrication-epd` |
| `calc_attributed_exchange` | All site inventory exchanges | For each exchange quantity, add directly measured eligible amounts and the attributable share of the shared remainder for the same cohorts. Divide this attributable total by the eligible cohort net kg. Apply the dedicated rules below for combustion and on-site gas loss emissions and normalize each result to eligible mass once. Reconcile shared meter readings to direct, jointly attributable, idle and unresolved portions without assigning the same amount twice. | cp_release; cp_stock; cp_utility; cp_consumables; cp_residues | Exchange amount per declared reference flow and disclosed unassigned shares | `aisc-structural-steel-fabrication-epd` |
| `calc_gas_combustion_emissions` | Direct air emissions from stationary gas use | For each equipment and duty, use attributable outlet mass from representative measurements after controls, integrating concentration and exhaust flow over matching conditions and time where needed, or multiply the attributable combusted fuel activity by an applicable species-specific factor for the uncovered period. Identify equipment and use class, such as a shop space heater or primer-area process heater, rated heat input, operating duty and controls. Prefer representative plant measurements or suitable local and equipment-specific factors. Use an applicable IPCC stationary factor for greenhouse gases or an applicable equipment factor for pollutants only after documenting the match and any proxy uncertainty. Match volume factors to the same gas composition and volume reference conditions. Record meter temperature and absolute pressure, any moisture correction, and the corresponding basis of the corrected volume. For net-energy factors multiply corrected burned volume by the evidenced net calorific value per volume for the same gas and conditions. Match gross-energy factors on their gross basis using evidenced conversion. Sum only disjoint measured and estimated contributions and divide each gas or pollutant total by the same net accepted cohort kg. Keep gas that bypasses combustion out of the burned-fuel activity and report evidenced methane from those losses separately. | cp_gas; cp_release | kg of each greenhouse gas or pollutant per kg net accepted cohort mass | `ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`; `ipcc-2006-fugitive-gas` |
| `calc_site_gas_loss_methane` | `site_gas_loss_methane_output` | Use measured methane mass or convert documented unburned released gas to methane using its evidenced site-specific methane content on compatible units and reference conditions. For volume-based composition, convert the resulting methane volume to mass with a documented conversion for those conditions. Divide the attributed methane mass by the same net accepted cohort kg. An unexplained gas balance remainder stays unresolved until the location and release are established. | cp_gas; cp_release | kg of methane from attributable site leaks or vents per kg net accepted cohort mass | `ipcc-2006-fugitive-gas` |
| `calc_steel_balance` | Physical metal custody and destinations | Opening steel work in progress plus issued steel and added measured steel mass must reconcile to steel in accepted articles, usable stock returns, returned rejects, discarded rejects, cutting scrap, separately measured steel in captured and directly released streams, and closing steel work in progress. Calculate and report the remaining difference with propagated weighing and steel-fraction uncertainty. Keep primer solids outside the steel ledger and document any missing separation in finished net mass. | cp_release; cp_stock; cp_consumables; cp_residues | Steel balance, uncertainty and unexplained mass in kg | `aisc-structural-steel-fabrication-epd`; `bhel-jagdishpur-steel-work-terms` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_entitlement` | Contractual eligibility | Require actual service fee evidence, principal stock and output title, linked custody and first factory acceptance from the same order. Redacted documentation must preserve the join keys and claims. | Reconciled contract, fee settlement, material issue and handback or release |
| `dq_net_mass` | Denominator and custody | Reconcile every release to the unique article and calibrated scale evidence. Test for tare, repeats, rejected and replaced units, nonmatching drawing revisions and zero eligible cohort mass. | Original scale record and tare check, first release and rejection register |
| `dq_measured_attribution` | Exchange coverage | Declare instrument and allocation coverage, calendar alignment, proxy selection, known absent versus unknown quantities, and a documented mass-balance tolerance supported by the instruments and allocation uncertainty. Record exceptions and recheck sensitivity where a shared share materially affects results. | Original unit readings, duration and site scope, balance and uncertainty reconciliation |
| `dq_residue_evidence` | Returns, rejects and waste | Document recipient and intended fate for every transfer, and document final fate or its uncertainty separately. Preserve chain of custody from discard to recipient where available. | Return receipt or waste and treatment dockets, separately dated fate evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validation_eligibility` | Offer, ownership and release | Require the actual fabrication charge, customer principal-stock and output title, matched initial material custody and first accepted release at the fabrication gate. A seller's own-account invoice, incomplete article, custody-only tally or bundled erection line cannot substantiate this service. | `unsd-cpc-3-0-notes-2025`; `metallfors-steel-fabrication-fees`; `unsd-isic4-2511` |
| `validation_reference` | Reference quantity and matched cohort | Require one stable first-release identifier per article, positive measured accepted net mass, unchanged drawing revision within the cohort and a traceable normalization series. Reject repeated acceptance, names or weights used as a proxy for title, gross weights, missing tare, and a zero eligible denominator. Check the service and custody rows share the same acceptance event without a second physical output. | `ds-steel-roof-truss-epd`; `aisc-structural-steel-fabrication-epd` |
| `validation_materials_fate` | Steel balance and actual outlets | Reconcile documented steel inputs, stock, retained metal and measured outputs within justified measurement uncertainty. Require distinct owner returns, rejects, offcuts, captured residues and direct emissions. Flag any unsupported destination, unquantified release or unresolved balance and disclose resulting incompleteness. | `bhel-jagdishpur-steel-work-terms`; `aisc-structural-steel-fabrication-epd` |
| `validation_gas_reconciliation` | Gas input and conditional direct emissions | When in-boundary gas combustion is recorded, verify coverage of fossil CO₂ and biogenic CO₂ as applicable, CH₄, N₂O and material air pollutants for each relevant equipment and operating mode. Check the actual site time, fuel and measurement bases, factor applicability and unit conversions, the shared pool, and the common accepted-mass denominator. Reconcile cohort gas supply to burned gas plus documented unburned losses. Flag an unexplained difference and each unresolved gas or emission row, specifying the missing evidence and completeness effect. Check that fuel-supply and heating datasets do not duplicate the foreground releases and that stack CH₄, separately evidenced on-site methane losses and upstream losses are booked only once. | `ipcc-2006-stationary-combustion`; `epa-ap42-natural-gas-combustion`; `ipcc-2006-fugitive-gas` |
| `validation_coverage` | Native exchange mapping, data and interpretation | Review native identities against documented product, waste or elementary role, unit and actual state before exchange publication. Report observed and missing coverage, unknown causes and unsuccessful workload. No public fee, aggregate EPD value, numeric yield, gas-use or emission amount substitutes for matched site evidence. | `aisc-structural-steel-fabrication-epd`; `hustal-load-bearing-steel-epd`; `ds-steel-roof-truss-epd` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` for the attributable factory fabrication activity in a compatible steel roof truss model |
| downstream_use | Link the attributed factory fabrication exchanges to one separately identified customer-owned truss material ledger in a compatible foreground or article model. |
| allowed_use | A separately modelled shop service for a documented comparable article family, stock title, first acceptance gate, factory technologies, region and period |
| excluded_use | Merchant steel or truss product totals, generic structural fabrication, on-site installation, life-cycle coverage of the building, or conclusions about structural design, safety, performance or certification |
| required_metadata | Order scope and title trace, cohort, measuring site and period, initial steel state and issues, complete and first accepted article state, scale and tare, utilities and consumables, actual residual fates, identity gaps and uncertainty |
| required_quality_disclosure | Explain customer steel upstream linking, direct versus shared attribution, release and failed-work coverage, quantity and fate gaps, and restrictions on downstream comparison |
| update_trigger | Change in customer title or payment arrangement, received stock or product state, facility, contracted primer or release state, first acceptance point, measured allocation, native identity or treatment destination |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-notes-2025` | `official_guidance` | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 480](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 title and service-fee test and official service subclass |
| `unsd-isic4-2511` | `official_guidance` | [UNSD, ISIC Rev. 4 class 2511](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2511) | Manufacture of structural trusses as a specific activity class |
| `unsd-cpc-3-0-structural-goods` | `official_guidance` | [UNSD, CPC 3.0 subclass 42190](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/42190) | Distinct physical structural article under the goods classification |
| `metallfors-steel-fabrication-fees` | `literature` | [Metallfors, Steel structure fabrication prices, October 2026](https://metallfors.ru/en/ceny/) | Roof-truss fee separated from rolled steel, customer-supplied steel option, shop primer and separately priced shipping and installation |
| `metallfors-roof-truss-offer` | `literature` | [Metallfors, Steel trusses and floor systems](https://metallfors.ru/en/proizvodstvo/stroitelnye-metallokonstruktsii/metallicheskie-fermy.html) | Shop-fabricated truss product and separately described per-tonne fabrication and priming offer |
| `bhel-jagdishpur-steel-work-terms` | `literature` | [BHEL, enquiry BHE/FP/CVL/014, Section IV, items 20.00–20.01](https://tenders.bhel.com/sites/default/files/SCC-DRG-BOQ%20Plant-Final.pdf) | Actual procurement scope for structural roof truss work on free-issued steel, separate scrap custody. Includes erection and supplies no factory-only acceptance or payment proof. |
| `ds-steel-roof-truss-epd` | `literature` | [DS Stålkonstruktion, Roof truss – galvanized, EPD Hub 1827, report pp. 4–5](https://manage.epdhub.com/declarations/file/download/epdSigned/lang/1827/en/) | Direct manufacturing evidence for the final welded truss and separate subsequent treatment, transport and installation. Quantities belong to the galvanized goods system. |
| `severfield-shepperton-steelwork` | `literature` | [Severfield, Shepperton South Studios project account](https://www.severfield.com/projects/shepperton-south-studios) | Completed trusses assembled in the factory and transported separately from later site work. No ownership or job inventory evidence. |
| `hustal-load-bearing-steel-epd` | `literature` | [Hustal, Load bearing steel structures, EPD-IES-0010926:001](https://www.environdec.com/library/epd10926) | Qualitative evidence of finished cut and welded carbon-steel products including trusses, with shop primer among the reported states. Aggregates products and treatments. |
| `aisc-structural-steel-fabrication-epd` | `literature` | [AISC, Fabrication Process for Structural Steel](https://app.smartepd.com/epd-library/6903b6c1aaa0a4da59481c2e) | Qualitative evidence for fabrication inventory, utilities, ancillary supplies and scrap. Its scope differs and its industry results supply no quantity for this service. |
| `ipcc-2006-stationary-combustion` | `official_guidance` | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Vol. 2, Ch. 2, §2.3.1, Eq. 2.1, Table 2.3 and §2.3.3.1–4](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) | Stationary combustion activity and GHG calculation, manufacturing category, net calorific basis and separate fuel fractions. Apply to the factory inventory with its own activity records. |
| `epa-ap42-natural-gas-combustion` | `official_guidance` | [U.S. EPA, AP-42 §1.4 Natural Gas Combustion, 1998 with October 2026 correction, §§1.4.2–1.4.4 and Tables 1.4-1 to 1.4-3](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf) | Equipment, controls and pollutant coverage for applicable natural-gas boilers and furnaces, with volume and heating-value conventions. No factor applies by default to this fabrication route. |
| `ipcc-2006-fugitive-gas` | `official_guidance` | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Vol. 2, Ch. 4, §4.2.1 and Table 4.2.1](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_4_Ch4_Fugitive_Emissions.pdf) | Distinction between equipment leaks, venting and combustion for useful heat. No upstream gas-system factor is transferred to the fabrication site. |
