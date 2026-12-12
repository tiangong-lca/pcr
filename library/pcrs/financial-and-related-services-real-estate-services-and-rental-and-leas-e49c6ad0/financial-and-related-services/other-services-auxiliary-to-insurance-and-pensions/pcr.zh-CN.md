---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-auxiliary-to-insurance-and-pensions
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 年度养老金待遇结单发行服务

## 1. 范围与适用性

本 PCR 适用于受委托的养老金行政服务商为待遇确定型计划的一名符合条件的现有成员核验、编制并发行一份标准年度养老金待遇结单，且基金客户对相应期次验收通过。按实际授权与发行凭证区分委托基金、主管机构、受委托的交付机构、实际执行和支持供应商以及成员角色。CPC 3.0 子类 71690 涵盖养老基金行政管理，本 PCR 覆盖其中范围更窄的年度结单发行服务。[来源 `unsd-cpc3-pension-admin`、`hf-statement-issuance-2025`、`hf-admin-contract-chain-2025`、`havering-statement-2025`]

哈默史密斯和富勒姆养老基金 2025 年 9 月行政管理报告记载，实际执行方 LPPA 已发行年度待遇结单，并列出报告时点的例外。同一报告将哈默史密斯和富勒姆委员会列为基金主管机构，并记载该机构与兰开夏郡委员会签约，后者另将义务分包给 Local Pensions Partnership Limited。基金单独的 2024/25 年度报告记载该报告期内受到监督的行政管理安排。黑弗灵 2025 年 12 月地方养老金委员会记录独立证实 LPPA 实际向在职和递延成员发行待遇结单，并区分了基金估值及税务相关的养老金储蓄结单。伦敦养老基金管理局 2019/20 年度报告记载另一项实际委托管理业务，并介绍电子和邮寄渠道。各基金、期间及凭证分别使用。[来源 `hf-statement-issuance-2025`、`hf-admin-contract-chain-2025`、`hf-pension-annual-2025`、`havering-statement-2025`、`lpfa-annual-2020`]

公开汇总记录证实基金层面实际发生结单交付。单份结单研究须取得符合条件的成员和报告期次的去标识关联、基金客户验收和适用渠道的发行确认。已记录成员收讫或委托范围要求收讫时，须单独核实。成员实际收讫及物理活动量须另有凭证。[来源 `hf-statement-issuance-2025`、`havering-statement-2025`、`lpfa-annual-2020`]

排除独立精算（71630）、投资或资产管理（71640）、团体养老金承保（71313）、待遇支付或供款处理、税务报告、个人咨询，以及作为最终产出单独销售的软件、印刷及邮寄服务。归属明确、无重叠的外包环节可作为发行的投入。[来源 `unsd-cpc3-pension-admin`、`havering-statement-2025`、`lpfa-annual-2020`、`ghgp-product-standard`]

