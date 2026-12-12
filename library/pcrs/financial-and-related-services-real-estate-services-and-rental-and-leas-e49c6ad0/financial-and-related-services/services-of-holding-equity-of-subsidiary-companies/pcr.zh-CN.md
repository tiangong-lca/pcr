---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-equity-of-subsidiary-companies
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 子公司控股权益的年度纯持有服务

## 1. 范围与适用性

本 PCR 适用于一家非经营性公司有据可查地为自身持有一项控股权益，覆盖完整的 12 个月财务年度，并完成该年度公司单体财务报表的编制与审计。直属子公司可以是实际运营的公司，也可以是用于控制一家已明确运营实体的全资中间持股公司。纳入持股公司自身的权属记录维护与报告活动。仅当持股公司的记录能将这些工作与子公司战略规划、运营监督、资金管理服务及第三方资产管理区分开时适用。仅有股东名册条目、法律形式、集团架构图或无雇员的情况，均不足以证明存在可观察的持股活动。已完成的年度持股周期构成服务计量基准，单体报表审计是外购投入及完成凭证。见 `unsd-cpc3-2026`、`unsd-sna-2025` 和 `fcc-developments-2025`。

FCC Environment Developments Limited 的单体财务报表提供了 2025 年度已完成周期的实例。该公司当年持续持有 FCC (E&M) Holdings Limited 100% 的直属股权，申报文件将本公司会计与审计工作同集团范围内的活动区分，并注明由另一家集团公司承担法定审计费用。中间持股公司报表确认全资持有运营公司 FCC (E&M) Limited，后者的单体报表显示其提供 Millerhill 残余废物处理服务。申报文件证明相关活动确已开展，并识别了外购服务路径。完整生命周期清单仍需要相关方的工时、场址、设备与供应商原始记录。见 `fcc-developments-2025`、`fcc-em-holdings-2025` 和 `fcc-em-operator-2025`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-equity-of-subsidiary-companies |
| classification_refs | CPC 3.0 71701，建议采用 narrower 映射 |
| covered_products | 纯持股公司为自身持续持有某一明确子公司的一项既有直接控股权益，能够识别实际运营公司，并完成年度单体结账和审计 |
| excluded_products | 子公司运营和总部主动管理，资金管理或融资通道，投资或组合管理，为基金或信托受益人持有汇集资产，独立受托人或托管服务，以及公司设立、股权收购、处置或重组项目 |
| representative_product | 一个具有权属证据、已签署的单体财务报表和审计报告的公司持股年度 |
| production_route | 年内维护并核对控制权记录 → 编制并勾稽单体年报 → 完成公司专项审计与报告文件签署 |
| market_state | 自身持股服务已完成，所声明年度具有可追溯的报告文件 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 维持一家明确子公司的既有控股权益，并完成持股公司的年度单体财务报告与审计 |
| How much | 一家持股公司对一家直属控股子公司在一个财务年度内完成的一个周期 |
| How well | 用权属及表决权记录证明控制权持续存在，以已签署的单体财务报表和已签署的审计报告完成公司自身的报告周期。记录实际经营活动所在实体，并证明研究范围内的持股活动未对子公司实施管理。 |
| How long or cycle | 一个完整的 12 个月财务年度，加上属于同一年度的结账工作，直至单体报表及审计报告签署 |
| reference_flow_link | `holding_cycle_output` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一项子公司控股权益的已完成年度纯持有周期 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 持股主体及报告管辖区、明确的直属子公司与运营实体、股权及表决权控制依据、财务年度起止日期、单体报表及审计签署、所执行的行政工作及执行者、场址及供应商、范围及共用资源归属、实质性数据缺口 |

