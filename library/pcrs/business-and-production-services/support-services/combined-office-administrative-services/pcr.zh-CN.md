---
pcr_id: pcr.business-and-production-services.support-services.combined-office-administrative-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 按季度交付的常规办公室行政外包组合服务

## 1. 范围与适用性

适用于在美国境内由法律主体独立的外部供应商向企业客户交付的一整自然季度常规办公室行政组合服务。供应商承担组合交付责任。客户收到并验收同一组合涵盖的至少两种不同常规职能的工作，双方核对适用费用及其更正。可纳入常规文秘或接待、普通发票处理或记账、档案管理以及常规人事或薪资事务。同一职能下的两项任务、两张发票或两名派工人员不足以构成组合。依据该季度生效的合同核实各纳入职能实际交付的工作。

Anworth Mortgage Asset Corporation 和 Pacific Income Advisers（PIA）于 2008 年 7 月 25 日及 12 月 29 日签署协议。12 月协议确认双方分别为马里兰州和特拉华州注册法人，并列明行政和文秘、记账、人事及接待等约定服务，规定按季度计算及后付。2009 年 4 月委托投票说明书确认了合同沿革，并披露双方为关联方。结算条款以已签署的协议为准。Anworth 截至 2009 年 3 月及 6 月的季度报告披露 PIA 提供行政及相关服务，并报告这些季度内已付费用。经审计的 2009 财年报表将已付行政服务协议费用与 PIA 办公场所转租费分别披露。双方为法律主体独立的关联方。披露的组合还包含本规则所选常规职能之外的其他服务及设备。公开记录证实该经常性安排实际运行并按期收费。应依据前景记录核实某季度实际交付和验收的职能，以及每笔付款结算的服务期间。

CPC 3.0 小类 85931 涵盖按合同或收费提供的日常办公室行政组合服务。本规则仅适用于所定义的季度外包组合。排除独立复印、邮寄、文件编制、审计、专业会计或咨询、人员供应、投资管理、投资组合会计与交易、单独的房地产租赁、独立 IT 支持或设备供应。供应商用于实现组合服务的场所、设备或外购数字服务，如有证据可归属且与独立产出不重叠，可纳入办公室服务清单。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.combined-office-administrative-services |
| classification_refs | CPC 3.0 85931 综合办公室行政服务，范围较窄 |
| covered_products | 法律主体独立的供应商根据同一组合向美国企业提供多种常规行政职能，整季度已验收并完成费用核对 |
| excluded_products | 单项办公室职能、人员供应、独立审计或咨询、投资或投资组合运营、单独租赁、设备供应或独立 IT 服务 |
| representative_product | 在同一外包办公室支持合同下收到的一整季度常规文秘及薪资事务组合服务 |
| production_route | 确认合同职能及有效服务期间 → 交付并记录常规工作 → 逐项核对已纳入职能的履约与验收 → 结清期间及适用费用 |
| market_state | 已履行整季度，各纳入职能均有记录并验收，约定费用和更正已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 法律主体独立的外部供应商在同一合同组合下向一个客户提供多种常规办公室行政职能 |
| How much | 1 项已验收并核对的整季度办公室行政组合服务 |
| How well | 记录至少两种不同职能的履约及客户验收，并提供适用的已获批准费用及更正记录 |
| How long or cycle | 一个完整自然季度的服务及可归属的前期准备和收尾工作，直至声明的证据截止日 |
| reference_flow_link | accepted_office_bundle |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收并核对的整季度常规办公室行政外包组合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 脱敏的供应商和客户键以及各自法律主体与关联方重叠情况; 合同以及生效的修订或范围版本; 整季度日期以及报告批组和证据截止日; 已交付职能组合及服务等级或工作量; 按职能提供的履约与客户验收证据及脱敏记录链接; 适用费用及结算核对和更正状态; 场址和交付方式及任务资源覆盖; 分离的服务及分配方法和缺口 |

