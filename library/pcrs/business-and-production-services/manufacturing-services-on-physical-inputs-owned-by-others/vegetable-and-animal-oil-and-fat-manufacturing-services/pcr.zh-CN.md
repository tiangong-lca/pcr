---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.vegetable-and-animal-oil-and-fat-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 菜籽油机械压榨和粗滤代加工服务

## 1. 范围与适用性

本 PCR 适用于固定场址对已预处理的食品级油菜籽收取加工费并进行机械螺旋压榨和声明的粗过滤的服务。客户在全过程保有菜籽及有用途产出的所有权，加工方仅为履约接管实物。服务自验收已预处理菜籽起，至在厂界首次签收合格散装未精炼菜籽油止，并单独核对菜籽压榨饼和各残余物流。分类依据为 CPC 第 88 部的所有权和加工费条件以及子类 88140。JRC 油籽加工说明和 Iveagh 产品规范提供压榨、饼粕分离与油品过滤的技术依据。

种植、收获、单独提供的清理和干燥等上市前准备服务（适用时为 CPC 3.0 86111）、上游菜籽运输、溶剂浸出、油品精炼、灌装、下游运输与使用均在界外。加工方自行生产并销售油品、使用其他油籽或动物油脂、以及所有权转移给加工方的合同均不适用。仅有实物接收凭证不足以证明所有权或服务完成。

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.vegetable-and-animal-oil-and-fat-manufacturing-services |
| classification_refs | CPC 3.0 88140。以客户自有菜籽为原料的本工艺范围窄于植物油脂和动物油脂制造服务子类，决策记录见规范映射。 |
| covered_products | 将客户拥有的已预处理食品级油菜籽经螺旋压榨和粗滤制成验收合格的散装未精炼菜籽油的收费加工服务 |
| excluded_products | 自产自销油品、其他原料、独立的上市前准备、溶剂浸出、精炼及灌装 |
| representative_product | 以客户保有所有权并验收的散装未精炼菜籽油计量已完成的合同加工服务 |
| production_route | 预处理菜籽验收、机械螺旋压榨、初步粗滤、分批暂存和散装放行 |
| market_state | 过滤后的未精炼菜籽油首次签收散装放行，压榨饼与残余物另有记录 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 对客户自有食品级油菜籽完成机械压榨及粗滤的代加工服务 |
| How much | 对应实测放行水分状态下 1 kg 净验收散装未精炼菜籽油的加工服务 |
| How well | 符合一项明确的合同食品级规格，保有可追溯的油品水分检测和粗滤验收结果；合同约定时包括不溶性杂质检查 |
| How long or cycle | 同一可追溯工单及配对批次，或独立生产批，从入厂验收至首次散装验收放行，包括放行前可归属的操作 |
| reference_flow_link | `rapeseed_pressing_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | 菜籽油机械压榨和粗滤代加工服务 |
| Reference flow property | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer_title; fee_scope; prepared_seed_grade; press_filter_route; oil_acceptance_spec; net_release_moisture; release_gate; matched_lot_period; cake_fate; residue_treatment_responsibility |

以 `customer_title` 声明菜籽和有用途产出的所有权，以 `fee_scope` 声明收费工单，以 `prepared_seed_grade` 声明实际入厂等级及原料状态，以 `press_filter_route` 声明实际设备及过滤阶段。声明油品验收规格与检验结果 `oil_acceptance_spec`、净重和湿基水分 `net_release_moisture`、首次签收的散装放行界面 `release_gate`，以及参与批次和核算期间 `matched_lot_period`。以 `cake_fate` 声明压榨饼交接以及有证据的用途或处理，以 `residue_treatment_responsibility` 声明各处理接口的责任方。

验收油品的质量用于计量服务。客户自有油品另作为实物交接记录。在台账和任何已链接的数据集中，须区分实物交接与唯一的服务参考流。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_release` | 服务参考流及放行油品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用经校准的设备测量放行毛重和容器实际皮重。每次放行仅计一次，拆分批只计入已验收部分。拒收油、在制返工油和留存库存不进入分母。 |
| `measure_moisture` | 菜籽、放行油、压榨饼和有关籽粒或油品残余物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg; 湿基质量分数 | 为每个按实测状态称得的净重 W 配对同状态、同批次的代表性水分 w。按 W × (1 − w) 计算干质量用于核对。参考流保留油品按放行状态计量的质量。 |
| `measure_electricity` | 电力 | 能量 `f6811440-ee37-11de-8a39-0800200c9a66` | kWh; MJ | 保留仪表原始单位，必要时按 1 kWh = 3.6 MJ 换算。 |
| `measure_liquids` | 适用的清洗水或废水 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg; m3 | 质量衡算需要时，依据测量条件下有证据的密度将液体体积换算为质量。保留原始量、密度来源和单位换算。 |

