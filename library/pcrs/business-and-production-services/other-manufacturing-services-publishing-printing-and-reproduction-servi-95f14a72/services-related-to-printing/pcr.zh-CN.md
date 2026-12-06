---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.services-related-to-printing
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 单张纸胶印合同印前处理与色彩打样服务

## 1. 范围与适用性

本 PCR 适用于按收费或合同约定，将客户已有的电子版面整理为符合指定 CMYK 单张纸胶印条件的印刷文件。服务方接收电子版面和制作要求，制备用于印刷的 PDF/X 文件，以脱机水性喷墨设备制作一张实物色彩合同样张，并将通过验收的文件及其对应样张作为一项服务交付。客户拥有或控制输入内容的权利，并授权本工单所需处理。服务方不取得所有权，也不保留使用权。每份合同涉及一种约定打样版式及一张最终验收样张。声明版面规格以及打样版式所涵盖的页面。

联合国统计司的解释性说明区分了第 891 组外包服务中的无形输入处理，并将电子数据准备、排版及文字与图像合成可复制原稿纳入印刷相关服务。样张是该原稿经约定的色彩依据。本方法涵盖该子类中的一条路线。ISO/TC 130 工作流程区分文件准备、打样与印刷。ISO 12647-7 规定如何利用数字数据制备模拟特定印刷条件的样张。Fogra 说明了样张控制条的测量及随附状态信息。［来源：`unsd-cpc3-89122`、`iso-tc130-print-guidelines-2024`、`iso-12647-7-2016`、`fogra-contract-proof-creation`］

排除单独订约的出版、编辑内容创作或权利利用、批量印刷、录制媒体复制、单独照片冲印、制版、装订及印后加工，也排除仅打样、屏幕软打样、验证印样，以及要求多种最终打样版式或多张最终验收样张的工单。CPC 3.0 将合同出版、印刷和录制媒体复制分别归入 89110、89121 和 89123。自行销售印刷品、批量印刷所用纸和油墨、印刷品的配送、最终使用及处置，以及客户对验收样张的使用和处置均在前景边界之外。实物样张随服务交付，作为验收依据。将制备样张的资源计入本服务，并保留样张交接记录。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.services-related-to-printing |
| classification_refs | CPC 3.0 89122 (narrower) |
| covered_products | 按合同将客户已有版面制备为通过验收的印刷用 PDF/X 文件，并为指定 CMYK 单张纸胶印条件提供对应的脱机实物色彩合同样张 |
| excluded_products | 出版、批量印刷、录制媒体复制、制版、印后加工、单独照片冲印、自行销售的印刷品、仅文件处理、软打样、仅打样，以及要求多种最终打样版式或多张验收样张的工单 |
| representative_product | 一项通过验收的服务工单，含唯一标识的 PDF/X 版本及其对应的实物合同样张 |
| production_route | 接收电子版面并核验权利 → 文件制备和有记录的预检 → 脱机喷墨合同打样与色彩实测 → 交付匹配且验收合格的文件与样张 |
| market_state | 已在有记录的交接边界向客户或授权印刷方交付的合同印前服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按一个指定 CMYK 单张纸胶印条件处理一份客户版面，并共同交付合格文件及色彩样张 |
| How much | 一项唯一、已完成并通过验收的印前工单，包含一个最终 PDF/X 文件和按约定打样版式制成的一张验收合格的实物样张 |
| How well | 最终文件通过约定的预检配置，其中包括工单所规定的适用页面几何尺寸、出血、字体嵌入及色彩输出意图检查。对应样张模拟指定印刷条件，并在指定测量条件下通过有记录的 ISO 12647-7 准则。保留 Fogra MediaWedge CMYK V3.0 色彩控制条实测评价，或所用测试的等效控制条证据。 |
| How long or cycle | 从电子文件接收到验收交接的一个工单周期，含可归属的修订和重复打样。现场残余物追踪至首次有记录的转移，或核对后的期末库存。 |
| reference_flow_link | `accepted_prepress_job` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 验收合格的单张纸胶印合同印前服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 场址和报告期, 唯一工单及合同标识, 处理授权与权利归属, 最终文件版本或校验值和 PDF/X 符合性, 约定的预检配置及交付记录, 指定的单张纸胶印条件及特性化数据或 ICC 输出特性文件, 页数及成品尺寸, 打样版式和样张净尺寸, 打样设备和承印材料, 样张版本及控制条实测结果和测量条件, 验收日期及授权接收人 |

