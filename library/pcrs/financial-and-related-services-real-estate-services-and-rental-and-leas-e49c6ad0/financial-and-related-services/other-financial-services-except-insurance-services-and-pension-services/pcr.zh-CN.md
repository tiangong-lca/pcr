---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-services-except-insurance-services-and-pension-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 一份既有寿险保单的已完成保单转让结算服务

## 1. 范围与适用性

本 PCR 适用于一份既有寿险保单实际完成的转让结算服务，业务类型限定为 viatical settlement。依据实际记录区分原保单持有人、新持有人或名义持有人、结算服务商、签发保险人及负责结算的托管方。纳入的服务须完成并核对保险人确认生效的权属变更、向原持有人实际支付并收讫，以及结算记录的交付。CPC 3.0 子类 71190 明确涵盖 viatical settlement 服务，本 PCR 仅覆盖上述已完成的单保单结算服务。[来源 `unsd-cpc3-viatical`、`life-partners-annual-2003`、`dminn-viatical-case-2008`]

Life Partners Holdings, Inc. 截至 2003 年 2 月的年度报告记录了 Life Partners, Inc. 实际办结的此类服务。报告说明了单独履行结算托管职责的 Sterling Trust Co.、保险人确认权属转让、向原保单持有人支付及结算确认件交付。2004 年 8 月季度报告印证了实际办理活动。该报告汇总的 viatical settlement 和其他保单转让业务及收入确认记录，不能证明某次服务已完成实际支付和结算。明尼苏达联邦地区法院在另一宗涉及 Life Partners 和 Sterling Trust 的实际案件中，记录了此类结算协议、托管资金实际入账、权属变更生效及原持有人收讫。法院记录仅证实历史服务确已发生。研究仍须获取所选案例相匹配的结算交付、转让与收讫记录及实测资源数据。[来源 `life-partners-annual-2003`、`life-partners-quarter-2004`、`dminn-viatical-case-2008`]

仅纳入服务商和受托方可归属的行政受理、文件办理、记录核对及结算交付。排除获客、估值、医疗或个人评估、咨询建议、新保单承保、单独交易的保单或投资权益、贷款、后续保单管理和死亡理赔。转让保单和结算资金仅用于证明行政服务。清单只使用汇总或去标识化的活动与状态记录。[来源 `unsd-cpc3-viatical`、`life-partners-annual-2003`、`dminn-viatical-case-2008`]

