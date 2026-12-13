---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-promotion-and-organization-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned promotion and booking administration for one public live concert

## 1. Scope and Applicability

Apply this PCR to a promoter commissioned by an external client or venue to administer bookings and promote one specified public live music concert. The service includes obtaining and recording authorized artist and date/venue confirmations, managing the agreed announcement and campaign, furnishing the required publicity or onsale materials and evidence, and completing the promoter's agreed administrative handoff. Include only the ticketing or settlement administration assigned to this promoter. Separate these activities from physical event presentation, even when one provider sells them together.

This is a narrower concert promotion and organization service within CPC 3.0 96210. Exclude venue operation, venue security and front-of-house staffing, artist performance and touring, audience travel and attendance, stage construction and show production, recording, general market advertising detached from a concert and purely artist-side representation. Passing on a technical rider is administrative activity. Providing the contracted stage, lighting, sound or personnel is show production and is outside this service.

A U.S. district court records a real Trocadero–House of Blues booking and marketing arrangement with venue operations supplied by the Trocadero. Mammoth NW publishes the announced Cody Jinks concert with named co-presenters, dates and onsale access, and Booking Artist Agency documents actual publicity and media placement for Polor Studio's Black Coffee concert. These examples separately support the contracted roles, public onsale and campaign operations. They do not establish that all agreed promotion and booking were separately accepted for one concert or supply transferable inventory quantities. The PRS Foundation promoter guide describes booking, publicity, ticket liaison and settlement as operations, with scope and media varying by engagement (unsd-cpc3-concert-promotion; trocadero-booking; spokane-mammoth; baa-concert-campaign; prs-promoter-guide).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-promotion-and-organization-services |
| classification_refs | CPC 3.0 96210, narrower |
| covered_products | Commissioned public concert promotion and artist/date booking administration through accepted promoter deliverables |
| excluded_products | Venue operation, audience and performer movement, performance, show production, standalone advertising and artist representation |
| representative_product | One accepted promoter service for one individually identified public live concert |
| production_route | Confirm date, venue and performers, coordinate authorization and onsale, execute agreed publicity and verify promoter handoff |
| market_state | Commission completed and accepted for the identified concert |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | An externally commissioned booking-administration and promotion service for one public live concert, evidenced by verified booking, executed publicity and completion records |
| How much | One accepted service for the commissioned concert, with all required channel and administrative work covered |
| How well | The performer and venue/date commitments are authorized. Published assets and onsale details match the approved scope. The client receives and accepts the complete deliverable set and any expressly contracted closeout |
| How long or cycle | From the first commission-specific work or authorized early hold to both successful first handoff of the final agreed package and client acceptance, including correction and any agreed later settlement work |
| reference_flow_link | `accepted_concert_promotion` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned public live concert promotion and booking administration service |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | client and commission and unique concert identifier; venue and date and performer booking scope; public access and approved campaign scope and actual channels; ticketing and settlement responsibilities; authorized approvals and proof of publication; completed deliverable and verified handoff and acceptance; actual sites and service window and excluded actor activities |

