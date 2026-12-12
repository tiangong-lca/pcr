---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-reinsurance-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 工业固定财产物质损失的比例临分再保险

## 1. 范围与适用性

本规则涵盖一项可单独识别的比例临时分保认购份额，在一段期间内已生效且完成核对的风险保障。再保险人根据逐项安排的合同，从直接保险人承接工业固定财产第一方物质灭失或损坏风险的约定份额。应识别实际承担风险的再保险人、一家分出人、签订的份额、可独立归属的固定财产范围及确切观察期间。本范围属于 CPC 3.0 子类 71434（其他财产再保险服务）的较窄部分。直接向被保险人出具的原保险属于 71334 所述直接财产保险范围。排除机动车、海运、航空、其他运输及货运再保险、71435 项下第三方责任再保险，以及 71439 剩余范围内的独立法律费用等非寿险服务。［来源 `unsd-cpc3-property-reinsurance`、`ukhl-lexington-placement`、`ukhl-lexington-scope`］

Lexington 案中，直接保险人对工业财产的物质灭失或损坏签发了条件差异保险。高等法院记录 Sentry Underwriting Agencies Ltd 于 1977 年 6 月 1 日认购一项比例临时分保份额，再保险在 1977 年 7 月 1 日生效，保障期为三年，至 1980 年 7 月 1 日。法院记载 Wasa International Insurance Company Limited 为其中一部分权益的承继方，AGF Insurance Limited 就诉讼接受其为另一部分权益的承继方。两者对应同一最初认购份额中的承继权益。英国上议院载明再保险分保条内容，分别描述其较广的保障权益和另行出具的责任保险。仅对能够证明可分离的工业固定财产物质损失权益适用本规则。［来源 `ewhc-lexington-subscription`、`ukhl-lexington-placement`］

英国上议院记录了 Lexington 根据直接保险实际支付的和解款，并就保障能否扩展到再保险期间之外的争议支持再保险人的上诉。直接保险和解款不足以证明争议金额已由再保险人支付，也不足以证明原保障期间的保费已结清。判决所载的分保条内容记录了历史保障。建模期间的实际合同关联、报告期核对及索赔状态须取自相关各方的记录。［来源 `ukhl-lexington-placement`、`ukhl-lexington-scope`］