在数据集元数据或关联的受控记录中声明这些限定信息。将客户图稿及身份信息保存在授权文件中，在共享清单中采用稳定的假名化标识。页数、样张面积、文件大小和后续印数用于描述工单或作为经实测的分配动因。以已交付的工单计量服务。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_completed` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 印刷用文件及对应样张均通过验收且已交付后，一个唯一工单计一次。将修订单、替换文件、各次打样和重复传输归至同一工单并去重。 |
| `electricity_basis` | studio_electricity | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 按不重叠的设备和场址时段保留实测 kWh。若所关联的供应数据集要求 MJ，乘以 3.6 换算，并保留原始读数及换算过程。 |
| `proof_mass_basis` | coated_proof_paper, rejected_proof_paper, proof_paper_offcuts | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 对未印刷材料称取净质量，或将实际耗用面积（m²）乘以经核实的定量（g/m²）后除以 1,000。分别保留张数、面积和质量。废弃样张应扣除容器皮重，按产生时的印后状态称重。 |
| `ink_mass_basis` | proof_ink_cyan, proof_ink_magenta, proof_ink_yellow, proof_ink_black, liquid_inkjet_waste | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用油墨或废物的净质量。克除以 1,000 换算为千克。仅在有该物料的实测或供应商验证密度时，换算有据的体积数据。分别记录已消耗油墨和排出的废物。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 服务方接收已标识的客户电子版面、制作要求、有记录的处理授权、一种计划采用的打样版式及预定的单张纸胶印条件。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 按合同制备并验收一组相匹配的印刷用电子文件和脱机合同色彩样张 |
| recursive_input_rule | 若文件制备或打样局部外包，声明其实际交接边界。相容清单只关联一次，并扣除重复的前景负荷。全部转包或交接边界不可核实的工单不纳入本场址数据集。 |
| upstream_dataset_requirement | 将实际电力、打样纸、打样墨及其他前景物料关联至适用的供应记录。需跨过已声明的场址边界建模时，将可归属残余物的后续运输及处理各计一次。将缺失的身份、供方或去向记录为覆盖缺口。 |
| disclosure | 声明客户输入内容的权利、服务场址和交付期、工单配置和印刷条件、文件和样张的交付边界、纳入的公用资源和物料、库存和废物处理、共享负荷分配动因以及单独建模的资本品或运输模块。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `job_gate` | `offset_prepress` | 纳入接收审查、文件制备和修正、预检、打样光栅处理、打样准备与输出、测量、必要的重试，以及验收合格的文件和样张的受控交付。以有记录的文件及样张交接为终点。排除交接后的承运运输、下游印版曝光、上机准备和批量印刷。 | unsd-cpc3-89122, iso-tc130-print-guidelines-2024, iso-12647-7-2016 |
| `rights_and_handoff` | `accepted_prepress_job` | 核实提交文件的处理授权，以及服务方不保留使用权。将客户版面及其修订记录关联为保管交接和规格文件。客户内容创作和已有文件的负荷位于本边界上游。将样张物料和服务人员作业所使用的设备能耗归至本服务。 | unsd-cpc3-89122, iso-tc130-print-guidelines-2024, ghg-product-inventory |
| `operating_loads` | `offset_prepress` | 核算可归属的工作站、显示器、本地作业处理设备和打样设备用电、测量设备负荷，以及有据的准备、校准和待机负荷份额。单独追踪其他有实质影响的前景资源。适用时声明单独的资本品情景。 | fogra-contract-proof-creation, ghg-product-inventory |
| `residual_gate` | `rejected_proof_paper`, `proof_paper_offcuts`, `liquid_inkjet_waste` | 纳入现场分类与暂存。将首次转移或有依据的期末库存与工单或分配池核对。核实实际接收去向后再关联搬运及处理，并依据证据将观测到的环境直接排放列为单独基本流。 | ghg-product-inventory |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| offset_prepress | 胶印合同印前处理、脱机打样和交付 | required | 已识别电子版面、有处理授权、指定 CMYK 单张纸胶印条件，以及文件与对应实物样张的验收 | foreground_production | 每参考流 |

### 过程：胶印合同印前处理、脱机打样和交付（`offset_prepress`）

#### 输入

##### 产品流

###### 场址可归属用电（`studio_electricity`）

计量工作站、显示器、本地作业处理、打样和色彩测量的用电。场址台账分别保留设备实测小计，以及有依据的准备、校准或待机份额。

- 选定流：印前工作室低压电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按供电方汇总可归属的设备电量及剩余池分配电量，各计一次，并纳入同一工单的重复作业。
- 数值来源模式：基于前景数据计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 涂层喷墨打样纸（`coated_proof_paper`）

识别打样系统在指定条件下采用的纸张等级和批次。将本工序实际耗用的打样纸与下游印刷承印物规格分别记录。

- 选定流：涂层喷墨合同打样纸
- 流属性/单位：质量 / kg
- 数量规则：采用可归属至该群组的验收、试打、校准及重复打样所耗用的打样纸净量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iso-12647-7-2016`, `fogra-contract-proof-creation`

