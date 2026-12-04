---
schema_version: 1
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.distilled-alcoholic-beverage-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 从客户所有苹果西打酒到首次放行验收散装苹果蒸馏酒的委托蒸馏服务

## 1. 范围与适用性

本方法用于回顾核算已经完成的商业委托任务。蒸馏厂在有授权从事商业活动的固定场址提供加工服务，并有单独可核实的加工服务费。客户提供已完成发酵的苹果西打酒，并持续保有来料及所得蒸馏酒的所有权，直至首次散装放行验收。蒸馏厂凭收货记录接收和保管来料。终点为标识明确、未经熟成且未包装的散装苹果蒸馏酒首次签字放行、经客户验收并可供客户支配的事件。验收后，批次仍可留在场址。应依据实际合同、付款凭证、场址记录和批次谱系核实上述条件。

联合国 CPC 3.0 第 88 大类及 88181 子类说明，此类委托制造为就他方所拥有的投入与产出收取服务费。ISIC 第四版 1101 类说明酒类蒸馏活动，并将其与工业乙醇、发酵饮料制造及单独装瓶贴标区分。Wharf 提供客户自供基酒或发酵液的商业苹果酒蒸馏服务，并设有打包报价。Yahara Bay 披露与 The Cider Farm 的苹果白兰地合作，亦涉及后续熟成。Cidrerie Mette 记载曾由外部流动服务商对其苹果西打酒进行蒸馏，同时将熟成作为后续阶段。Cazottes 说明委托加工和取得原料的不同业务安排。法国海关指引提供同期实物交接凭证的例子。这些来源共同支持对业务路径及所有权、实物交接和关口的区分。具体任务的固定场址、单独服务费、所有权和首次散装验收应由该任务自身记录确认。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.distilled-alcoholic-beverage-manufacturing-services |
| classification_refs | CPC 3.0 88181 蒸馏酒制造服务，较窄范围。联合国统计司解释说明第 473 和 475 页。 |
| covered_products | 在固定场址单独收取加工费，将客户所有、已完成发酵的苹果西打酒加工为客户所有并完成首次散装放行验收的苹果蒸馏酒。 |
| excluded_products | 由客户或加工方实施的苹果西打酒制造和发酵、其他原料、工业乙醇、使用外购中性酒精、加工方自有货物销售、设备出租、单独调香、包装贴标及后续熟成。 |
| representative_product | 以首次散装苹果蒸馏酒放行验收计量的商业蒸馏服务。 |
| production_route | 在同一固定场址，凭实物交接记录接收已完成发酵的苹果西打酒，经有据可查的常规加工，至首次签字散装放行。 |
| market_state | 按客户验收的未经熟成、未包装散装液体计量的服务完成状态。记录实际放行标识和酒精度。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对客户所有且已完成发酵的苹果西打酒提供的有偿委托加工。 |
| How much | 首次放行验收的净液体 1 千克。 |
| How well | 标识明确的散装批次满足约定的验收条件，酒精度有实测记录且注明基准。 |
| How long or cycle | 从验收入场至同一固定场址首次有记录的散装验收。 |
| reference_flow_link | completed_apple_distilling_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 至首次散装放行验收的苹果西打酒委托蒸馏服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 固定场址及研究期间；委托任务和从收货到放行的批次编号；经核实的客户来料和蒸馏酒所有权；单独加工费用凭证；已完成发酵的苹果西打酒来料；首次散装放行验收及产品规格；验收净质量及计量基准；实测酒精度及方法、单位和体积基准的参考温度 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_mass | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 采用首次验收批次可追溯的净液体质量，扣除容器及皮重。缺少直接净重记录时，仅可用有凭证且与批次匹配的液体体积乘以在同一实测温度或经核实共用参考温度下的密度。保留所有原始读数、单位、条件和换算依据。 |
| strength_qualifier | 首次验收 | 实测酒精度 | 有记录的质量分数或体积分数 | 保留原批次酒精度、测定方法及基准。按体积报告时列明参考温度。按照约定的酒精度规格界定可比批次组。验收液体质量不得用纯酒精质量或按假设酒精度折算的体积替代。 |
| matched_release_basis | 所有清单行 | 同一散装验收批次组的净质量 | kg | 分子和分母采用同一边界、场址、放行规格、批次集合及截点。单列期初和期末在制品。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 固定蒸馏场址接收并保管有标识、由客户所有且已完成发酵的苹果西打酒批次。 |
| starting_condition_role | 客户所有并供有偿加工的实物投入。 |
| product_classification_scope | CPC 3.0 88181 下至首次散装验收完成的商业委托服务子集。 |
| recursive_input_rule | 在批次谱系中保留任务内液体移动和返工，对可追溯期初在制品的历史负荷仅计一次。外购或既已放行的蒸馏酒不可替代范围内收货。 |
| upstream_dataset_requirement | 在实物交接台账记录来料质量。按已查明的供应方或去向衔接能源、水、耗材和残余物处理。较广的产品模型应将苹果西打酒生产及入场运输各衔接一次，并披露缺口。 |
| disclosure | 声明场址、研究期间、原始所有权和费用凭证、纳入及排除工作内容、放行规格和酒精度基准、质量和库存证据、实测资源、残余物去向及缺失连接。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title_fee | 合格任务 | 要求同期凭证确认固定场址、商业活动授权、可单独辨认的服务费，以及客户对来料和所得蒸馏酒持续至首次散装验收的所有权。将签署合同与工单、付款或发票、交接及放行记录核对。有未解决的证据问题时须复核适用性。 | unsd-cpc-3-0-explanatory-notes-2025, wharf-contract-distilling, french-customs-custody-dsa, cazottes-distillation-services |
| boundary_receipt_release | 服务活动 | 纳入范围内收货、实际蒸馏加工、内部移动、首次散装放行和可归属的公用工程、清洗、返工及边界内残余物管理。记录首次签字验收及批次可由客户支配的证据。排除关口后的储存、熟成、包装、出场运输、销售和使用。 | unsd-isic4-1101, cidrerie-mette-outsourced-conversion, yahara-bay-contract-production, ec-jrc-food-drink-milk-bref-2019 |
| boundary_waste_water | 废物及排放 | 区分内部循环、独立受控处理、排入管网、外运废物及最终环境排放。纳入范围的每项处理与运输分别仅衔接一次。废水移交处理按技术系统交接记录。排入环境的组分仅在有凭证的实际环境排口记为基本流。将无关排水和供水排除，或说明可归属份额及不确定性。 | ec-jrc-food-drink-milk-bref-2019 |
| boundary_upstream | 衔接的产品研究 | 苹果种植、苹果西打酒制造及收货前运输采用独立过程衔接。将来料及已验收蒸馏酒另记为实物交接流。衔接产品研究时，来料负荷与加工服务负荷各计一次。 | unsd-cpc-3-0-explanatory-notes-2025, ghg-protocol-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| toll_apple_distillation | 至首次散装验收的苹果西打酒委托蒸馏 | required | 已核实所有权、费用以及固定场址的批次收货和首次散装验收 | 单一门到门服务过程，分别追踪资源、在制品和实物交接记录 | completed_apple_distilling_service |