排除合约分保、转分保、营业中断及无法分离的组合合同、仅提供经纪且不承接风险的服务，以及被保险财产的制造、运营、损失、修理或修复。仅纳入有记录且可归属至所选份额和期间的再保险索赔处理。实际支付赔款并非保障期间产出计数的必要条件。［来源 `unsd-cpc3-property-reinsurance`、`ukhl-lexington-placement`、`ukhl-lexington-scope`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-reinsurance-services |
| classification_refs | CPC 3.0 71434，较窄范围 |
| covered_products | 一项签订的独立比例临分份额对工业固定财产物质灭失或损坏提供的一段经核实及核对的风险保障 |
| excluded_products | 直接保险、运输类保障、第三方责任、营业中断、合约分保或转分保、单独经纪或法律费用服务以及被保险财产的生命周期 |
| representative_product | 一项独立认购的财产损坏风险份额，有据可查地生效，已完成期间管理及匹配的分出和分入核对 |
| production_route | 审查具体分保安排 → 接受并使份额生效 → 管理约定保障 → 核对期间及关联索赔状态 → 记录截止时点及有据的后续索赔处理结清 |
| market_state | 已提供并核对的声明期间风险保障，披露合格索赔及后续未结处理状态 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供并核对一段有凭据的、已生效的工业固定财产物质损失比例临分再保险保障 |
| How much | 每个分出人、实际承接风险的再保险人、认购权益及不重叠期间的唯一组合键计一项合格保障期间 |
| How well | 核对签订的财产范围、生效份额、生效日期、期间记录和截止时点，并关联分出方确认及再保险人已核对的结项。核查关联索赔并单独披露仍未结清的处理。 |
| How long or cycle | 纳入可归属的分保安排、观察期间内已生效的保障和首次结项。分别声明保障日期及时区、运营核对结项和索赔观察截止时点。后续合格索赔工作和实际处理结清在有凭据时单列。 |
| reference_flow_link | `reconciled_property_cover` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已核对的工业财产损坏比例临分再保险期间 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 化名化分出业务和认购权益组合键; 分出人和实际承保方角色; 适用时的受托与承继角色; 固定财产范围及可分离性; 已生效份额及有效期; 观察期间和首次结项; 索赔观察点及状态; 结项凭据及清单覆盖; 运营地区和供应商边界 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_property_interval` | reconciled_property_cover | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 通过 cp_cover 对每项唯一认购权益的不重叠合格期间计一次。研究使用分段期间时，要求有记录且互不重叠的报告期边界，涵盖各子期间的共同分保安排工作只归属一次。重复记录、批单、索赔档案、款项分录及后续未结业务处理不形成额外计数。有证据确认无合格索赔的已结项期间可以计数。未生效、未核实或未核对的保障不计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 为一项可识别的临分份额提交的范围明确的工业固定财产第一方风险 |
| starting_condition_role | foreground_start |
| product_classification_scope | 针对一项已认购权益及已核对的期间，已交付的比例临分财产风险保障及其可归属管理 |
| recursive_input_rule | 原直接保单和原财产范围作为文件依据。仅计入该期间所增量发生的分出、核保及管理。独立供应工作只链接一次。排除其他原有保单、转分保，以及财产或损失本身。 |
| upstream_dataset_requirement | 按技术、单位、地点、时间及上游范围匹配实际供电、终端制造、托管工作空间、外包文件审核和其他重要资源。识别供应商覆盖和重叠。 |
| disclosure | 声明观察的风险、已签订权益及其转移或变化、截止及结项依据、服务方和分出方角色、关联索赔的纳入与后续未结处理状态、活动及供应商覆盖、排除项与不确定性。保证合同及索赔信息保密。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_placement` | property_facultative_cover | 纳入可归属的资料接收及报价、风险筛查和分保安排，以及约定签订、生效和入账。纳入该安排所需分出方及受托方增量工作。依实际记录区分合同上的独立认购权益，并将固定财产份额与附加保障分离。排除直接获客、基础保险生产和其他合同的分保工作，其可归属的共享份额除外。 | `ewhc-lexington-subscription` `ukhl-lexington-placement` `ghgp-product-standard` |
| `boundary_active_cover` | property_facultative_cover | 纳入实际保障生效期间的管理及有记录的生效状态、份额和风险变化。核心保障清单截止于观察期间有记录的首次报告核对。要求合同、分出和分入记录相匹配。结项差异未解决或重要组合事项无法分离时，不得声明期间已完成。 | `ukhl-lexington-placement` `ukhl-lexington-scope` `ghgp-product-standard` |
| `boundary_claim_work` | property_facultative_cover | 区分常规份额管理和初步通知筛查，与可追溯地归属于承保份额和期间的后续再保险索赔处理。仅计入声明观察截止前可归属的工作。记录未决状态、单独计量的后续工作及实际处理是否已有结清凭据。未支付赔款无法证明未发生索赔工作，保障到期无法证明索赔最终结清。排除无关争议、其他期间的工作、直接面向被保险人的损失处理，以及实物修复或恢复。 | `ukhl-lexington-placement` `ukhl-lexington-scope` `ghgp-product-standard` |
| `boundary_physical_resources` | property_facultative_cover | 筛查纳入各方的实际办公场所、电力、设备、信息通信技术、外部审核、运输、耗材及直接排放。其他重要且可归属的资源、废物或排放分别列为独立交换流。保费、佣金、准备金、保障金额及赔款属于文件背景，不计入实物数量和分配驱动量。 | `itu-ict-lca-2024` `ghgp-product-standard` `ukhl-lexington-placement` |

## 6. 过程清单结构

将分保安排和生效、生效期间管理和结项、合格再保险索赔处理作为同一保障服务的不同阶段分开记录。归属各方增量工作，并核对分出人、经纪方、再保险人和供应商的覆盖重叠。按研究实际期间和技术识别实物资源，包括纸张、人工归档、运输、存储、废物流、设备或外购服务。仅当下列流卡所述活动和单位适用时使用。无合格索赔的期间无需归属关联索赔处理，仍保留可归属的保障及管理工作。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| property_facultative_cover | 提供并核对比例临分财产保障 | required | 有据记录一项签订权益下已生效的固定财产保障，并完成观察期间的核对和索赔状态查证 | foreground_production | 每声明的参考流 |