###### 青色打样墨（`proof_ink_cyan`）

识别打样系统实际采用的青色油墨配方及墨盒或储墨容器。纳入该色油墨可归属的清洗排墨损耗。

- 选定流：青色水性喷墨打样墨
- 流属性/单位：质量 / kg
- 数量规则：采用经验证的分色计数器，或利用扣除皮重的储墨容器或墨盒记录，确定实际耗用的青色油墨净量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 品红色打样墨（`proof_ink_magenta`）

识别打样系统实际采用的品红色油墨配方及墨盒或储墨容器。纳入该色油墨可归属的清洗排墨损耗。

- 选定流：品红色水性喷墨打样墨
- 流属性/单位：质量 / kg
- 数量规则：采用经验证的分色计数器，或利用扣除皮重的储墨容器或墨盒记录，确定实际耗用的品红色油墨净量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 黄色打样墨（`proof_ink_yellow`）

识别打样系统实际采用的黄色油墨配方及墨盒或储墨容器。纳入该色油墨可归属的清洗排墨损耗。

- 选定流：黄色水性喷墨打样墨
- 流属性/单位：质量 / kg
- 数量规则：采用经验证的分色计数器，或利用扣除皮重的储墨容器或墨盒记录，确定实际耗用的黄色油墨净量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 黑色打样墨（`proof_ink_black`）

识别打样系统实际采用的黑色油墨配方及墨盒或储墨容器。纳入该色油墨可归属的清洗排墨损耗。

- 选定流：黑色水性喷墨打样墨
- 流属性/单位：质量 / kg
- 数量规则：采用经验证的分色计数器，或利用扣除皮重的储墨容器或墨盒记录，确定实际耗用的黑色油墨净量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 打样机维护用去离子水（`proofer_cleaning_water`）

仅当设备使用且场址有记录证明外购去离子水时，采用此交换。其他实际使用的各配方清洁剂分别记录为独立交换。

- 选定流：去离子水
- 流属性/单位：质量 / kg
- 数量规则：采用可归属维护及清洁领用并耗用的去离子水净量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

#### 输出

##### 产品流

###### 验收合格的胶印印前工单（`accepted_prepress_job`）

相匹配的最终文件和实物样张作为一项通过验收的服务一同交付。客户版面属于有处理授权记录的无形输入。

- 选定流：验收合格的单张纸胶印合同印前服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-89122`, `iso-tc130-print-guidelines-2024`, `iso-12647-7-2016`

##### 废物流

###### 废弃已印样张（`rejected_proof_paper`）

纳入可归属至本路线的废弃调机、校准、未通过及被替换的已印样张。留存或验收的样张在打样台账中单独追踪。

- 选定流：废弃已印合同打样纸
- 流属性/单位：质量 / kg
- 数量规则：使用扣除皮重的实测已印纸质量，并与库存、可归属产生量及交接量核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 未印打样纸边角料（`proof_paper_offcuts`）

记录实际未印纸损耗，在物料台账中与已印样张废物分开。仅当经核实的共同接收流要求合并时合计，并保留各组成的可追溯性。

- 选定流：废弃未印涂层打样纸边角料
- 流属性/单位：质量 / kg
- 数量规则：采用实测边角料净质量，或按有依据的未印材料实际面积换算。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 收集的喷墨废液（`liquid_inkjet_waste`）

记录实际从打样机排墨罐取出的单独收集废液。若设备改用吸墨垫捕集废墨，则将观测到的固体废物单独识别。

- 选定流：水性喷墨打样机排墨罐废液
- 流属性/单位：质量 / kg
- 数量规则：采用扣除皮重的净废液质量，或以经核实的密度换算实测体积。核对罐内库存与有记录的转移。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

###### 废弃打样墨盒（`empty_proof_ink_cartridge`）

追踪送至废物接收方的用过墨盒。将退回供应商的可复用墨盒列入交接台账，并将墨盒内残墨与排墨罐废液分开。

- 选定流：废弃水性喷墨打样墨盒
- 流属性/单位：质量 / kg
- 数量规则：采用废弃墨盒及其残墨的实际净质量。扣除收集容器皮重，并单独记录有据的退回墨盒。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-product-inventory`

