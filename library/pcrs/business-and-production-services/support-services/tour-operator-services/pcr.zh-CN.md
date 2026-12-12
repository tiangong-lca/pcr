---
pcr_id: pcr.business-and-production-services.support-services.tour-operator-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 旅游经营者交付的往返航空客运及过夜住宿套餐

## 1. 范围与适用性

本 PCR 涵盖旅游经营者依据同一套餐协议，为一个或多个旅行者构成的同一旅行团体组合并交付同一行程下往返目的地的航空客运与至少一晚酒店或度假村住宿。组织者依协议承担所含服务的履约责任，包括由承运人、酒店及其他签约供应商执行的部分。可归属于套餐的度假村接送、含餐等组成服务纳入范围。无论组织者直接销售还是通过零售商销售，均须依据实际协议与供应商资料核实责任主体和所含服务。 [来源：`unsd-cpc3-tour-operator`、`eu-package-travel-2015`]

本范围窄于 CPC 3.0 子类 85961，该子类涵盖国内和国际套餐游的安排、组合和营销，包括预先组装的套餐和定制团体套餐。一日游、未含往返航空客运的住宿、单独的机票或酒店预订，以及 85610、85620 下独立的客运或住宿预订均在本 PCR 范围之外。独立零售撮合、另行购买的选项、85962 下单独提供的导游服务、目的地推广、游客信息服务及游客在套餐协议之外自行安排的交通或消费均排除。 [来源：`unsd-cpc3-tour-operator`]

