---
pcr_id: pcr.business-and-production-services.support-services.long-term-staffing-payrolling-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 长期文职人员派驻的已验收报告期间

## 1. 范围与适用性

本 PCR 适用于外部人员配置机构持续派驻文职人员的一个已届满、由双方核对的报告期间。派驻机构雇用并发薪，承担该派驻约定的配置雇主职责，客户负责作业监督。纳入的报告期间须属于同一客户和同一派驻机构下经授权且实际持续的同一项派驻。CPC 3.0 子类 85123 涵盖为延长的工作派驻提供人员，本 PCR 覆盖其中较窄的服务。[来源 `unsd-cpc3-long-term-staffing`、`burrey-staffing-facts-1998`、`atlantic-payrolling-2026q1`]

美国第九巡回上诉法院 Burrey 案判决（159 F.3d 388）记载，为 Pacific Gas and Electric Company 实际开展的文职工作，在外部配置机构承担雇用和发薪角色后继续进行。记录分别涉及 Volt Energy Services, Inc.、Pacific Coast Clericals、后者更名为 Stafco Personnel Management, Inc.，以及后来将合同转给 Stafco, Inc.。客户参与日常监督，随后一份新合同将主要日常管理权限转给外部运营方。事实记载指出双方均曾派主管。上诉部分维持原判、部分撤销。其事实背景是实际工作和发薪角色的历史凭证，相关事实仍可在审理中争议，判决未终局确认唯一法定雇主。[来源 `burrey-staffing-facts-1998`]

Atlantic International 截至 2026 年 3 月季度报告单列实际提供的代雇发薪服务，说明服务商雇用并承担雇主职责，客户保留作业监督。该企业的汇总数据未列具体文职派驻或实际持续期。研究须按匹配记录核实实际雇主、直接发薪角色、客户监督、合同类型、持续委托及报告期间完成情况。不同服务商和期间分别取证。[来源 `unsd-cpc3-long-term-staffing`、`burrey-staffing-facts-1998`、`atlantic-payrolling-2026q1`]

排除独立工资处理（82223）、弥补短期需求的临时派驻（85122）、配置个体承包人员（85121）、试用后转为正式雇用或安置（85124）、合同共同雇用或专业雇主组织服务（85125），以及由受包方管理的业务职能外包。只纳入可归属的派驻安排、在期支持和核对。临床或工业派驻、客户工作执行、个人雇用记录、用工或福利建议均在本方法范围外。[来源 `unsd-cpc3-long-term-staffing`、`burrey-staffing-facts-1998`、`atlantic-payrolling-2026q1`、`ghgp-product-standard`]

