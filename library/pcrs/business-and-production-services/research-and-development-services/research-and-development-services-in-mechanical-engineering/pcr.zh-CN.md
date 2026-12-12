---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-mechanical-engineering
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 机械工程研究与开发服务

## 1. 范围与适用性

本 PCR 适用于受委托开发建筑供暖和制冷用可逆热泵原型的实验研究。机械系统研究针对热泵与热量输配组件耦合后尚未解决的问题，例如实验室试验能否证明设备在委托约定工况下实现稳定换热，并达到可用的供暖和制冷能力。应明确已有技术基线、拟解决的新问题和有创造性的试验方案，记录立项时结果的不确定性、系统开展研究的过程，以及可复现或可转移的成果。服务必须包含实际的原型建造或改装、试验以及与已核实交付成果相对应的分析。若满足验收约定且成果载明证据及局限，未观察到预期效果、运行不稳定或能力受限的结论也可纳入。见 `un-cpc3-mechanical-engineering` 和 `oecd-frascati-2015`。

加州能源委员会（CEC）以 EPC-19-014 委托美国电力科学研究院（EPRI）开展工作。2025 年 8 月的最终报告记录了预备性的二氧化碳循环试验回路、已在实验室搭建的氨热泵及二氧化碳输配回路，以及 EPRI 实际执行的试验。预备回路验证了超临界二氧化碳可循环。集成原型运行不稳定，供暖和制冷能力偏低，原计划的现场示范被取消。模型得到的额定性能或年能耗属于设计证据。每项试验性能声明均须对应实测条件、配置及试验记录。公开报告及交付成果清单证明已开展的研究与公开报告活动。具体实验室成果是否验收及验收日期须查验该项委托的记录。见 `cec-epc-19-014` 和 `cec-prototype-report-2025`。

按主要研究问题判断适用性。以减碳为动机、研究耦合机械系统性能的原创实验属于本范围。开展生命周期情景对比等环境系统比较建模的研究服务属于 CPC 81125 所代表的环境工程范围。以化学或电能转换为主的研发、依据既定技术条件开展的常规暖通空调设计、产品认证或校准、批量制造、安装和终端用户日常供暖与制冷均不在本范围。只有在范围、验收和资源记录可独立核实的情况下，才可从更大的委托项目中划出单独的实验室研究成果。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-mechanical-engineering |
| classification_refs | CPC 3.0 81127，较窄范围为受委托的可逆热泵原型实验开发 |
| covered_products | 受委托建造可逆热泵原型及其热量输配组件并开展实验室研究，交付一套获验收的研究证据 |
| excluded_products | 环境系统比较研究、化学或电能转换研究、常规暖通空调设计或认证、商品热泵、安装和建筑运行 |
| representative_product | 已验收的委托机械热泵原型研究成果 |
| production_route | 受委托的机械问题与基线 → 实物原型及实验室试验 → 分析与证据交付 → 可归属的处置 |
| market_state | 由明确的委托接收方验收的、版本可追溯的研究成果 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付可逆热泵原型的机械系统实验开发成果 |
| How much | 一套经接收方验收的研究成果 |
| How well | 满足约定的试验范围和覆盖，载明实际试验配置、可追溯的测量及其不确定性、偏离与局限，并由接收方验收指定版本 |
| How long or cycle | 从一次获授权的研究工作开始至验收，并计入清单截止日前由该工作引起的处置 |
| reference_flow_link | accepted_package |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的委托机械热泵原型研究成果 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 委托编号及接收方; 成果编号和获验收版本; 机械系统的不确定性问题及已知基线; 原型配置及装机质量记录; 实验室地点和日期; 约定和实际试验覆盖; 偏离及试验结果; 测量和解释的局限; 注明日期的验收记录; 供应商范围; 处置情况和清单截止日期 |