在前景数据集元数据中声明上述限定信息。按持股主体标识、直属子公司标识和财务年度日期计数。同一周期的多份副本、修订、集团申报和单独的审计报告均不增加参考产出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `holding_cycle_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 按 cp_cycle 核实一个持续控制的 12 个月期间及单体报告完成凭证。符合条件的周期仅计一次。 |
| `standalone_audit_count` | standalone_audit | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 对有据可查且已完成的主体年度审计业务计一次。将重复工作、修订、账单及集团内部支付与同一审计业务勾稽。 |
| `office_electricity_unit` | holding_electricity | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留原始计量 kWh、实际供电位置和电压。按 3.6 MJ/kWh 换算已归属的电量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确的持股公司在财务年度期初已拥有有凭据的一项直接控股权益，并记录可归属于自身持股活动的工作 |
| starting_condition_role | 期初股权状态界定适用范围，并保留为依据 |
| product_classification_scope | 为自身持续持有一项既有子公司控股权益，并完成年度单体财务报告和审计 |
| recursive_input_rule | 对持股公司的实际外购服务和直接资源各追踪一次。股权追踪止于权属记录，记录所列实体的运营活动不向上游递归。 |
| upstream_dataset_requirement | 将审计方实际单体业务的边界及获确认的拆分、实际供电及其他实质性投入与有据可查的上游清单匹配 |
| disclosure | 记录控股依据与运营主体、年度期间及签署结账、行政职责、实际工作地点、供应覆盖和未解决的缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_holding_activity` | 持股功能及期间 | 纳入持股公司维护和核验自身权属记录、勾稽自身账簿与记录、编制单体报表并完成年度签署与审计的可归属工作。包括截至签署完成的应归属年后结账活动，将其计入所对应的报表年度，并勾稽采集时段的重叠。仅有期末权属凭证不足。 | `unsd-cpc3-2026`；`fcc-developments-2025` |
| `boundary_management` | 持股公司、子公司和供应商 | 核实由谁制订子公司战略与预算、作出经营决策或者提供管理与资金管理职能。将这些职能、运营公司生产、独立公司设立或受托人服务、组合管理以及为基金或信托受益人持有汇集资产排除。若无法区分所研究活动的实际职能，则不适用本 PCR。 | `unsd-cpc3-2026`；`unsd-isic5-7010`；`unsd-sna-2025`；`fcc-em-operator-2025` |
| `boundary_financial_records` | 财务与服务账目 | 股份数量、权利、账面价值、股息、税款、资本及借款可按需用于说明背景或账目勾稽。实物服务清单排除这些财务条目、融资或投资组合排放以及按股权加权的所有子公司负荷，只纳入持股活动实际消耗的资源。 | `unsd-sna-2025`；`fcc-developments-2025`；`ghgp-product-2011` |
| `boundary_suppliers` | 证据与业务支持 | 纳入持股公司、母公司或其他主体支付且可就交付追溯至该持股公司及周期的范围内投入。归属资源前，核实实际使用的房屋、设备、文档存储及其他支持。使用匹配的供应商服务清单或对同一交付进行等效拆分，勾稽重叠。超出公司单体范围、可单独识别的集团或子公司审计应排除。 | `fcc-developments-2025`；`ghgp-product-2011` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `holding_cycle` | 权属记录维护与年度单体财务报告 | required | 一项既有直接控股权益的周期完整且有证据 | 持股服务前景 | 每参考流 |

### 过程：权属记录维护与年度单体财务报告（`holding_cycle`）

维护持股公司控股权益的记录，并在结账时与单体会计和审计记录勾稽。追踪集团人员及外部人员实际执行的职能，将实物资源归属于已执行的工作。用于记载支付的集团会计条目可协助索引供应商记录。

#### 输入

##### 产品流

###### 年度单体财务报表法定审计（`standalone_audit`）

对明确的持股公司所声明年度的单体财务报表执行的外部法定审计。使用已签署的审计报告和业务约定凭证，将该范围与集团审计、子公司审计及非审计业务区分。

- 选定流：年度单体财务报表法定审计
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：按 cp_audit 记录已完成的公司专项审计，将交付范围关联一项供应商清单或供应商有据可查的拆分。审计费用仅用于核对该项业务的范围与付款方。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_audit`
- 来源：`fcc-developments-2025`；`ghgp-product-2011`

###### 可归属于持股行政工作的电力（`holding_electricity`）

记录持股公司或集团实际工作地点中已核实的行政活动用电。只有在场址和工作量有凭据且供电未纳入已关联的供应商清单时，才计入相应直接或分摊用电。

- 选定流：交流电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：通过 cp_electricity 将实测电力归属到有工作记录的持股公司活动，并将 kWh 换算为 MJ。明确记录经验证的无直接供电或适用性未知的情况。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-2011`

其他经验证的实质性交换各增设独立投入行。以行政服务的交付记录及覆盖凭证核实实际设备使用、外购服务和所消耗用品。

##### 废物流

只有在所研究活动有证据时才逐项记录废物投入。

##### 基本流

仅记录已观察且适用的单项直接交换。上游供应负荷保留在已关联的上游清单中。

#### 输出

##### 产品流

###### 已完成的年度持股周期（`holding_cycle_output`）

此参考产品是有凭据的完整持股活动期间，通过 cp_cycle 核验单体审计及签署记录。