Verify actual booked or authorized confirmed terms, release evidence and required handoff records. A provisional hold, content draft, social post alone, line-up of multiple artists, ticket sale or impression is not a service item. A series yields individual items only if each concert has identifiable booking, publicity and accepted deliverable records. If a concert is later cancelled, treat the promoter item as accepted only when the full agreed booking and executed promotion service was already completed or is verifiably accepted under the original scope and its required closeout is delivered. A cancellation-only file or accepted partial work does not qualify.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_item | Complete promoter commission | Number of items | item | Count one completed and accepted concert promotion service, independently of ticket, media and artist counts. |
| m_office | Metered end use and facility support | Energy | kWh | Use nonoverlapping observed energy or measured state kW and h. Convert if needed, 1 kWh = 3.6 MJ (nist-si-energy). |
| m_travel | Necessary promoter business trips | Passenger-distance | passenger-km | Use actual itinerary, distances, modes and assignment share. Keep business road and rail distinct. Use actual fuel with disjoint coverage if modelling an owned vehicle. |
| m_print | Print supply and material fate | Mass | kg | Measure each actual print substrate and remaining stock/waste separately or use actual item counts and verified component mass. |
| m_media | Bought promotion and ticket administration | Delivered activity and matched supplier basis | actual impressions, screen-hours or transactions in separate units | Record actual delivered campaign activity. Use matching supplier activity and boundary evidence to relate each unit to its physical inputs. Count accepted output separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable external commission, identified public live concert and allocation of responsibilities among client, promoter, artists, venue and suppliers |
| starting_condition_role | Inherit performer, venue and rights-holder activities. Include actual project admin and held dates under the commission, changes and publicity planning. |
| product_classification_scope | CPC 3.0 96210 concert promotion and organization limited to contracted public concert booking administration and promotion |
| recursive_input_rule | Link measured office power and relevant office asset supply/end-of-life, printing and media suppliers, travel, handling and treatment, and purchased admin services once. |
| upstream_dataset_requirement | Match actual venue/customer and promoter responsibility, location/time, paid media format and delivered activity, equipment lifetime and print substrate or travel mode. |
| disclosure | Report authorized obligations, published channels and scope, failed or changed orders, final receipt and acceptance, actor boundaries, parcel/ticket records where included and unresolved evidence. |

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| b_book | Authorized date, venue and performer work | Include actual inquiries, holds, approvals, confirmations and calendar/ticket liaison assigned to the promoter. Include only promoter business travel to carry out included tasks. Keep artist fees, ticket proceeds or remittances as financial records rather than physical inventory. | trocadero-booking; prs-promoter-guide |
| b_campaign | Media and audience-facing information | Include preparation and handling of concert-specific creative assets and agreed campaign placements, print and actual distribution, plus actual in-scope digital campaign operations. Separate independently supplied ads, production and distribution with distinct boundaries. Do not include patron journey, concert performance or venue access services. | trocadero-booking; spokane-mammoth; baa-concert-campaign; prs-promoter-guide |
| b_close | Handoff and contracted closeout | Include linking confirmed booking and executed publicity to actual first verified receipt and authorization of the promoter package, revisions, and any contracted settlement or cancellation messaging through both events. Acceptance of a draft or mere advertising release is insufficient. Exclude continuing brand marketing and passive public availability after the service. | prs-promoter-guide; ec-pef-allocation-2021 |
| b_reconcile | Shared parties or bundled supplies | Subdivide promoter office, artwork/print, buying, placement and ticket administration from show production, artist operations and venue management. Use an evidenced bundled provider inventory plus only proven uncovered exchanges, or reconstruct the whole covered activity from disjoint components. Identify disclosed unsupported material loads. | trocadero-booking; ec-pef-allocation-2021; doe-metering-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| book_and_advance | Confirm bookings and advance promoter work | required | Assigned administrative project planning, confirmations and associated activities | foreground_production | per reference flow |
| promote_and_close | Execute concert publicity and close the commission | required | Actual work on agreed media, required revisions and accepted promoter package | foreground_production | accepted_concert_promotion |


### Process: Confirm bookings and advance promoter work (`book_and_advance`)

#### Inputs

##### Product flows

###### Office and assigned workstation electricity (`office_electricity`)

Include actual booking, permissions, artwork revisions, ticket liaison and final reporting use on promoter-owned or allocated premises. Use separate energy for distinct locations and keep only the actual attributable device and facility shares.

- Selected flow: Purchased grid electricity for concert promotion administration
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_office_electricity`
- Sources: prs-promoter-guide; ec-pef-allocation-2021; doe-metering-2010; nist-si-energy

###### Promoter administrative laptop (`office_laptop`)

Include separately inventoried manufacture and retirement shares for the actual identified computer, covering all users and non-concert work in the life denominator. No separate link if included in another work or managed office inventory.

- Selected flow: Laptop computer used for concert promotion administration
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_office_laptop`
- Sources: ec-pef-allocation-2021