## 2. 产品类别标识

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-services-except-insurance-services-and-pension-services |
| classification_refs | CPC 3.0 71190，范围更窄 |
| covered_products | 一份既有寿险保单的已交付且已核对的 viatical settlement 结算服务，权属已生效变更，且原持有人实际收讫 |
| excluded_products | 新保险、其他类别保单转让业务、相关保单投资、垫款或贷款、无关金融服务、后续保险管理及死亡理赔 |
| representative_product | 一份明确的既有保单已按该类业务完成结算，具有保险人确认的权属变更生效、原持有人实际收讫及结算记录交付凭证 |
| production_route | 已受理的行政案件 → 可归属的记录办理 → 核验转让生效与实际收讫 → 核对并交付结算记录 |
| market_state | 已实际办结且交付的单保单服务，具有经核对的状态及观察截止时点 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 交付一份既有寿险保单的已完成且已核对的 viatical settlement 结算服务 |
| How much | 每份符合条件的原保单和已确认的结算计一项服务 |
| How well | 在受保护的案件与保单关联内，匹配行政受理、保险人确认的转让生效、原持有人实际收讫和结算记录交付 |
| How long or cycle | 自受理案件有记录的首项行政工作至结算交付获得确认并在申报截止时点完成核对。记录实际节点日期、待解决的取消或冲回。 |
| reference_flow_link | `completed_viatical_settlement` |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成且已核对的寿险保单转让结算服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 假名化案件与保单关联; 经核实的业务子类和已签发保单; 服务商、保险人、托管方和交易各方角色; 转让生效及收讫凭证; 结算交付及核对状态; 活动日期及观察截止时点; 参与方和供应商范围; 分配及重要数据缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_viatical_closing` | completed_viatical_settlement | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_closing 核实全部结算条件与同一保单及首次转让匹配时，方可计一项。多份文件、多方办理、多条付款记录、修订或重复确认件均不增加数量。排除截止时点未成功、待结、取消或已冲回的结算。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 已受理的该类结算明确关联一份既有保单，并记录了服务与支持环节的各方角色 |
| starting_condition_role | foreground_start |
| product_classification_scope | 原持有人向新持有人转让保单，且实际完成并交付的该类结算服务所涉及的可归属行政工作 |
| recursive_input_rule | 服务商、保险人和托管方为该结算提供的同一项工作仅计一次。单独采购工作仅计入与该案件直接关联的部分。排除基础保险、权属权益、融资及后续保单管理。 |
| upstream_dataset_requirement | 按实际使用、技术、报告期和地理范围匹配物理电力、设备、外部档案服务、邮寄和其他供应服务。新增独立交换流前核对各自范围。 |
| disclosure | 在受保护环境内维持角色、活动、生效日、收讫及结算记录关联。仅公布去标识或汇总证据、报告边界、时间、地点、排除项和数据质量。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_accepted_file` | viatical_settlement_closing | 纳入已受理的结算记录、既有保单文件及可归属的核对函件所涉及的行政工作。排除寻找保单或获客、健康评估、估值及咨询建议，包括开展上述活动的共享工作环节。采集范围排除个人、医疗、余额或价格数据。 | `life-partners-annual-2003` `dminn-viatical-case-2008` `ghgp-product-standard` |
| `boundary_effective_close` | viatical_settlement_closing | 纳入服务商、保险人和结算托管方的凭证匹配、确认和可归属的结算归档。要求转让实际生效、原持有人实际收讫、结算交付有证据且状态已核对。托管到账、签字、会计确认或临时转让本身不足以确认。与同项服务相关的返工仅计入该项。 | `life-partners-annual-2003` `life-partners-quarter-2004` `dminn-viatical-case-2008` |
| `boundary_later_and_failed` | viatical_settlement_closing | 服务边界止于已核对的结算交付。将后续保单跟踪、保费管理、再次转让和死亡给付单列。将失败或未办结的案件工作量与已确认服务及其产出数量分开。共享资源的分配分母应覆盖其全部用量。 | `life-partners-annual-2003` `life-partners-quarter-2004` `ghgp-product-standard` |
| `boundary_resources` | viatical_settlement_closing | 纳入实测或有凭证的可归属办公、设备、电子归档及实体文件交付活动。筛查纸张、包装、数据传输、差旅、其他存储、废物和直接排放。资金、费用、资产权利和财务数量仅在状态凭证中另行保留。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 6. 过程清单结构

分别记录行政受理、办理文件和核对结算各阶段作业。各参与方投入资源仅计一次。筛查重要设备、耗材、信息通信技术、运输、废物和直接排放，必要时分别补充交换流。研究提取记录仅使用假名化状态关联及汇总的物理活动，私密原始资料由各保管方留存。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| viatical_settlement_closing | 核对并交付一项已完成的寿险保单转让结算 | required | 一份既有保单确已受理，转让生效、收讫与结算交付已核对 | foreground_production | 每声明的参考流 |

### 过程：核对并交付一项已完成的寿险保单转让结算（`viatical_settlement_closing`）

#### 输入

##### 产品流

###### 结算工作所用电网电力（`settlement_office_electricity`）

匹配为该结算工作使用的实测场所及自营设备用电。扣除其他清单已覆盖的用电。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_electricity 计算的可归属电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 笔记本电脑制造份额（`settlement_laptop_manufacture`）