### 过程：至首次散装验收的苹果西打酒委托蒸馏（`toll_apple_distillation`）

以下流卡为与实际台账核对的候选交换。追踪所有实物投入、燃料、购入热力、水源、清洗材料、排放及残余物去向。新增实际交换时，每一种具体交换独立成行，并采用相容的流属性和单位。区分实测、按凭证推导、有披露依据的估计、有证据表明不存在及缺失的数据。本业务路径缺乏可移用的收率、资源消耗、排放、损失或回收数量范围。

#### 输入

##### 产品流

###### 已完成发酵的苹果西打酒（`cider_in`）

记录验收入场的客户来料液体净质量，将苹果西打酒标识、发酵完成声明、所有权和收货记录与同一任务关联。

- 选定流：已完成发酵的苹果西打酒
- 流属性/单位：质量 / kg
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`, `cidrerie-mette-outsourced-conversion`

###### 电网电力（`grid_electricity_in`）

计入电网计量且可归属于该任务的电力，包括由其供能的转移、冷却及清洗用电。将直接和共用计量记录与场址总表核对。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`

###### 管道天然气（`pipeline_natural_gas_in`）

可归属的边界内燃气供应量由实际燃用量与有记录的可归属未燃供应损失组成，在供应界面只计一次。核对范围外用量、未用库存或移交以及仪表至设备用量。保留实际燃料来源、体积条件和热值基准。前景单独建模场址排气和损失时，链接仅含供应阶段的背景数据。增加其他流前，核对外购热或覆盖更广的数据集已包含的环节。 仅归属实际服务于范围内蒸馏的场址蒸馏或供热设备。