原生单位 Item(s) 的换算系数为 1。同一客户、合同和完整季度计一个组合，发票数、人员数、工作记录数及费用均不增加计数。应在前景数据集元数据或数据集所引用的可追溯受保护记录中声明限定信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_quarter_bundle | accepted_office_bundle | 物品数量 | Item(s) | 采用 cp_acceptance 对每个合格且已核对的原始组合期间计一次，采用合格总数 N 作为清单共用分母。 |
| keep_exchange_units | 清单行 | 各交换的流属性 | 各交换的单位 | 将每项可归属资源的数量除以 N，保持实测或供应商报告的分子单位。仅有工时或收费不足以确定交换量或参考流计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 存在法律主体独立的供应商、生效的常规办公室服务组合及适用客户服务期间 |
| starting_condition_role | 可归属前景服务准备及经常性交付的起点，含有凭证的可复用准备工作份额 |
| product_classification_scope | CPC 3.0 85931 合同办公室行政服务，限于已交付并验收的整季度常规组合 |
| recursive_input_rule | 将已证实可归属的能源、设备、耗材、外购投入及废物处理纳入上游，确保交换边界互不重叠 |
| upstream_dataset_requirement | 匹配实际数量单位、服务或产品范围、技术、地区及期间，核查供应商是否已涵盖相关设备、能源及处理 |
| disclosure | 声明供应商及客户角色、关联关系或共享人员和场址、职能组合及日期、已验收工作及更正、排除项、未匹配交换和分配限制 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_delivery | 供应商活动 | 纳入可归属的准备、常规服务交付、移交和客户验收支持。人员或设施同时服务供应商及客户时，依据合同和工作量凭证核实责任。 | anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |
| split_deliverables | 供应商至客户边界 | 将专业审计与咨询、投资及单独供应的人员、房产、设备、通信和 IT 产出分开。常规组合所占用的实际资源有证据可归属且与分开产出的资源无重叠时，可计入清单。无法分离重大份额时暂停定量使用。 | unsd-cpc-3, anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |
| cover_upstream | 设施、设备及外购服务 | 查明活动实际场址及能源和设备的核算责任。筛查供暖、制冷、用水、材料与墨粉、自有和供应商硬件的生产及报废、数字托管或通信、邮政运输、重要出差、废物及直接排放。逐项验证和加入各项重要交换，记录排除项。 | anworth-pia-dec-2008, ghg-product-standard |
| period_close | 期间截止日 | 将相关前期准备、后续返工及批准的更正关联至原组合期间。季度结束后结算不改变服务所属期间。资格判定与资源核对采用同一截止日，识别需后续修订的迟发现更正。 | anworth-pia-dec-2008, anworth-2009-quarter-reports, ghg-product-standard |

## 6. 过程清单结构

以实际经营和采购记录核实适用的示例前景交换定义。逐项记录其他重要交换。每种常规职能均应保留工作和验收记录，即使共用过程及资源池。查明无纸化和远程工作实际采用的资源。用实际记录说明排除理由，并量化重要的替代资源，包括可归属的远程办公场所或托管负荷。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| perform_admin | 开展合同规定的常规行政工作 | required | 合同组合有效且已实际交付至少两种合格职能 | 交付有记录的职能 | 每项验收组合的资源 |
| handle_records | 办理记录和日常函件 | conditional | 可归属于合格组合职能的单独采购或实体处理 | 存放或传递支持性办公记录 | 每项验收组合的资源 |
| close_package | 确认并核对服务季度 | required | 客户验收及费用核对可关联实际服务工作 | 记录验收交付及财务结清 | 1 项已核对的整季度组合 |

### 过程：开展合同规定的常规行政工作（`perform_admin`）

#### 输入

##### 产品流

###### 办公室用电（`office_electricity`）

采用设施或设备分表用电。共用时，将归属的设备用电及相应设施共用负荷与设施合计核对。

- 选定流：办公室供电点的外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的办公用电 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`

###### 复印纸（`copy_paper`）

使用此类纸张时，纳入与实际纸张规格匹配的耗用量。有单独凭证的其他纸张规格按不同交换量化。

- 选定流：白色无涂层办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：可归属复印纸质量 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_paper`
- 来源：`ghg-product-standard`

#### 输出

##### 废物流

###### 分类废办公复印纸（`waste_office_paper`）

适用时纳入物理分拣后交付有记录的废物处理的纸张。保留废物交接记录，排除已被核实外购服务覆盖的废物。

- 选定流：分类废办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：可归属的分类废办公复印纸 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard`

### 过程：办理记录和日常函件（`handle_records`）

#### 输入

##### 产品流

###### 外购实体档案存储（`physical_archive`）

有相应采购时，纳入供应商记录的可归属常规行政工作的档案箱占用日。匹配存储服务，并核查运输与设施能源覆盖范围。

- 选定流：实体档案箱存储服务
- 流属性/单位：存储占用时间 / carton-day
- 数量规则：可归属的档案箱日除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_archive`
- 来源：`anworth-pia-dec-2008`, `ghg-product-standard`