适用于结算中实际使用的笔记本电脑，且其制造未在其他已纳入的供应商清单中覆盖。运行电力和其他设备类型单独核算。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：依据 cp_device 计算的可归属笔记本电脑制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_device`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 结算记录托管存储服务（`settlement_hosted_archive`）

仅用于实际测得、可归属到结算结束前案件工作的外部存储，供应商清单须以 GB-hour 为单位。排除后续保存。增加其他信息通信技术交换流前，核实存储硬件、电力、传输及冗余覆盖范围。

- 选定流：结算记录托管存储服务
- 流属性/单位：存储数据量乘以时间 / GB-hour
- 数量规则：依据 cp_archive 确定的可归属存储数据量与时长乘积。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_archive`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 外购结算文件交付服务（`settlement_document_post`）

仅适用于实际寄递且可归属到该结算的邮件。匹配按路线、服务及寄递类别划分、以单件邮件为单位的运输清单。核实承运范围和包装，单独补充供应商清单未包含的重要运输环节。

- 选定流：一件结算文件邮件的寄递服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：依据 cp_post 确定的直接寄递件数或共享邮件的可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_post`
- 来源：`life-partners-annual-2003` `ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已交付且已核对的寿险保单转让结算（`completed_viatical_settlement`）

按相互匹配的去标识转让生效、实际支付收讫和结算交付记录计一项已确认服务。多方经手及多份收讫或结算文件归同一项已交付服务。