技术来源用于确认工序。数量、批次水分、公用工程负荷、损失和验收限值均以实际装置和合同为准。本方法未给出可直接套用的数值范围。

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 压榨前于入厂处验收的、已清理和干燥且归客户所有的食品级油菜籽 |
| starting_condition_role | 计量的实物交接投入；种植、上游预处理及进厂前运输由客户物料链承担 |
| product_classification_scope | 将菜籽转化为过滤后的散装未精炼油的收费服务；油和压榨饼作为客户实物交接另行记录 |
| recursive_input_rule | 汇总时抵销内部毛油转移、循环和返工；下游物料模型仅链接本转化服务一次 |
| upstream_dataset_requirement | 实际公用工程、界内耗材和归属于服务的处理在各接口仅链接一次；与客户及接收方核实原料供应和处理责任 |
| disclosure | 声明合同范围、所有权、场址、生产线、时段、入厂与放行界面、质量及水分、压榨饼和残余物去向、处理责任及共用负荷分配因子 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_toll_title` | 合同及客户物料 | 根据合同和放行记录核实所有权及单列加工费。将客户菜籽及有用途的油和饼列入交接衡算。若实物交接列于数据集的配套台账，须在那里保留实物数量，并将客户菜籽生产留在客户物料链中。 | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `boundary_press_filter` | 工艺与放行 | 纳入可归属的入厂搬运、分隔、螺旋压榨、毛油输送、声明的粗过滤、散装暂存和装运、相关清洗，以及可归属的启机、清空和返工。以声明未精炼油品的正值签收放行量结清服务。无论油的验收日期如何，均须追踪全部压榨饼和残余物的交接或处理。 | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec` |
| `boundary_waste` | 残余物和处理接口 | 分别记录有用途的压榨饼、废弃饼、拒收油和收集的过滤固体。确认实际处理位置及链接责任。有厂内处理时，单列其投入和产出，并区分外送转移。仅在实际排入环境处记录直接基本流。 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `intake_press` | 验收入厂与机械螺旋压榨 | required | 每个适用批次 | 菜籽交接、压榨和饼分离 | 净菜籽质量及分离处分别实测的毛油和压榨饼质量，单位 kg |
| `filter_release` | 粗滤与散装验收放行 | required | 每次适用放行 | 过滤、暂存、质量验收及散装交接 | 1 kg 参考流 |
| `line_support` | 产线公用工程、清洗和残余物去向管理 | required | 实际可归属的运行、清洗和残余物处理 | 计量归属和处理接口 | 每 1 kg 参考流的交换量 |

在工序台账中保留过滤前的毛油、同批返工和暂存油。分开建模时供需工序间的转移只链接一次，汇总服务时抵销。按实际发生记录凝结水、水、每种清洗材料、废滤材、排放或厂内处理交换，每种已确认的实物身份单列一条交换，避免废物转移与环境排放重叠。

### 过程：验收入厂与机械螺旋压榨 (`intake_press`)

#### 输入

##### 产品流

###### 已预处理食品级油菜籽（`prepared_rapeseed_in`）

在转化前对验收菜籽称重取样，原料供应和运输链接保留在客户物料链中。

- 选定流：已预处理食品级油菜籽
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iveagh-rapeseed-oil-spec`

#### 输出

##### 产品流

###### 退回的未压榨油菜籽（`unchanged_rapeseed_return`）

签收凭证确认身份、状态和交接后，将原状退回客户的未压榨菜籽净量计一次。

- 选定流：退回的未压榨油菜籽
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iveagh-rapeseed-oil-spec`

###### 有经核实用途的菜籽压榨饼（`useful_press_cake_out`）

按客户保有所有权记录交接的压榨饼净重，并附实际用途和接收验收凭证。去向待定的饼先留在台账中等待证据。

- 选定流：有经核实用途的菜籽压榨饼
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

##### 废物流

###### 废弃菜籽压榨饼（`discarded_press_cake_out`）

饼送处理时单列，保留净重、水分、接收方及目的地。此质量不得计入有用途的饼交接。

- 选定流：废弃菜籽压榨饼
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

### 过程：粗滤与散装验收放行 (`filter_release`)

#### 输出

##### 产品流