### 过程：提供并核对比例临分财产保障（`property_facultative_cover`）

#### 输入

##### 产品流

###### 涵盖活动用电（`property_reinsurance_electricity`）

用于分配到保障或索赔阶段的工作地点和自营系统的实际电网供电。核对嵌套场所与外购组成部分，并分别记录不同供电。

- 选定流：电网供电
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_electricity 取得可归属的用电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 笔记本电脑制造份额（`property_reinsurance_laptop`）

适用于可归属活动中实际使用且制造未纳入所链接清单的笔记本电脑。匹配实际设备与制造覆盖，通过实际供电对运行用电计一次。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按 cp_laptop 取得可归属的制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_laptop`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 托管再保险工作空间（`property_reinsurance_hosting`）

外部供应商实际托管索赔档案或合同相关工作，且匹配清单在对应范围以工作空间月计量时适用。识别已包含的组成部分，并单独记录未覆盖的重要存储、计算和传输。

- 选定流：托管再保险工作空间服务
- 流属性/单位：工作空间服务时间 / workspace-month
- 数量规则：按 cp_hosting 取得可归属的工作空间服务时间。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hosting`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 外包再保险索赔文件审核（`property_reinsurance_file_review`）

外部供应商对归属于本再保险范围的索赔实际进行有据可查的文件审核，且匹配清单使用审核人员工时时适用。排除原始现场检查、修理及无关诉讼。供应商报告单独资源时，建模相匹配的实物交换流，并排除与外购服务的重叠。

- 选定流：再保险索赔文件审核服务
- 流属性/单位：审核人员服务时间 / reviewer-hour
- 数量规则：按 cp_file_review 取得可归属且经核实的审核时长。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_file_review`
- 来源：`ukhl-lexington-scope` `ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已核对的财产风险保障期间（`reconciled_property_cover`）

要求认购权益、实际生效及经核实的期间结项均对应同一可分离的财产物质损失风险范围。单独记录范围内索赔工作及截止时点。在记录确认无合格索赔时，无须有匹配的赔款、通知或索赔档案。