- 选定流：管道天然气
- 流属性/单位：能量 / MJ
- 数量规则：可归属的有据供应能量（MJ）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`, `epa-ap42-natural-gas-2026`

###### 市政饮用水（`municipal_potable_water_in`）

在有使用记录时计入可归属于本范围工作的外部市政饮用水，将内部循环与外部取水分开记录。

- 选定流：市政饮用水
- 流属性/单位：体积 / m3
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`

#### 输出

##### 产品流

###### 至首次散装放行验收的苹果西打酒委托蒸馏服务（`completed_apple_distilling_service`）

用相应散装验收液体的净质量表征有偿加工服务的完成量，另列实物交接记录。

- 选定流：至首次散装放行验收的苹果西打酒委托蒸馏服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`

###### 首次放行验收的散装苹果蒸馏酒（`accepted_apple_spirit_out`）

单独记录关口的客户所有实物交接量，关联服务参考流采用的同一计量放行事件，并在衔接模型中仅映射一次。

- 选定流：首次放行验收的散装苹果蒸馏酒
- 流属性/单位：质量 / kg
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`, `french-customs-custody-dsa`

###### 退还的未达规格散装苹果蒸馏酒（`returned_apple_spirit_out`）

仅记录有单独凭证、未通过本关口验收且未作废物处置而退还所有权方的液体，不计入分母。

- 选定流：退还的未达规格散装苹果蒸馏酒
- 流属性/单位：质量 / kg
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cazottes-distillation-services`, `ghg-protocol-product-standard-2011`

###### 接收利用的苹果蒸馏残液（`recovered_apple_stillage_out`）

仅记录有证据表明符合接收方规格、被接收作有用材料的单独批次，保留实际数量、状态、接收方及用途。

- 选定流：接收利用的苹果蒸馏残液
- 流属性/单位：质量 / kg
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`, `ghg-protocol-product-standard-2011`

##### 废物流

###### 弃置的苹果蒸馏残液（`discarded_apple_stillage_out`）

记录单独收集且去向有据的废物蒸馏残液。如其进入已计量的工艺废水，在台账中保留来源，并仅在最终技术系统交接处计量。

- 选定流：弃置的苹果蒸馏残液
- 流属性/单位：质量 / kg
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`

###### 弃置的未达规格散装苹果蒸馏酒（`discarded_apple_spirit_out`）

记录场址实际作为废物单独管理的未达规格蒸馏酒。若其已计入其他出场废物流，只计该股交接流，并保留原始去向记录。

- 选定流：弃置的未达规格散装苹果蒸馏酒
- 流属性/单位：质量 / kg
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`

###### 移交处理的苹果蒸馏工艺废水（`process_wastewater_out`）

记录实际移交独立建模处理环节的废水，保留来源分流、计量体积、处理去向及可取得的污染负荷。

- 选定流：移交处理的苹果蒸馏工艺废水
- 流属性/单位：体积 / m3
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`

##### 基本流

###### 排入空气的乙醇（`ethanol_air`）

仅计入有具体组分质量及排口证据、可归属于关口内活动的乙醇排放。总挥发物读数或无解释的平衡差不能用来确定乙醇质量。

- 选定流：排入空气的乙醇
- 流属性/单位：质量 / kg
- 数量规则：匹配批次组的可归属实测量或按凭证推导的数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ec-jrc-food-drink-milk-bref-2019`

###### 排入空气的化石源二氧化碳（`fossil_co2_air`）