## 2. 产品类别标识

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-auxiliary-to-insurance-and-pensions |
| classification_refs | CPC 3.0 71690，范围更窄 |
| covered_products | 待遇确定型计划一名符合条件的现有成员的标准年度结单，已完成行政核验和发行，并获委托基金验收 |
| excluded_products | 新参保、养老金计算建议、精算估值、基金投资、承保、待遇支付或供款、税务报告、独立印刷或软件，以及未来或发行失败的结单 |
| representative_product | 受委托发行的一份已验收的成员期次年度结单，有渠道和核对记录支持 |
| production_route | 接收经授权的年度结单工作 → 核验适用输入及版本 → 编制并通过约定渠道发行 → 核对状态及相关异常 |
| market_state | 通过已确认渠道实际向合格收件方发行，匹配基金验收与期次，截至观察时点已完成核对 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 为一名符合条件的现有成员发行一份验收通过的标准年度待遇确定型养老金结单 |
| How much | 同一计划、成员和报告期次计一项行政管理产出 |
| How well | 匹配委托范围验收、适用的成员状态、正确期次、已验收结单版本、合格电子发布或邮寄及经核对的状态 |
| How long or cycle | 自接收观察报告期的受委托结单工作起，至声明截止时点前确认发行并完成状态核对。记录发行和实际观察到的异常日期。 |
| reference_flow_link | `accepted_issued_annual_statement` |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已发行且验收的年度养老金待遇结单服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 假名化计划及成员期次关联; 已核实的资格与观察状态; 委托服务与实际参与方角色; 已验收版本及正确期次; 实际发行渠道及凭证; 核对截止时点及异常状态; 地理和供应商边界; 成员收讫证据范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_issued_statement` | accepted_issued_annual_statement | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_issue，每个符合条件的计划、成员及报告期次仅计一份验收通过且已发行的结单。更正、补发、多渠道及成员记录状态变更均关联同一单位。待处理、误发、拒绝或尚未解决的退回件不计入已完成数量。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 独立受委托的行政服务商已经受理现有计划年度结单周期的授权工作 |
| starting_condition_role | foreground_start |
| product_classification_scope | 为待遇确定型计划一名实际符合条件的现有成员核验、发行及核对已验收的年度结单 |
| recursive_input_rule | 服务于同一次发行的可归属行政和委托活动只计一次。归属前识别委托方、委托链各方、执行方和供应商。重要外部活动可作为投入，避免重复计入。 |
| upstream_dataset_requirement | 按实际渠道、技术、单位、期间和作业地理范围匹配用电、设备、信息通信服务、印刷、纸张、包装及邮寄清单。核实各组成部分及供应商范围。 |
| disclosure | 说明符合条件的团体和报告期次、验收标准、实际渠道、发行及异常状态、收讫凭证、资源与供应商范围及重要数据缺口。保护成员原始记录。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_verify_statement` | issue_annual_pension_statement | 纳入对已核准输入的可归属核验、验收通过的结单版本、批次编制、发行专用检查和委托客户验收。仅保留活动汇总和受保护的去标识记录关联。排除一般例行维护、新参保、单独精算服务和咨询。 | `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `havering-statement-2025` `ghgp-product-standard` |
| `boundary_actual_channel` | issue_annual_pension_statement | 纳入可确认的实际门户发布或邮政交接以及关联的发行工作。电子发行须有面向预期合格收件方的实际可用凭证，以及研究范围所要求的通知。邮政发行须有按约定路线交寄的凭证，截止时点无待解决的失败或退件状态。适用时另行核实实际收讫。副本、更正和补发活动归同一结单。 | `hf-statement-issuance-2025` `havering-statement-2025` `lpfa-annual-2020` |
| `boundary_exceptions` | issue_annual_pension_statement | 截至规定时点，纳入验收版本所需的可归属更正及异常处理。区分待解决及未成功的工作，披露处理方式，并以完整的适用资源池分配共享资源。排除发行后成员使用和无关的后续管理。 | `hf-statement-issuance-2025` `havering-statement-2025` `ghgp-product-standard` |
| `boundary_material_resources` | issue_annual_pension_statement | 纳入可归属的工作场所、设备、托管及实际渠道资源。筛查内外部用纸、打印耗材、包装、数据传输、运输、废物和直接排放。将重要缺失数量保留为缺口。养老金余额、供款、待遇和费用仅作记录背景。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. 过程清单结构

分别核算凭证核验、批次编制、渠道发行和异常处理。按实际参与方和阶段归属资源。电子和纸质渠道分别记录，或者披露实际组合及共享范围。仅使用汇总或去标识活动日志。筛查全部重要投入、废物流和排放，连接相容的供应商清单并避免重复。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| issue_annual_pension_statement | 校验并发行一份验收通过的年度养老金待遇结单 | required | 受委托实际发行年度结单，具有合格成员和期次、客户验收以及已核实的发行事件 | foreground_production | 每声明的参考流 |

### 过程：校验并发行一份验收通过的年度养老金待遇结单（`issue_annual_pension_statement`）

#### 输入

##### 产品流

###### 结单工作所用电网电力（`statement_office_electricity`）

按实际结单工作与已核实供电匹配工作场所及自营设备用电。核对嵌套计量及外购信息通信技术覆盖。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 确定的可归属实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 笔记本电脑制造份额（`statement_laptop_manufacture`）

对实际使用且供应商清单未覆盖的设备纳入制造份额。设备运行和其他重要设备类型分别建模。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：由 cp_device 确定的可归属笔记本电脑制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_device`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 结单编制或发布所用托管计算（`statement_hosted_processing`）

外部计算服务有按实际配置、以实例小时计的匹配清单时使用。核实硬件、处理用电、存储和网络覆盖。筛查单独采购的重要基础设施并采用兼容单位。