将观测到的其他具有实质影响的交换逐一明确列出，例如实际使用的其他分色打样墨、样张交付包装或维护耗材。区分有证据的未发生、实测零值及数据缺失。所引资料支持工作流程和验收流程，本记录不提供能耗、用墨、打样纸、重试或废物的默认数量范围。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `assign_job_revisions` | `offset_prepress` | 归属资源前先拆分组合工单中的无关工作。依据完整修订记录，将交接前的文件修正、打样失败、额外试样和重试归入原工单，涵盖服务方返工及范围内的客户修订。交付后为履行同一合同义务开展的修正仍追溯至原工单，重做受影响的检查，文件或样张有变更时取得对修订后组合的验收。已报告的原工单应更新。只有具有独立合同交付物且单独合格验收的工单才计为新工单。拒绝、取消和进行中的工单单独匹配记录，并随已验收工单数据披露其负荷及数量。 | ghg-product-inventory, iso-tc130-print-guidelines-2024 |
| `shared_operating_pools` | `studio_electricity`, `coated_proof_paper` | 优先细分和直接计量。从汇总分配池扣除每项已单独归属的数量后，再分配剩余量。每个设备或准备分配池仅采用有记录的物理动因，例如以负荷加权的设备占用时间分配电力，或按可归属的打样机使用量分配共享校准物料。计入同一时段的所有使用方，包括未成功工单和其他路线。单独记录待机或非服务负荷，缺少可靠动因时报告未分配量。后续印数或销售额不作为默认动因。 | ghg-product-inventory |
| `single_service_output` | `accepted_prepress_job`, `rejected_proof_paper`, `proof_paper_offcuts`, `liquid_inkjet_waste`, `empty_proof_ink_cartridge` | 将服务负荷一次归入已交付文件和样张的工单。样张属于服务产出的一部分，提交的版面仍是客户输入。记录残余物转移数量及去向。任何回收分配或避免负荷情景均须单独声明边界并提供支持证据。 | unsd-cpc3-89122, ghg-product-inventory |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