在数据集元数据或等效字段中记录限定信息。接收方应按委托核实工作范围和证据，包括其接受的缺项或正式约定的范围变更。整套成果只计一次。试验记录、阶段报告、返工、原型和人员工时均为佐证或活动分配依据。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | Item(s) | 依照 cp_delivery，对获验收的唯一版本计 1 Item(s)。核对源记录是否引用同一委托编号。 |
| package_basis | 所有清单行 | 成果套数 | Item(s) | 所有输入和输出均按每参考流计量。保留各项实物流的分子单位。 |
| electrical_energy | 电力输入 | 净热值, 低位热值 | MJ | 保留实测供电边界，按 1 kWh 等于 3.6 MJ 换算。热功率、模型效率和设计功率分别作为独立证据。 |
| prototype_mass | 原型材料 | 质量 | kg | 从称重或可追溯的供应商或建造记录获取净质量与配置。在材料台账中分别核算装机量和单独废弃量，保留二者共同的来源记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 经授权的委托，已明确基线、原型初始状态及工作范围、参与地点和委托方提供的投入 |
| starting_condition_role | 前景研发工作及截至清单截止日可归属的上游供应和处置 |
| product_classification_scope | CPC 3.0 81127，限于受委托的可逆热泵原型实验开发服务 |
| recursive_input_rule | 链接范围匹配的上游服务清单，或在相应阶段展开其一次活动数据。核对收货、外协试验与内部作业，确保只计一次。 |
| upstream_dataset_requirement | 匹配供电地区及交付接口、部件配置或材料等级、制冷剂来源、仪器资产及实际收集处理路径 |
| disclosure | 报告实际实验室阶段及场址角色、原有与新投入部件、试验结果、范围变更、未提供或缺失的记录、已取消或排除的现场工作、物理交换、分配及截止日期 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| include_trials | 委托工作 | 纳入范围准备、可归属于受试原型的建模、实际建造或改装、台架准备、仪器使用、所有已尝试的试验、失败的配置、重做、分析及经接收方验收的交付。若小型试验回路和集成原型均为该委托问题提供证据，分别追溯。重叠的外协工作只分配一次。 | cec-prototype-report-2025; oecd-frascati-2015; ghgp-product-standard-2011 |
| include_materials | 原型供应及共用设施 | 纳入可归属的供应、交付及有实物投入的制造支持，无论由承包方采购或由接收方提供。采用有依据的整件清单，或逐项纳入实际部件及制造资源。按不重叠的计量边界记录实验室及报告编制地点的能源，分别核查实际公用工程、设备、运输及废物。 | cec-prototype-report-2025; ghgp-product-standard-2011 |
| include_closeout | 试验与结项处置 | 核对原型部件的留存、再用、退回、转移和废弃。分制冷剂记录有据可查的使用、剩余库存、外部回收、实测释放和废物去向。有证据时记录实际接收方和处置，披露未确认的数量或路径。服务清单包含相关处理与处置。 | cec-prototype-report-2025; ghgp-product-standard-2011 |
| boundary_field_work | 较大委托及建筑使用 | 排除常规安装、一般使用寿命阶段、预测用户节能和假设的现场运行。只计入实际发生并可归属于获验收实验室范围的准备工作。现场工作被取消时，区分已作准备、排除的活动和未查清的共用成本。 | cec-epc-19-014; cec-prototype-report-2025; ghgp-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| build_test | 计划、准备原型并开展实验室试验 | required | 所有符合条件的委托，包含已中断和失败的试验 | 机械研发、原型和实验室投入、试验产出与释放 | 每参考流 |
| closeout | 分析结论、交付并完成实验结项 | required | 所有符合条件的委托，处置流以实际转移为条件 | 验收及原型、制冷剂与废物记录核对 | 每参考流 |

下列流卡列出该实验路线可能出现的具体交换。核查实际原型物料清单与试验过程，如有尚未涵盖的重大交换，须按原子流分别增加清单行，例如单独采购的换热器、压力传感器、供入的试验用氮气或有记录的润滑油补加。纳入重大且不重叠的供应商清单与运输。只有在证据确认时才能记录某交换未发生，重大数量或流身份未解决时应保留为缺口。

### 过程：计划、准备原型并开展实验室试验（`build_test`）