###### 菜籽油机械压榨和粗滤代加工服务（`rapeseed_pressing_service_out`）

依据收费工单下唯一的散装油验收放行声明已完成服务。

- 选定流：菜籽油机械压榨和粗滤代加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-manufacturing-services-2025`

###### 散装过滤未精炼菜籽油（`unrefined_rapeseed_oil_custody_out`）

将实测验收油品净重和放行水分记录为客户实物交接，与服务参考流区分。

- 选定流：散装过滤未精炼菜籽油
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iveagh-rapeseed-oil-spec`

##### 废物流

###### 废弃的拒收菜籽油（`discarded_rapeseed_oil_out`）

计量送处理的拒收油。内部返工留在过程台账，符合条件的油仅在首次验收放行时进入参考流。

- 选定流：废弃的拒收菜籽油
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

###### 菜籽油粗滤含油固体（`rapeseed_filter_solids_out`）

称量送处理的分离滤渣。若滤渣并入其他流收集，则实际混合处理流仅计一次，并保留内部捕集记录。

- 选定流：菜籽油粗滤含油固体
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`iveagh-rapeseed-oil-spec`

### 过程：产线公用工程、清洗和残余物去向管理 (`line_support`)

#### 输入

##### 产品流

###### 电网电力（`grid_electricity_in`）

纳入界内压榨、过滤产线、泵送、暂存及其配套设备的实测或按因果归属的供电。确认实际电源，其他电源单列。

- 选定流：电网电力
- 流属性/单位：能量 / MJ
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

###### 设备清洗用外供饮用水（`supplied_cleaning_water_in`）

仅当实际清洗工艺使用饮用水时记录外供计量。内部回用保留于清洗台账。

- 选定流：设备清洗用外供饮用水
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

#### 输出

##### 废物流

###### 外送处理的菜籽油产线清洗废水（`external_cleaning_wastewater_out`）

仅在废水外送处理时记录。保留实测量及适用时配对污染样品，区分现场排放和接收处理方排放。