- 选定流：一项子公司控股权益的已完成年度纯持有周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cycle`
- 来源：`unsd-cpc3-2026`；`fcc-developments-2025`

##### 废物流

对每项实测的实质性废物输出，单列数量及接收方证据。勾稽外购服务清单已覆盖的废物。

##### 基本流

逐项记录实测直接基本流。电力和外购服务通过相应上游清单归属。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | 可归属的活动和外购服务 | 无论付款主体是谁，将专属于该持股实体的工作和业务约定直接归属。把年度持股和结账工作作为一项服务。单体报表、审计证据和付款记录作为周期的组成部分或凭证。在合并资源前区分其他法人主体和活动。 | `fcc-developments-2025`；`ghgp-product-2011` |
| `allocation_shared` | 共享人员、场地、设备及供应商范围 | 先按任务和资源池细分；对共用资源采用与该资源池有实测关联的物理驱动量，如带任务标签且负荷相当的设备时间，或对由实际占用驱动的场地能耗使用占用面积与时长的乘积。在驱动量分母中覆盖资源池服务的各项工作，并与实测总量勾稽。分配依据排除成本、股息、股权价值与融资金额。披露实质性残余量及未解决的共用资源覆盖。 | `ghgp-product-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cycle` | holding_cycle | holding_cycle_output | ownership_and_closeout_record | 持股公司和直属子公司标识；财务年度日期；注明日期的股东名册和变更记录；表决权及协议；运营主体及职能；持股工作和授权记录；报表和审计报告标识及签署日期 | 用年内变动记录核验期初和期末的控制权。存在中间持股时，追溯到明确的运营公司。对照已记录的子公司或服务商职能，核验主体自身工作，并将已签署报表与审计报告核对至同一公司和年度。 | item | 每次年度结账及每次权属变化 | 完整年度及有记录的结账期 | 已识别主体与供应商，区分登记地点和实际工作地点 | 每参考流 | 注明日期的控制权依据、工作和职责记录、已签署的单体报表及审计报告 |
| `cp_audit` | holding_cycle | standalone_audit | supplier_record | 覆盖主体与年度；供应商；审计业务和报告标识；工时或其他有凭据的交付数量；范围；付款方；共用和排除资源；清单单位 | 将已签署报告和审计业务记录匹配至该周期。依据供应商工作记录，将共用资源与集团审计、运营子公司审计和非审计业务区分。账单和支付记录仅作为勾稽凭证。 | item | 每项审计业务及可归属的结账活动 | 同一主体财务年度及可归属结账期 | 实际供应商或由集团代付的业务，已知时记录交付地点 | 每参考流 | 已签署主体专项报告、业务凭证和供应商清单覆盖 |
| `cp_electricity` | holding_cycle | holding_electricity | meter_and_activity_record | 表计及期间；场址、供电地点和电压；kWh；有标签的持股任务与设备使用；整个资源池负荷及驱动量；与供应商重叠；日期及相应主体年度 | 读取现场或设备表计，将直接读数与互不重叠的共享资源池勾稽。将任务、资源使用和供电区间匹配至相应公司年度，包括结账活动。区分经验证不存在、可归属用电及缺少观测。 | kWh | 每个具有可归属工作的表计区间 | 同一年度及带标签的结账区间 | 所有实际适用的持股工作场址，包括共享场址 | 每参考流 | 电表和负荷记录、任务台账、同口径总量勾稽 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_complete` | holding_cycle_output | 每个唯一的符合条件主体、直属子公司与 12 个月财务年度组合，只有具备持续控制证据和已签署结账文件时才计 1 item。未完成或未举证的周期计为零项合格产出，不计算单位周期强度。 | cp_cycle | 合格周期数量（item） | `unsd-cpc3-2026`；`fcc-developments-2025` |
| `attribute_audit` | standalone_audit | 每参考流对已完成的单体审计业务计一次。若供应商提供一份共用清单，按供应商提供的交付记录细分工作，再归属相应份额。范围无法分割时记录剩余不确定性。 | cp_audit | 每参考流可归属的已完成审计数量及关联清单 | `fcc-developments-2025`；`ghgp-product-2011` |
| `attribute_electricity` | holding_electricity | 将直接可归属电量与各无重叠共享资源池的 kWh 乘以有据可查的持股任务驱动量比例后的结果相加。分子与资源池分母采用相同驱动量、区间和资源覆盖，勾稽各份额后将可归属 kWh 换算为 MJ。所得用电量归属于该工作对应的一个已完成周期。 | cp_cycle; cp_electricity | 每参考流可归属的 MJ 数量 | `ghgp-product-2011` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_trace` | 产出及期间 | 将实际持股工作和报告追溯至一个期间及一项直接股权。跨主体勾稽运营边界和共有人员的职责。记录结账期重叠处理和所有范围变化。 | 股权和表决权记录、任务凭证、cp_cycle 及已签署的单体报告 |
| `quality_inventory` | 直接及外部交付资源 | 记录实测、分摊和未解决的覆盖、实际供应商及交付范围、时间和地理范围，以及实质性的分配敏感性。指明缺失的上游数据及各条件适用投入的状态。单有公开财务报告不能证明资源数量或清单完整。 | 表计、任务记录、供应商文件和范围勾稽 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | 参考流与适用性 | 要求证实同一直属子公司在整个 12 个月年度内持续持有并受到控制，运营公司明确，且有匹配的已签署单体审计和报告证据。主动管理子公司、更广泛的投资活动、仅注册或不完整及重复的报告周期均不得作为参考产出。 | `unsd-cpc3-2026`；`unsd-sna-2025`；`fcc-developments-2025` |
| `validate_separation` | 财务记录与运营记录 | 核验股权及相关货币条目仅用于证据或背景，并排除子公司的融资或按股权加权的环境负荷。要求每项归属于持股主体的实物交换或服务均有正向凭证。 | `unsd-sna-2025`；`ghgp-product-2011` |
| `validate_coverage` | 交换资源及供应商投入 | 核验年度与结账期的对应关系、审计业务范围、表计与活动勾稽、单位、驱动量及定量参考。缺乏依据的拆分、未验证的上游覆盖或其他实质性缺失应列为不完整，在数据集中保留未解决的数量或覆盖范围。 | `fcc-developments-2025`；`ghgp-product-2011` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每一有据年度周期的自身持股服务前景 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在适配的组织层面研究中，对所声明控股权益的持有和单体结账可归属活动建模 |
| excluded_use | 子公司的产品或运营足迹、融资排放、每货币单位股权报告、投资组合一致性评估、公司设立或总部服务 |
| required_metadata | 参考流限定信息、经核验的控制链、实际期间与工作地点、主体专项审计结账、直接和共用资源分配、供应商覆盖和校验结果 |
| required_quality_disclosure | 缺失及排除资源、实测与归属覆盖、不确定性、年后结账活动归属和重叠勾稽 |
| update_trigger | 表决控制权、子公司或运营责任、年度结账过程、实际场址、资源共享或供应商安排发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-2026` | official_guidance | 联合国统计司，《中央产品分类》第 3.0 版，2026 年 10 月白封面版，71701 和 71702，PDF 第 704–705 页。 https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf#page=704 | 区分持有子公司控股权益与代表股东或受益人持有汇集资产。 |
| `unsd-isic5-7010` | official_guidance | 联合国统计司，《国际标准行业分类》第 5 次修订版 7010 类。 https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2095/7010 | 判别集团总部的战略规划与经营指挥职能和纯股权持有。 |
| `unsd-sna-2025` | official_guidance | 联合国，2025 年《国民账户体系》白封面版，第 5.72、5.76–5.80 段，PDF 第 154–156 页。 https://unstats.un.org/unsd/nationalaccount/docs/2025_SNA_Pre-edit.pdf#page=155 | 子公司控股和总部职能的作用与机构边界。本 PCR 另行定义年度生命周期清单服务单位。 |
| `fcc-developments-2025` | dataset | FCC Environment Developments Limited 截至 2025 年 12 月 31 日财务年度的年报和财务报表，战略报告、审计报告及附注 4–6。 https://find-and-update.company-information.service.gov.uk/company/10325758/filing-history/MzU0NTcwMzkzMWFkaXF6a2N4/document | 证明已完成的单体报告、由另一集团实体承担费用且可单独追踪的审计、无雇员及唯一直属子公司的控股投资持续不变。 |
| `fcc-em-holdings-2025` | dataset | FCC (E&M) Holdings Limited 截至 2025 年 12 月 31 日财务年度的年报和财务报表，附注 10。 https://find-and-update.company-information.service.gov.uk/company/10326352/filing-history/MzU0NTY5ODEyN2FkaXF6a2N4/document#page=22 | 直属子公司对运营公司的 100% 股权。 |
| `fcc-em-operator-2025` | dataset | FCC (E&M) Limited 截至 2025 年 12 月 31 日财务年度的年报和财务报表，战略报告。 https://find-and-update.company-information.service.gov.uk/company/10327359/filing-history/MzU0NTkzMDQzMGFkaXF6a2N4/document#page=4 | 确认该控股链上的残余废物处理服务由独立运营实体提供。 |
| `ghgp-product-2011` | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 7–9 章。 https://ghgprotocol.org/product-standard | 数据收集边界、服务投入归属及物理分配。 |