#### 输入

##### 产品流

###### 电网交流电（`trial_electricity`）

在实际供电接口记录原型准备、布置和试验用电，包含可归属的辅助用电及失败试验。保留各试验台架和分摊设施用电的计量时段。

- 选定流：电网交流电
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：由 cp_trial_energy 获得可归属的电量，每参考流。按 electrical_energy 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_energy`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### 不锈钢管（`prototype_tubing`）

记录为初次建造或更换而单独取得的不锈钢管。关联实际牌号及质量，核对装机量与边角料。若管材随已有清单的总成供应，仅在该总成的建造台账保留其质量。

- 选定流：不锈钢管
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_prototype 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_prototype`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### 氨制冷压缩机（`prototype_compressor`）

压缩机作为单独采购或由委托方供应的部件进入边界时记录。记录型号、供货净质量的实测或文件证据及上游部件清单。已有且可重复利用的压缩机按可归属份额记录，与新建专用部件区分。

- 选定流：氨制冷压缩机
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_prototype 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_prototype`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### 实验室电功率表（`trial_meter`）

实验室电功率表作为独立的可复用资产时计入其可归属的隐含负荷。使用与有证据支持的寿命一致的时间基准，并核查布置和严苛试验是否改变其寿命。仪表运行用电记录在对应电力台账。

- 选定流：实验室电功率表
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：由 cp_instrument 获得可归属数量，每参考流。
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：计算结果（`calculated_from_collection`）
- 采集协议：`cp_instrument`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### 制冷剂级氨（`trial_ammonia`）

按称重记录归集供应给该委托的氨，识别为单独供应的库存还是原有存量。边界内转移和在同一边界内回用的回收物均留在库存台账。每次补加须有独立记录。

- 选定流：制冷剂级氨
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_trial_refrigerant 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_refrigerant`
- 来源：`cec-prototype-report-2025`

###### 制冷剂级二氧化碳（`trial_carbon_dioxide`）

记录供应给前期试验及原型试验的可归属二氧化碳。对各独立试验配置核对供应商来源、对应回路、气瓶库存变化和剩余库存。

- 选定流：制冷剂级二氧化碳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_trial_refrigerant 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_refrigerant`
- 来源：`cec-prototype-report-2025`

###### 实验室供给淡水（`trial_water`）

当供给淡水进入边界并实际用于与试验有关的制冷剂处理时记录。与结项阶段用水分别计量，核实供水边界。

- 选定流：实验室供给淡水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_trial_water 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_water`
- 来源：`cec-prototype-report-2025`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 试验处置含氨废水（`trial_ammoniacal_wastewater`）

记录在原型准备或试验期间实际送交处理的含氨水流。分别记载实测废水总质量和氨含量。在实际边界链接接收处理路径。

- 选定流：试验处置含氨废水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_trial_disposition 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_disposition`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

##### 基本流

###### 试验排入空气的氨（`trial_ammonia_air`）

将在试验准备或运行中已核实的释放，与液态废物和内部转移分别记录。保留事件证据、排放介质和定量方法。案例报告中的单次事件估计不能作为默认释放率。

- 选定流：试验排入空气的氨
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_trial_disposition 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_disposition`
- 来源：`cec-prototype-report-2025`

### 过程：分析结论、交付并完成实验结项（`closeout`）

#### 输入

##### 产品流

###### 电网交流电（`closeout_electricity`）

记录可归属的分析、报告编写和结项实际用电。计入分摊电量前，核对共用电表与试验台账和供应商清单的覆盖范围。

- 选定流：电网交流电
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：由 cp_closeout_energy 获得可归属的电量，每参考流。按 electrical_energy 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closeout_energy`
- 来源：`ghgp-product-standard-2011`

###### 实验室供给淡水（`closeout_water`）

记录可归属于实际结项的供给淡水，核实计量时段及供水接口，与前期试验用水区分。

- 选定流：实验室供给淡水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_closeout_water 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closeout_water`
- 来源：`cec-prototype-report-2025`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收的委托机械热泵原型研究成果（`accepted_package`）

