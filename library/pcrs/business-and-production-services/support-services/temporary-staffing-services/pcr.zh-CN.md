---
pcr_id: pcr.business-and-production-services.support-services.temporary-staffing-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 客户工作场所的临时应付账款文职人员配置

## 1. 范围与适用性

本 PCR 适用于一员工小时在美国客户工作场所实际提供并由客户核准的临时应付账款文职配置。独立用工机构雇用被派人员并支付工资，承担其雇主义务。客户提出有据的临时岗位空缺或补位需求，在其场所直接监督日常文职工作并核准实际工时。交付服务以临时配置实际工时计量。[来源：`unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` `everett-officeteam-2017`]

CPC 3.0 子类 85122 涵盖机构雇用人员并由客户直接监督的临时配置，本范围较窄。排除 85121 的个人承包人员配置、85123 的长期人员配置或代发工资服务、85124 的以转正为目的的临时配置、85125 的专业雇主组织或共同雇用安排、内部雇用、永久录用或转正，以及外包交付的会计专业成果。排除获授权的临时应付账款文职委托以外的工作，包括同场所的其他财务角色及无关任务。[来源：`unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024`]

帕洛斯韦尔德斯庄园市 2024 年 2 月备忘录记载，Robert Half Talent Solutions 在人员空缺后实际提供了应付账款文员。备忘录区分机构的工资义务与开票安排，并单列不同的临时主管角色及其转正。费用表中的年份标记与财年时序不一致。后续市方台账分别记录同一供应方的有偿应付账款支持，能够证明不同的已付款服务记录。同一员工、合同、连续期间和获批准工时须另有证据。埃弗里特市另一项 OfficeTeam 委托函说明客户核实并核准实际工时，以及机构先行发放工资。实际工时及范围须查验所研究委托的记录。[来源：`pve-finance-memo-feb2024` `pve-ap-payment-oct2024` `pve-ap-payment-jan2025` `everett-officeteam-2017`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.temporary-staffing-services |
| classification_refs | CPC 3.0 85122，较窄 |
| covered_products | 由用工机构雇主提供、在客户直接管理下实际到场履行的美国临时应付账款文职劳动 |
| excluded_products | 个人承包人员配置、长期代发工资与共同雇用、内部或永久雇用、外包应付账款成果、管理岗位，以及未工作或未核准的时间 |
| representative_product | 由客户直接监督且已核准的一小时实际临时应付账款文职工作 |
| production_route | 核实客户临时需要及机构雇用 → 提供现场文职工作 → 核对实际工时及客户核准 |
| market_state | 已实际提供并按明确客户临时委托获核准的外部人员配置服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由机构雇用并支付工资的临时员工，在客户监督下提供应付账款文职时间 |
| How much | 一个在获授权客户场所实际完成并获核准的合格员工小时，以一个服务单位表示 |
| How well | 核实机构雇主及工资记录、获授权的临时职责及工作场所、客户直接监督、实际合格经过时间，以及关联同一工时记录的客户核准。 |
| How long or cycle | 有据研究期内，一个员工的 3,600 秒合格实作时间。可在工作履行后声明的结项截点核对实际工作、客户核准及合格更正。 |
| reference_flow_link | `accepted_staffing_hour` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一员工小时的客户核准现场临时应付账款文职配置服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的客户及机构雇主, 编码的临时委托及员工, 临时补位需求及应付账款职责, 获授权场所及研究期间, 实际时间及排除时间, 客户核准及更正, 正常或加班状态, 归属资源及供应商覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_accepted_elapsed_time` | 参考产品 | 员工实际经过的工作时间 | s 和 h | 依据 cp_time 核对实际经过时间与客户核准。一小时为 60 分钟或 3,600 秒。归一化前合计期间核准的不足一小时工时，并保留其精度。每秒经核准的合规正常和加班时间均计一秒。 |
| `separate_time_from_payment` | accepted_staffing_hour | 员工实际经过的工作时间 | h | 分开记录实测时间、核准时间、计划时间、工资金额及开票数量。排除工资或服务费替代及加班倍数等薪酬加权。在同一工时记录保留更正时间及原因。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已核准的临时应付账款补位需求，明确客户场所及获授权的机构委托 |
| starting_condition_role | foreground_start |
| product_classification_scope | 独立机构雇主为覆盖有限期应付账款需求所供应、由客户监督的现场临时文职劳动 |
| recursive_input_rule | 将客户既有的应付账款作业作为起始条件。纳入配置直接所需的机构工作和所派劳动力实际使用的客户场所资源份额。每项供应商覆盖核对一次。 |
| upstream_dataset_requirement | 将实际办公电力、使用设备、外购服务、耗材及处理匹配实测单位、供货地区、期间及供应方边界。 |
| disclosure | 声明各方角色、临时范围、核准工时和更正、办公方式和地区、机构或客户的增量作业、供应商和资源覆盖及未解决的数值。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `bound_staffing_service` | 纳入机构委托安排及支持、已实际开展且由客户管理的应付账款文职工作，以及有据工时核实和更正。纳入供应方和客户范围内实际为已供应工时服务的适用资源。排除仅客户作业、对供应商付款、下层采购本身、无关招聘以及转正后的雇用。 | `unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` `everett-officeteam-2017` `ghgp-product-standard` |
| `reconcile_worked_time` | 通过编码工时记录及客户核准版本匹配实际职责、员工与委托。已取消、未工作、空闲待命、休假、未工作的休息及无关职责时段即使有报酬，也排除在产出之外。驳回或未核实时段保持待定或排除状态，更正仅计一次。 | `pve-finance-memo-feb2024` `everett-officeteam-2017` `bipm-si-time` |
| `retain_related_resource_use` | 分别记录准备、未核准工作及取消委托的重大资源。单一委托研究仅纳入为计量委托服务的工作。代表性已结项样本组中可比的未成功工作在相应资源池各计一次。 | `ghgp-product-standard` |

## 6. 过程清单结构

按委托及资源记录供应方和客户实际作业。纳入实测场所及支持用电、使用设备、外购工时记录或相关服务以及实际耗材和处理。有重大影响的其他实际设施、设备、支持、运输或废物，分别增列原子交换行。日常通勤排除在声明服务外。工资、加班溢价、服务费、转正费、报销及应付账款交易额单独列为货币流。发布时用编码标识及粗粒度地区追溯工作、资源和供应商。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| temporary_ap_staffing | 提供并核对临时应付账款文职配置时间 | required | 员工受雇于机构并由客户直接监督，现场实际工时已获核准 | foreground_production | 每参考流 |

### 过程：提供并核对临时应付账款文职配置时间（`temporary_ap_staffing`）

#### 输入

##### 产品流

###### 可归属的工作场所用电（`work_electricity`）

纳入专用计量的作业用电及实际共用负荷的归属部分。核对机构、客户及供应商已覆盖的用电。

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

###### 台式计算机生产份额（`workstation_production`）

台式计算机实际使用且有重大影响时纳入。其他实际设备分别记录，运行归入电力或匹配的供应商覆盖。

- 选定流：台式计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_assets 取得每参考流应归属的台式机生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard`

###### 托管工时记录服务（`hosted_timesheet`）

若外部工时记录服务实际使用且有重大影响，并且供应商为实测工作量定义了有据服务小时，则按该单位纳入。追溯包含的基础设施、电力及网络，其他外购支持另行记录。

- 选定流：托管工时记录服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_supplier 取得每参考流应归属的已核实供应商服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`ghgp-product-standard`

###### 实际使用的办公打印纸（`office_paper`）

纳入委托或直接相关配置支持实际消耗的可归属打印纸。

- 选定流：办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的纸张消耗质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已核准的人员配置工时（`accepted_staffing_hour`）

采用范围内实际经过时间，与机构雇主和客户核准相核对。1 Item(s) 表示一个服务单位，严格对应 3,600 秒经核准的员工实际工作时间。按核实秒数的合计保留不足一个单位的份额。原生计数属性和单位组用于表示服务单位。该服务的原生交换及可直接计量工作时间的属性和单位组仍须核实。

- 选定流：一员工小时的客户核准现场临时应付账款文职配置服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_time`
- 来源：`unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` `everett-officeteam-2017` `bipm-si-time`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

记录实际归属作业、单独移交至有据处理的废纸。其他废物和设备终寿处理有重大影响时另行计量。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的办公废纸质量。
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
| `allocate_provider_and_client` | 分配前细分机构支持及在客户处实际供应的劳动。直接归属专用能源、设备、耗材及外购支持。采用实测设备活动、可比的空间占用时间或匹配服务工作量分配剩余共用负荷。同期分母覆盖各使用方，并核对余额。 | `ghgp-product-standard` |
| `deduplicate_support_and_time` | 核对客户、机构及供应商记录，使同一设备运行、托管分项或资源交换只计一次。有证据时拆分并行的不同任务。已核准时间的分母排除重叠、替换副本及已失效工时。 | `everett-officeteam-2017` `ghgp-product-standard` |
| `separate_financial_records` | 工资、加班溢价、发票调整及转正作为商务记录。按实测驱动量分配实物交换，以实际时长核对正常和加班工作。单列财务明细和客户付款均不形成配置服务共产品。 | `pve-finance-memo-feb2024` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_time | temporary_ap_staffing | accepted_staffing_hour | 委托、实际工时及核准记录 | 编码的机构、客户及员工，委托及职责，带日期的实际区间或实作时长及源单位，非工作时段、授权、核准及更正承接、加班标记及单列薪酬凭据 | 将机构雇用及薪酬、获授权委托、实际经过工时和客户核准的同一记录相匹配。换算为秒前处理扣除、更正、界外职责及重叠。 | s | 每段作业及核准或更正 | 实际临时委托及已核对的客户核准周期 | 经核实的客户工作场所，按地区报告 | 每参考流 | 雇主和工资核对、工时记录、客户核实及匹配的最终核准 |
| cp_electricity | temporary_ap_staffing | work_electricity | 计量表及作业时间记录 | 供电、地区及电压、kWh、计量表及区间、直接负荷及匹配的共用驱动量总值 | 匹配计量与相关实测活动。扣除下级电表及供应商已涵盖部分，再按相应的实物作业驱动量分配各余额。 | kWh | 各电表及作业期间 | 实际归属的场所及机构支持 | 客户及机构地区 | 每参考流 | 实际计量、工作量、重叠及总量核对 |
| cp_assets | temporary_ap_staffing | workstation_production | 设备、生产及使用记录 | 型号或设备类型、匹配的寿命及生产范围、实际使用及资源池总量、供应商重叠 | 匹配实际设备和供应商清单。按有据用量分配设备，并核对其余使用。 | Item(s) | 各设备及期间 | 相关使用区间和生命周期依据 | 设备使用及供货地区 | 每参考流 | 资产台账、实测使用及有据寿命 |
| cp_supplier | temporary_ap_staffing | hosted_timesheet | 供应商交付范围及使用情况 | 已核实的服务类别与小时单位、实际及总工作量、时间、电力、网络和设备覆盖 | 将实测用量匹配至供应商单位及已包含资源。其他支持按自身单位记录，并核查重叠。 | h | 各纳入的供应商期间 | 实际人员配置及工时核对使用 | 纳入供应商地区 | 每参考流 | 已核实的实际服务小时及供应商边界 |
| cp_materials | temporary_ap_staffing | office_paper, office_paper_waste | 耗用及处理记录 | 品种、领用数量、实测质量、使用范围及有据处理途径 | 将使用匹配委托或支持作业。采用实测或有据的单位质量，并核对分开收集的废物及处理。 | kg | 各领用及废物移交 | 实际使用及关联处理 | 纳入的工作及接收处理地区 | 每参考流 | 用量、质量及处理证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `sum_accepted_hours` | accepted_staffing_hour | 按有据的单位换算关系将实际经过时间换算为秒，加总合格且已核准的非重叠秒数。合计除以 3,600，得到员工工作小时及对应的可为小数的服务单位数量。已确认更正在原区间仅应用一次。驳回、取消、争议或未核实的时间排除出分母。正常和加班秒数采用相同实际经过时间口径。 | cp_time | 已核准员工小时及对应的服务单位，保留小数 | `everett-officeteam-2017` `bipm-si-time` |
| `attribute_workplace_resources` | work_electricity, workstation_production, hosted_timesheet, office_paper, office_paper_waste | 将已核实直接量与各匹配共用量乘以本委托因果驱动量占同池正总量的份额所得分配量相加。匹配付款方和供应商覆盖，同一资源仅核算一次。 | cp_electricity、cp_assets、cp_supplier、cp_materials | 各交换单位下的归属数量 | `ghgp-product-standard` |
| `normalize_by_accepted_work_time` | 所有清单行 | 将范围匹配且已归属的各交换量除以该范围内按已核准经过时间计算且为正的服务单位数量。对齐计算期间和覆盖，并保留各交换的分子单位。已核准工时为零时单列已发生资源。 | cp_time、可归属交换量 | 每参考流的交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_accepted_work` | accepted_staffing_hour | 核实独立机构雇用和客户监督、临时应付账款角色、实际履行及客户核准的经过时间。分开核对工资和开票。仅有公开付款、计划或委托函不足以证明具体核准工时。 | cp_time、机构和客户委托及工时记录 |
| `quality_measured_inputs` | 所有清单行 | 要求实际资源数据或有据因果分配。披露不可得的计量、有据排除项及范围差异。避免重复计量并检验重要驱动量的敏感性。 | cp_electricity、cp_assets、cp_supplier、cp_materials 及匹配资源池 |
| `quality_coded_evidence` | 所有清单行 | 原始证据关联由授权保管人留存。报告假名化委托及核准工时合计，省略个人身份、工资金额、安全详情及应付账款内容。 | 受控关联及汇总清单 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_temporary_scope` | 核实机构雇用并发放工资，客户在其工作场所直接监督临时应付账款文职工作。排除长期代发工资、外包会计交付、个人承包、共同雇用、内部及永久岗位。 | `unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` |
| `validate_hours` | 核实 1 Item(s) 对应 3,600 秒范围内获核准的员工实际工作时间。将合格秒数除以 3,600 重算报告期服务单位数，保留小数。核对重叠、更正承接及未工作时间。工资或开票倍数排除在产出之外。 | `everett-officeteam-2017` `bipm-si-time` |
| `validate_quantities` | 核实实际重大交换、兼容单位、正分母及匹配的资源覆盖。确认完整性前披露缺失的重大清单、未知供应商边界及未分配资源池。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 由机构供应且客户核准、按实际员工小时计量的现场临时应付账款文职工作 |
| downstream_use | 雇主及客户角色、场所及资源范围相同的可比临时文职服务投入 |
| allowed_use | 实际约定的临时应付账款委托工时，匹配获核准实际工作时间及已归属投入 |
| excluded_use | 泛劳动力足迹、雇员招聘或长期工资管理、外包会计成果及基于金额的足迹 |
| required_metadata | 编码的雇主、员工及客户角色、委托和临时需要、核准工时及更正、地理、场所和供应商范围，以及实际资源驱动量 |
| required_quality_disclosure | 核准和排除时间、资源及供应商缺口、重叠核查、分配敏感性以及工时与财务记录差异 |
| update_trigger | 获授权岗位或雇用模式、工作地点、工时核准或更正、设备、电力或支持覆盖变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-temporary-staffing | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，印刷页 446–447，子类 85121–85125。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446 | 机构雇用与发薪、临时配置及客户监督，并区分相邻用工服务。 |
| pve-finance-memo-feb2024 | literature | 帕洛斯韦尔德斯庄园市市议会，2024 年 2 月 27 日议程第 6 项工作人员备忘录，PDF 第 1–3 页，背景及讨论。 https://pvestates.granicus.com/MetaViewer.php?clip_id=2025&meta_id=95383&view_id=1#page=2 | 应付账款文员的配置实际发生，以及机构支付加班工资与向客户开票分列。不同的管理与转正活动及组合费用表年份冲突，使实际应付账款工时和期限无法据此推定。 |
| pve-ap-payment-oct2024 | literature | 帕洛斯韦尔德斯庄园市，2024 年 10 月 22 日支票登记册，PDF 第 7 页、印刷页第 3 页，Robert Half International 应付账款支持条目。 https://pvestates.granicus.com/MetaViewer.php?clip_id=2147&meta_id=101232&view_id=1#page=7 | 单独的已付款应付账款支持记录。无签认工时、员工身份或与二月记录连续的证明。 |
| pve-ap-payment-jan2025 | literature | 帕洛斯韦尔德斯庄园市，2025 年 1 月 28 日支票登记册，PDF 第 8 页，Robert Half International 应付账款支持条目。 https://pvestates.granicus.com/MetaViewer.php?clip_id=2181&meta_id=102721&view_id=1#page=8 | 另一条已付款应付账款支持记录，无个人工时核准或与先前委托的确认关联。 |
| everett-officeteam-2017 | literature | 埃弗里特市，OfficeTeam 临时文职配置委托函，2017 年 1 月 4 日，工时单及付款条款。 https://lfportal.everettwa.gov/WebLink/DocView.aspx?dbid=0&id=489635&repo=Everett | 另一政府客户安排提供机构发薪、客户核对及核准工时的依据。未提供帕洛斯韦尔德斯庄园市委托的条款、供应方资源或工时。 |
| bipm-si-time | standard | 国际计量局，《国际单位制》，第 9 版，第 4 节和表 8。 https://doi.org/10.59161/AUEZ1291 | 小时符号及与分钟和秒的精确换算，无原生交换标识。 |
| ghgp-product-standard | standard | 世界资源研究所和世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能基准、清单边界、实际资源数据及实物分配。无个案数值。 |