报告范围内设备实际燃用燃气中独立证据支持的化石碳产生的二氧化碳。将实测或燃料碳基准及氧化情况与实际源对应。具备实物证据的生物源部分单列。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的化石源燃烧 CO₂ 质量（kg）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### 排入空气的生物源燃烧二氧化碳（`gas_combustion_biogenic_co2_air`）

仅在实物供应证据确认范围内实际燃气含生物源碳时使用。区分该燃烧二氧化碳、化石源燃烧及工艺排放。仅有合同声明无法证明实际燃料份额。

- 选定流：排入空气的生物源燃烧二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### 排入空气的燃烧甲烷（`gas_combustion_ch4_air`）

采用运行设备治理后的排气甲烷实测量，或适用于同一燃气与燃烧工况的独立燃用活动系数。燃气侧泄漏和放空另按实际证据核算。

- 选定流：排入空气的燃烧甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的燃烧一氧化二氮（`gas_combustion_n2o_air`）

采用实际排气一氧化二氮实测量，或与已装燃烧器及其有记录的控制方式和工况相符的排放系数。核对燃气与排放单位并保留不确定性。

- 选定流：排入空气的燃烧一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的燃烧一氧化碳（`gas_combustion_co_air`）

采用治理后的实测一氧化碳，或匹配实际设备及燃烧状态的有据系数。清楚记录实测或系数覆盖范围以外的设备状态。

- 选定流：排入空气的燃烧一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的燃烧氮氧化物（以 NO₂ 计）（`gas_combustion_nox_air`）

采用实测出口 NOx 或与设备规模、燃烧方式和适用燃烧控制匹配且以 NO₂ 质量表示的系数。若所用模型采用相容的 NOx 汇总流，同一有证据的数量只记录一次。

- 选定流：排入空气的燃烧氮氧化物（以 NO₂ 计）
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

###### 排入空气的未燃燃气甲烷（`gas_unburned_ch4_air`）

仅当源点证据确认声明边界内燃气侧泄漏或放空及其质量时，记录实际释放的甲烷。采用实测甲烷量，或采用实测释放燃气量及其经核实的甲烷含量和相容工况。回收、移交或随后燃用燃气不计入此释放量。