###### Purchased petrol-car business transport (`petrol_car_business_trip`)

Include only documented paid trips for this promoter duty in the specific fuel/vehicle mode. If the same trip serves several concerts, allocate shared legs by evidence and include other beneficiaries. No artist, audience or routine commuting legs enter this row.

- Selected flow: Purchased petrol passenger-car travel for promoter business
- Flow property / unit: Passenger-distance / passenger-km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_petrol_car_business_trip`
- Sources: prs-promoter-guide; ec-pef-allocation-2021

###### Purchased rail business transport (`rail_business_trip`)

Include actual purchased rail travel for contract coordination, authorized campaign work or client handoff when used. Split journeys by mode and actual parties so the same mileage does not enter another profile.

- Selected flow: Purchased rail travel for promoter business
- Flow property / unit: Passenger-distance / passenger-km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_rail_business_trip`
- Sources: prs-promoter-guide; ec-pef-allocation-2021

### Process: Execute concert publicity and close the commission (`promote_and_close`)

#### Inputs

##### Product flows

###### Contracted paper concert poster (`printed_poster`)

Use actual finished poster mass including defective and replacement posters the job consumed. If a bought poster inventory covers printing and substrate, avoid adding both; inventory different media such as flyers on their actual physical basis. Track where posters went and identifiable take-back or unused copies.

- Selected flow: Printed paper poster for the commissioned concert campaign
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_printed_poster`
- Sources: trocadero-booking; prs-promoter-guide; ec-pef-allocation-2021

###### Purchased social display placement (`paid_social_ad`)

Count actual delivered paid impressions only for this placement type, with platform, geography, creative format and placement scope. Where a supplier inventory includes serving, transmission or viewer device stages, match the actual boundary and avoid duplicating it. Treat unrelated media channels and distinct campaign services separately, and unknown lifecycle data as a gap.

- Selected flow: Purchased paid social display advertisement for the concert
- Flow property / unit: Number of items / impression
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paid_social_ad`
- Sources: trocadero-booking; prs-promoter-guide; ec-pef-allocation-2021

###### Bought digital outdoor screen placement (`digital_screen_placement`)

Use the contracted screen function only where actually delivered. Record distinct screens, operating site and actual play-out duration allocated to the concert. Shared display hardware and operating electricity may already be included in the purchased service. Measure screen time and count duplicated playouts once per actual screen and event.

- Selected flow: Purchased outdoor digital display advertising for the concert
- Flow property / unit: Screen exposure time / screen-hour
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_digital_screen_placement`
- Sources: baa-concert-campaign; ec-pef-allocation-2021

###### Bought booking transaction administration (`ticket_admin`)

Use only for administrative transactions in the promoter commission. Actual reservations, corrections and refunds are activity records. Document which provider handles processing and exclude separately purchased admission control or venue staffing. Do not infer workload from face values.

- Selected flow: Purchased online ticket reservation transaction administration for the concert
- Flow property / unit: Number of items / transaction
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ticket_admin`
- Sources: trocadero-booking; prs-promoter-guide; ec-pef-allocation-2021

#### Outputs

##### Product flows

###### Accepted concert promotion administration (`accepted_concert_promotion`)

Count once for one externally commissioned concert with recorded confirmations, actually executed authorized publicity and both verified receipt and client acceptance of the complete agreed promoter package. Ticket or publicity metrics do not add service items.

- Selected flow: Accepted commissioned public live concert promotion and booking administration service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_concert_promotion`
- Sources: unsd-cpc3-concert-promotion; trocadero-booking; spokane-mammoth; baa-concert-campaign; prs-promoter-guide

##### Waste flows

###### Discarded paper campaign posters (`waste_paper_posters`)

Record segregated actually discarded paper in promoter custody, including unissued, unsuited or collected copies. Document separate actual treatment and avoid duplicating treatment included in the supplier contract. Do not turn distributed copies or digital file deletion into observed waste.

- Selected flow: Waste printed paper posters from concert promotion
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_paper_posters`
- Sources: prs-promoter-guide; ec-pef-allocation-2021