在 C-396/21 案中，欧盟法院指明 FTI Touristik 为组织者，并记载其直接售出包含往返航空客运和酒店住宿的套餐。旅行者实际出发、入住并提前返回。记录中的实际行程支持本服务边界，另行发生的价格争议无法证实完全履约、最终结算或实物清单。在 C-400/00 案中，Club-Tour 出售了包含航空客运和两周全膳住宿的组合度假产品。Club Med 提供 Club-Tour 所购的住宿部分，安排住宿、餐饮及接送，并组织、发布其行程方案及确定方案价格。旅行者已抵达，但对履约和付款存在争议。此案说明套餐组合与零售可由不同主体承担。完整合同责任和实际交付活动均须由研究对象自身的记录证实。 [来源：`cjeu-fti-touristik-2023`、`cjeu-club-tour-2002`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.tour-operator-services |
| classification_refs | CPC 3.0 85961，较窄 |
| covered_products | 依据同一协议，交付一件包含去程及返程航空客运和酒店或度假村过夜住宿的套餐 |
| excluded_products | 一日游、未含往返航空客运的套餐、自行安排的交通或住宿、单独预订、零售撮合、另购选项、独立导游服务、推广及游客信息 |
| representative_product | 责任组织者向一个旅行团体实际交付的一件含航空客运与度假村住宿的套餐，以及协议所含的接送和餐饮 |
| production_route | 确定行程与供应商责任 → 签约形成一件组合套餐 → 协调并核实实际的交通、住宿和其他所含服务 → 完成运营结案 |
| market_state | 一件实质交付的套餐，已核实去返程和实际过夜住宿，且服务记录已对账并列明交付、替代和缺项 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由已确定的组织者负责，交付同一套餐行程约定的去返程航空客运和过夜住宿 |
| How much | 同一行程向一个旅行团体交付的一件合格套餐 |
| How well | 将协议和供应商范围与该团体实际使用的去返程及至少一晚入住记录对应。如果组织者以等效地面交通替代部分约定航空行程，须核实替代路段，且实际使用了至少一个约定或替代航段。记录实际行程、已交付和未交付的组成服务、替代情况及运营结案日期。披露缩短的住宿或降级服务。 |
| How long or cycle | 从可归属的套餐策划、组合及供应商承诺起，至实际返回后的书面运营结案，包括组织者实际开展的变更和核对工作。另行记录后续结算状态。 |
| reference_flow_link | `delivered_package` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的过夜机酒套餐 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去身份化的组织者和协议标识, 销售方与服务供应商角色, 行程日期和地理范围, 约定及实际团体人数, 实际去返路段和交通方式, 住宿场所与类别, 实际入住房晚或换算证据, 所含服务范围, 替代和缺项, 运营结案和单独的结算状态, 清单和分配覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `package_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_delivery 对同一组织者协议和同一团体行程计一件合格套餐，核实实际使用和运营结案。旅行人数、凭证、座位数、房晚和服务项次数用于描述套餐。 |
| `travel_distance` | package_air_travel, package_coach_transfer | 旅客运输周转量 | pkm | 将各核实路段的距离乘以该路段实际搭乘的套餐内人数。供应商清单以车公里为单位时，采用已证实的车辆运行及适用的分配或载客依据。 |
| `hotel_occupancy` | package_hotel_stay | 实际入住房晚数 | room-night | 按实际住宿日期对每间入住客房分别计数。关联每人晚清单时采用同一客房和日期的入住人数凭证。分别记录房晚、人晚和预订房晚。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 授权组装行程、明确组织者，并有确定的航空客运和住宿服务承诺或协议 |
| starting_condition_role | foreground_start |
| product_classification_scope | 组织者对合同约定组成服务负责并实际交付的一件过夜机酒套餐 |
| recursive_input_rule | 对购买的地接服务或上游旅行组合，将其覆盖的运营、组成服务和组织工作追溯到套餐台账。对已覆盖范围采用一套匹配的上游清单，或拆为无重叠的组成服务清单。保留未能证实的重大覆盖缺口。 |
| upstream_dataset_requirement | 各供应商清单分别匹配实际活动、地点、时间、技术、计量基准和所覆盖的辅助运营。纳入可归属的上游供应和相关废物处理，并在重大时记录分配和终端处置范围。 |
| disclosure | 组织者、销售方和供应商角色，运营结案和例外规则，必要的交通与住宿证据，供应商覆盖矩阵，运营条件、未交付情况、基准变化及不确定性 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `include_package_delivery` | 纳入可归属的组合、采购和协调、套餐专项销售及客户支持、实际交付的约定航空客运和住宿、其他重大所含服务，以及组织者安排的替代服务或补救。失败尝试或预留容量所耗用的可归属资源，仅在有实物消耗或可归属的供应商负荷证据时纳入。 | `unsd-cpc3-tour-operator` `eu-package-travel-2015` `ghgp-product-standard` |
| `close_actual_trip` | 将核实的去程、返程和实际过夜住宿对应到同一协议。记录实际到访行程和组成服务完成情况，包括未使用预订、缺项及替代。未达到最低交付要求的套餐即使消耗了资源，也不计为参考产出。单独保留其活动，并按分配规则核算共享工作。 | `cjeu-fti-touristik-2023` `cjeu-club-tour-2002` `ghgp-product-standard` |
| `exclude_unrelated_services` | 排除游客自行安排的从家至首个约定出发点或从最后约定到达点回家的交通、额外住宿及协议以外其他自主采购。排除独立零售撮合，即使由经营套餐的同一企业开展，并排除另行购买旅游产品的下游使用。 | `unsd-cpc3-tour-operator` `eu-package-travel-2015` `ghgp-product-standard` |

## 6. 过程清单结构

采用一个前景过程，对组合、采购、履约和运营结案分别标记活动阶段。将匹配的实际供应商服务作为输入，并关联其上游清单。下列流卡列出代表性交换。为每项有证据的重大组成服务或组织者交换增设原子流行，例如替代铁路服务、导览活动、托管服务、协调设备、当地交通、印刷资料、燃料或不同的废物流。匹配实际供应，且对嵌套的公用工程、餐饮、接送、燃料、基础设施与处理只核算一次。若直接基本流有测量或可追溯的计算及受纳环境凭证，须与供应商清单分开记录。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| organize_package | 组合、协调和交付约定的过夜套餐 | required | 一个明确组织者责任的合格套餐，有实际航空客运、过夜住宿及已对账的交付和结案记录 | foreground_production | 每参考流 |

### 过程：组合、协调和交付约定的过夜套餐（`organize_package`）

#### 输入

##### 产品流

###### 套餐所含航空客运（`package_air_travel`）

记录协议内实际搭乘的去程、转机、返程航段及匹配的替代航段。保留舱位、航线、人数及供应商对燃料、行李和机场运营的覆盖范围。

- 选定流：航空客运服务
- 流属性/单位：旅客运输周转量 / pkm
- 数量规则：依据 cp_journey 计算每参考流可归属的航空旅客公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_journey`
- 来源：`cjeu-fti-touristik-2023` `ghgp-product-standard`

###### 套餐所含酒店住宿（`package_hotel_stay`）

纳入实际入住的过夜客房服务，采用与之匹配的酒店清单。增设独立交换前，核查清单是否已涵盖餐饮、布草、清洁、公用工程和废物处理。

- 选定流：酒店客房住宿服务
- 流属性/单位：实际入住房晚数 / room-night
- 数量规则：依据 cp_stay 计算每参考流可归属的实际入住房晚。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stay`
- 来源：`cjeu-fti-touristik-2023` `ghgp-product-standard`

###### 套餐所含旅游客车接送（`package_coach_transfer`）

对协议内实际搭乘且有运行凭证的旅游客车接送予以核算。其他交通方式用独立的交换核算。

- 选定流：旅游客车客运服务
- 流属性/单位：旅客运输周转量 / pkm
- 数量规则：依据 cp_journey 计算每参考流可归属的旅游客车旅客公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_journey`
- 来源：`cjeu-club-tour-2002` `ghgp-product-standard`

###### 套餐所含供餐（`package_meal`）

核算协议内有凭证的餐饮服务。仅对匹配的住宿或交通清单未覆盖的部分增设餐饮交换。保留实际份数、类型和服务范围。

- 选定流：供餐服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：依据 cp_meals 记录每参考流可归属的供餐服务份数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_meals`
- 来源：`cjeu-club-tour-2002` `ghgp-product-standard`

###### 组织者用电（`organizer_electricity`）

纳入有凭证且可归属于套餐组合及交付的场地与设备用电。核对共享计量边界和外部托管运营。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_electricity 记录每参考流计量及分配的电网电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已交付套餐（`delivered_package`）

对实际交通、过夜住宿和运营结案核对后，记录一个合格套餐产出。共享研究记录仅保留去身份化证据链接和汇总数量。

- 选定流：已交付的过夜机酒套餐
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_delivery`
- 来源：`unsd-cpc3-tour-operator` `eu-package-travel-2015` `cjeu-fti-touristik-2023`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `attribute_direct_consumption` | 将每项直接对应的供应商活动及组织资源一次归入同一套餐，实际发生且在范围内的变更和补救亦归入该套餐。售出的套餐是目标产出。所含客票、住宿、接送、餐饮属于其投入或功能，不计单独的共产品抵扣。 | `unsd-cpc3-tour-operator` `cjeu-fti-touristik-2023` `ghgp-product-standard` |
| `allocate_shared_activity` | 首先按供应商、资源和时段细分。剩余共享活动采用已有证据的物理或因果分配因子，例如实际测得的协调工作量或供应商活动量，并核对同一资源池内总因子为正值。纳入用了同一资源池的其他、已取消和未成功的套餐工作。披露未分配活动，说明未使用专属容量的任何归属依据，对有重大影响的合理备选因子进行检验。 | `ghgp-product-standard` |
| `reconcile_supplier_coverage` | 建立按组成服务和运营活动拆分的覆盖台账，关联协议、原服务和替代履约以及清单基准。供应商完整覆盖仅采用一次，补充数据仅关联有证据的未覆盖运营。价格、佣金、押金、退款和贷项保留为财务凭证，不用于计量或抵销实物使用。 | `cjeu-fti-touristik-2023` `cjeu-club-tour-2002` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | organize_package | delivered_package | 套餐档案、履约台账和结案记录 | 组织者及去身份化协议标识、销售方及供应商角色、所含组成服务、约定和实际团体人数及行程、组成服务事件标识、例外、供应商清单覆盖、出发和返回、运营结案及单独的结算状态 | 将已签协议范围与承运人和住宿实际履约凭证相匹配。将其余所含项目分别与交付、替代、已记录的未交付或明确证据缺口对应。识别唯一合格产出。 | Item(s) | 每份协议建档，逐活动和状态事件记录 | 组合至运营结案，另行跟踪财务状态 | 组织者、实际交通和住宿地点 | 每参考流 | 已签协议、匹配的供应商实际使用凭证和注明日期的运营对账记录 |
| cp_journey | organize_package | package_air_travel, package_coach_transfer | 供应商分段及履约记录 | 路段标识、原服务及替代关联、方式、路线、日期、团体实际搭乘人数、距离依据、车辆类型或舱位、必要时的车辆或载客量、供应商清单边界和单位 | 将实际运行及搭乘的路段匹配到同一套餐。将实际搭乘人数与预订分开。记录取消或未到场事件的日期凭证，以及实际消耗的专属资源。 | pkm | 各适用路段及事件 | 实际纳入的交通及有关变更 | 合同范围或批准替代的实际路线 | 每参考流 | 可追溯的实际路段和距离记录、供应商覆盖及适用时的载客凭证 |
| cp_stay | organize_package | package_hotel_stay | 住宿入住记录及供应商清单 | 住宿场所、客房类别、去身份化的客房和日期组合、换算所用入住人数、实际入住和退房、替代入住、未用房额、匹配的清单单位及覆盖服务 | 将实际入住房晚匹配到已交付套餐。核对未用或替代的房额，并另行核实资源消耗或可归属负荷。 | room-night | 每个场所及住宿日期 | 从抵达到离店的实际住宿，包括批准替代 | 实际合同或替代场所 | 每参考流 | 入住房晚凭证以及供应商清单或有据可查的背景清单匹配 |
| cp_meals | organize_package | package_meal | 供餐记录 | 服务标识、日期和地点、所含餐次类别、实际供餐次数、住宿或交通清单覆盖 | 将已供餐次与套餐匹配，去除重复记录和关联清单已覆盖的数量。有证据时，另行核算未能交付的餐次所消耗资源。 | Item(s) | 各供餐日期和餐次类别 | 实际套餐日期及符合条件的任何替代 | 实际供应商地点 | 每参考流 | 供餐凭证和组成服务覆盖台账 |
| cp_electricity | organize_package | organizer_electricity | 电表层级及工作量记录 | 供电场所、期间、电量、专用用电、嵌套电表、各活动共享因子、资源池总量、托管范围 | 分割已核实的直接用电，核对嵌套测量，再按匹配的工作量或其他经证实的因子归属共享用电。 | kWh | 各场所及供电期间 | 从可归属的套餐组合起至运营结案 | 所覆盖的组织者场所和实际设备 | 每参考流 | 计量记录、场所与工作量匹配和分割核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_delivered_package` | delivered_package | 同一协议下经核对且合格的行程计一件。将唯一产出与其可归属投入合并核算。 | cp_delivery、经核实的交通与住宿、运营结案 | 每参考流的件数 | `cjeu-fti-touristik-2023` `ghgp-product-standard` |
| `sum_matched_travel` | package_air_travel, package_coach_transfer | 根据交通方式和匹配的运营，合计实际路段距离乘以范围内实际搭乘人数。换算到车辆运行清单时，须有核实的兼容路段基准和必要的分配。 | cp_journey、距离、实际搭乘人数、匹配的供应商基准 | 每参考流按交通方式划分的 pkm | `ghgp-product-standard` |
| `sum_occupied_rooms` | package_hotel_stay | 计数各独立的入住客房和日期组合。匹配人晚清单时，对相同组合的实际入住人数求和，并单独记录单位换算。 | cp_stay、入住房日组合、相关实际入住人数 | 每参考流的入住房晚和记录在案的换算 | `ghgp-product-standard` |
| `apportion_electricity` | organizer_electricity | 将范围内直接测量的电量与分配的剩余电量相加。剩余电量去除重叠后，乘以套餐实测分配因子在同一资源池正值总量中的份额。 | cp_electricity、实测直接及共享用电、套餐与总体因子 | 每参考流的 kWh | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `match_contract_and_trip` | delivered_package | 用对应资料核实组织者角色、套餐范围、实际去返路段、实际入住和运营结案。研究数据仅保留汇总或去身份化字段。 | 已签条款、相应交通和住宿记录、结案台账 |
| `verify_supply_match` | 过程清单 | 优先使用一手活动数据和供应商覆盖资料。记录各代表性上游清单的地区、技术、时间、基准、辅助运营覆盖及局限。 | 已对账的覆盖台账、供应商清单，或有理由及不确定性证据的二手清单 |
| `keep_incomplete_visible` | 全部重大交换 | 将未知的数量、清单边界或实际使用标记为未解决。对已核实不存在的情况按实记录。核查重大缺项、预留容量和替代，并记录识别过程与不确定性，无需生成默认量。 | 例外及证据登记、匹配测量、替代数据理由和重大选择的敏感性证据 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_reference_eligibility` | 对责任组织者或协议缺失、去程或返程无法匹配、实际航空客运缺失、实际过夜住宿缺失或运营未结案作标记。核实每个合格且已交付的预订仅对应一个产出。预订、取消和未到场自身均不能确立已交付产出。 | `unsd-cpc3-tour-operator` `cjeu-fti-touristik-2023` `ghgp-product-standard` |
| `validate_basis_and_coverage` | 对产出计数、已匹配路段、实际入住房日和组成服务核对。检查旅客运输周转量、房晚与人晚基准和共享资源分母。拒绝对组合清单、补充组成服务、替代服务和直接记录重叠计量。 | `ghgp-product-standard` |
| `validate_unresolved_and_financial` | 标记重大活动、实际分配或所选供应商边界的证据缺失。要求关闭缺口或披露结果不完整。分开记录价格及结算和物理量，对照实际与计划交付，并避免据此推断合规或满意。 | `cjeu-fti-touristik-2023` `cjeu-club-tour-2002` `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 实际交付的过夜机酒套餐前景单元过程 |
| downstream_use | 对组织服务范围一致、实际行程与团体规模可比、交通与住宿清单兼容的套餐进行归因建模 |
| allowed_use | 采用关联供应商清单并明确披露变更及不确定性的套餐专项环境清单 |
| excluded_use | 独立交通、住宿或撮合清单，目的地汇总，行程建议、法律或商业结算评估 |
| required_metadata | 套餐与角色边界、团体汇总人数、约定和实际日期及行程、实际入住和供应商范围、运营结案、缺项、替代和参考基准 |
| required_quality_disclosure | 覆盖和排除、防止重复核算、测量与二手资料、不确定性、未解决活动或数量及交换身份缺口、共享资源因子及数据期间 |
| update_trigger | 组织者责任、套餐条款、实际参与或行程、所含供应商或技术、清单覆盖或分配发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-tour-operator | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=460)，第 460 页的 85961 和 85962，以及第 452 页的 85610 和 85620 | 套餐组合与销售渠道，以及独立导游及撮合服务的分类区别 |
| eu-package-travel-2015 | standard | [欧盟第 2015/2302 号指令，2015 年 11 月 25 日](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015L2302)，第 3(2)、3(8)、3(9)、7 及 13(1) 条 | 套餐组成、组织者和零售商角色、协议范围及责任的参考。核实实际协议条款。 |
| cjeu-fti-touristik-2023 | official_guidance | [欧盟法院 C-396/21 案，EU:C:2023:10，2023 年 1 月 12 日](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A62021CJ0396)，第 2 及 10–12 段 | 从具名组织者直接购买、约定往返航空客运与酒店、实际入住及缩短行程。缺少最终结算和供应商物理数量。 |
| cjeu-club-tour-2002 | official_guidance | [欧盟法院 C-400/00 案，EU:C:2002:272，2002 年 4 月 30 日](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62000CJ0400)，第 6–9 段 | 组织者和零售商历史实例、航空客运与住宿组合、所含餐饮及接送、实际抵达。供应商覆盖、全部组成服务的履约责任及结算须研究证据。 |
| ghgp-product-standard | standard | [《温室气体核算体系：产品生命周期核算与报告标准》](https://ghgprotocol.org/product-standard)，2011 年，第 6–9 章 | 参考基准、可归属边界、活动数据与质量及物理分配。提供方法原则，未提供旅游套餐默认值。 |