- 选定流：外送处理的菜籽油产线清洗废水
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流的可归属实测量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`jrc-fdm-bref-2019`

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_order` | 单项收费服务 | 在所委托的一项服务内计入全部可归属操作一次，包括交接前必要的压榨饼分隔和搬运。以费用记录识别服务。油品和压榨饼实物在交接台账中单列，不默认计入避免生产、避免施肥或避免处理的抵扣。 | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `allocate_shared_load` | 共用电力、清洗和搬运负荷 | 优先按实际产线、设备或计量时段细分。未分表的共用电力在有代表性时按实测分状态功率和配对占用时间归属；共用清洗在有依据时采用实际作业时长和实测用量。将已分配及未归属负荷与同一时段的上级电表或供给记录核对。 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `allocate_joint_products` | 客户分别建立油和有用途压榨饼的产品模型 | 核实饼的验收用途、接收方和实际利用。直接归属仅用于油的过滤负荷和仅用于饼的搬运负荷。若仍有共同压榨负荷且两个产出均具备经验证的用途，应为各项共同负荷记录因果关系及分配代理的证据。仅在干质量能合理代表该负荷时检验干质量分配，并披露敏感性；依据不足时提交复核。废弃物不参与联产品分配分母。客户仅可链接一次整项服务后分配，或仅链接一次已明确分配的份额。 | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |

## 8. 前景数据采集、计算与质量规则

源记录按工单、客户、场址、产线、批次和时段关联。下列协议描述独立于未确认交换流 UUID 的场址证据。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_seed_intake` | `intake_press` | 菜籽入厂及原状退料 | 合同、磅单和入厂样品 | 工单、客户所有权、加工费、种籽等级、批次、毛重、皮重、湿基水分、验收和退料状态 | 核实交接及验收，入厂和退料时称重，并记录与物料实际状态配对的代表性样品 | kg；湿基质量分数 | 每次收取或退料 | 首次验收入厂至期末盘点 | 入厂秤及独立原料仓 | 按流汇总唯一配对的净转移量，并保留期初和期末库存 | 签署的入厂与退料凭证、秤校准、样品标识 |
| `record_cake_fate` | `intake_press` | 压榨饼的分离及交接 | 批次称重、水分测试及接收凭证 | 批次、饼净重、水分、暂存变动、接收方、验收、实际用途或处理、接收日期 | 在声明的分离处及交接处称重取样，依据暂存记录核对分离与交接或处理的差值 | kg；湿基质量分数 | 每一压榨批次和对外交接 | 从出饼至确认的交接或处理 | 压榨机出料、饼暂存和有凭证的接收界面 | 按实际利用、废弃和待定库存汇总唯一转移量，并与出饼量核对 | 代表性水分样品、称重核查及标明利用或处理的接收凭证 |
| `record_oil_release` | `filter_release` | 过滤油、放行及返工 | 散装磅单、储罐记录、验收检验和签收 | 工单、投入和分批 ID、罐号、毛油移动、放行编号与时刻、毛重、容器皮重、油水分、检测方法及结果、待验、拒收和返工状态 | 在厂界配对毛重和皮重并逐次关联现场检验，依据先前暂存量核对拆分量和返工回流 | kg；湿基质量分数；合同检验单位 | 每次实物放行或库存转移 | 自压榨至首次验收放行及匹配库存截点 | 过滤产线、散装储罐与经校准的厂界衡器 | 按唯一放行编号汇总验收净重一次，并单列其他物料移动 | 可追溯样品、签收记录、皮重和校准以及配对的储罐台账 |
| `record_residue_fate` | `filter_release` | 外送处理的拒收油及收集的过滤固体 | 废物凭证、残余物称重和去向记录 | 流身份、批次、净重、重要时的水分或固体含量、暂存量、返工和去向、接收凭证及处理责任 | 收集和转移时分别称量，记录有凭证的返料，将每项外送量与接收方凭证配对 | kg；适用时的湿基质量分数 | 每次残余物产生记录和转移 | 相配生产、清空和处置期间 | 过滤线、油品暂存处和隔离收集点 | 区分内部回收与外送处理并核对库存变动 | 经校准的记录、接收凭证、独立流 ID 和处理责任 |
| `record_power` | `line_support` | 产线电力及共用负荷 | 电表、设备功率和运行日志 | 电表编号及层级、读数截点、电源组合、服务客户与设备、实测功率、负载与空转小时数、启机、清空及返工时长 | 优先用专表差值，否则按配对时段对实测分状态功率积分，并与上级电表核对 | kWh；MJ；kW；h | 按电表期间或配对运行状态 | 同一生产期间及可归属的启机、待机、清空和返工 | 压榨机、过滤机、泵送、暂存、搬运及为其服务的共用负荷 | 汇总专用电量和有证据的共用份额，披露未解释余额 | 校准或负荷测量、同步时钟及签核的共用负荷对账 |
| `record_cleaning` | `line_support` | 实际清洗与废水去向 | 清洗工单、进水或废水计量及接收凭证 | 工艺及清洗任务、批次或时段、实际耗材身份、供排水读数、所需密度、采用时的配对样品浓度、处置接口 | 核实干式或湿式操作，计量用量和排放量；计算污染负荷时，配对代表性废水样品和流量时段 | kg；m3；样品浓度原始单位 | 每一有关清洗任务、废水配对时段或转移 | 生产和可归属的清洗与处理期间 | 界内设备和实际排放或废水交接点 | 加总净供给及各独立排出量，回用作内部循环并记录重要的库存变化 | 仪表校准、任务日志、代表性配对样品及接收或排放证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_net` | 配对服务分母 | M 等于每次唯一且符合条件的验收放行的毛重减实测皮重后求和，须 M > 0。保留配对生产批次的全部可归属负荷，包括中止和返工。未结批次及原因不明的库存另列，待核对。 | 放行编号与验收标记, 毛重和皮重, 批次界限及库存 | M 为按实测水分放行的验收油品质量，M 每 1 kg 对应 1 kg 服务参考流 | `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |
| `calc_mass_reconcile` | 菜籽物料和水分 | 对各适用物流按 D = W × (1 − w) 计算干质量。按实测状态和干基核对菜籽投入与期初库存，以及验收油、实际交出的全部压榨饼和残余物、原状退料、实测损失及期末库存。清洗加水及损失另入水量衡算；废水中来自菜籽的物质达到重要程度时须独立记录。将未解释余额及测量不确定性留待核查。 | 各流净重 W, 水分 w, 库存变动和各流实测损失, 适用时的清洗台账 | 配对批次的湿基和干基衡算差额及实测收率 | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |
| `calc_normalized_load` | 共用负荷及清单强度 | 采用有证据的因子 d，将共用表计量乘以该工单的因子值占全部受服务工单因子值之和的比例。只在计量时段内分配，专用负荷单列。将可归属的外部交换量 Q 除以 M。电力按需以 3.6 MJ/kWh 换算。实测污染负荷按单位相容的配对浓度和排水体积计算后加总。 | 实测 Q, 时段表计, 实测功率及占用时间或其他因果因子, M, 适用时的实测浓度和配对排水量 | 每参考 kg 的交换量、已核对计量总量、已归属份额和未归属余额 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_cohort` | 所有权、称重和放行界面 | 将入厂、库存、返工、饼、残余物、公用工程与验收油按键值配对。保存实际合同等级核查、经校准的皮重和实测油水分。量化遗漏覆盖，部分批次或混合批次外推须有依据并经复核。 | 工单和费用、批次谱系、带日期的称重与样品记录及签收 |
| `quality_mass_fate` | 质量基准、返工和去向 | 取代表性样品测定菜籽、油和压榨饼的真实水分。依据计量、取样和库存不确定性声明衡算容差，调查超差、去向不明和库存缺口，并披露及复核缺失值。 | 校准、取样链、质量衡算、批次历史和接收或处理凭证 |
| `quality_loads` | 负荷归属及有用途的压榨饼 | 证明实测因子反映实际负荷和时段。披露未分配负荷、有证据的饼用途、分配假设与敏感性。逐项保留未核实的交换流身份直至验证。 | 公用工程对账、设备记录、饼的实际利用或处理凭证、分配记录及交换流身份清册 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_service` | 范围和定量参考 | 要求有偿螺旋压榨和过滤工艺、适用的客户自有预处理菜籽、客户保留所有权、唯一的验收散装放行、正值验收净重 kg、实测油水分及签署等级验收。确认单列的实物交接不产生额外服务参考流。 | `unsd-cpc3-manufacturing-services-2025`; `iveagh-rapeseed-oil-spec` |
| `validate_balance` | 物料、去向及返工 | 在湿基和干基下核对同一批次，检查皮重、水分、库存、批次拆分和实测损失。分别验证压榨饼的有用途或处理凭证，追溯每项残余物的接收方或处理去向。返工油仅在唯一验收放行时计入 M。缺乏依据的衡算调整或未确定去向须提交复核。 | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |
| `validate_links_loads` | 因果归属及边界链接 | 核对直接和共用量及 M 使用的时段。检查原料供应、转化、废物处理与基本流排放均在各自接口仅计一次。原生数据集完整性须以每一原生链接的身份和计量基准核实为前提。只有证据表明无该流或实测为零时才接受零值。 | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 经证据复核后，用作符合范围的代加工服务的 `secondary_dataset` 或 `background_dataset` |
| downstream_use | 每 kg 实测验收的过滤未精炼油仅链接一次加工服务，原料供应和处理在各自归属界面各计一次 |
| allowed_use | 相同费用和交接关系、预处理食品级油菜籽、可比螺旋压榨和粗滤路线、油品等级和放行基准，并采用场址的实际资源和饼去向 |
| excluded_use | 自产自销或从摇篮到工厂门的油品、单独委托的菜籽预处理、其他原料、溶剂浸出、精炼、已包装油以及推定的饼用途 |
| required_metadata | 参考流限定信息、批次和计量期间、秤和水分基准、放行界面及产出状态、饼和残余物去向、分配因子和上游或处理责任 |
| required_quality_disclosure | 样品及计量覆盖、库存和核对差异、不确定性、分配敏感性、未核实的原生流及数量 |
| update_trigger | 所有权、费用或界面、原料或放行规格、压榨或过滤、资源供应、记录方式、饼或残余物实际去向、分配基准变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-manufacturing-services-2025 | official_guidance | [联合国统计司，《产品总分类 3.0 版解释性说明》，2025 年 6 月 30 日，PDF 第 462、473–474 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部的所有权与服务费条件、子类 88140，以及独立的 86111 收获后上市前准备服务 |
| jrc-fdm-bref-2019 | official_guidance | [欧盟委员会联合研究中心，《食品、饮料和乳品行业最佳可行技术参考文件》，JRC118627，第 11.2.1 及相邻的第 11.2.2 节](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf) | 压榨油和饼的分离、溶剂浸出及精炼的区分与场址证据背景 |
| iveagh-rapeseed-oil-spec | official_guidance | [Iveagh Oils，《Iveagh 菜籽油产品规范》，第 3.4–3.5 节](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/902584/iveagh-rapeseed-oil-spec.pdf) | 生产方提供的分批、螺旋压榨、出饼、初滤及灌装前散装暂存实例，用于佐证工艺 |
| eu-pef-method-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I 第 3.2.1–3.2.2 和 4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 参考流、边界及多功能性处理原则 |