## 7. Allocation and Co-product Handling

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Separable and directly measured work | Join project-specific organization time, transport, print and ad procurement and deliverable activity to one concert and supplier role. Segregate production and venue teams before allocating. Fees, ticket revenues and commission percentages describe business arrangements and do not proxy physical shares. | trocadero-booking; baa-concert-campaign; ec-pef-allocation-2021 |
| a_common | Shared office, print run, campaign and travel | Use measured end-use loads where possible. Allocate the relevant office remainder by logged workload time or occupied zone hours, with matching all-beneficiary denominators. Separate measured print units from common print setup, then allocate setup using actual print-work or same stock mass. For multiple show assets in a campaign allocate actual share of delivered ad time, placements or traceable activity. Use attributable passenger distances for separately measured shared trips and stated causal share for indivisible trips. Include the actual all-user lifetime driver for each asset, recording unused/remaining life and uncertainty, then reconcile its cumulative shares to one at retirement. | prs-promoter-guide; baa-concert-campaign; doe-metering-2010; ec-pef-allocation-2021 |
| a_failed | Unfinished, cancelled or reopened promoter orders | Retain allocated holds, changes, obsolete media, cancellation notices and refiling including work without payment. Reconcile opening and closing WIP by unique order and activity IDs; carry each open activity once to the finally accepted or failed cohort. Close failed orders of comparable scope as active burden with zero service count. Reverse earlier count and attributed activity before reopening and rebooking. | prs-promoter-guide; ec-pef-allocation-2021 |
| a_vendor | Overlapping media and booking packages | Identify provider boundaries by campaign, ticketing task and order actual. Use a verified supplier inventory plus only demonstrated uncovered physical exchanges, or reconstruct the full scope with disjoint components. Separate electronic impression serving from print provision, administrative ticket services and unrelated venue processing. Keep unsupported significant quantities as gaps. | trocadero-booking; baa-concert-campaign; prs-promoter-guide; ec-pef-allocation-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office_electricity | book_and_advance | office_electricity | Interval meter or matched device state | Site and device/circuit, observed kWh or matched kW and h, office allocation pool and work IDs | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_office_laptop | book_and_advance | office_laptop | Traceable order or supplier record | Serial/model, job time, total beneficial life and replacement/treatment coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_petrol_car_business_trip | book_and_advance | petrol_car_business_trip | Traceable order or supplier record | Reason, mode and fuel identification, route and passenger distance, other jobs and occupancy | Reconcile original site/activity or supplier measurements with the unique job and boundary. | passenger-km | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_rail_business_trip | book_and_advance | rail_business_trip | Traceable order or supplier record | Ticket/itinerary with route, actual distance and job allocation, carrier scope | Reconcile original site/activity or supplier measurements with the unique job and boundary. | passenger-km | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_printed_poster | promote_and_close | printed_poster | Traceable order or supplier record | Print batch, sheet count and measured or documented unit mass, substrate, used/left/waste and supplier terms | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_paid_social_ad | promote_and_close | paid_social_ad | Traceable order or supplier record | Campaign IDs, formats and audience regions, observed impressions and run dates, provider operating and hardware coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | impression | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_digital_screen_placement | promote_and_close | digital_screen_placement | Traceable order or supplier record | Media supplier, screen and site IDs, executed slots and seconds, repetition and included hardware/electricity | Reconcile original site/activity or supplier measurements with the unique job and boundary. | screen-hour | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_ticket_admin | promote_and_close | ticket_admin | Traceable order or supplier record | Assigned ticket profile and actual reservation/adjustment counts, provider and workflow boundaries | Reconcile original site/activity or supplier measurements with the unique job and boundary. | transaction | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_waste_paper_posters | promote_and_close | waste_paper_posters | Traceable order or supplier record | Count and measured or matched net mass, remaining stock and treatment receipt | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_accepted_concert_promotion | promote_and_close | accepted_concert_promotion | Traceable order or supplier record | Commission and venue/date ID, executed booking or approvals, campaign and delivery/acceptance evidence | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_closed | Accepted items and comparable closed cohort | N is the count of unique commissioned concert packages with full agreed booking, publicity and both successful handoff and authorized acceptance. Reconcile opening allocated activity plus new activity less closing WIP, including final failures and reopening reversals once. Divide same-cohort attributed totals by positive N only. Report separately any standalone final failure with no eligible concert service. | Order and concert IDs, obligations and WIP, executed media proof, authorized receipt and acceptance | Accepted items and attributed exchanges per item | unsd-cpc3-concert-promotion; trocadero-booking; baa-concert-campaign; prs-promoter-guide; ec-pef-allocation-2021 |
| c_office | Actual local office energy and assets | Sum disjoint measured kWh or measured state kW times hours. Match child and parent scope/time before subtracting overlaps, and allocate only the relevant residual by physical driver and all beneficiaries. Multiply one actual asset item by its assigned use over total same-basis all-user useful life. Include separate verified treatment share only when uncovered. Divide quantities by N. | Meter hierarchy, device kWh or states, booking work-hour and asset/retirement records | kWh and fractional asset items per service | doe-metering-2010; nist-si-energy; ec-pef-allocation-2021 |
| c_media_stock | Campaign print and measured media | Reconcile opening printed stock plus actual goods received against placed or issued copies, closing usable stock and measured waste or other documented disposition. Convert counts to mass using representative measured unit mass before reconciling mass or applying mass-based treatment. Obtain actual media placement records. For purchased digital screens sum attributable executed seconds by separate screen/site and divide by 3600 for screen-hours. Retain paid social impressions and ticketing transactions as separate quantities and apply each verified supplier boundary. Divide each attributable exchange by N. | Stock, copies, unit mass and waste treatment, actual slot logs or campaign records, ticketing system | kg and specific placement or transaction activity per accepted service | prs-promoter-guide; baa-concert-campaign; ec-pef-allocation-2021 |
| c_trip | Promoter trips only | For each trip, record actual travel mode and distance for each included person to calculate passenger-distance by leg. Allocate shared legs to evidenced beneficiaries without repeating the entire trip. Where a covered transport inventory already includes energy or equipment, do not add them separately. Divide by N. | Dated purpose, traveller and distance, mode, associated concerts and provider | Mode-specific passenger-km per accepted service | prs-promoter-guide; ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_close | Booking, release and promoter handoff | Require the confirmed scope of the artist/date and venue, approved public-facing details, actual release evidence and verified actual receipt with client acceptance for the promoter's package. For a cancelled event confirm no partial booking or campaign is counted. An event-promotion case without the booking obligation or vice versa is only route evidence. | Dated contract, responsibilities and approved documents, publication copies, receipt and sign-off |
| dq_ad | Campaign and ticket activity | Verify actual platform activity and separate delivered from planned placements, impressions from unique reach and ticket transactions from attended audience. Document real print composition, stage-independent promotion duties, actual use, unused copies and treatment. | Provider report and agreements, inventory counts and buyer-side reconciliations |
| dq_resource | Energy, geography and comparability | Report actual office and provider regions, utility boundaries, work and travel clocks, and significant data gaps. Compare only like contract lengths, channels and delivery completeness. Sensitivity-test office occupancy, media mix and contractor coverage when important and preserve source limitations. | Meter, asset, travel and procurement records with coverage and assumptions |

