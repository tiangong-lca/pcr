---
pcr_id: pcr.business-and-production-services.support-services.security-consulting-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 公共文化场馆实体安保需求的外部咨询服务

## 1. 范围与适用性

本 PCR 适用于美国公共文化场馆由外部顾问提供的一项可单独识别的实体安保需求咨询。服务始于咨询委托，在客户有记录地收讫并接受匹配的最终交付且该项工作结项时完成。纳入顾问实际作业及已核实的直接相关外购支持，仅计量提供该咨询实际消耗的环境资源。 [来源：`unsd-cpc3-physical-security-consulting` `gao-17-679-consulting`]

CPC 3.0 子类 85220 涵盖识别客户的安保需求并提供建议。本 PCR 限于公共文化场馆的外部咨询供给路线。排除组织调查、场馆内部服务、计算机和网络安全咨询、系统设计与工程、系统供给和运行、施工安装、保安和值守等保护作业。混合委托须可区分咨询委托、获接受交付及相关实物资源后方可应用本方法。 [来源：`unsd-cpc3-physical-security-consulting` `gao-17-679-consulting`]

美国政府问责局记录了一项历史个案，外部承包人实际为一座公共博物馆提供实体安保需求咨询，受领方确认使用了交付的建议。该记录支持服务实际供给及受领方使用。实际研究须另取得委托范围、匹配的交付接受和结项证据，以及实物资源记录。环境数据集只保留编码后的凭证引用。 [来源：`gao-17-679-consulting`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.security-consulting-services |
| classification_refs | CPC 3.0 85220，较窄范围 |
| covered_products | 美国公共文化场馆的一项独立或可单独划分的实体安保需求外部咨询，最终交付由客户收讫并接受 |
| excluded_products | 内部安保、调查、网络服务、系统工程及运行、施工安装、设备供给及保护作业 |
| representative_product | 一项最终交付已获客户接受且有相匹配结项的外部场馆咨询 |
| production_route | 建立咨询委托 → 提供已约定咨询 → 交付匹配的最终版本 → 核对客户收讫、接受及结项 |
| market_state | 受委托咨询已履行、交付并获接受 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成并交付一项美国公共文化场馆的外部实体安保需求咨询 |
| How much | 一个唯一编码的客户委托和最终交付所对应的一项已完成且获接受的咨询 |
| How well | 用不含交付内容的记录核对外部供应商、委托方、咨询范围、已履行工作、最终交付版本、客户接受和结项。 |
| How long or cycle | 自咨询委托至收讫、接受和结项，纳入范围内修正作业。按概化核算期报告。 |
| reference_flow_link | `accepted_consultation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个公共文化场馆经客户接受的外部实体安保需求咨询 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的咨询委托, 外部供应商及委托方角色, 概化场馆类型与报告地区, 可划分的咨询范围, 编码的交付版本, 收讫及接受状态, 服务结项及修正状态, 核算期间, 资源和供应商覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_consultation` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 依据 cp_consultation，对每项唯一咨询委托且可匹配最终交付收讫、接受及完成的服务计 1 Item(s)。副本、到访和修订不增加产出。 |
| `measure_aggregate_travel` | passenger_car_travel | 客运周转量 | pkm | 采用实际可归属的汇总客运周转量。由车辆里程换算时采用有据乘员数量，并仅保留呈报尺度上的客运周转量合计。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已确定的外部实体安保需求咨询委托，委托方和供给方角色明确 |
| starting_condition_role | foreground_start |
| product_classification_scope | 美国公共文化场馆已完成的外部实体安保需求咨询，至客户接受和核对完成 |
| recursive_input_rule | 将场馆与咨询委托作为起始条件。追踪顾问可归属的办公、差旅、已核实的外购支持、编制、交付及结项资源。 |
| upstream_dataset_requirement | 按作业范围、相容实物单位、概化地区及核算期间匹配实际用电、设备生产或处理、差旅、外购服务、耗材及废物处理。 |
| disclosure | 采用去标识化的环境元数据说明服务和供应商边界、版本及接受状态、概化核算期间、分配及实物数据缺口。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `include_performed_advice` | 纳入受委托咨询、编制及交付和必要修正及结项作业的资源消耗。有证据时纳入实际可归属差旅和直接相关外购支持。客户过程、咨询内容及系统和场馆运营均在清单之外。 | `gao-17-679-consulting` `ghgp-product-standard` |
| `separate_adjacent_supply` | 将咨询与落实、工程设计、安全系统采购、施工、持续保护作业、计算机安全咨询、无关的顾问合同及客户独立作业区分。落实咨询建议所避免的影响不归属于本服务。 | `unsd-cpc3-physical-security-consulting` `gao-17-679-consulting` `ghgp-product-standard` |
| `link_delivery_and_closeout` | 匹配项目、获授权咨询范围、实际作业、交付和收讫、接受及结项。将返工及修正关联原服务。取消、未完成或未解决的委托不产生合格产出。代表性资源池若纳入可比的已终止未成功委托作业，应保留单独核对的实际记录。 | `gao-17-679-consulting` `ghgp-product-standard` |

## 6. 过程清单结构

仅记录本服务的资源核算。区分实际可归属的办公消耗、终端设备生产、按运输方式汇总的差旅、外购支持及物料使用和处理。其他有实测证据的重大资源应分别建立交换。前景基本流须有单独记录的实物交换和环境介质。作业与差旅只保留用于分配的去标识汇总量。场馆身份、敏感地点及运营数据、咨询发现及过程、个人身份及客户自身运营均在环境模型之外。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| external_venue_consultation | 履行并交付受委托的场馆需求咨询 | required | 已实际履行外部咨询，最终交付获客户接受，范围内工作完成结项 | foreground_production | 每参考流 |

### 过程：履行并交付受委托的场馆需求咨询（`external_venue_consultation`）

#### 输入

##### 产品流

###### 可归属的办公用电（`consulting_electricity`）

纳入可归属该项咨询的办公和终端实测用电，核对电表及供应商覆盖的重叠。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流可归属的实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 可归属的笔记本电脑生产（`laptop_production`）

纳入实际用于本服务的办公终端生产份额。实际报废处理另行核算。

- 选定流：笔记本电脑生产
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_devices 取得每参考流可归属的笔记本电脑生产当量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_devices`
- 来源：`ghgp-product-standard`

###### 可归属的小客车差旅（`passenger_car_travel`）

实际完成且可归属的小客车商务差旅在有重大影响时纳入，仅使用运输方式及距离的汇总证据。

- 选定流：小客车客运服务
- 流属性/单位：客运周转量 / pkm
- 数量规则：由 cp_travel 取得每参考流可归属的小客车人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard`

###### 外购咨询支持（`outsourced_advisory_support`）

当供应商提供相容的实际服务小时及覆盖范围时，纳入可归属咨询委托的实际外购支持，与顾问自身资源分列。

- 选定流：受委托咨询的承包支持服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_suppliers 取得每参考流可归属且已经核实的对应外购支持服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ghgp-product-standard`

###### 可归属的办公用纸（`office_paper`）

纳入本咨询实际使用的办公用纸，区分实际用量和一般采购量。

- 选定流：办公用纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流可归属的已使用办公用纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已完成的场馆咨询（`accepted_consultation`）

匹配的最终交付获客户收讫、接受且委托结项后，每项唯一合格外部咨询委托计一次。

- 选定流：一个公共文化场馆经客户接受的外部实体安保需求咨询
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_consultation`
- 来源：`unsd-cpc3-physical-security-consulting` `gao-17-679-consulting`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

纳入有移交和处理证据的可归属单独收集办公废纸。其他实际废物单独追踪。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流可归属的办公废纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `subdivide_consulting_scope` | 优先将直接实测交换归属咨询范围。区分其他客户或场馆运营，以及供应商的其他合同、落实及单独提供的服务。对于剩余共用资源，在与交换有因果关系时采用有据的工时、设备利用量或面积乘时间进行分配。核对直接归属及分配总量。 | `ghgp-product-standard` |
| `deduplicate_support` | 仅纳入已核实可归属本委托的实际外购支持。核对供应商覆盖与顾问自身设备、用电、人员出行及其他采购的重叠。重叠资源只计一次。同一产出的收讫、修正及重复交付归于原服务。 | `gao-17-679-consulting` `ghgp-product-standard` |
| `align_resource_cohort` | 按已定义的咨询范围、报告期和供应商覆盖匹配产出计数与资源总体。合格修正作业及纳入范围的未成功结项作业各计一次。记录采购覆盖，费用或咨询结果不得用作实物数量的代理。 | `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_consultation | external_venue_consultation | accepted_consultation | 委托、交付收讫及服务结项元数据 | 编码委托及各方、外部提供商及受领方角色、编码的咨询范围、最终版本及收讫状态、接受、结项及修正状态 | 将获授权委托与实际咨询、客户收讫、接受及最终版本结项相匹配。保留受限凭证关联，环境记录仅载编码的状态及概化期间。 | Item(s) | 每项委托及结项状态变化 | 受委托工作和适用修正的核算期间 | 美国公共文化场馆类别及概化报告地区 | 每参考流 | 编码委托、交付及匹配的客户确认或同等接受及结项证据 |
| cp_electricity | external_venue_consultation | consulting_electricity | 实测用电及汇总办公作业 | 清单需要的地区和电压、期间、kWh、专用份额及相容的资源池驱动量 | 匹配用电实测和纳入作业。分配剩余资源池前核对设备、分表及供应商覆盖。 | kWh | 各读数或核算期 | 实际可归属咨询及结项作业 | 纳入办公及远程作业的概化地区 | 每参考流 | 电表记录、覆盖核对及实物归属 |
| cp_devices | external_venue_consultation | laptop_production | 设备使用及生产分配 | 设备类别、合格利用量及匹配的总利用量、生产边界、有据的寿命及处理覆盖 | 按有据的寿命内实际有效利用量分配设备生产，核对总分配及供应商重叠。 | Item(s) | 各资产和报告期间 | 纳入作业及有据的资产寿命 | 设备供应及作业概化地区 | 每参考流 | 设备及使用记录、有据的寿命和分配覆盖 |
| cp_travel | external_venue_consultation | passenger_car_travel | 已完成商务出行按运输方式汇总记录 | 按运输方式汇总的客运周转量，或足以确认换算的有据车辆里程和乘员汇总量，覆盖和期间 | 核实已完成可归属出行的合计，必要时换算客运周转量。与供应商覆盖的出行去重。只保留方式及距离汇总。 | pkm | 各核算期 | 实际完成且可归属的差旅 | 适合运输清单的概化地区 | 每参考流 | 汇总距离、换算依据和覆盖记录 |
| cp_suppliers | external_venue_consultation | outsourced_advisory_support | 外购支持活动及覆盖台账 | 编码供应商关联、实际可归属服务小时、适用时匹配的共用工作量，以及已覆盖的资源 | 匹配实际支持和外购范围。核实供应商使用的单位及其与顾问和其他外购工作的重叠。具有实质差异的服务采用各自相容的实物单位。 | h | 各供应商报告期 | 已覆盖服务及实际结项活动 | 顾问及供应商的概化地区 | 每参考流 | 采购范围、实际活动证据及不重叠覆盖核对 |
| cp_materials | external_venue_consultation | office_paper, office_paper_waste | 耗材使用及废物移交记录 | 纸张品种及使用质量、废物质量和处理记录 | 记录实际使用和单独移交质量。采用实测或已核实的单位质量并核对处理覆盖。 | kg | 各领用及移交核算期 | 实际使用及处理期间 | 供应、作业及处理的概化地区 | 每参考流 | 使用记录、质量依据和移交或处理记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_unique_accepted_consultations` | accepted_consultation | 匹配的最终交付获收讫、接受且结项后，对每个唯一外部咨询委托计一件。未解决、取消或未接受的委托计零。将修订交付归入同一委托核对。 | cp_consultation | 合格咨询计数，单位 Item(s) | `gao-17-679-consulting` |
| `assign_physical_use` | consulting_electricity, laptop_production, passenger_car_travel, outsourced_advisory_support, office_paper, office_paper_waste | 将可直接归属的数量与剩余资源池分配量相加。用有据可归属驱动量除以匹配且为正的驱动量总值，再乘以剩余资源池数量得到分配量。设备生产按合格利用量占有据寿命内总利用量的比例分配。客运周转量汇总各方式实际人公里，或先用车辆公里乘以匹配的乘员数再汇总。 | cp_electricity, cp_devices, cp_travel, cp_suppliers, cp_materials | 各按自身单位计量的可归属数量 | `ghgp-product-standard` |
| `normalize_per_consultation` | 所有清单行 | 将可归属交换总量除以相同资源与服务总体内为正的合格咨询数量。一次获接受且可直接追溯的服务采用其实际可归属总量。汇总前核实资源池归属、同期覆盖及关联的后续修正工作。 | cp_consultation、可归属交换总量 | 以各自单位计量的每参考流交换 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_matched_acceptance` | accepted_consultation | 核实外部供给关系、可区分咨询范围、实际履行、匹配最终交付及有记录的客户接受与完成。无需查阅咨询内容即可核验范围及状态证据。 | cp_consultation 及匹配的不含咨询内容的凭证 |
| `quality_physical_coverage` | 所有清单行 | 匹配实物单位、相关覆盖、时段及概化地区。区分有据未使用与资源不可取得或未计量。核实汇总差旅换算及供应商覆盖。披露重大数据缺口和分配敏感性。 | cp_electricity、cp_devices、cp_travel、cp_suppliers 及 cp_materials |
| `quality_minimal_disclosure` | 所有清单行 | 保留编码追溯、活动汇总及适当核算期。省略个人细节、精确场馆信息、咨询内容、操作技术、路线及到访时间。 | 编码证据登记及公开模型字段核查 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_advisory_boundary` | 核实为美国一座公共文化场馆受委托的可识别外部实体安保需求咨询。核查与技术设计、施工、设备供应、运营服务及计算机安全咨询的划分。 | `unsd-cpc3-physical-security-consulting` `gao-17-679-consulting` |
| `validate_reference_output` | 核实 1 Item(s) 所对应的唯一已接受咨询，核对授权范围、履行、最终交付、收讫、接受及结项。无需获取咨询内容即可核验结项及版本沿革。 | `gao-17-679-consulting` |
| `validate_inventory` | 要求匹配的正分母、可归属实物交换、有据汇总活动及不重叠的供应商覆盖。核实未使用、缺失数据和前后期作业的区分。检查公开清单字段符合最少披露。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项公共文化场馆实体安保需求外部咨询经客户接受并结项后的环境背景服务 |
| downstream_use | 用于委托范围、作业覆盖及运营地区可比的同类服务的环境资源投入。 |
| allowed_use | 确已提供且有匹配收讫、接受、结项及资源记录的外部咨询 |
| excluded_use | 咨询建议或安保程序、工程及施工、运营或值守服务、场馆或资产组合足迹及假设减排 |
| required_metadata | 编码范围及外部角色、版本和接受状态、结项及修正状态、概化期间及地区、实物覆盖与供应商边界 |
| required_quality_disclosure | 服务范围、汇总及分配、实际覆盖、重叠控制、数据缺口及敏感性，限于公开环境字段 |
| update_trigger | 咨询范围、交付或接受机制、工作地区、资源驱动量或供应商边界发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-physical-security-consulting | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 447–448 页，子类 85220、85230、85250 及对 83131 的交叉引用。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=447 | 识别需求并提供建议，与系统服务、值守及计算机安全咨询区分。 |
| gao-17-679-consulting | literature | 美国政府问责局，GAO-17-679，2017 年 7 月，印刷第 13 页，PDF 第 17 页，有关承包履行及客户使用的段落。 https://www.gao.gov/assets/690/687039.pdf#page=17 | 历史外部咨询实际供给与已报告的客户使用。研究需另取得匹配委托、接受、结项及实物资源记录。无个案用量。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 分析单位、系统边界、清单质量与实物归属。无历史或研究专属数量。 |