按委托及其任何约定变更核实交付与验收，仅计获验收的一个成果版本。可接受的运行不稳或能力受限结论须与试验记录和局限一并保留。

- 选定流：已验收的委托机械热泵原型研究成果
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delivery`
- 来源：`cec-prototype-report-2025`; `oecd-frascati-2015`

##### 废物流

###### 原型结项含氨废水（`closeout_ammoniacal_wastewater`）

实际转移的含氨水相废物与氨直接排入空气分别记录。在处置记录中保留废水总质量、实测氨含量和接收路径。仅有处理经过无法证明总质量或最终去向。

- 选定流：原型结项含氨废水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_closeout_disposition 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closeout_disposition`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### 废压缩机润滑油（`closeout_waste_oil`）

仅记录有文件支持并送交明确接收方的废润滑油净量。保留此废物流中携带制冷剂的证据，并与相应的制冷剂平衡核对。

- 选定流：废压缩机润滑油
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_closeout_disposition 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closeout_disposition`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

##### 基本流

###### 结项排入空气的二氧化碳（`closeout_carbon_dioxide_air`）

记录实际排入空气的量，核实碳的来源与排放介质。案例记录了排放事件。气瓶初始充注量不足以证明排入空气的总质量。

- 选定流：结项排入空气的二氧化碳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_closeout_disposition 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closeout_disposition`
- 来源：`cec-prototype-report-2025`

###### 结项排入空气的氨（`closeout_ammonia_air`）

有独立证据证明在结项中直接排入空气时建立此交换。进入废水的氨及由外部接收方回收的制冷剂须按各自有证据的转移边界记录。