###### 普通信函投递（`letter_dispatch`）

计量在同一经核实的邮政产品及重量档位中发出的普通信函。区分邮政服务与独立批量邮寄产出及已经覆盖的运输。

- 选定流：经核实重量档位的国内普通信函邮政服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：邮政供应商接收的可归属普通信函件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_post`
- 来源：`unsd-cpc-3`, `ghg-product-standard`

### 过程：确认并核对服务季度（`close_package`）

#### 输出

##### 产品流

###### 经确认验收的季度综合行政服务（`accepted_office_bundle`）

依据匹配的合同、组合内各项履约记录、客户验收和最终费用及更正核对，计入一项合格的组合服务。

- 选定流：已验收并核对的整季度常规办公室行政外包组合服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：`unsd-cpc-3`, `anworth-pia-dec-2008`, `anworth-2009-audited`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_before_allocation | 共用人员、设备及场址 | 按范围、客户、场址和职能拆分可直接追溯的材料及供应商活动。依据记录的运行时间及各运行状态的实测功率分配共用设备负荷。有证据说明服务面积及占用时间决定使用量时，可据此分配共用场所负荷。仅在驱动因素具备因果性且与资源池口径相容时，才使用可归属设备时长、档案箱日或处理信函数。将直接、分配和未归属活动量与供应商或场址实测合计核对。 | anworth-2009-audited, ghg-product-standard |
| isolate_other_scope | 并行及相邻服务 | 按实际服务的供应商及客户角色记录常规职能时间和实体资源，包括同时为双方工作的人员。将单独提供的场所、人员、设备、独立专业活动及其他客户归入不同资源池。经核实的外部支持服务仅计一次。重要份额无法拆分或缺乏因果依据时暂停定量使用。 | unsd-cpc-3, anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |
| reconcile_periods | 返工与服务时间段 | 每一唯一客户和组合的整个验收季度计一次。部分季度、重复里程碑、未解决的拒收或仅有单一职能的期间参考产出为零。因果证据充分时，将失败工作、共享前期准备和同意的更正归入原服务及时间池。后续获准更正关联原季度，不另计一项，并披露结清规则。 | anworth-pia-dec-2008, anworth-2009-quarter-reports, ghg-product-standard |
| separate_payment | 费用与所记录活动 | 以费用、贷项及结算凭证证明范围与财务核对。以前景实物量或有凭证的活动量开展核算和因果分配。币值、代付客户薪资和股东权益不作为交换量或分配驱动。归一化要求 N 大于零。 | anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | close_package | 合格服务产出 | 协议、供应商工作记录、客户验收及财务结清 | 脱敏客户键、供应商键及组合键、合同版本、季度日期、常规职能登记、履约工作及日期、客户验收状态、金额及核对凭证、更正及争议 | 将生效协议与不同常规职能的实际工作记录、客户签收或等效凭证、适用发票或结算台账匹配。依据核对记录将跨期或合并付款对应至合格服务期。 | Item(s) | 每合同季度及结清变动 | 完整自然季度和声明的证据截止日 | 法律主体独立的一个供应商及一个客户，含相应协议与场址 | 每参考流 | 受保护的匹配键、按职能记录的日期、已查验的验收及结算凭证 |
| cp_work | perform_admin | 分配驱动及服务范围 | 工时和运行记录、任务队列及资产记录 | 职能、客户键或资源池键、期间、记录时长、设备状态、占用、场址、任务或工作量及角色 | 将已记录工作量与服务记录及资源期间核对。区分供应商工作与客户工作，并识别共用、专用和剩余用量。 | h | 每项任务或有依据的抽样区间 | 整季度及可归属的准备与后续返工 | 供应商及在任何客户场址发生的可归属服务活动 | 每参考流 | 观测时间和范围、抽样记录及资源池平衡 |
| cp_power | perform_admin | 办公室用电 | 电表、账单、分表及设备记录 | 电表及场址、供电地区与电压、期间、kWh、设备功率及使用情况、覆盖空间、分配键 | 利用 cp_work 及实际表计覆盖核对实测电量及已分摊负荷。查明独立租赁或托管数据集是否已涵盖同一电量。 | kWh | 表计周期及账单周期 | 季度及可归属的准备和收尾活动 | 实际履约办公室或适用共用场址 | 每参考流 | 已核实的表计及分配边界、设备运行状态与共用负荷核对 |
| cp_paper | perform_admin | 复印纸投入 | 库存领用及品规记录 | 办公室、库存代码、张数或包数、尺寸及克重或每包净重、领退存量、客户或任务键 | 扣除退回量得到服务实际净领用纸张。采用经核实的净重或张数乘以实测单张质量，声明换算方法。 | kg | 每笔库存领用或核对周期 | 整季度及可归属的更正工作 | 办公场址或可归属的场外准备工作 | 每参考流 | 匹配库存变动、品类、记录净重及收支核对 |
| cp_waste | perform_admin | 分类废办公复印纸 | 称重、收运及处理记录 | 废物流、质量、场址及日期、客户或活动份额、收运方与设施、处理类别 | 将分类废物质量与称重及实际交接记录核对。多活动共用同一废物流时采用有凭证的拆分。 | kg | 每次可归属的废物收集 | 废物产生及相关收运或收尾期间 | 实际履约办公室及已识别的收运或处理范围 | 每参考流 | 称重记录、交接及处理边界，外购处理无重复 |
| cp_archive | handle_records | 外购实体档案存储 | 供应商活动记录及存储台账 | 供应服务范围、档案账户、脱敏记录组、档案箱日口径、日期、转运和服务覆盖 | 将实际占用档案箱日与合格行政档案匹配，并将共用量与供应商合计核对。明确运输覆盖。 | carton-day | 每个供应商活动周期 | 匹配服务季度及可归属收尾用量 | 实际签约档案服务及存储场址 | 每参考流 | 实际存储台账、供应商计量口径及占用核对 |
| cp_post | handle_records | 普通信函投递 | 寄发及邮政供应商接收记录 | 邮政产品、寄发日期、按确认重量档位记录的件数、任务或客户键、内含运输范围 | 按核实的产品及重量档位统计邮政接收的普通邮件。核对重复量及任何独立履行或配送服务的覆盖。 | Item(s) | 每次记录的寄发 | 整季度及可归属的后续寄发 | 实际采购的邮政产品及适用服务区域 | 每参考流 | 寄发件数及供应商收据、匹配重量档位和经核实覆盖范围 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_bundles | accepted_office_bundle | 计数已验收的不同整季度组合，按 cp_acceptance 核实至少两项合格职能实际交付、费用已核对且完整结清。 | cp_acceptance | 合格数量 N | anworth-pia-dec-2008, anworth-2009-quarter-reports |
| calc_power | office_electricity | 汇总直接及按物理依据分配的可归属电量 kWh，除以 N。 | cp_power, cp_work, N | 每项已验收组合的 kWh | ghg-product-standard |
| calc_paper | copy_paper | 汇总可归属纸张净质量 kg，除以 N。 | cp_paper, cp_work, N | 每项已验收组合的复印纸 kg | ghg-product-standard |
| calc_waste | waste_office_paper | 汇总可追溯或按物理依据分配的分类废办公复印纸 kg，除以 N。 | cp_waste, cp_work, N | 每项已验收组合的分类废复印纸 kg | ghg-product-standard |
| calc_archive | physical_archive | 汇总供应商记录的可归属占用档案箱日，除以 N。 | cp_archive, N | 每项已验收组合的档案箱日 | ghg-product-standard |
| calc_post | letter_dispatch | 汇总经核实产品和重量档位内的可归属邮寄件数，除以 N。 | cp_post, N | 每项已验收组合的邮寄件数 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_delivery | 合格职能与验收 | 确认多项不同职能确属同一收费组合，且按适用条款分别交付并验收。人员姓名、原始标识及保密记录保留在受保护的源系统。 | 相互关联且已脱敏的协议、任务、验收及结算记录 |
| quality_inventory | 资源边界与来源 | 检查每项重要交换的地区、期间、服务构成、数据可靠性、设备及供应商覆盖和可验证的资源归属。缺失用量或交换标识不确定时标明缺口，禁止直接取零。 | 表计与供应商记录、库存收支、工作量抽样、匹配背景数据集及分配核对 |
| quality_cutoff | 更正及可比性 | 将发票和替换发生时间与同一服务季度关联，保留修订记录。逐项职能记录工作量及服务等级，确保用户可将比较限定于同等职能组合及强度。 | 结清和变更日志、已核准的服务凭证及实际交付指标 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_bundle | 服务及当事方 | 要求同一组合至少包含两种不同且已交付并验收的常规职能、法律主体独立的外部供应商、完整服务季度及已核对费用。记录关联方及人员重叠情况。凭证仅涵盖单项服务、发票或合同可用性时，不得计入产出。 | unsd-cpc-3, anworth-pia-dec-2008, anworth-2009-audited |
| validate_close | 计数与截止日 | 核对唯一的客户、协议及期间键，关联已验收的交付及费用调整，保留原服务季度。重复、不完整、未验收或未核对的期间不计入 N。 | anworth-pia-dec-2008, anworth-2009-quarter-reports |
| validate_inventory | 前景及上游 | 要求一个正值 N，并保持各分子单位。核实供应商与客户的边界责任及资源核对。定量使用前检查独立服务产出、重复供应覆盖、缺失的重要活动或交换标识。 | ghg-product-standard, anworth-2009-audited |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查和前景核验后，在季度外包范围和地区相匹配，且职能组合、工作量与交付方式可比时，按每项已验收办公室组合使用。 |
| excluded_use | 自行开展的办公室活动、独立供应的单项办公室任务、房租或人员派遣、专业审计或咨询、依据成本推算的环境数量 |
| required_metadata | 脱敏主体及组合标识、协议及日期、职能和服务等级组合、验收结算状态、场址与供应商覆盖及分配方法 |
| required_quality_disclosure | 范围与结清凭证、第三方覆盖、分配剩余及不确定性、有记录的排除项和未解决的交换或活动缺口 |
| update_trigger | 合同范围、服务期间、职能组合、履约供应商、交付方式、重要设备和设施或分包覆盖、结算和分配记录变动 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 458–459 页，小类 85931、85932、85934 及 85939](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458) | 合同常规办公室行政组合及其与独立办公室服务的区别 |
| anworth-pia-july-2008 | standard | [Anworth 与 Pacific Income Advisers 行政服务协议，2008 年 7 月 25 日签署，附件 10.16，第 1–2 页及附表 A-1 与 A-2](https://www.sec.gov/Archives/edgar/data/1047884/000119312508229622/dex1016.htm) | 原始签约主体、约定职能、设备及较早的计费条文 |
| anworth-pia-dec-2008 | standard | [Anworth 与 Pacific Income Advisers 行政服务协议，2008 年 12 月 29 日生效，附件 10.31，序言、第 1、3、6、9.12 条及附表 A-1 与 A-2](https://www.sec.gov/Archives/edgar/data/1047884/000119312509052332/dex1031.htm) | 生效法律主体、服务与设备、记录职责及季度费用核对 |
| anworth-2009-proxy | literature | [Anworth 2009 年最终委托投票说明书，第 32 页，与 Pacific Income Advisers 的协议](https://www.sec.gov/Archives/edgar/data/1047884/000119312509083280/ddef14a.htm) | 协议沿革、关联关系、独立租金及披露的活动。所选历史路径采用 12 月签署文本所载支付条件。 |
| anworth-2009-quarter-reports | literature | Anworth [截至 2009 年 3 月 31 日 Form 10-Q 第 21 页](https://www.sec.gov/Archives/edgar/data/1047884/000119312509097925/d10q.htm)及[截至 2009 年 6 月 30 日 Form 10-Q 第 22–23 页](https://www.sec.gov/Archives/edgar/data/1047884/000119312509165557/d10q.htm)，附注 9 与 Pacific Income Advisers 的协议 | 客户季度报告所披露行政服务及已付费用，与租金分别记录 |
| anworth-2009-audited | literature | [Anworth 2009 财年 Form 10-K，经审计财务报表附注 9，与 Pacific Income Advisers 的协议，第 F-28 页](https://www.sec.gov/Archives/edgar/data/1047884/000119312510041686/d10k.htm) | 实际经常性外购行政服务及设备、关联主体关系、全年累计付款和独立披露的转租费 |
| ghg-product-standard | standard | [WRI/WBCSD《产品生命周期核算和报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属边界、证据采集、过程细分及因果分配 |