- 选定流：已核对的工业财产损坏比例临分再保险期间
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_cover`
- 来源：`ewhc-lexington-subscription` `ukhl-lexington-placement` `ukhl-lexington-scope`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_lines_and_stages` | property_facultative_cover | 按参与方、合同权益、保障时间窗口和阶段细分工作，区分分保安排、日常管理及关联再保险索赔处理。仅在实际记录可识别所涉及权益和时间段时分配共享工作。经核实的后续索赔处理关联至同一产出。排除直接保险、其他承保权益及转分保工作。 | `ghgp-product-standard` `ukhl-lexington-placement` `ukhl-lexington-scope` |
| `allocate_physical_resources` | property_facultative_cover | 优先采用直接用量。以同一场所、系统或供应商期间内有据的实物关系分配共享资源，例如匹配的工作站占用时长或供应商负载。核实驱动量合计和嵌套覆盖。签订的风险份额、保额、估计损失、佣金或保费不表征实物资源消耗。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cover | property_facultative_cover | reconciled_property_cover | 受限的已签订分保、期间管理、对账及索赔状态记录 | 关联键、分出人及实际承保方、签订和生效日期、独立签订份额与财产范围、原始文件关联、批单、保障及实际观察日期、已核对报表及状态、匹配的通知和决定、截止时点及适用时的实际结清凭据 | 将签订的认购份额、实际生效、财产部分及分出和分入核对记录关联至同一期间。核实变动，并根据有记录的处理结果将已归属索赔与声明保障范围核对。经确认无合格索赔时如实记录，分别列明未解决的范围，并仅在有凭据时记为实际结清。 | Item(s) | 每个已归属期间、记录变动及关联索赔状态 | 可归属分保安排至期间结项及披露的索赔截止时点 | 承保方、分出方及实际可归属的受托工作 | 每声明的参考流 | 受限的实际保障、范围和已核对结项凭据及明确的截止状态 |
| cp_electricity | property_facultative_cover | property_reinsurance_electricity | 场所及设备表计记录和活动日志 | 场所、供电及期间、实测电量或按运行状态实测的功率及记录时长、阶段、涵盖活动、共享总量及供应商覆盖 | 按地点和阶段将用电及实测功率状态时长与实际活动匹配。核对场所总表和设备分表，对未覆盖共享供电采用有证据的驱动量。 | kWh | 各计量或记录的活动期间 | 截至期间结项的工作及单列的索赔活动 | 纳入各方办公场所与实际自营系统 | 每声明的参考流 | 电表或实测状态记录及时间和边界核对 |
| cp_laptop | property_facultative_cover | property_reinsurance_laptop | 资产与使用记录及制造清单 | 实际型号、工作地点与阶段、实测或登记使用量、有依据的总寿命期用量基准及制造覆盖 | 将实际设备使用与仅涵盖制造的清单匹配，按有记录的寿命期份额计算。其他终端类型分别建模。 | Item(s) | 每项设备及工作期间 | 声明截止时点前的涵盖活动 | 各参与方的工作地点 | 每声明的参考流 | 设备匹配、使用及寿命期凭据和供应商范围 |
| cp_hosting | property_facultative_cover | property_reinsurance_hosting | 托管工作空间清单及服务遥测数据 | 实际系统、托管地域、期间和参考单位、可归属负载及总量、电力、设备、存储及网络覆盖 | 将组成部分和阶段的实际服务使用量与供应商清单及有记录的负载相匹配。剔除已由其他来源覆盖的组成部分。 | workspace-month | 每个供应商统计期间 | 适用截止时点前涵盖的数字服务用量 | 实际托管系统及供应商地区 | 每声明的参考流 | 经核实的单位、活动份额和供应商覆盖 |
| cp_file_review | property_facultative_cover | property_reinsurance_file_review | 审核委托、供应商活动及匹配的上游清单 | 化名化匹配档案及阶段、涵盖任务、实际审核人员用时、地域、供应商清单、已包含的组成部分及重叠 | 将有记录的审核人员工时与合格再保险档案及外部服务边界匹配。核对已包含的设备、办公、数字及支持活动，排除其他顾问或事故处理工作。 | reviewer-hour | 每个已完成阶段或有记录的供应商期间 | 截至索赔截止时点有凭据的合格活动 | 外部服务方所在地和声明的审核范围 | 每声明的参考流 | 受限的任务及时长记录和匹配的供应商覆盖 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_interval` | reconciled_property_cover | 同一风险范围和观察期间已获接受、已生效并完成核对时，对唯一合格键计一次。计数前核查改变及可能重叠。按同一键跟踪合格索赔工作及其实际截止或结清。要求有记录支持所述索赔状态，未解决的处理另行列示。 | cp_cover | 已验收保障期间计数，单位 Item(s) | `ewhc-lexington-subscription` `ukhl-lexington-placement` `ukhl-lexington-scope` |
| `attribute_activity` | property_reinsurance_electricity, property_reinsurance_laptop, property_reinsurance_hosting, property_reinsurance_file_review | 将直接归属量与无重叠共享份额相加。以共享量乘对应驱动量再除以已核对的正总驱动量计算共享份额。设备制造采用寿命期基准，外购服务采用匹配的供应商范围。按核心保障工作和合格索赔工作分别保留各阶段结果。 | cp_electricity、cp_laptop、cp_hosting、cp_file_review 和驱动量记录 | 各交换和阶段的可归属用量 | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_intervals` | 所有清单行 | 单项已验收期间使用各交换流归属量。对声明的可比群组汇总匹配且不重叠的用量，并将各项交换流总量除以合格期间的正计数。采用一致的处理结清边界，或将实际索赔工作按同一产出分母单独披露。 | cp_cover、归属量和期间可比性证据 | 每声明的参考流的用量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope_and_close` | reconciled_property_cover | 核实实际承保人、原分出业务、认购份额、日期、范围、期间核对及索赔状态。独立确认原承保和承继角色的区别或权益转移。使用具有权限控制的权威记录，不公开被保险人、非公开金额或事故事实。 | cp_cover、已签订和生效记录及核对后的报表 |
| `quality_actual_work` | 所有清单行 | 匹配重要活动、实际技术、地点、单位、时间和供应商范围。分别记录有证据的未发生、有依据的排除及未知数量。范围外或未解决的工作不得计入合格索赔阶段。 | 任务及表计凭据、供应商清单及所涵盖索赔档案状态 |
| `quality_comparability` | property_facultative_cover | 比较须使用相当的财产范围、实际保障时长、工作量、参与方和外购组成。报告实际索赔观察和结清状态，无凭据时不得将搁置或未结索赔视为零。 | 已核对的分保安排及结项记录、实际截止时点和运营元数据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | property_facultative_cover | 要求有实际分出和承接一项可识别的比例临分风险，且第一方工业固定财产损失可分离。本方法排除直接保险、运输保障、第三方责任、合约分保及无法分离的组合分保。 | `unsd-cpc3-property-reinsurance` `ewhc-lexington-subscription` `ukhl-lexington-placement` |
| `validate_delivery` | reconciled_property_cover | 要求恰为 1 Item(s)，期间不重叠，且生效、实际保障和核对结项均有凭据。报价、未签字或未生效保障、重复分出或单独的赔款不能证明交付。核实纳入索赔工作的范围、实际状态和截止时点，披露未经查证的结清情况。 | `ewhc-lexington-subscription` `ukhl-lexington-placement` `ukhl-lexington-scope` |
| `validate_inventory` | 所有清单行 | 按阶段和参与方核实可归属资源用量及单位，要求供应商范围匹配且分配透明。不得重复计入资源或将财务数额作为实物流。记录重要缺口并与有证据的未发生区分。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一段已核对保障期间的比例临分固定财产再保险服务清单 |
| downstream_use | background_dataset |
| allowed_use | 在期间和索赔观察范围匹配时，建模可比的已交付工业固定财产临分权益 |
| excluded_use | 直接保险或其他分保、被保险人资产及运营、修理和修复影响、法律或索赔建议、保费或损失定价 |
| required_metadata | 参考流限定信息、承保份额和不重叠期间的凭据、控制日期及核对、角色和供应商边界、索赔范围和结清披露及实物分配 |
| required_quality_disclosure | 结项限制、历史和实际保障匹配、活动省略、实物用量、供应商重叠及可比性 |
| update_trigger | 风险范围、认购权益或期间、运营和受托工作、实际索赔结清或实物覆盖变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-property-reinsurance | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 386 页直接财产保险子类 71334 及第 388 页再保险子类 71431–71435 和 71439。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388 | 其他财产再保险，以及直接保险、运输、一般责任和剩余服务的边界。 |
| ewhc-lexington-subscription | literature | Wasa International Insurance Company Ltd v Lexington Insurance Co [2007] EWHC 896 (Comm)，第 1–2、6–10 段。 https://www.bailii.org/ew/cases/EWHC/Comm/2007/896.html | 实际比例临分安排、已生效的保障期间、Sentry 认购及不同承继权益。用于确定实际分保安排。 |
| ukhl-lexington-placement | literature | Lexington Insurance Company v AGF Insurance Limited and Wasa International Insurance Company Limited [2009] UKHL 40，第 9、12–24 段。 https://publications.parliament.uk/pa/ld200809/ldjudgmt/jd090730/lexing-1.htm | 条件差异财产保险的实际安排及期间、原保险和解、临分范围、单独责任保单及支持上诉。未证明有可归属的后续再保险付款。 |
| ukhl-lexington-scope | literature | Lexington Insurance Company v AGF Insurance Limited and Wasa International Insurance Company Limited [2009] UKHL 40，第 29–39 段，特别是第 32–38 段。 https://publications.parliament.uk/pa/ld200809/ldjudgmt/jd090730/lexing-2.htm | 保障条款及期间的区别、原保险和解与再保险处理的区别，以及保单及保费结清证据的限制。未提供运营资源清单。 |
| ghgp-product-standard | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算及报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、前景系统、原始活动数据以及按细分和实物关系分配。未提供案例专用用量。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410（2024 年 11 月），第一部分第 7 节及附录 E。 https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 设备、运行用电、共享数字设施和供应商边界。未假定历史技术或用量。 |