- 选定流：已完成且已核对的寿险保单转让结算服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_closing`
- 来源：`unsd-cpc3-viatical` `life-partners-annual-2003` `dminn-viatical-case-2008`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| separate_settlement_work | viatical_settlement_closing | 按参与方、阶段和相匹配的期间细分实测活动。各服务商或受托方实际开展的结算增量工作仅计一次。区分无关案件、获客、估值、投资分销和结算后的工作。 | `life-partners-annual-2003` `life-partners-quarter-2004` `ghgp-product-standard` |
| allocate_settlement_resources | viatical_settlement_closing | 对实测共享资源使用同一资源池和期间有凭证的物理分配因子。可采用信息通信技术的实测工作量或计量时长、办公用电的有记录占用时长，或者适用时的共享邮件质量。总量须为正，并核实归属因子量不超出总量。资源池包括范围外工作量。财务金额和保单价值仅作记录背景。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_closing | viatical_settlement_closing | completed_viatical_settlement | 受保护的行政状态摘录 | 假名化案件和原保单关联、来源类别、各方角色、行政受理和状态日期、保险人确认转让生效的凭证、实付收讫确认、结算交付渠道和经授权收件方角色、核对状态、冲回及截止时点 | 匹配服务商、签发保险人及适用时结算托管方留存的日期和去标识证明，使其关联同一案件。核实原持有人收讫及向经授权收件方交付结算记录的确认。先处理异常再计数。原始文件由各保管方留存。 | Item(s) | 每宗案件及重要状态更新 | 行政受理至已核对交付及声明截止时点 | 执行方与匹配的状态记录保管方 | 每声明的参考流 | 相互匹配的转让生效、实付收讫及交付凭证以及去标识审计关联 |
| cp_electricity | viatical_settlement_closing | settlement_office_electricity | 电量和工作量记录 | 实测供电、计量期、kWh 或实测状态功率及运行时间、活动范围、归属因子量与总量、重叠范围 | 将用电与同一供电和期间的纳入工作匹配。必要时按实际运行时间匹配实测功率，核对上游计量和嵌套计量。 | kWh | 各场所及量测期间 | 研究边界内的行政工作 | 工作场所与自营设备 | 每声明的参考流 | 计量或实测功率日志、分配因子及范围记录 |
| cp_device | viatical_settlement_closing | settlement_laptop_manufacture | 资产及使用记录与上游清单 | 实际设备类型、地点、纳入用量与总量、有凭证的终身使用量、制造范围 | 将记录的结算活动匹配实际设备，按可比的终身使用基准分配制造。运行用电另行建模。 | Item(s) | 各设备及活动期间 | 实际纳入的设备活动 | 使用对应设备的工作地点 | 每声明的参考流 | 匹配的资产、使用及终身使用记录和制造数据集 |
| cp_archive | viatical_settlement_closing | settlement_hosted_archive | 汇总存储活动与供应商清单 | 存储服务范围、地区、实测已存储 GB 数及小时数、供应方单位、硬件、电力、冗余和数据传输覆盖 | 对截至结算的相应存储数据量按实际时间积分。匹配供应商范围，区分供应商清单未计的重要组成部分和已计部分。 | GB-hour | 每个匹配的供应商期间 | 截至服务结束实际观察的结算相关存储 | 匹配的托管服务及地区 | 每声明的参考流 | 供应商服务单位及范围说明和使用量汇总日志 |
| cp_post | viatical_settlement_closing | settlement_document_post | 去标识寄件汇总及供应商清单 | 有记录的寄递件数、交付状态、承运服务、地区或路线类别、实际质量档、共享的归属运量和总运量、供应商纳入范围 | 将实际实体交付匹配到单位兼容的单件寄递清单。共享份额依据实测且兼容的服务数据计算。区分供应商已纳入的纸张及包装与另行采购的材料。具体地址留存于原始系统。 | Item(s) | 每次可识别的交付或承运商报告期 | 可归属到经确认结算的文件交付 | 承运商及实际匹配的派送路线类别 | 每声明的参考流 | 交付凭证、兼容单位、匹配服务范围及有凭证的共享份额 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_accepted_closing` | completed_viatical_settlement | 当已受理范围、保险人确认的变更生效、原持有人实付收讫、结算交付及核对状态均匹配时，计一个唯一服务。修订、收件方或受托活动不增加单位。 | cp_closing | 以 Item(s) 表示的已确认结算数量 | `life-partners-annual-2003` `dminn-viatical-case-2008` |
| `attribute_physical_resources` | settlement_office_electricity, settlement_laptop_manufacture, settlement_hosted_archive, settlement_document_post | 将实测直接数量与无重叠的共享份额相加。每项共享份额为已记录资源池数量乘以相关工作的物理分配因子量，再除以同一资源池和期间的正因子总量。制造使用有凭证的终身使用份额，存储按在范围内的时间对实测数据量积分。 | cp_electricity、cp_device、cp_archive、cp_post 及匹配的直接和共享测量值 | 各交换流可归属的物理数量或外购服务数量 | `ghgp-product-standard` `itu-ict-lca-2024` |
| `normalize_settlement` | all inventory rows | 单项已确认结算按交换流报告可归属数量。对可比的多项服务，将同类无重叠数量求和并除以符合条件、去重后的已完成结算正数量。单独报告失败、取消、冲回或待结案件，避免将其数量或活动外推为已完成产出。 | cp_closing 和兼容单位的归属数量 | 每声明参考流的数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_verified_closing` | completed_viatical_settlement | 要求实际发生、转让生效、实际收讫、结算交付和核对状态相互匹配。以受访问限制的经验证去标识关联进行证明。清单排除个人资料、健康和交易价值信息。 | cp_closing 匹配的状态证明和审计链 |
| `quality_activity_match` | all inventory rows | 核对地理、时间、角色、物理单位、采集证据和供应商范围。区分证实未发生、具备依据的排除以及数量缺失。记录未解决的重要投入，避免按财务数据估算。 | 初级活动日志、匹配的上游范围及物理分配凭证 |
| `quality_cohort_scope` | viatical_settlement_closing | 仅比较服务边界一致，以及各方角色、作业期间、经办渠道、外购工作及文件覆盖范围相容的情形。报告显著差异并核实分散或外包活动覆盖。 | 服务及比较组范围、供应商说明和活动记录 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_settlement_scope | viatical_settlement_closing | 核实既有寿险保单实际办理的指定类型转让结算。排除新保单签发或承保、咨询建议、作为清单交换流的贷款或资产购买、投资分销、后续经办及理赔。 | `unsd-cpc3-viatical` `life-partners-annual-2003` `dminn-viatical-case-2008` |
| validate_paid_closing | completed_viatical_settlement | 每项有条件纳入的结算恰计 1 Item(s)，须匹配保险人确认的变更生效、原持有人实际收讫和结算交付凭证。排除提案、冲回、待定、仅托管到账、记录关联不一致及重复计算的服务产出。 | `life-partners-annual-2003` `life-partners-quarter-2004` `dminn-viatical-case-2008` |
| validate_physical_model | all inventory rows | 核实已测分子单位、正且去重的结算分母、物理分配因子、供应商单位及边界和受保护的凭证。排除重复组成部分，禁止将费用、保单价值、保费及结算金额作为物理交换流或分配因子。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 一项已完成并已核对的寿险保单转让结算行政服务清单 |
| downstream_use | background_dataset |
| allowed_use | 有证据的单保单结算或匹配可比组的环境计量 |
| excluded_use | 金融、医疗、保险或法律建议、估值、资产购买或营销、保费管理、理赔或个人资料处理 |
| required_metadata | 参考流限定信息、各方角色与服务范围、假名化匹配生效日期、状态与结算、活动地理和时间范围、上游数据及分配边界 |
| required_quality_disclosure | 未知物理数量及范围、遗漏的重要活动、供应商和分配限制、单列的未完成状态及可比性限制 |
| update_trigger | 服务边界、参与方或供应商角色、文件渠道、核对条件或物理资源覆盖变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-viatical | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，子类 71190，第 384 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=384 | 其他金融服务中的 viatical settlement 服务。 |
| life-partners-annual-2003 | literature | Life Partners Holdings, Inc. 截至 2003 年 2 月年度报告，第 1 项，PDF 第 4–6 页，尤其是第 5 页。https://www.sec.gov/Archives/edgar/vprr/0302/03026490.pdf#page=5 | 已实际办结的同类结算及业务服务商、托管方、转让确认、原持有人付款和对买方交付确认件等角色及环节说明。具体交易的物理投入量须另行采集。 |
| life-partners-quarter-2004 | literature | Life Partners Holdings, Inc. 截至 2004 年 8 月 31 日 Form 10-QSB，第 2 项重要会计政策及相关结算业务，印刷第 13–14 页。https://www.sec.gov/Archives/edgar/data/49534/000106083004000341/mainbody.htm | 实际历史服务活动及业务合并报告、会计确认阶段和后续跟踪之间的区别。所选原持有人实付收讫须另行核对。 |
| dminn-viatical-case-2008 | literature | 美国明尼苏达联邦地区法院，民事案 07-3507（DWF/SRN），第 51 号文件，2008 年 5 月 8 日，PDF 第 6–8 页及第 13 页。https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_07-cv-03507/pdf/USCOURTS-mnd-0_07-cv-03507-0.pdf#page=8 和 https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_07-cv-03507/pdf/USCOURTS-mnd-0_07-cv-03507-0.pdf#page=13 | 具体案件中签署的结算协议、托管到账及权属变更生效（第 6–8 页），及法院核实的原持有人实际收讫（第 13 页）。结算交付收讫及实际活动量仍需另有前景凭证。 |
| ghgp-product-standard | standard | WRI 和 WBCSD，《产品生命周期核算与报告标准》，第 6–9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理活动数据、声明单位、边界、细分及匹配的分配方法。该服务实际前景数值须另行采集。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410，2024 年 11 月，第 I 部分第 7 节及附录 E。https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 信息通信设备、电力、供应商边界和活动数据。该服务实际前景数值须另行采集。 |