用以下现场台账采集和审核数量。赋予正式的交换行级别采集关联前，先核实确切交换流身份。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | offset_prepress | 工单、授权与交付 | work_order | 工单和合同标识、范围和权利归属、输入及最终版本标识、时间戳、版面尺寸和页数、状态、接收人及两项交接确认 | 关联接收、制作要求、执行和验收记录。追踪全部修订并识别唯一交付。 | Item(s) | 每个工单及每次状态变化 | 已声明的交付期及关联工单的完整历程 | 指定印前场址及受控交接 | 统计唯一验收工单，并保留其他结果计数及匹配工单的完整尝试历程。 | 合同或工单、权利记录、版本对照、客户或授权印刷方的验收及交接记录 |
| cp_file_proof | offset_prepress | 文件预检与样张验证 | quality_record | 最终文件校验值或版本、PDF/X 符合性、预检配置和结果、指定印刷条件及特性化数据或 ICC 输出特性文件、样张标识和所含页面、面积、承印物批次、设备、控制条实测结果、所用容差、测量条件及签认 | 将样张生成过程与已标识的获准文件版本和预定条件相匹配。保留预检报告、控制条评价和最终验收证据。 | Item(s), m², 工单规定的色彩测试单位 | 每个候选文件、每次打样和交付 | 全部尝试至合格交付，以及可归属的后续修正 | 指定场址、声明的打样系统及获授权的验收方 | 每项合格工单关联一个符合要求的验收文件和一张最终验收样张。按用途、留存或处置对其他样张分类。 | 预检输出、样张状态行和仪器报告、目标特性化数据、仪器校准记录和签认 |
| cp_energy | offset_prepress | 设备与共享负荷用电 | meter_record | 工单或分配池标识、设备和模式、电表、时段、实测 kWh 或实测功率与时长、上级电表、各使用方动因、待机状态 | 读取电表以取得实际设备负荷。由实测功率和观测的模式时长推算电量时，保留采样负荷、频率及缺失模式。与不重叠的场址电表分配池核对设备电量小计。 | kWh, W, h, 动因单位 | 每次设备运行或采样模式及每个上级电表时段 | 匹配工单的全部活动及相关共享负荷完整时段 | 指定工作站、作业处理、打样机、测量设备及场址电表 | 合计匹配合格工单的直接电量和剩余电量分配份额。保留各模式小计及未覆盖负荷。 | 电表和仪器核查、时间记录、分配池与设备对账及已核实的供应方 |
| cp_material | offset_prepress | 打样耗材及维护耗材净量 | material_record | 尝试及工单或分配池标识、打样纸等级和批次、面积或张数、定量、库存和皮重、油墨类型和色道、墨盒或储墨容器记录、清洁剂身份、计数器和仪器检查 | 将设备耗用量与领料、退料及库存核对。称重，或在允许时采用经验证的分色耗用及实际面积与有据定量。将维护、校准以及废弃样张关联至工单或分配池。 | kg, m², Item(s) | 每次尝试、库存变动、批次或可归属的分配池时段 | 实际完整事件历程及物料分配池的完整时段 | 指定库房、工作站及打样设备 | 按具体身份合计匹配工单的物料净量或有据的分配池份额。核对库存，样张产出数量单独保留。 | 称重和皮重记录、经验证的分色计数器、承印物记录、供应商证据及库存核对 |
| cp_residuals | offset_prepress | 实物样张和残余物去向 | transfer_record | 工单、样张或分配池标识、验收及留样张数、残余物流、皮重和净质量、期初和期末库存、接收方、路径及交接日期 | 将观测到的残余物分类称重，并与处理转移或期末库存核对。验收的样张纳入服务交接记录。 | kg, Item(s) | 每次打样、库存变动或转移批次 | 从实际产生至转移或库存期末核对 | 打样场址及有记录的接收方 | 按物流及去向报告可归属产生量。按库存变动调整转移量并核对，避免在后续转移记录中重复计量。 | 秤量及库存记录、交付记录、转移凭证及接收处理证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | 所有清单行 | 将相匹配群组的每项交换总量除以唯一且已验收交付的工单正数，各归一化一次。按交付日期选取工单，并纳入跨报告期在内的完整可归属历程。未成功及进行中的工单及其直接负荷单独保留。先在完整的底层分配池内分配共享量，再选取群组份额。 | cp_job, cp_file_proof, cp_energy, cp_material, cp_residuals | 每参考流的交换量 | ghg-product-inventory |
| `device_electricity` | studio_electricity | 优先采用表计电量。对已记录的模式，将以 W 为单位的实测平均功率与以 h 为单位的观测时长相乘，再除以 1,000 得到 kWh。从匹配的上级电表时段扣除全部已单独计量电量，仅将剩余量中依据因果关系归于本群组的份额加到匹配的直接电量。报告前核查负剩余量或时段不一致。 | cp_job, cp_energy | 归一化前经核对的可归属电量 | ghg-product-inventory |
| `proof_stock_balance` | coated_proof_paper, rejected_proof_paper, proof_paper_offcuts | 按一致的面积或张数基准核对打样纸净领用量与验收、留样、废弃和未使用退库量。计入边角料面积时避免与最终成品面积重复。保留实测的印后残余物净质量，不以湿墨质量推算干纸质量。 | cp_file_proof, cp_material, cp_residuals | 相匹配的打样纸耗用量与各自的废物数量 | ghg-product-inventory |
| `material_and_residual_balance` | proof_ink_cyan, proof_ink_magenta, proof_ink_yellow, proof_ink_black, proofer_cleaning_water, liquid_inkjet_waste, empty_proof_ink_cartridge | 按色道将打样及排墨所用油墨净量与采购和库存变动核对。识别外来混入量后，核对转移废物量加期末库存再减期初库存的结果。单独追踪废弃墨盒中的残墨。分配前解决差异。 | cp_job, cp_material, cp_residuals | 按具体身份区分且相匹配的物料耗用与废物产生量 | ghg-product-inventory |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_job_integrity | accepted_prepress_job | 核实最终文件版本、样张标识、印刷条件、样张测量结果及获授权验收证据属于同一次交付。记录每次被替换或失败的尝试，且不新增服务单位。 | 合同、预检报告、样张状态行、仪器记录及验收交接 |
| dq_matched_basis | offset_prepress | 记录场址、期间和相关配置、完整工单历程、无重叠的表计分配池及有依据的动因。预定印刷条件及工单或样张配置对负荷有实质影响时，按可比较情形分别成组。 | 带时间戳的台账、仪器核查、分配工作表和样本覆盖评估 |
| dq_unavailable | offset_prepress | 区分有证据的未发生、实测零值与未知。披露缺失或不相容的交换身份、测量、关联供方、去向或代表性。声明所纳入的任何替代数据，说明依据并评估其重要性。 | 覆盖报告、来源沿革，以及适用时的替代与敏感性记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_service_scope` | `offset_prepress` | 确认外包的电子版面、处理授权、服务方不保留使用权、预定的单张纸胶印条件及脱机实物样张。识别边界之外的印刷、出版和货品活动，并核实前景清单未计入这些活动。 | unsd-cpc3-89122, iso-tc130-print-guidelines-2024 |
| `validate_acceptance_pair` | `accepted_prepress_job` | 核实通过约定预检配置的最终版本与制作验收样张所用版本一致。将文件输出意图及样张状态行与指定条件比对。核实打样材料和设备，按声明采用的 ISO 12647-7 适用容差判断控制条实测结果，并核实经授权的交付。缺少通过证据或文件与样张不匹配的工单不计入验收数量。 | iso-tc130-print-guidelines-2024, iso-12647-7-2016, fogra-contract-proof-creation |
| `validate_reconciliation` | `offset_prepress` | 检查匹配的唯一验收数量为正、每次匹配交付恰计一个参考服务、共享池分配不重叠、计量单位一致、返工历程完整，且残余物已按库存变动核对。将表计或物料证据不完整及核对失败标记为未解决。 | ghg-product-inventory |
| `validate_linkage_limits` | `offset_prepress` | 独立核实原生参考流身份及其与计数属性的相容性，并核查供方及处理关联。将事实证据缺失或身份未明确报告为关联数据集不完整。机器检查不能判定色彩符合性、权利归属或科学批准。 | ghg-product-inventory, iso-12647-7-2016 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 针对场址及工单群组的门到门清单，适用于带脱机实物样张的已验收单张纸胶印合同印前工单 |
| downstream_use | 交接和印刷条件匹配时，作为有记录的下游印刷过程的一项独立印前服务输入。核实印刷数据集没有重复的印前负荷。 |
| allowed_use | 合同范围、打样版式、质量准则、印刷条件及服务边界经证实可比时，用于场址分析及关联生产模型 |
| excluded_use | 印刷成品、上机准备和批量印刷、出版或权利价值、单独打样、自动换算每份印刷品的负荷，以及 Fogra 认证或产品标准符合性声明 |
| required_metadata | 参考流限定信息、设备与场址期间、打样和预检准则、验收与追溯证据、工单群组与修订归属、实测负荷及动因、物料身份及残余物去向 |
| required_quality_disclosure | 实测和分配份额、证据覆盖、未解决的流或供方身份、排除模块、失败结果、证据来源及其代表性，以及现有不确定性信息 |
| update_trigger | 打样或文件范围、软件或特性配置或印刷条件、验收准则、设备、分配池、接收处理或计量覆盖发生实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-89122 | official_guidance | 联合国统计司《产品总分类 3.0 版解释性说明》，2025 年 6 月 30 日，第 485–486 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 无形输入及使用权不予保留的条件、电子数据准备、可复制原稿及相邻服务边界 |
| iso-tc130-print-guidelines-2024 | official_guidance | ISO/TC 130《印刷生产标准使用指南》，第 2 版，2024 年 1 月，“工作流程”，第 14–19 页，表 5 和“印前阶段”。https://committee.iso.org/files/live/sites/tc130/files/Resources/Guidelines%20for%20using%20print%20production%20standards%20v2%20Jan%202024.pdf | 经预检的印刷用文件、数据交换格式、预定胶印条件，以及打样与生产阶段区分 |
| iso-12647-7-2016 | standard | ISO 12647-7:2016，直接利用数字数据的打样过程控制，范围及摘要。https://committee.iso.org/standard/66426.html?browse=tc | 模拟指定印刷条件的实物数字样张及适用质量要求 |
| fogra-contract-proof-creation | extension_guidance | Fogra 媒体技术研究所，合同样张制作要求与测试程序。https://fogra.org/en/certification/prepress-technology/contract-proof-creation | 打样承印物和状态记录、Fogra MediaWedge 色彩控制条测量及与声明规格的比对 |
| ghg-product-inventory | standard | 世界资源研究所和世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年，第 7–9 章。https://ghgprotocol.org/product-standard | 场址证据、边界与数据质量记录、过程细分及因果分配 |