- 选定流：结单托管处理服务
- 流属性/单位：指定配置的计算实例时长 / instance-hour
- 数量规则：由 cp_host 确定的可归属指定配置实例时长。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_host`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 外购实体结单印刷（`statement_printed_impression`）

实际外购印刷具有按实际用纸与配置、以印刷面计的匹配清单时使用。核实纸张、着色耗材及印后处理是否包含。仅对其边界外另行供应的重要材料补充建模。

- 选定流：外购结单单面印刷服务
- 流属性/单位：印刷面数量 / impression
- 数量规则：由 cp_print 确定的直接印刷面及可归属共享印刷面。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_print`
- 来源：`lpfa-annual-2020` `ghgp-product-standard`

###### 纸质结单外购邮寄（`statement_postal_dispatch`）

实际承运交寄有按服务、地理范围和质量档划分、以单件邮件计的兼容清单时使用。核实包装及承运范围。排除与已验收年度结单无关的函件和重复运输环节。

- 选定流：一件结单邮件的寄递服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：由 cp_post 确定的实际可归属邮件数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_post`
- 来源：`lpfa-annual-2020` `ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收年度养老金结单发行（`accepted_issued_annual_statement`）

按已去标识的资格、期次、验收和实际合格渠道凭证计一份已验收发行。副本及成功替换版本沿用同一计划成员和期次标识。