## 2. 产品类别标识

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.long-term-staffing-payrolling-services |
| classification_refs | CPC 3.0 85123，范围更窄 |
| covered_products | 持续委托下实际交付的一项长期文职人员派驻期间，由配置机构雇用并发薪，客户负责作业监督 |
| excluded_products | 仅做工资处理、短期补位、个体承包派驻、合同共同雇用、正式聘用试用安排、客户业务外包及客户工作产品 |
| representative_product | 一项实际持续的外部文职派驻中已核实且验收的报告期间 |
| production_route | 匹配持续委托及单项派驻 → 核实实际派驻及雇主发薪职责 → 维持报告期内的派驻安排 → 核对服务商记录与客户验收 |
| market_state | 单一稳定派驻关系下实际持续且已届满的期间，有经核对和验收的报告边界 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 由外部雇主提供、客户监督的持续文职派驻服务中一个已核对的报告期间 |
| How much | 同一派驻、服务商、客户及共同记录的报告期间计一个验收期间 |
| How well | 在受保护的同一关联下，匹配约定长期范围与实际持续性、服务商雇用和实际发薪、客户持续监督及双方报告验收 |
| How long or cycle | 纳入实际观察的服务期间及可归属的准备与核对份额。申报实际报告时长、派驻范围及变动，避免外推。区分派驻完整跨度和已届满报告期间。 |
| reference_flow_link | `accepted_long_term_clerical_interval` |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的长期文职人员派驻报告期间 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 假名化派驻与报告关联; 经授权的持续派驻范围; 派驻雇主与客户角色; 报告时长与持续凭证; 实际发薪与验收状态; 变更与核对截止时点; 实际作业地区和资源范围; 共享资源与供应商边界 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_reconciled_staffing_interval` | accepted_long_term_clerical_interval | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_interval 针对单项实际持续派驻，计一个已届满、已核对且无重叠的期间。重复报告、发薪批次或更正不增加产出。服务商、委托或监督发生实际变动时，先划分边界，再验收符合条件的期间。共同核实长期委托范围及实际持续性。独立短期派驻的累计时长不满足该条件。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 已按记录的长期配置委托安排一项明确的文职派驻，且已识别派驻雇主和客户 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一项持续文职派驻在选定报告期内至客户验收的安排、持续配置及发薪管理 |
| recursive_input_rule | 只合并服务商、受托方及客户派驻联络方可归属的配置工作。区分各实际角色。客户文职成果及其生产在边界外。 |
| upstream_dataset_requirement | 按实际活动、分子单位、场所范围、技术、地理和时长匹配资源与外购配置支持。识别已包含的设备、电力、托管、纸张和其他重要上游范围。 |
| disclosure | 报告派驻持续性和期间范围、服务商和客户角色及相关变动、配置资源边界、共享分配、遗漏和证据限制。仅发布去标识或汇总信息。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_accept_mandate` | provide_long_term_clerical_staffing | 只纳入为确认和维持获授权长期文职派驻直接发生的可归属行政工作。核实实际长期服务及派驻雇主与客户角色持续。共用准备工作按凭证份额分配，每一期间不全量计入。排除招聘活动、广告及客户对实际工作的指导。 | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `ghgp-product-standard` |
| `boundary_maintain_interval` | provide_long_term_clerical_staffing | 纳入持续派驻管理、派驻专用联络与调度、该派驻所需的雇主发薪管理及与客户核对。服务商符合条件的监督活动限于配置服务交付。排除以执行或管理客户文职工作为外包成果的活动、一般人员管理以及专业雇主组织安排。单独的工资处理属于不同服务。 | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `boundary_close_interval` | provide_long_term_clerical_staffing | 对照每一观察时长、合同、雇主实际发薪及客户验收。不同服务商或模式分期。单列待解决、重叠或未履行的时段。暂停或更正须有状态凭证。排除未来配置能力或外推续期。 | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` `ghgp-product-standard` |
| `boundary_staffing_resources` | provide_long_term_clerical_staffing | 纳入配置交付所用可归属办公场所、设备、外购系统活动及办公物料。筛查运输、通信、废物和直接排放。人员劳动与发薪记录用于验证角色或工作量，薪酬、雇用费用及服务费不作为物理交换量。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 6. 过程清单结构

区分可归属的安排、在期派驻管理和核对。各实际办公机构和供应商仅计一次。筛查重要的设备运行、记录经办、数据传输、其他耗材、派驻专用出行、废物及直接排放。仅保留汇总数量及受保护的记录关联。清单排除客户文职作业和成果。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_long_term_clerical_staffing | 提供并核对长期文职人员派驻期间 | required | 一项实际持续的派驻，由服务商雇用并发薪，客户作业监督，报告范围由双方核对且验收 | foreground_production | 每声明的参考流 |

### 过程：提供并核对长期文职人员派驻期间（`provide_long_term_clerical_staffing`）

#### 输入

##### 产品流

###### 派驻行政管理所用电力（`staffing_office_electricity`）

用于实际办公场所或自营系统安排、维持和核对派驻所耗的可归属实测用电。排除执行客户文职工作所耗电及已由上游清单覆盖的电力。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 确定的可归属电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard` `itu-ict-lca-2024`

###### 笔记本电脑制造份额（`staffing_laptop_manufacture`）

适用于纳入的派驻工作实际使用设备，且设备制造未被其他供应商清单覆盖的情形。区分运行和制造，其他重要设备类型分别建模。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：由 cp_device 确定的可归属笔记本电脑制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_device`
- 来源：`ghgp-product-standard` `itu-ict-lca-2024`

###### 派驻行政管理托管处理（`staffing_hosted_administration`）

仅用于实测且纳入范围的外部行政计算处理，供应商清单须按实例小时计且配置相容。补充另行采购资源前核实电力、硬件、存储与网络边界。

- 选定流：派驻行政管理托管计算服务
- 流属性/单位：指定配置的计算实例时长 / instance-hour
- 数量规则：由 cp_hosting 确定的可归属指定配置实例时长。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hosting`
- 来源：`ghgp-product-standard` `itu-ict-lca-2024`

###### 派驻文档所用办公纸（`staffing_office_paper`）

仅用于派驻记录实际消耗且独立采购的该类纸张。核实纸张规格，分别处理重要且未包含在供应商范围内的印刷、寄送和废物。

- 选定流：未涂布办公纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_paper 确定的可归属办公纸质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper`
- 来源：`ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已交付并验收的报告期间（`accepted_long_term_clerical_interval`）

将有凭证的持续范围、实际服务、实际发薪及验收的报告日期匹配同一服务商派驻标识。发薪批次、班次或重复报表均不产生另一个报告期间。