- 选定流：结项排入空气的氨
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：由 cp_closeout_disposition 获得可归属数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closeout_disposition`
- 来源：`cec-prototype-report-2025`; `ghgp-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocate_dedicated | 活动、原型材料及供应商边界 | 专用部件和返工、重新设计、中止试验及可归属的处理均归入其服务的研究成果。按工单、计量区间及试验件记录拆分共用的供货和实验室工作。分配前核对外购工作与内部记录。 | cec-prototype-report-2025; ghgp-product-standard-2011 |
| allocate_shared | 公共设施和可复用资产 | 按匹配计量区间内有证据支持的物理负荷贡献分配可变共用负荷。只有能够证明设施基础负荷稳定且面积时间具有代表性时，才按占用面积和时间分配，并核对闲置负荷及其他用户。可复用仪器的生产负荷按同一基准下符合条件的布置与使用时间除以有依据的寿命时间分摊。记录磨损、异常维修、有效寿命及敏感性。运行用电单独记录。 | ghgp-product-standard-2011 |
| allocate_outputs | 研究成果、试验设备和回收材料 | 将获验收的结论、数据和佐证视为一个服务产出。记录原型设备的留存、退回、转移或废弃及各回收路径。若另有独立交付的有价值产品，优先拆分相应活动，再论证任何剩余负荷的因果分配。废物链接实际处置。禁止扣减假定避免的制造、制冷剂替代或预测的建筑节能。 | oecd-frascati-2015; cec-prototype-report-2025; ghgp-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_trial_energy | build_test | 建造和试验用电 | 回路或设备电表及试验日志 | 电表编号；供电接口；场址；时间；电能表读数或功率样本；运行状态；试验编号；设施及供应商边界 | 读取同边界的电能表读数，或对实际区间内带时间戳的实测功率积分。计入失败、提前结束的试验及可归属的辅助用电。识别已计入的设施负荷。 | kWh | 每个可归属区间或试验 | 原型计划和建造至末次试验 | 各实验室及单独计量的供电接口 | 每参考流 | 校准、时段与试验匹配、可比基础负荷证据和重叠检查 |
| cp_prototype | build_test | 采购和委托方提供的原型材料 | 采购、建造、称量和库存台账 | 零部件编号及批号或序列号；牌号与配置；收货净质量；装机、再用或更换情况；边角料；实物归属及供应商范围 | 将物料清单、装机配置与供应商记录或经校准的称重记录匹配。核对新增、原存和拆除量，包装单列，避免重复计入总成及部件质量。 | kg | 每次收货、变更及物料核对时 | 初始库存至最终受试配置 | 各供应商和原型建造或试验场址 | 每参考流 | 经校准的重量或经核实的配置对应供应商质量、库存平衡及不重叠的供应商范围 |
| cp_instrument | build_test | 可复用实验室电功率表 | 资产、校准及使用预约台账 | 资产编号；设备清单；布置及使用时间；其他项目记录；维修记录及相同基准下的预期运行寿命 | 将试验日志与资产记录关联，按使用率、校准、维修和报废记录核实分配时间和寿命。 | Item(s) | 每次布置和试验，结项时核实寿命基准 | 试验实际使用及仪器使用寿命 | 每台分配使用的仪器 | 每参考流 | 可追溯的资产清单、寿命及不确定性依据、共用核对 |
| cp_trial_refrigerant | build_test | 氨及二氧化碳供应 | 按物质和气瓶分列的台账 | 物质及来源；气瓶和回路编号；期初库存；气瓶质量变化；充注与补加日期；再用、回收及期末质量 | 分物质核对供应商、气瓶和实际试验配置，区分总投料、共用库存和内部转移。有来源记录支持时采用事件实测量。 | kg | 每次交付、补加或转移 | 第一次库存投入至末次试验 | 每个实验室及有关的独立试验回路 | 每参考流 | 气瓶和试验记录来源、经校准的重量、单位换算及库存核对 |
| cp_trial_water | build_test | 试验处置供给淡水 | 供水计量及事件记录 | 供水点；事件编号；读数和单位；质量或实测体积基准；时间、位置及关联试验 | 采集相应事件的实测用水量。如使用实测体积，保留符合实际水况的质量换算依据。 | kg | 每次实际发生的处置事件 | 建造和试验期间 | 相应实验室供水接口 | 每参考流 | 计量或称重证据及单位基准 |
| cp_trial_disposition | build_test | 试验废水及氨直接释放 | 事件、废物流及接收记录 | 事件编号；物质；流及介质；实测流净质量；制冷剂质量或有依据的估算；路径和接收方；差额及不确定性 | 将事件与试验日志、库存核查、接收证据和定量介质测量配对。分别计量废物流质量和其中氨的含量。 | kg | 每次试验处置或释放事件 | 建造和试验 | 受影响的实验室及接收途径 | 每参考流 | 已核实的释放事件和介质、经校准的计量或有据的事件估算、去向证据 |
| cp_closeout_energy | closeout | 分析及结项电力 | 电表和工作量记录 | 电表编号；地点与供电接口；时间戳；实测电量；可归属工作量；共用边界 | 采集报告编制和结项的电表数据，或有依据的实测功率及持续时间。扣除已计负荷，记录任何按物理关系分配的份额。 | kWh | 每个覆盖的工作时段 | 分析开始至范围内的最终处置 | 各报告编制或结项地点 | 每参考流 | 时间区间和工作量证据、经校准的计量及与试验数据的核对 |
| cp_closeout_water | closeout | 结项处理供给淡水 | 供水计量及事件记录 | 供水点；事件编号；读数和单位；质量或实测体积基准；日期、去向及与试验记录不重复的依据 | 记录实际用水，采用称量或有质量换算依据的实测体积。 | kg | 各结项范围内的实际事件 | 实际停用拆除及处理期间 | 各结项用水接口 | 每参考流 | 计量或称重证据及独立事件记录 |
| cp_delivery | closeout | 已验收的研究成果 | 委托、交付及验收记录 | 委托和成果编号；接收方；基线和问题；版本；试验及偏离；仪器溯源；结论、不确定性与局限；获同意的委托范围变更及注明日期的验收 | 将实际成果与交付及责任接收方的书面验收匹配。核查验收条款对局限或未开展工作的约定。 | Item(s) | 每套获验收成果一次 | 一个经授权委托或可区分的实验室范围至验收 | 受委托服务方及接收方 | 每参考流 | 同一交付版本注明日期的验收及相应试验记录 |
| cp_closeout_disposition | closeout | 实物原型、制冷剂及废物去向 | 库存、转移、排放和处理证据 | 事件编号；资产和物质；期初及留存库存；部件处置；释放及回收量；废物流净质量和制冷剂含量；接收设施及途径 | 分别核对留存资产、已核实的释放、转移回收及废物。记录去向和处置证据，未解释差额与已确认空气排放和转移分开。 | kg | 每次质量转移、处置及截止时 | 试验阶段交接至清单结项 | 各实验室及外部接收地点 | 每参考流 | 匹配的质量记录、来源、清单截止日期及接收或处理证据 |