## 9. Validation Rules

| rule_id | Condition | Rule | source_ids |
| --- | --- | --- | --- |
| v_gate | Reference service acceptance | Check unique commissioned concert, verified booking commitments, actual approved public release and scope-complete promoter package as handed off and accepted. Verify that added revision or settlement authority belongs to the same scope. Reject counts of ticket, attendance, impression, supplier or campaign assets as service outputs. | unsd-cpc3-concert-promotion; trocadero-booking; spokane-mammoth; baa-concert-campaign; prs-promoter-guide |
| v_actor | Boundary with performance and venue | Ensure the receipt identifies the buyer and actual provider. Distinguish artist contract administration from artist delivery and attendee travel, and promotional office work from shared physical event production. Verify power scope and no duplicate vendor or internal operations, including in the office and paid media. | trocadero-booking; baa-concert-campaign; doe-metering-2010; ec-pef-allocation-2021 |
| v_ledger | Quantities, shares and failures | Reconcile print stock, treatment and campaign units, all-use shares, WIP and actual accepted output. Reject case attendances or money as energy data and independently verify unmatched UUIDs or retain their gap. Do not attribute a rejected or solely announced concert as a complete promoter item. | spokane-mammoth; baa-concert-campaign; prs-promoter-guide; ec-pef-allocation-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for commissioned public concert promotion and booking administration |
| downstream_use | Promoter service input in an applicable concert or production study |
| allowed_use | Comparable promoter commission with identifiable advertising and booking scope |
| excluded_use | Venue delivery, attendance, performer operations or general advertising not linked to a specified concert |
| required_metadata | Scope, actual campaign and booking records, final delivery and acceptance, location and supplier coverage |
| required_quality_disclosure | Material and supplier coverage, allocated shared resources and any failure or unmatched binding |
| update_trigger | Change in the campaign work, artist/date administration or settlement, sourcing or delivery scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-concert-promotion | official_guidance | [UNSD CPC 3.0 Explanatory Notes p. 525, 96210](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Concert promotion and organization included. No generalized promoter footprint. |
| trocadero-booking | official_guidance | [U.S. District Court, Joon Associates v. House of Blues, Doc. 8 (2006), PDF p. 2, Factual Background](https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_06-cv-01632/pdf/USCOURTS-paed-2_06-cv-01632-0.pdf) | Court's account of an actual booking and marketing agreement with separate venue operations. No disputed fees or concert acceptance adopted. |
| spokane-mammoth | literature | [Mammoth Northwest, Cody Jinks & The Tonedeaf Hippies at Gesa Pavilion, published event listing for 18 June 2027](https://mammothnw.com/event/cody-jinks-the-tonedeaf-hippies-the-working-man-tour-2/gesa-pavilion/spokane-washington/) | Named public release and onsale link issued by co-presenter. No actual occurrence, supplier data or promoter acceptance inferred. |
| baa-concert-campaign | literature | [Booking Artist Agency, Black Coffee: concert PR and promotion, Polor Studio campaign, Our role and Black Coffee across the city](https://www.bookingartistagency.com/en/work/black-coffee-pr-promotion/) | Actual event-specific client publicity work, media purchasing, digital outdoor placements and delivery coordination. Does not evidence the agency's performer booking or supply environmental quantities. |
| prs-promoter-guide | handbook | [PRS Foundation, The Early Career Promoter Guide (2025), PDF pp. 4 and 16, printed spreads pp. 6–7 and 30–31](https://prsfoundation.com/wp-content/uploads/2025/11/ECPF-ToolKit-19-Nov-HowTo_A4_MagFormat.pdf) | Booking and advancing, publicity selections, onsale and settlement. Apply only contracted activities. The source supplies no environmental quantities. |
| ec-pef-allocation-2021 | official_guidance | [EC Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Adapted functional reference, capital relevance and physical allocation hierarchy. |
| doe-metering-2010 | official_guidance | [US DOE FEMP O&M Best Practices Guide, Release 3.0 chapter 8 §§8.4.5, 8.5.1 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Site meter hierarchy and attribution, with no equipment factor. |
| nist-si-energy | standard | [NIST SP 811 Appendix B.9 Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | Unit conversion only. |