- 选定流：排入空气的未燃燃气甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归属的出口物种质量（kg）除以匹配的首次验收散装苹果蒸馏酒净质量（kg）。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-ap42-natural-gas-2026`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_custody_service | 服务和实物交接记录 | 参考服务和客户验收液体描述同一次加工。在台账分别保留两者，不由此产生第二项用于分配的功能性产出。服务费用于确认交易，不作为客户蒸馏酒的货值。 | unsd-cpc-3-0-explanatory-notes-2025, ghg-protocol-product-standard-2011 |
| allocation_shared_resources | 共用设备和场址服务 | 优先拆分过程并将计量资源归至具体任务。对剩余共用负荷，采用有证据且适合所分负荷的物理驱动量，如共用热力的可归属实测能量。所有分摊份额与同一来源总量及证据时段核对，披露局限和敏感性。无法归属的重要份额保留为未解决事项，提交复核。 | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |
| allocation_rework_and_waste | 不合格品、内部回收及废物 | 将边界内返工、失败任务、净损失及相关处理负荷向关联任务或有记录可比批次组归集一次。内部回收料计为库存或移动，不另计产出。拒收、退回、未放行或弃置的质量均不进入验收分母。废物处理作为负荷计入。 | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |
| allocation_coproduct | 有用途凭证的残余物 | 在将残余物认定为有用共产品前，须单独核实接收方验收、规格、实际数量和用途。优先拆分过程，并说明剩余分配与物理关系的关联。缺少合理物理关系时，应在采用替代方法前声明其依据、数据和敏感性。客户液体及其他有用产出各自保留为独立可辨的流。去向不明或作为废物弃置时无回收抵扣。 | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_title_gate | toll_apple_distillation | 适用性和放行事件 | 商业与实物交接台账 | 任务、服务商、场址、授权凭证、来料产地与状态、所有权条款、加工服务费、批次关联、规格、签字、时间 | 将签署合同、发票或付款凭证与收货、签字放行及客户验收记录核对 | 记录编号与时间 | 每项任务、收货及放行 | 从收货验收到首次散装验收 | 指定固定场址和相关交接方 | 通过批次谱系将放行批次与合格来料对应，并剔除放行事件的重复项 | 所有权条款、单列的费用凭证、工单、状态记录及签字验收 |
| cp_bulk_mass | toll_apple_distillation | 参考液体与实物交接量 | 称重、库存及放行记录 | 收货及放行编号、液体质量或毛重和皮重、仪器及校准、采用换算时的密度和体积及温度、酒精度及其方法、库存及移动 | 读取经校准的称重记录，或核实同一批次的体积与密度换算。关联原始读数，并保留本批次酒精度报告。 | kg，另保留原计量单位及酒精度单位 | 每次收货、放行及库存截点 | 纳入的所有批次及可追溯期初和期末库存 | 指定场址内的收货点和散装放行点 | 仅加总该批次组去重后首次散装验收批次的净质量 | 皮重或经验证的换算、校准记录、有日期的酒精度测定及批次谱系 |
| cp_resources | toll_apple_distillation | 公用工程和材料 | 计量表、供应商与库存记录 | 任务、资源标识、时间、读数和单位、供应方基准、数量、共用总量的物理驱动量、观测排放及证据基准 | 根据工作时段及场址总量核对读数、供应和实际消耗。逐项记录每种材料或排放。 | 原始记录的 kWh、MJ、m3 或 kg | 每项任务或有核对记录的限定计量区间 | 与放行批次组相连的工作，包括相关在制品和返工 | 指定场址的范围内区域及为其服务的共用计量表 | 直接及共用用量归至匹配任务，按单一交换加总，再除以验收净质量 | 原始记录、时间、校准及共用资源核对 |
| cp_stationary_gas | toll_apple_distillation | 固定燃气供应、燃用及独立排口或损失 | 仪表、燃烧设备、供货和排气或事件记录 | 供应和燃烧设备编号、燃料来源及组成、标况体积和条件或热值基准、起停、运行状态、引火和重启、治理后排口及单位、实测或与系数相容的工况量、燃气侧损失及实际去向、外购热覆盖 | 将读数和事件与实际纳入的作业及受益期间匹配。按源点与物种确认有证据的排放质量，保留校准、取样和系数适用性证据。 | 声明基准 MJ 或标况 m3、排放质量 kg | 每次燃用、计量区间、检测或事件 | 范围内批次及同时段各共用负荷 | 声明边界内的实际燃气使用及有据空气排放点 | 优先使用直接实测值。核对剩余物理分配及外购已覆盖量。 | 供货规格、计量条件、源点检测或相容系数、事件及排放证据 |
| cp_residual_fates | toll_apple_distillation | 返工、残余物和废水 | 批次移动、排水和去向记录 | 母批次、净数量、状态、转移编号、去向、处理方式、接收方验收、环境介质及可取得的组分测量 | 将批次和废物台账与库存记录、交接单、接收方凭证和实际排口监测核对 | kg 或 m3，附可取得的组分数据 | 每次移动、排放或有记录的监测区间 | 相关批次组库存和可归属去向，包括延后处理记录 | 指定场址和已识别的处理或回收去向 | 最终出场交换仅计一次。内部移动保留在谱系中，仅归集其新增服务资源。 | 接收方凭证、验收或处理证明、去向及排放测量 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| net_release_mass | completed_apple_distilling_service | 加总在有凭证关口首次签字验收的各个唯一批次实测净液体质量。使用密度和体积推导时，核实相同的批次及温度基准。 | cp_job_title_gate; cp_bulk_mass | 所声明批次组的正值验收液体 kg 数 | unsd-cpc-3-0-explanatory-notes-2025 |
| inventory_per_kg | 所有清单行 | 对每一交换，以原报告单位汇总的可归属数量除以同一批次组的验收液体总 kg 数。通过谱系只计一次返工负荷。无验收量的批次组不归一化，记录该期间保留的在制品或损失。 | cp_bulk_mass; cp_resources; cp_residual_fates | 每 1 kg 参考流可归属的各项投入或产出 | ghg-protocol-product-standard-2011 |
| calc_stationary_gas | 计量供应、实际固定燃烧及燃气侧损失 | 将可归属供应与实际燃用、有记录未燃损失及其他已记录去向和库存核对，查明或披露剩余差额。燃烧活动量排除未燃损失。对各燃烧源和运行时段，采用有据的治理后物种质量，或用匹配的实际燃气燃用量乘以适用设备、燃料、燃烧状态及控制方式的系数。换算成 kg 前核对标况燃气体积和温压条件，或核对能量与热值基准。优先直接归属，再按覆盖所有受益负荷的实测物理工况分配并核对。按有证据的化石及生物源燃料碳区分燃烧 CO₂。对燃气侧有据空气损失，按单独源点证据采用实测甲烷质量或相容的燃气量和组成。核对外购热或已含燃烧的背景数据覆盖范围，确保同一来源只计一次。未解决的物种数量或去向记录为不完整。按现有归一化规则对匹配总量计算一次。 | cp_stationary_gas、适用的排口、交接和运行证据 | 归一化前按来源及去向区分的可归属供应 MJ 和独立识别物种 kg | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| custody_reconciliation | 批次与残余物台账 | 按相容的质量基准和已证实损失，将期初库存、来料和有凭证的新增量，与放行、退回、弃置、回收实物、相关实测排放和期末库存核对。内部移动相互抵销。报告剩余差额，并对照声明的计量不确定性。 | cp_job_title_gate; cp_bulk_mass; cp_residual_fates | 匹配的批次台账、质量平衡以及无法解释的差额和不确定性 | ec-jrc-food-drink-milk-bref-2019 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_gate | 各候选批次 | 适用性记录明确交易两端的客户所有权、固定场址、费用及唯一的首次散装放行验收。纳入前解决记录不一致。 | 合同及发票、批次与交接记录、签字验收 |
| dq_mass_strength | 放行和归一化 | 记录各批次验收液体净质量、不确定性、计量方法及实测酒精度。披露批次组的代表性及数量或质量证据缺口。 | 校准读数或匹配的密度和体积、批次酒精度报告和放行规格 |
| dq_exchange_coverage | 公用工程、残余物和排放 | 区分有证据的零值、估计值和不可取得值。核对共用计量总量和处理分配。识别各项排除内容、来源、期间及未解决数据缺口的重要性。 | 仪表及分配记录、场址总量、去向及处理记录、质量说明 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | 服务适用性 | 要求有凭证的固定场址适用条件、加工服务费用和客户对来料与所得蒸馏酒的所有权。核对任务、来料、加工和首次验收记录。存在歧义的批次不纳入合格批次组。 | unsd-cpc-3-0-explanatory-notes-2025, unsd-isic4-1101 |
| validate_cohort_and_units | 参考流与归一化 | 核实正值验收净质量 kg，以及有效皮重记录或相容的体积和密度依据。核实酒精度基准及规格。可归属清单与分母使用相同批次和时段，并核对期初及期末在制品。重复放行与拒收量不计入分母。超出有记录计量不确定性的未解释差额应报告复核。 | ghg-protocol-product-standard-2011 |
| validate_stationary_gas | 固定燃气供应、出口及结果 | 核查供应量及燃用量调和，实际设备和控制方式可追溯，排放系数基准与实测活动量相容，有证据的释放及其他去向互不重叠，供应商重复覆盖已处理。潜在重要但不具备源点或数量证据的项目须明确待核实。不得将排气汇总指标用作已知物种质量。 | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| validate_fates_and_links | 清单和模型衔接 | 对每项残余物要求单一有据去向，对共用数量及处理负荷核对一次。核实废物交接与环境排口、实物交接流与参考服务之间的区分。披露所需证据缺失或标识未决之处，并提交复核。 | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 经场址数据独立复核后，可作为同类门到门委托加工服务的 secondary_dataset。 |
| downstream_use | 衔接相容的客户苹果西打酒和后续苹果蒸馏酒模型，记录实物交接，每项负荷只归集一次。 |
| allowed_use | 匹配固定场址路径、已完成发酵的苹果西打酒来料、首次散装验收关口、实测酒精度、净质量基准及残余物去向。 |
| excluded_use | 加工方自产货物、饮品的全生命周期声明、未经等效性证实而跨酒精度或跨关口比较、工业乙醇、熟成、零售及包装。 |
| required_metadata | 场址及时间范围、批次及所有权证据、首次验收及工作范围、净质量 kg、酒精度方法、上下游链接、分配和处理去向。 |
| required_quality_disclosure | 逐项交换的来源及不确定性、缺失的 UUID 或数量证据、代表性、排除内容、残余物去向及未分配份额。 |
| update_trigger | 所有权或服务费用安排、来料、放行关口或酒精度规格、计量方案、能源供应、处理及回收路径变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [联合国统计司《CPC 3.0 解释说明》，第 473 和 475 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 委托加工分类、服务费和所有权。 |
| unsd-isic4-1101 | official_guidance | [联合国统计司《ISIC 第四版》，1101 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1101) | 酒类蒸馏活动与相邻活动的区分。 |
| wharf-contract-distilling | extension_guidance | [Wharf 蒸馏厂的委托蒸馏业务说明](https://wharfdistillery.co.uk/pages/contract-distilling) | 商用苹果蒸馏酒委托服务、客户自供基酒及打包报价，亦说明其他单项或组合服务。 |
| yahara-bay-contract-production | extension_guidance | [Yahara Bay 蒸馏厂的委托生产业务说明](https://yaharabay.com/pages/contract-distilling) | 说明有明确合作方的苹果白兰地业务，同时包含熟成。 |
| cidrerie-mette-outsourced-conversion | extension_guidance | [Cidrerie Mette 的苹果蒸馏酒生产沿革](https://cidre-calvados.fr/calvados/) | 生产者关于曾委托流动服务商蒸馏其苹果西打酒的记录，并区分后续熟成。 |
| french-customs-custody-dsa | official_guidance | [法国海关关于受托蒸馏及蒸馏液转移凭证的说明](https://www.douane.gouv.fr/demarche/distiller-ou-livrer-des-alcools-sous-couvert-de-document-simplifie-daccompagnement-dsa) | 举例说明替他方蒸馏及实物交接的凭证。 |
| cazottes-distillation-services | extension_guidance | [Domaine Cazottes 对委托蒸馏业务的说明](https://www.distillerie-domaine-cazottes.com/page-100083-Bouilleur-de-Cru.html) | 区分商业蒸馏服务与取得原料的交易路径。 |
| ec-jrc-food-drink-milk-bref-2019 | official_guidance | [欧盟委员会联合研究中心《食品、饮料与乳品最佳可行技术参考文件》，第 2.1.5、2.3.5、16.4 节](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf) | 用于筛查能耗、水耗、残余物和排放。文件中的蒸馏案例原料或规模不同，本规则引用场址实测记录进行量化。 |
| ghg-protocol-product-standard-2011 | standard | [WRI 与 WBCSD《产品生命周期核算与报告标准》，第 8、9 章](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 为前景数据质量、过程拆分和分配顺序提供方法依据。 |
| epa-ap42-natural-gas-2026 | official_guidance | [美国环保署 AP-42 第 1.4 节《天然气燃烧》，第 1.4.1–1.4.4 节及表 1.4-1、1.4-2（2026 年 10 月勘误）](https://gaftp.epa.gov/ap42/ch01/s04/final/c1s4_10_2026.pdf) | 用于识别 CO₂、CH₄、N₂O、CO 和以 NO₂ 计的 NOx 适用固定设备、控制和燃用体积基准。核实场址适用性和报告基准。 |
| ipcc-gas-stationary-carbon | official_guidance | [IPCC《2019 年细化报告》，第 2 卷第 2 章第 2.3.3.4 节](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/2_Volume2/19R_V2_2_Ch02_Stationary_Combustion.pdf#page=4) | 按实际燃料中碳的物理来源区分化石源与生物源燃烧 CO₂。 |
