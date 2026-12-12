---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-regulatory-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 受托开展的证券交易所会员常规监管检查

## 1. 范围与适用性

本 PCR 适用于独立监管服务供应方代表获授权的美国证券交易所完成的一项会员常规监管检查。交易所委托特定工作范围、保留监管责任，并依同一协议接收及验收已完成的检查成果。服务涵盖供应方的可归属工作及交易所必要的交接和验收。验收后的实质性工作归入各自有据的范围。[来源：`unsd-cpc3-market-regulation` `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026`]

本服务范围小于 CPC 3.0 子类 71552，该子类涵盖对金融市场及市场参与者的监管和监测。排除交易所运营（71551）、交易、清算、结算、独立数据服务、对监管方的审计、另行委托的调查、处罚和其他执法或整改，以及法律、金融或投资咨询。即使机构或资源相同，也应拆分组合服务范围。受检会员的交易及日常合规活动在检查服务边界之外。[来源：`unsd-cpc3-market-regulation` `nyse-regulatory-responsibility-2026` `nyse-euronext-fy2010`]

FINRA 的 SD-2440 记录了代表纽约证券交易所完成的一项常规检查，并载明检查成果。该通知另述的检查不增加已记载的纽约证券交易所授权范围内产出。美国证券交易委员会公布的纽约证券交易所申报文件确认存在监管服务协议且交易所保留责任。NYSE Euronext 的 2010 财年申报文件另行记录了更广的历史监管业务中的外包履行和费用。这些资料支持服务关系及一项实际完成的检查。建模时以彼此匹配的供应方和交易所记录核对成果交付及验收，并获取所研究检查的实际资源计量。[来源：`finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` `nyse-euronext-fy2010`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-regulatory-services |
| classification_refs | CPC 3.0 71552，较窄 |
| covered_products | 获授权的美国证券交易所委托独立供应方开展的一项会员常规检查，以交易所验收成果为完成条件 |
| excluded_products | 市场运营、交易执行、清算、结算、独立数据供应、对监管方的审计、另行调查、执法、处罚、整改和法律或金融咨询 |
| representative_product | 已完成的一项受托会员常规检查，验收成果对应同一检查、委托及交易所 |
| production_route | 核实获授权的委托范围 → 履行检查 → 编制并移交完成成果 → 核对交易所验收 |
| market_state | 依据特定委托交付且已获验收的外包常规检查，交易所保留监管责任 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向委托证券交易所交付已完成的常规监管检查成果 |
| How much | 一个明确委托范围内已完成的一项检查及一个获验收的最终成果版本 |
| How well | 核对授权、独立供应方与交易所、合格工作、成果以及交易所收件和验收证据。验收指交易所确认有据委托范围内的服务已完成。 |
| How long or cycle | 从供应方获授权开始至有据的移交和验收，包括为验收所必需且纳入范围的修订及行政结项 |
| reference_flow_link | `accepted_examination` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一项已完成且成果获验收的受托交易所会员常规检查 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的交易所及供应方标识, 授权和委托范围, 编码的检查标识, 研究期间及粗粒度工作方式, 有据的成果版本及其承接, 收件和验收证据, 可归属的各方及供应商覆盖, 单列范围的后续工作 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_exam_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 依据 cp_completion，对每项独立常规检查，在其完成成果由委托交易所按有据委托验收时计为 1 Item(s)。修订或复本归为同一项检查。 |
| `measure_passenger_distance` | passenger_car, passenger_rail | 旅客周转距离 | pkm | 按交通方式加总各纳入旅客有据的实际完成距离。转换至车辆里程交换时采用核实的乘员数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 经核实的监管服务委托及特定会员常规检查的授权范围 |
| starting_condition_role | foreground_start |
| product_classification_scope | 按获授权的美国证券交易所明确委托执行的外包交易所会员常规检查 |
| recursive_input_rule | 将既有市场及会员记录作为起始信息。仅纳入本期可归属的供应方、交易所及必需支持工作。实际外包资源通过匹配的供应商清单或其覆盖的分项计量一次。 |
| upstream_dataset_requirement | 将能源、硬件、托管服务、外购支持、耗材、运输及处理匹配至有据资源单位、覆盖范围、期间、地理和技术。 |
| disclosure | 声明委托范围及已验收成果追溯、角色、工作方式、汇总活动及资源覆盖、遗漏流、分配、组合服务分项及单列的后续工作。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `bound_delegated_work` | 纳入委托行政工作、供应方完成的工作、成果编制及交付，以及交易所直接可归属的验收工作。供应商或会员的实测支持仅在为同一委托所必需且可从日常运营分离时纳入。排除常规市场或会员业务及无关监督。 | `unsd-cpc3-market-regulation` `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` `ghgp-product-standard` |
| `bound_result_and_followthrough` | 将成果移交和验收与同一检查及委托相核实。纳入必要修订与交付结项，衍生版本关联同一产出。验收后活动单独追溯。排除后续调查、实质整改、纪律措施及单独监管。 | `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` |
| `retain_unaccepted_work` | 单独标记未验收、未完成或撤回的检查，获验收产出均为零。代表性样本组纳入已结项的可比未成功工作，在匹配的资源池中各计一次。组外委托另行保留并核对其共用资源份额。 | `ghgp-product-standard` |

## 6. 过程清单结构

采用编码标识及汇总资源记录，按角色追溯服务管理、已完成工作、成果交付及验收。每项重大实物或服务交换各设一个原子行。对实际发生的办公公用工程、设备、托管或外购支持、耗材、其他重大出行及适用的终寿处理分别增列。仅记录有据的实际排放，并识别其受纳环境。收费、罚款、交易金额和报销作为商务或背景数据，排除在实物清单及分配驱动量之外。报告粗粒度地理和汇总工作量，省略检查内容、方法、可识别参与者详情及运行排期。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| delegated_member_exam | 履行并交付受托会员检查 | required | 合格常规范围，独立供应方，且交易所成果获验收 | foreground_production | 每参考流 |

### 过程：履行并交付受托会员检查（`delegated_member_exam`）

#### 输入

##### 产品流

###### 外购办公电力（`office_electricity`）

分配可归属电量前核对专用计量、有关办公室或远程作业，以及共用电表和供应商覆盖。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流应归属的计量电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 笔记本电脑生产份额（`laptop_production`）

若有重大影响，按有据使用量分配经核实的设备生产份额，运行电力归入匹配的电力或供应商边界。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_devices 取得每参考流应归属的设备生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_devices`
- 来源：`ghgp-product-standard`

###### 托管计算服务（`hosted_computing`）

托管计算服务实际使用、影响重大且经核实的供应商清单定义了匹配的计算服务小时时纳入。记录其基础设施和电力覆盖，按对应单位分开记录其他外购支持。

- 选定流：托管计算服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_suppliers 取得每参考流应归属且经核实的计算服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_suppliers`
- 来源：`ghgp-product-standard`

###### 实际消耗的办公纸张（`office_paper`）

纳入范围内检查实际消耗且有计量的办公纸张。

- 选定流：办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的纸张消耗量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

###### 小客车客运（`passenger_car`）

仅纳入有重大影响且可归属于经核实委托的已完成行程，配有适当车型及乘员证据。

- 选定流：小客车客运服务
- 流属性/单位：旅客周转距离 / pkm
- 数量规则：由 cp_travel 取得每参考流应归属的小客车人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard`

###### 铁路客运（`passenger_rail`）

仅纳入有重大影响且可归属于经核实委托的已完成行程，配有适当铁路服务和牵引方式证据。

- 选定流：铁路客运服务
- 流属性/单位：旅客周转距离 / pkm
- 数量规则：由 cp_travel 取得每参考流应归属的铁路人公里。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已验收的受托检查（`accepted_examination`）

将已完成范围及成果版本与该项检查及委托交易所相核对。已验收成果仅计一次。

- 选定流：一项已完成且成果获验收的受托交易所会员常规检查
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completion`
- 来源：`unsd-cpc3-market-regulation` `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

办公废纸可归属于委托且单独移交至有据处理时记录。其他实际废物流分别计量。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的办公废纸量。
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
| `allocate_shared_work` | 优先归属直接采购及实测工作。划分检查、市场运营和其他监管委托。按与资源匹配的设备实测用量、场所占用时间或工作量分配剩余资源池。保留同一期间完整的资源池总量，并检验重大的分配选择。 | `nyse-euronext-fy2010` `ghgp-product-standard` |
| `reconcile_supplier_boundaries` | 将交易所、服务供应方和外包方的覆盖追溯至同一检查和活动。供应商清单、内部计量、发票及报销之间匹配的实体交换只计一次。货币流另行记录。 | `nyse-regulatory-responsibility-2026` `ghgp-product-standard` |
| `deduplicate_examination_outputs` | 将草稿、修订或衍生成果版本、重复交付及回执关联同一检查与委托范围。这些记录不增加共产品。单独委托且另行验收的合格检查须有独立的委托和资源证据。 | `finra-routine-exam-sd2440` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | delegated_member_exam | accepted_examination | 委托、交付及验收记录 | 编码的当事方和检查标识、授权与委托范围索引、完成状态、成果版本与承接、移交及交易所验收证据、粗粒度研究区间 | 将供应方完成成果与交易所委托及同版本验收相核对。不同委托和未验收工作分别保留可追溯性。 | Item(s) | 各项检查及版本变动 | 自服务授权至验收结项 | 委托交易所及供应方的服务接口 | 每参考流 | 授权记录、供应方完成信息、已移交版本及交易所确认 |
| cp_electricity | delegated_member_exam | office_electricity | 计量表及使用记录 | 供电地区、电压、kWh、计量表层级、计量期、覆盖作业用途、相匹配的资源池和驱动量 | 归属专用负荷并去除下级计量表和供应商重叠。按匹配的驱动量分配剩余实测电力。 | kWh | 各纳入计量期间 | 纳入的办公室或远程作业期间 | 纳入的供应方和交易所作业地区 | 每参考流 | 带日期的读数、驱动量及供应商证据、核对后的能源合计 |
| cp_devices | delegated_member_exam | laptop_production | 设备登记和使用记录 | 设备类型、匹配的生产边界、个案使用量及寿命或期间总用量、寿命依据及供应商覆盖 | 将生产清单匹配至实际设备。按有据使用量分配，并核对以往及供应商份额。 | Item(s) | 各设备及有据期间 | 纳入的使用范围及有据寿命依据 | 可归属作业地区及设备来源 | 每参考流 | 资产记录、使用量、寿命或同期依据及分项覆盖 |
| cp_suppliers | delegated_member_exam | hosted_computing | 外购支持及使用记录 | 服务类别、单位及范围、经核实的可归属及总小时、基础设施、电力、网络及地理覆盖 | 核实托管计算的供应商服务小时定义及实际计量。其他适用支持按自身单位记录，并将已覆盖资源与现场及其他供应商清单核对。 | h | 各供应商期间 | 纳入的供应服务履行期 | 相关供应商运营地区 | 每参考流 | 供应商单位和系统边界、有据资源用量及重叠核对 |
| cp_materials | delegated_member_exam | office_paper, office_paper_waste | 耗材及废物转移记录 | 纸张品种和质量、领用量及归属份额、单独收集的纸张及接收处理途径 | 将使用及领用与委托对应。采用实测质量或核实的采购单位质量，将废物与处理匹配。 | kg | 各领用或废物移交 | 实际使用及归属处理 | 可归属的作业及处理地区 | 每参考流 | 用纸记录、称量凭据、移交与处理记录 |
| cp_travel | delegated_member_exam | passenger_car, passenger_rail | 行程及报销记录 | 编码的行程标识、活动标签、完成状态、方式、距离、适用时的乘员数及粗粒度地区 | 将已完成行程与检查匹配，并核对供应方、交易所及计费记录去重。排除常规通勤和无关行程。 | pkm | 各已完成的合格行程 | 纳入的工作出行期间 | 出行地区及匹配的交通方式清单 | 每参考流 | 实测或有来源的距离、方式、完成状态及适用时的乘员证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_matched_examinations` | accepted_examination | 对已完成的合格独立检查，在有据委托下由交易所验收同一交付成果时计一次。按编码的交易所、委托和检查核对版本并去重。 | cp_completion | 获验收检查的数量，单位 Item(s) | `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` |
| `attribute_physical_inputs` | office_electricity, laptop_production, hosted_computing, office_paper, office_paper_waste | 汇总直接实测交换和各剩余资源池按可归属驱动量份额计算的分配量。匹配分配边界、分子单位和服务期间。按有据总使用量分配设备生产，将废物匹配到实际物流及处理途径。 | cp_electricity、cp_devices、cp_suppliers、cp_materials | 按自身单位计量的可归属资源及废物 | `ghgp-product-standard` |
| `attribute_travel` | passenger_car, passenger_rail | 按核实的交通方式加总每位纳入旅客已完成的行程段距离。核对共用行程及相匹配的乘员数转换。 | cp_travel | 按交通方式的可归属人公里 | `ghgp-product-standard` |
| `normalize_resources` | 所有清单行 | 以同一委托或范围及结项状态可比的有据样本组内正的已验收检查数为分母，归一化可归属数量。按样本组计算时，分子包括可归属且已结项的未成功或未获验收工作，与已验收作业各计一次。 | cp_completion、可归属交换量 | 按交换自身单位计量的每参考流数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_delegation_and_acceptance` | accepted_examination | 核实交易所保留的角色、合格委托边界、供应方履行及匹配的成果和验收。仅有完成摘要、共用协议或付款不足以证明成果验收。 | cp_completion 及可追溯的交易所验收 |
| `quality_inventory` | 所有清单行 | 要求实物数量有实测或合理分配依据，并核实供应商覆盖。记录数据可得性、代表规模及工作方式、余额及排除量、重大缺口及分配敏感性。 | cp_electricity、cp_devices、cp_suppliers、cp_materials、cp_travel 及核对后的资源池 |
| `quality_aggregation` | 所有清单行 | 保留编码的证据关联及非识别性汇总清单。历史文件用于说明服务边界，活动量及交换数量应采用与研究相匹配的记录。 | 假名化台账以及各实测资源与研究范围的有据关联 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_delegated_scope` | 核实获授权的交易所、有据委托边界和独立供应方。将合格的常规检查与运营、交易、审计、独立数据、调查、制裁、咨询和后续结果分开。 | `unsd-cpc3-market-regulation` `nyse-regulatory-responsibility-2026` `nyse-euronext-fy2010` |
| `validate_reference` | 对委托范围、完成、已接收成果版本和交易所验收均匹配的每项合格检查核实 1 Item(s)。排除重复版本及其他或未厘清委托下的检查。单独追溯后续活动。 | `finra-routine-exam-sd2440` `nyse-regulatory-responsibility-2026` |
| `validate_resource_balance` | 核查重大投入、废物和服务的证据及匹配的单位。核实分母为正、分配池完整且覆盖无重复。报告重大缺失数据，在缺口解决后方可确认完整性。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 获授权的美国证券交易所采购的受托常规监管检查 |
| downstream_use | 用于委托范围、工作方式、资源边界、地域及交易所与供应方关系均可比的服务投入 |
| allowed_use | 一项有据完成并获验收的受托会员常规检查，或可比的已结项样本组 |
| excluded_use | 市场运营、交易、对监管方的审计、另行执法和后续工作、一般监管行业平均值及价格推算数据 |
| required_metadata | 编码的各方及检查、授权委托、范围、成果承接及验收、汇总研究期及粗粒度地理、工作方式、纳入的资源及供应商 |
| required_quality_disclosure | 范围及验收依据、排除的市场活动、遗漏及未完成的计量、共用资源池、支持活动分配及驱动量选择的敏感性 |
| update_trigger | 委托范围、验收、工作方式、供应商、地区、资源技术或处理边界发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-market-regulation | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，印刷页 391，子类 71551 及 71552。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391 | 金融市场及其参与者的监管与监测，并区分金融市场运营。 |
| finra-routine-exam-sd2440 | literature | 美国金融业监管局，2025 年 3 月 24 日 SD-2440 通知，第 3–4 页，Recent Examinations 与 A. FINRA Routine Examinations。 https://www.finra.org/sites/default/files/2025-04/SD-2440-Intesa-03-24-2025.pdf#page=3 | 实际完成的一项受纽约证券交易所委托的常规检查及有据成果，并单列另一项检查。公开记录缺少交易所的确切验收、交付日期及实物数量。 |
| nyse-regulatory-responsibility-2026 | official_guidance | 美国证券交易委员会发布文件 34-104887，SR-NYSE-2026-11，2026 年 2 月 25 日，第 5 页脚注 8，纽约证券交易所说明。 https://www.sec.gov/files/rules/sro/nyse/2026/34-104887.pdf#page=5 | 按监管服务协议开展的会员检查及交易所保留的监管责任。未提供研究个案范围、确切移交或实物数量。 |
| nyse-euronext-fy2010 | literature | NYSE Euronext，截至 2010 年 12 月 31 日的年度 Form 10-K，第一部分第 1 项 NYSE Regulation 及第二部分第 7 项 Professional Services，第 55 页。 https://www.sec.gov/Archives/edgar/data/1368007/000095012311019827/y86275e10vk.htm | 历史外包监管业务及更广的付费服务背景，独立于所述 2024 年检查。未提供该项检查的具体费用或资源数据。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、边界、实物证据、数据质量和分配。无具体检查的实物数量。 |