- 选定流：已发行且验收的年度养老金待遇结单服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_issue`
- 来源：`unsd-cpc3-pension-admin` `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `havering-statement-2025`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_statement_work` | issue_annual_pension_statement | 按基金、合格期次、实际发行路径、参与方及阶段细分作业。分配共享负荷前，先直接归属可确认的校验、编制、发行与更正。各分包活动仅计一次，并单列未成功发行实际发生的工作。 | `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `ghgp-product-standard` |
| `allocate_statement_resources` | issue_annual_pension_statement | 对同一资源和期间采用有凭证的物理分配因子，例如办公用电的占用时间、托管负荷的实测计算活动，或兼容的印刷面和邮寄运量。采用完整且为正的实测资源池，核实各归属量不超过总量。成员人数和待遇或账户值不作资源量。合格且验收的结单数仅作为产出分母。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_issue | issue_annual_pension_statement | accepted_issued_annual_statement | 受限访问的委托、校验及发行状态证明 | 假名化计划及成员期次关联、观察资格及角色、已验收版本与委托范围、申报渠道、实际发行状态和日期、所需通知或交寄证明、更正和退件状态、收讫凭证及截止时点 | 按已验收范围、版本、资格和报告期次匹配实际电子发布或邮政交接。核实发行异常，并在保管方权威记录中合并同份相关版本及渠道。仅采集去标识状态。 | Item(s) | 每次发行或状态变更 | 自受委托结单工作至核对截止 | 委托机构及实际执行方 | 每声明的参考流 | 客户验收、来源校验及渠道实际发行或交接的受保护关联 |
| cp_electricity | issue_annual_pension_statement | statement_office_electricity | 计量与活动工作量日志 | 实测 kWh 或实测功率与使用时长、电表范围与期间、供电地点、作业阶段和纳入与总工作量、供应商覆盖 | 在各地点将计量值或有凭证的功率时间积与委托作业匹配。归属共享用电前核对电表重叠及外购服务已涵盖的用电。 | kWh | 每个场所及实测期间 | 截至截止时点纳入的校验、编制及发行作业 | 实际办公场所和自营信息通信系统 | 每声明的参考流 | 匹配的计量或功率和时间记录及供应商边界 |
| cp_device | issue_annual_pension_statement | statement_laptop_manufacture | 资产使用记录及匹配设备清单 | 设备类型、实际地点、纳入用量及有凭证的终身使用量、制造边界 | 将作业匹配实际设备。对匹配的制造清单采用实测或有凭证的终身使用份额。运行另行建模。 | Item(s) | 每个相关设备及期间 | 纳入阶段的设备使用 | 观察到的设备使用地点 | 每声明的参考流 | 匹配资产、使用和终身使用量凭证及制造范围 |
| cp_host | issue_annual_pension_statement | statement_hosted_processing | 供应商使用日志及兼容资源清单 | 实际配置、地区、运行期、使用的实例时长、共享时的相关与总工作量、硬件电力存储及传输范围 | 按兼容服务清单的确切单位和范围匹配实际供应商活动及配置。分配实测的共享使用量，剔除与另供资源重叠的部分。 | instance-hour | 每个纳入批次或供应商期间 | 校验、编制或发行所需的实际处理范围 | 已知供应商地区和基础设施 | 每声明的参考流 | 配置和使用量匹配、覆盖和地理凭证 |
| cp_print | issue_annual_pension_statement | statement_printed_impression | 印刷生产记录及供应商清单 | 实际印刷面数量、纸张及印刷配置、失败及重印范围、申报地点及所含材料、纳入及批次总用量 | 将相关作业阶段和可归属印面匹配实际工单和供应商单位。区分有记录的可归属重印及废弃量。记录清单内材料和印后处理，以及其他无重叠的投入。 | impression | 每项印刷工单或兼容批次 | 纳入邮寄路线的实际生产 | 实际印刷供应商及地点 | 每声明的参考流 | 已验证的兼容印刷面测量、介质类别及范围 |
| cp_post | issue_annual_pension_statement | statement_postal_dispatch | 去标识交寄及承运负荷记录 | 实际邮件件数或实测份额、路线及质量档、方式及状态、供应商地点及所含运输和包装、共享负荷凭证 | 将已验收结单的交寄匹配实际外购运输及兼容承运清单。识别同一验收结果的可归属退回和补发数量，并按记录范围核对包装及共享区段。收件地址留在原始系统。 | Item(s) | 每次承运交接及报告期 | 截至截止时点实际纳入的交寄及关联处理 | 实际承运服务及路线类别 | 每声明的参考流 | 交寄或承运记录及匹配的服务、线路和包装范围 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `confirm_unique_statement` | accepted_issued_annual_statement | 符合资格的成员、正确报告期次及已验收版本与发行确认及截止时点的核对状态相符时，计一项。合格替换版本仅沿同一标识计一次。排除尚未发行、拟发行或待解决案件。 | cp_issue | 以 Item(s) 表示的去重已验收发行结单数量 | `hf-statement-issuance-2025` `hf-admin-contract-chain-2025` `havering-statement-2025` |
| `attribute_statement_resources` | all input rows | 按阶段及渠道加总兼容的实测直接数量及无重叠的共享份额。共享份额为实测池量乘以该池归属因子量，再除以同一资源池和期间的正因子总量。设备制造采用有凭证的终身使用份额。 | cp_electricity、cp_device、cp_host、cp_print、cp_post 和实测分配因子记录 | 按兼容交换流及渠道的可归属数量 | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_statement_inventory` | all inventory rows | 一份结单按确认发行报告各物理或外购数量。可比观察组内，同类无重叠数量分别求和，再除以去重且已验收已发行的结单正数量。披露实际渠道组成，说明任何遗漏的重要共同工作。单列未发行或待解决状态。 | cp_issue 以及按渠道及范围归属的数量 | 每声明参考流的数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_confirm_issued` | accepted_issued_annual_statement | 保留委托、资格、正确期次、已验收版本、实际合格渠道和已核对状态的去标识凭证。区分有凭证的成员收讫、收讫凭证不可得及委托要求的成员收讫。 | cp_issue 匹配的发行或交接凭证与客户证明 |
| `quality_physical_inventory` | all inventory rows | 核实实际物理活动、分子单位、地理范围、观察窗口及供应商覆盖且无重叠。区分已证实未发生、有依据的排除和待解决测量值。明确保留重要数量缺口。 | 匹配的活动日志、供应商清单和分配范围 |
| `quality_compare_channels` | issue_annual_pension_statement | 比较相容的委托、行政角色、成员期次范围、发行渠道及验收和异常条件。若影响物理模型，报告实际观察的数字或邮寄渠道构成、基础设施变化及地理差异。 | 渠道和期间元数据、案件状态汇总及运行记录 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_delegated_statement` | issue_annual_pension_statement | 根据委托与实际行政生产核实受托服务商、委托基金及相关支持方角色。排除精算或投资工作、待遇支付、承保，以及作为最终产出的独立印刷、软件或寄递服务。 | `unsd-cpc3-pension-admin` `hf-admin-contract-chain-2025` `havering-statement-2025` |
| `validate_release_count` | accepted_issued_annual_statement | 要求期次正确、电子或邮政实际发行合格且异常已核对的一份验收发行，以 Item(s) 计量。排除仅编制、待处理、误发、未解决的退回和同一验收结单的重复记录。委托要求成员收讫时须取证。 | `hf-statement-issuance-2025` `havering-statement-2025` `lpfa-annual-2020` |
| `validate_statement_footprint` | all inventory rows | 核实物理量和外购服务计量单位、正且去重的产出分母、供应商和阶段重叠及声明的渠道范围。排除将成员人数作为物理资源量，也排除以账户余额、供款或给付充作交换流和分配因子。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 一份已验收年度养老金待遇结单发行服务的清单 |
| downstream_use | background_dataset |
| allowed_use | 对有委托、发行路线和验收凭证的实际可比待遇确定型年度结单管理服务建模 |
| excluded_use | 待遇咨询或支付、个人养老金资料使用、精算或资产决策、保险承保或独立采购服务 |
| required_metadata | 参考流限定信息、验收发行与成员期次范围、实际渠道和各方、资源与时间覆盖、异常及分配凭证 |
| required_quality_disclosure | 缺失的实测数量、未确认的状态或收讫、渠道和地理范围、供应商重叠和数据缺口 |
| update_trigger | 受托范围、资格定义、结单或交付路线、验收状态、供应商范围或重要资源覆盖变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-pension-admin | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，子类 71690，第 393 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=393 | 养老基金行政管理，以及同页相邻的精算和基金管理服务。 |
| hf-statement-issuance-2025 | literature | 哈默史密斯和富勒姆养老基金委员会，2025 年 9 月 9 日《养老金行政管理更新》，独立议项 PDF 第 3 页第 8 段，会议材料第 61 页。https://democracy.lbhf.gov.uk/documents/s132322/Administration%20Update%20090925%20FINAL.pdf#page=3 | LPPA 实际向基金部分成员发行年度待遇结单，以及报告时点的例外。 |
| hf-admin-contract-chain-2025 | literature | 同一委员会报告，独立议项 PDF 第 2 页，Legal Implications 部分。https://democracy.lbhf.gov.uk/documents/s132322/Administration%20Update%20090925%20FINAL.pdf#page=2 | 受领基金记载的主管机构、主合同及分包角色。运营报告另行使用 LPPA 名称。 |
| hf-pension-annual-2025 | literature | 哈默史密斯和富勒姆养老基金 2024/25 年度报告，独立附录 PDF 第 40 页，计划行政管理，会议材料第 109 页。https://democracy.lbhf.gov.uk/documents/s132802/Appendix%206%20Pension%20Fund%20Annual%20Report%202024-25.pdf#page=40 | 受监控的委托交付，以及另一个较早报告期内的年度结单报告。 |
| havering-statement-2025 | literature | 黑弗灵地方养老金委员会，2025 年 12 月 16 日，公开会议材料 PDF 第 73 页，养老金行政管理策略任务 1.4.4。https://democracy.havering.gov.uk/documents/g8129/Public%20reports%20pack%2016th-Dec-2025%2016.00%20Local%20Pension%20Board.pdf?T=10#page=73 | 另一委托基金及 LPPA 实际向在职和递延成员发行。相邻任务区分精算资料及税务相关结单。 |
| lpfa-annual-2020 | literature | 伦敦养老基金管理局 2019/20 年度报告，PDF 第 10 及 114 页，基金行政管理与沟通。https://www.lpfa.org.uk/download/LPFA%20Annual%20Report%202019-2020.pdf#page=10 和 https://www.lpfa.org.uk/download/LPFA%20Annual%20Report%202019-2020.pdf#page=114 | 另一项外包服务实际发行年度结单。纸质邮寄及电子渠道是范围实例。 |
| ghgp-product-standard | standard | WRI 和 WBCSD，《产品生命周期核算与报告标准》，第 6–9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 声明功能单位、活动边界、直接细分和按物理依据分配。个案数量须另行取得。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410，2024 年 11 月，第 I 部分第 7 节及附录 E。https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 信息通信设备与共享服务边界、电力和基础设施凭证。个案数量须另行取得。 |