- 选定流：已验收的长期文职人员派驻报告期间
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_interval`
- 来源：`unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_staffing_work` | provide_long_term_clerical_staffing | 按执行方、稳定派驻及期间细分，将派驻准备、支持及核对与客户作业区分。优先归属直接实测量。服务于多个期间的工作不能在各期全额计入。保留尚未分配的份额，说明不完整边界。 | `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` `ghgp-product-standard` |
| `allocate_staffing_resources` | provide_long_term_clerical_staffing | 针对同一资源池及期间采用有凭证的物理分配因子，例如以派驻经办占用时长分配办公负荷，或以实测处理量分配共享信息通信技术。以使用该资源的全部活动核对各正总量。已验收服务的已届满时长或工作日志仅作为范围及实测活动凭证。排除按发薪、福利、账单或服务费分配。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_interval | provide_long_term_clerical_staffing | accepted_long_term_clerical_interval | 受限访问的匹配派驻、实际发薪与验收证明 | 假名化派驻和期间关联、稳定的客户与派驻机构角色、核准的持续文职范围、实际持续性及时长、实际发薪及报告期次、客户监督与验收、暂停及角色变动、截止时点 | 将委托、实际派驻持续性、实际雇主及发薪状态与客户验收匹配到一个已关闭的无重叠期间。记录重要变动并核实各段有证的服务模式。仅公开去标识或汇总证据，受限原始记录由保管方留存。 | Item(s) | 每个实际报告期间及重要角色或状态变动 | 自获授权派驻工作至匹配核对截止时点 | 实际派驻雇主、客户及范围内支持方 | 每声明的参考流 | 匹配的生效委托、持续派驻、雇主实际发薪、客户监督下的服务交付及验收 |
| cp_electricity | provide_long_term_clerical_staffing | staffing_office_electricity | 电表和实测工作量记录 | 地点及供电、计量期间及实测 kWh 或实测功率及运行时间、合格配置工作及覆盖的总活动、供应商重叠 | 按办公场所或自营系统及期间匹配用电和实际配置工作。核对嵌套计量与供应商作业，剔除客户实际工作用量。 | kWh | 每场所及量测期间 | 截至核对的纳入配置工作 | 配置专用办公场所及自营系统 | 每声明的参考流 | 电表或实测功率时长记录及匹配活动边界 |
| cp_device | provide_long_term_clerical_staffing | staffing_laptop_manufacture | 资产及运行使用记录与制造清单 | 实际设备类型及地区、可归属配置用量、有凭证的终身使用基准、制造范围 | 将实测或有凭证的设备使用关联到纳入阶段。按有凭证的终身使用份额归属匹配的制造清单。运行用电及其他设备分开。 | Item(s) | 每个实际设备及报告期间 | 截至核对的纳入活动 | 实际设备使用地点 | 每声明的参考流 | 有记录的资产、覆盖及终身活动和匹配制造清单 |
| cp_hosting | provide_long_term_clerical_staffing | staffing_hosted_administration | 供应商使用记录和兼容处理清单 | 实际配置和地区、使用的实例时长、纳入及总实测工作量、期间、所含计算硬件、电力、存储和传输 | 将实测配置工作与实际服务用量及供应商兼容的清单单位和组件范围匹配。另行供应的重要资源仅计一次。 | instance-hour | 每个匹配的使用期间 | 截至核对的纳入派驻准备及经办 | 实际托管服务及区域 | 每声明的参考流 | 实测服务用量、供应商配置与组件范围 |
| cp_paper | provide_long_term_clerical_staffing | staffing_office_paper | 场所材料使用及库存记录 | 实际纸张类型、使用张数或质量、转换所需的单张纸质量、地点、范围、共享使用及供应商覆盖 | 直接测量质量，或以相应纸型的实测或有记录质量换算实际消耗张数。纳入范围内另行供应且实际使用的材料，并核对外购印刷清单。 | kg | 每种纸张及实测活动窗口 | 截至核对的实际派驻文档工作 | 纳入的办公场所和纸张生产数据集地区 | 每声明的参考流 | 匹配的使用及按类型换算与清单边界 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_accepted_staffing_interval` | accepted_long_term_clerical_interval | 实际长期范围与持续性、雇主发薪、客户监督与验收匹配一个唯一且已届满的报告期间后计一项。按实际变动分段，排除未完成、预测和重复期间。未履行或有争议的工作另列。 | cp_interval | 以 Item(s) 表示的已验证去重验收期间数 | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `attribute_staffing_resources` | all input rows | 对各交换流将实测直接量与无重叠共享量相加。各实测共享池量乘以归属因子量，再除以同一范围和期间的正因子总量。制造按有凭证的终身使用份额分配。声明完整前解决重要共享范围的缺口。 | cp_electricity、cp_device、cp_hosting、cp_paper 及有凭证的归属和总测量值 | 各物理或外购交换流的可归属数量 | `ghgp-product-standard` `itu-ict-lca-2024` |
| `normalize_staffing_period` | all inventory rows | 单个已验收期间采用各交换流可归属数量。可比的不同期间内，将兼容归属数量求和，除以持续时长和相关范围相当的已验收期间正数量。报告重要差异，避免外推为标准或假定期间。 | cp_interval 以及按有记录期间和活动范围归属的数量 | 每声明参考流的数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_verified_roles` | accepted_long_term_clerical_interval | 要求角色凭证、持续的实际文职派驻及已核对的验收期间相互匹配。核实雇主实际发薪及客户持续监督，模型排除个人记录。披露证据缺失和重要变动。 | cp_interval 受保护证明和验收核对记录 |
| `quality_measured_resources` | all inventory rows | 匹配实际地点与覆盖时间、单位和所含活动、测量方法及上游边界。区分已证实未发生、有依据排除和证据缺失。声称完整前解决重要量与供应商重叠。 | 初级活动数据、范围核验及匹配的上游与分配凭证 |
| `quality_interval_comparability` | provide_long_term_clerical_staffing | 比较相容的时长、作业安排、执行方、行政支持及场所或供应商角色。说明实际变动、覆盖差异和可比性限制。 | 研究期间范围、汇总工作元数据及供应商边界 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_staffing_boundary` | provide_long_term_clerical_staffing | 要求有凭证的独立交付持续文职派驻，由服务商雇用并发薪，客户保留作业监督。排除短期补位、个体承包、试用转正、合同共同雇用或专业雇主组织、独立工资处理，以及作为产出的服务商运营客户职能。 | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `validate_accepted_interval` | accepted_long_term_clerical_interval | 恰计一项 Item(s)，须以持续派驻和实际发薪凭证支持唯一服务商派驻及已届满的验收期间。排除重叠、待解决、重复或假设期间，角色转移后重新核实范围。 | `unsd-cpc3-long-term-staffing` `burrey-staffing-facts-1998` `atlantic-payrolling-2026q1` |
| `validate_attributable_exchange` | all inventory rows | 核实实测的物理及外购服务分子单位、正且去重的验收期间分母、及相容的时间、地理和供应商边界。排除客户实际文职生产，避免重复计入物理资源及采用货币替代量。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 由配置机构雇用的长期文职派驻的一个已验收报告期间 |
| downstream_use | background_dataset |
| allowed_use | 对时长、验收和作业范围相匹配的可比客户监督持续文职派驻进行环境清单建模 |
| excluded_use | 雇用法律分类、薪酬或福利建议、个人记录、通用工资处理、外包客户作业或临时及共同雇用配置 |
| required_metadata | 参考流限定信息、实测时长及角色、约定类型、验收与覆盖、地理及供应商边界、分配凭证 |
| required_quality_disclosure | 重要资源缺口、期间证据与活动覆盖的限制、分配和可比性限制 |
| update_trigger | 派驻持续性、角色分配、时长或场所及支持资源边界变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-long-term-staffing | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 446–447 页，子类 85123 及相邻子类。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446 | 延长派驻、服务商发薪、客户监督及相邻服务边界。 |
| burrey-staffing-facts-1998 | literature | 美国第九巡回上诉法院，Burrey v. Pacific Gas and Electric Co.，159 F.3d 388（1998），第 390–391 页事实背景及注 1，第 391–392 页角色分析。https://law.justia.com/cases/federal/appellate-courts/F3/159/388/616423/ | 实际持续文职派驻、独立发薪，以及转为外部服务商运营前的双方监督活动。事实背景可在审理中争议。唯一法定雇主地位及匹配报告期的验收记录须另行核实。 |
| atlantic-payrolling-2026q1 | literature | Atlantic International Corp.，截至 2026 年 3 月 31 日季度 Form 10-Q，附注 3 的代雇发薪收入部分及附注 4 的收入确认与应收账款，印刷第 20–21 页。https://www.sec.gov/Archives/edgar/data/1605888/000160588826000025/altn-20260331.htm | 实际报告的代雇发薪服务、服务商雇用及客户监督。所选具体文职派驻角色和时长须另行核实。 |
| ghgp-product-standard | standard | WRI 和 WBCSD，《产品生命周期核算与报告标准》，第 6–9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、活动边界、实测活动、细分及物理分配。案例参数须另行取得。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410，2024 年 11 月，第 I 部分第 7 节及附录 E。https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 设备、运行电力及共享信息通信技术边界。案例实测量须另行取得。 |