CEC 报告的实验室建造章节区分设计充注量估计（表 9）及调试时的气瓶称重。印刷页第 33 页记载的某个阶段实测氨充注量为 85 磅，仅对应当时的设备及阶段。报告也记载了试验期间的功率监测与测量，以及选取的试验结果。累计清单须有经校准的时序数据或电能计量台账及配置变化记录。单独一次的充注量、报告中的估计、设计值和额定值基准各异，不能填补未实测的总量。报告记载了停用拆除时的事件，未提供这些事件完整的质量平衡。见 `cec-prototype-report-2025`。

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| sum_electricity | trial_electricity, closeout_electricity | 各阶段汇总已核实区间内的可归属 kWh，并乘以 3.6 MJ/kWh。仅加入不重叠的共用负荷，区分不同供电接口。 | cp_trial_energy; cp_closeout_energy | 各供电接口每参考流的 MJ | cec-prototype-report-2025; ghgp-product-standard-2011 |
| reconcile_material | prototype_tubing, prototype_compressor | 汇总专用物料的收货净量和有依据的现有资产份额。逐部件跟踪转移、更换与边角料。按实物来源核对装机、转移、留存或处置的质量。已计入购入总成的质量不得再计。 | cp_prototype; cp_closeout_disposition | 各材料每参考流的 kg | cec-prototype-report-2025; ghgp-product-standard-2011 |
| calculate_instrument_share | trial_meter | 以可归属于委托的仪器布置与运行时间除以同基准下有依据的总寿命时间。对相关生产清单仅应用一次该份额，并披露老化和有效寿命的敏感性。 | cp_instrument | 每参考流的 Item(s) 份额 | ghgp-product-standard-2011 |
| reconcile_refrigerant | trial_ammonia, trial_carbon_dioxide, trial_ammoniacal_wastewater, trial_ammonia_air, closeout_ammoniacal_wastewater, closeout_waste_oil, closeout_ammonia_air, closeout_carbon_dioxide_air | 对每种物质，核对期初库存及外部净补入与期末库存、核实的外部回收、实测释放及已有记录的废物中所含制冷剂。对冲内部转移。保留未解释差额及其不确定性。根据实际接收方和路径，将有证据的外部回收单独建为产品或废物交换，与前景边界内部回用区分。 | cp_trial_refrigerant; cp_trial_disposition; cp_closeout_disposition | 按物质与去向列示每参考流的 kg，并保留未解释质量 | cec-prototype-report-2025; ghgp-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_traceable_runs | 适用性和研发结果 | 保留原创机械问题及研发判定标准的证据、实际总成及试验配置、可追溯的工况记录、未测区间、失败运行及已获验收的范围变更。区分模型预测与试验结论。 | 基线、竣工物料记录、试验日志、仪器校准、数据、成果版本和验收 |
| dq_inventory_provenance | 试验与结项记录 | 保留用电、质量、资产寿命和处置记录的测量区间、物理边界及来源。对估算的设施负荷或外协活动，说明依据并明确估算身份。缺乏证据的重大数量或接收路径保留为未解决。 | 计量和采购台账、边界核对、资产历史、缺口与敏感性报告、处理文件 |
| dq_case_limit | 历史案例证据的使用 | 案例用于指导采集及选择边界。禁止用历史模型额定值、假定泄漏量、成本或人员工时替代物理数量。仅在有自身基准、事件记录和不确定性依据时采用实测值或有具体证据支持的估算。 | 具体源页或原始记录、情景与测量标记、事件及归一化元数据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope_and_acceptance | 参考产品 | 要求明确接收方、受委托的原创机械系统不确定性问题、实际原型证据及按序的试验记录。核对交付、注明日期的验收、成果版本与约定研究范围。公开报告、技术成功或模型预测均无法证明这些记录。 | un-cpc3-mechanical-engineering; oecd-frascati-2015; cec-epc-19-014; cec-prototype-report-2025 |
| validate_reference | 系统边界和清单 | 核实输出为 1 Item(s)。校验各交换的成果编号、试验系统、场址、时段和截止日一致。各清单行（包括已记录的失败和重复试验）采用相同参考基准。明确独立排除的现场或后续活动以及共用负荷的处理。 | cec-prototype-report-2025; ghgp-product-standard-2011 |
| validate_physical_records | 供应、仪器和处置 | 检查按供电接口和试验时段记录的计量电量、无总成和部件重复的配置特定原型质量、仪器份额和寿命基准，以及彼此区分的制冷剂去向及实际废物处置路径。披露重大的未解决数量、流身份或路径，暂不能宣称清单完整。 | cec-prototype-report-2025; ghgp-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每套经接收方验收的委托机械热泵原型研究成果的服务清单 |
| downstream_use | 研发供应清单及可比实验开发委托 |
| allowed_use | 仅比较机械研究问题、试验覆盖、原型责任、验收要求及清单边界等效的成果 |
| excluded_use | 商品设备足迹、产品认证、商业部署、现场运行、建筑预测节能和避免的影响 |
| required_metadata | 委托及验收、场址与时段、不确定性、原型配置和质量、试验覆盖与结果、供应商和设施范围、仪器归属、制冷剂去向及处置截止日 |
| required_quality_disclosure | 实测与估算活动覆盖、缺失和排除的工作、案例或前景数据的区分、分配与寿命敏感性、未确定的释放或处理数量与可比性局限 |
| update_trigger | 委托范围、配置、交付条件、实验室边界、供应商份额或实际处置路径发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-mechanical-engineering | official_guidance | [联合国统计司 CPC 3.0 版解释性说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，印刷页第 405–406 页，子类 81122、81123、81125 和 81127 | 机械工程研发的范围与化学、电气及环境工程研发的边界。 |
| oecd-frascati-2015 | handbook | [经合组织《弗拉斯卡蒂手册 2015》](https://doi.org/10.1787/9789264239012-en)，第 2.5–2.20、2.47–2.50 节 | 研发判定标准、实验原型，以及与后续常规活动的区分。 |
| cec-epc-19-014 | dataset | [CEC EPIC 项目出版与合同记录 EPC-19-014](https://www.energy.ca.gov/publications/2025/zero-gwp-heat-pump-and-distribution-system-all-electric-heating-and-cooling)，出版资料及摘要 | 确认 CEC、项目合同及 EPRI 作者。概述实验室结果与原计划现场工作的取消情况，不含委托验收记录。 |
| cec-prototype-report-2025 | literature | [Tam 与 Robinson，CEC-500-2025-041，2025 年 8 月](https://www.energy.ca.gov/sites/default/files/2025-08/CEC-500-2025-041.pdf)，卷首免责声明及前言第 ii 页、印刷页第 8–10、18–26、27–45、59–60 页、第 64 页交付清单及附录 B | 实际原型及试验回路、建造与测试证据、功率监测、实测和估算充注量的区分、性能不确定性与结果、停用拆除及交付资料。无闭合的前景清单或注明日期的合同验收。 |
| ghgp-product-standard-2011 | standard | [温室气体核算体系《产品生命周期核算与报告标准》](https://ghgprotocol.org/product-standard)，第 6–9 章及第 11 章 | 服务单位、可归属过程的边界、物理记录、分配及避免影响的单独处理。 |
