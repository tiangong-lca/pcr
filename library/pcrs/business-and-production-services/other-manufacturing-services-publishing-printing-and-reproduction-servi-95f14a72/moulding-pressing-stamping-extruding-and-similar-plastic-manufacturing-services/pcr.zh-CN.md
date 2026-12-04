---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.moulding-pressing-stamping-extruding-and-similar-plastic-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 聚丙烯中间毛坯委托注塑成型服务

## 1. 范围与适用性

本 PCR 适用于按客户图纸有偿加工未填充、实心聚丙烯（PP）中间毛坯的委托服务。来料粒料和成型材料均归客户所有。适用工序采用常规全电动往复螺杆式注塑机、冷流道模具和循环水模具冷却系统。服务自加工方在场址接收和保管该订单的树脂起，至合格批次在加工方发运区完成验收和交接为止。合格毛坯可由客户继续加工，仅凭交接时的形态无法确定其最终用途类别。

联合国统计司 CPC 3.0 的 89200 说明涵盖依照第三方规格、通过塑化制造塑料零件的服务。说明指出，这类中间件通常无法按未来用途在《商品名称及编码协调制度》中识别。本委托工艺是其较窄子集。应查明实际交付对象及其在交接时是否可客观地按最终用途识别。客户料号、尺寸图纸或保密用途本身不足以判定。使用客户所有的投入物受托制造用途可识别的塑料制品，超出本中间毛坯服务的适用范围。应核实第 88 部中与受托工作相符的具体子类。在符合塑料制品制造服务范围的情形下，88520 是可能适用的子类之一。加工方销售自己所有的塑料件，则应按相应的货物类别归类。〔来源：`unsd-cpc3-89200`〕

不同配置的工单分别核算。本路线排除热流道、液压或混合驱动注塑机、填充或发泡塑料、热固性塑料、嵌件注塑、单独投加的色母粒、外购再生料、化学清机剂、压制、挤出、真空镀膜以及下游机加工、涂装或装配。经客户规范允许，可回用同牌号、同批工单产生的洁净 PP 回磨料。实际公差、运行条件和公用工程用量取自工单和场址记录。所引实验及工厂研究用于支持工艺及计量区分，均不设默认工艺配方、收率、废料率或公用工程强度。〔来源：`krantz-cold-runner-2025`、`gao-pp-embodied-energy-2024`、`lucchetta-mould-cooling-2018`〕

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.moulding-pressing-stamping-extruding-and-similar-plastic-manufacturing-services |
| classification_refs | CPC 3.0 89200（`narrower`） |
| covered_products | 采用全电动冷流道注塑，将客户所有的未填充 PP 加工成交接时无法识别最终用途的合格中间毛坯的委托服务 |
| excluded_products | 以客户来料制造用途可识别的塑料制品、销售自有塑料货物、其他成型路线、单独的材料回收服务及下游精加工或装配 |
| representative_product | 对应有记录客户工单、图纸版本、树脂牌号和冷流道模具配置的验收合格未填充 PP 毛坯 |
| production_route | 收货与领料 → 装模设定与预热 → 螺杆塑化、注射和保压 → 闭式循环冷却及顶出 → 去浇口和检验 → 验收及场内交接，适用时包含内部回磨和废物管理 |
| market_state | 在加工方发运区完成验收的委托成型服务，客户所有的毛坯已备妥供提货或进一步加工 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按规格将客户的 PP 加工成中间毛坯的委托注塑服务 |
| How much | 交接时对应 1 kg 客户验收合格毛坯净质量的服务 |
| How well | 满足相应版本的客户图纸和检验方案。记录实际要求的尺寸和外观检验、待判或返工的处置、验收与交接。 |
| How long or cycle | 一次有记录的工单批次，自树脂接收和可归属的设定开始，至验收交接结束。继续保留可归属残余物首次外部移交的保管记录。记录实际时间和循环条件。 |
| reference_flow_link | `accepted_moulding_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 聚丙烯中间毛坯委托注塑成型服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 服务合同、客户所有权与最终用途适用性；场址、观察期、工单、核算批次和图纸版本；实际验收毛坯净质量与数量、检验计划、处置和交接；树脂牌号和批号、获准回磨料的来源和投料比例；注塑机和驱动类型、锁模能力、模具和启用型腔、流道配置和单次注射质量；记录的料筒及模具温度、冷却时间、总循环时间、偏差以及启动或换模归属；公用工程拓扑及供应、库存平衡、废物及排放覆盖、上游与处理链接以及排除项 |

质量表示已交付的服务量。按实际图纸和检验方案报告尺寸和外观验收结果；规范有要求时，列出浇口残留、飞边或变形的公差。毛坯证明实际完工和客户接收。实物移交记录保留在工单台账，其中同一验收质量不再产生参考流或共产品输出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 归一化到交接时 1 kg 已验收毛坯净质量。Q 为同一核算批次内在交接时唯一验收的各批次去皮实测千克数之和。排除包装、流道料、清机料、作为废物送出的试样、不合格件和待判件。 |
| `quantity_reconciliation` | accepted_moulding_service | 质量 | kg | 分别对每个容器扣除皮重，或直接称量未包装毛坯。按零件版本和批次核对数量及实测质量。同配置同批次实测的平均单件质量可辅助核对。注射次数、发票重量、发运毛重和未经验证的标准重量不能替代去皮验收净重。 |
| `utility_basis` | grid_electricity, mains_water | 实测电能和体积 | kWh 和 m³ | 使用同一窗口的累积表读数，核对时间戳及计量边界。必要时按 1 kWh = 3.6 MJ 换算实测电能。循环水通量及冷却移除的热量都是活动数据。使用各自的仪表记录计算外部补水和实际用电。 |
| `once_per_cohort` | 所有清单流 | 按参考基准的交换量属性 | 交换量单位每 kg | 保留原始交换总量，按同一闭合工单批次的正值 Q 只归一化一次。Q = 0 时保留实际活动记录，且无单位清单结果。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 加工方在场址接收并识别实际客户所有的未填充 PP 粒料，合格的冷流道模具可用于该工单 |
| starting_condition_role | foreground_start |
| product_classification_scope | 按第三方规格有偿冷流道注塑加工最终用途不可辨识的 PP 中间毛坯 |
| recursive_input_rule | 同一工单批次的清洁流道料和不合格件回磨料留在注塑单元的边界内，保留相应的材料及加工台账。确有外包工序时，使用已明确识别且边界相符的服务投入，验证其覆盖范围，上游树脂及加工活动各计一次。 |
| upstream_dataset_requirement | 链接实际树脂牌号和已有客户供料节点、适用的入厂运输、耗用的公用工程与辅助材料和包装。另行链接经证实的废物外运及处理过程。客户与加工方合并核算时，每个供应活动只计一次。 |
| disclosure | 声明验收点、工单和材料所有权、实测批次边界、公用工程计量和共享负荷、退料和废物保管、直接排放覆盖、内含包装、排除的资本品和未证实的供应或处理覆盖。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `gate_operations` | contract_moulding | 纳入场址接收和搬运、装模设定、实际供料和调质、料筒预热、试模、注射和保压、循环冷却、顶出、去浇口、检验和交接。纳入可归属的待机、停机、重启、清理、合格回磨以及直至首次外部移交的现场废物保管。保留工单返工与不成功尝试消耗的能源和材料。 | ifc-plastics-2007; gao-pp-embodied-energy-2024; lucchetta-mould-cooling-2018 |
| `custody_and_providers` | pp_pellets, accepted_moulding_service | 按牌号、批次、质量对账实际收料、未使用退料和加工量。对耗用的外供树脂及上游环境负担在客户供料接口链接一次，记录是否含入厂运输。在服务输出中仅使用一次验收批次记录，保管台账另记客户毛坯移交。服务费用不得用于计量服务量或树脂负担。 | unsd-cpc3-89200; ghgp-product-allocation |
| `closed_cohort` | contract_moulding | 全程追踪合格范围内的完整工单直至交接或记录取消。可比批次应包括失败和中止的工单及其实际负担，独立配置分别计算。仍开放的工单和未归属的在制品保留在单独台账，到相应批次闭合后处理。即便跨报告期，人员和计量时间仍按工单归属。 | ghgp-product-allocation; gao-pp-embodied-energy-2024 |
| `cooling_and_waste` | mains_water, cooling_drain, runner_waste, reject_waste, pp_purge_waste, pp_dust_waste | 纳入现场水循环、电制冷、实际补水、有记录的耗水和排水，以及单独废物的分拣、储存与移交。区分送处理的收集颗粒物和排入环境的颗粒物。按实际有证据的去向链接外运、回收或处置。 | ifc-plastics-2007; lucchetta-mould-cooling-2018; mannheim-pp-loops-2020 |
| `releases_and_capital` | contract_moulding | 对预热、成型、清机和回磨筛查实际排放，区分各物种及受纳环境介质。冷却系统在用制冷剂仅在有证据表明发生且可归属的补充或排放时纳入，二者分列。声明此运行边界排除建筑、注塑机、模具及冷水机制造。单独登记的模具制造、下游精加工、客户出厂运输及后续使用均在本加工前景边界之外。 | ifc-plastics-2007; nie-plastics-vocs-2025 |
| `other_actual_flows` | contract_moulding | 记录示例卡片以外实际发生的辅助投入和输出。对每项实际耗用的润滑剂、清洁剂、包装组件、其他制冷剂及其废物或直接排放分别设独立的已识别交换流。成型路线变化须另作范围判定。 | ifc-plastics-2007 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| contract_moulding | PP 毛坯委托注塑及交接 | required | 有客户验收和场址保管证据的合格全电动冷流道工单 | foreground_production | 每参考流 |

### 过程：PP 毛坯委托注塑及交接（`contract_moulding`）

#### 输入

##### 产品流

###### 未填充注塑级聚丙烯粒料（`pp_pellets`）

客户仍拥有实际进入加工前景边界的粒料。

- 选定流：未填充注塑级聚丙烯粒料
- 流属性/单位：质量 / kg
- 数量规则：对客户来料逐批称量去皮，唯一核对未使用退料及可归属期初期末库存。纳入启动和清机所用同牌号 PP。核实实际牌号和供应覆盖。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：gao-pp-embodied-energy-2024; mannheim-pp-loops-2020

###### 电网电力（`grid_electricity`）

注塑机、冷却回路、回磨机和辅助用电按计量及范围区分。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：计量注塑机、冷却和其他有依据负荷所用的电网电力。同一供应基准下合并互不重叠的分表及分配负荷。其他独立电力供应另列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：gao-pp-embodied-energy-2024; lucchetta-mould-cooling-2018

###### 用于冷却回路补水的市政自来水（`mains_water`）

新鲜市政自来水仅以实测外部补水量跨越场址边界。

- 选定流：用于冷却回路补水的市政自来水
- 流属性/单位：体积 / m³
- 数量规则：仅在实际由市政自来水向声明的场址水回路外部补水时纳入。按工单计量实际充注和补水增量，并与库存和损失对账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：lucchetta-mould-cooling-2018; mannheim-pp-loops-2020

###### 冷水机补充用 R-134a 制冷剂（`r134a_makeup`）

维保记录标明进入设备的实际制冷剂。

- 选定流：冷水机补充用 R-134a 制冷剂
- 流属性/单位：质量 / kg
- 数量规则：仅在场址冷却设备实际使用 R-134a 且维保记录的添加净质量可归属该批次时纳入。适用时单列回收量、在用充注量及外购冷量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007

###### 交接用瓦楞纸箱（`corrugated_carton`）

一次性纸箱用于保护现场交接的毛坯。

- 选定流：交接用瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：称量单独领用且实际用于现场交接或形成可归属废品的纸箱。保留该组件库存、退还和供应记录。包装质量排除在 Q 之外。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 交接用低密度聚乙烯内衬袋（`ldpe_liner`）

该独立包装组件用作交接容器的内衬。

- 选定流：交接用低密度聚乙烯内衬袋
- 流属性/单位：质量 / kg
- 数量规则：交接规格实际使用时，计量可归属该批次的单独供应低密度聚乙烯内衬袋净质量。其实际消耗、退回和移交保管均与纸箱及 PP 分开追溯。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

#### 输出

##### 产品流

###### 聚丙烯中间毛坯委托注塑成型服务（`accepted_moulding_service`）

毛坯实物移交是客户收到服务的凭证。

- 选定流：聚丙烯中间毛坯委托注塑成型服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：1 kg
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：unsd-cpc3-89200

##### 废物流

###### 外送废未填充聚丙烯冷流道料（`runner_waste`）

去浇口时将冷料柄和流道料与毛坯分离。

- 选定流：外送废未填充聚丙烯冷流道料
- 流属性/单位：质量 / kg
- 数量规则：记录实际已外送或有处理记录待转移的流道废料净质量。用于经证实同工单批次回磨回投的流道料留在内部库存。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：gao-pp-embodied-energy-2024; mannheim-pp-loops-2020

###### 废未填充聚丙烯注塑毛坯（`reject_waste`）

该流承接退出生产批次、不可挽救的报废毛坯。

- 选定流：废未填充聚丙烯注塑毛坯
- 流属性/单位：质量 / kg
- 数量规则：最终判定报废后，称量送废物处理的毛坯。内部再用、清机料团和破坏性检验试样均另行记账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007

###### 废聚丙烯料筒清机料（`pp_purge_waste`）

启动或工单清机可能产生独立的聚丙烯残料。

- 选定流：废聚丙烯料筒清机料
- 流属性/单位：质量 / kg
- 数量规则：称量从料筒和喷嘴排出的清机料，包括适用的设定及换模量，记录牌号或污染情况和有证据的接收去向。物料台账另列非本工单来源的混入物。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007; gao-pp-embodied-energy-2024

###### 废聚丙烯质量检验试样（`pp_test_waste`）

破坏性质量检验会产生退出本工单库存的试样废料。

- 选定流：废聚丙烯质量检验试样
- 流属性/单位：质量 / kg
- 数量规则：称量经破坏性试验后出库作为废物的试样。该质量从 Q 和单列的不合格毛坯流中扣除。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 捕集的未填充聚丙烯回磨粉尘（`pp_dust_waste`）

回磨机的局部控制装置可捕集用于单独管理的 PP 粉尘。

- 选定流：捕集的未填充聚丙烯回磨粉尘
- 流属性/单位：质量 / kg
- 数量规则：记录获准回磨期间捕集并送废物处理的 PP 粉尘实测质量。空气排放量不含捕集部分。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007

###### 送处理的废模具冷却回路水（`cooling_drain`）

实际排出冷却回路并送处理的水属于单独管理的液体输出。

- 选定流：送处理的废模具冷却回路水
- 流属性/单位：体积 / m³
- 数量规则：按实测体积、实际成分和有证据的接收点，记录排入处理系统的实际回路水量。有独立记录的直接排放须进行相应基本流表征。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007; mannheim-pp-loops-2020

###### 废交接用瓦楞纸箱（`carton_waste`）

废弃破损纸箱由加工方自行保管。

- 选定流：废交接用瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：记录交接用纸箱破损不可用形成的场内废物净质量。随验收毛坯发出的完好纸箱记入包装保管台账。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

###### 废交接用低密度聚乙烯内衬袋（`ldpe_liner_waste`）

废内衬袋属于与 PP 不同材料的单独包装废物。

- 选定流：废交接用低密度聚乙烯内衬袋
- 流属性/单位：质量 / kg
- 数量规则：记录场内废内衬袋的低密度聚乙烯去皮质量及其接收方，与随验收毛坯交付的在用内衬袋分开。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）

##### 基本流

###### 排入室外空气的丙烯醛（`acrolein_air`）

在热加工空气监测中单独筛查该物种。

- 选定流：排入室外空气的丙烯醛
- 流属性/单位：质量 / kg
- 数量规则：仅纳入本路线向室外空气排放且有证据的丙烯醛。核对物种鉴别、实测工况、排放时长及排放点。分别保存有组织和无组织证据后再汇总。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007; nie-plastics-vocs-2025

###### 排入室外空气的聚丙烯回磨颗粒物（`pp_fines_air`）

本行仅包括被表征为来自适用回磨工序的空气中 PP 颗粒物。

- 选定流：排入室外空气的聚丙烯回磨颗粒物
- 流属性/单位：质量 / kg
- 数量规则：仅计实测或经验证在控制装置之后实际进入室外空气的 PP 颗粒物。记录粒径粒级和任何未测排放，不合并已计入捕集废粉尘的质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007

###### 排入室外空气的 R-134a 制冷剂（`r134a_air`）

使用当前安装的冷却回路对应的排放物种。

- 选定流：排入室外空气的 R-134a 制冷剂
- 流属性/单位：质量 / kg
- 数量规则：仅纳入本工单批次及适用冷却设备有证据支持的该种制冷剂泄漏。区分回收量和留存充注量，避免将补加总量或全部在用充注量记为排放。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：ifc-plastics-2007

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `assign_jobs` | contract_moulding | 优先按工单和设备记录拆分。将设定、预热、首件试模、清机料和启动废品归入实际需要这些活动的工单。工单要求的清理或关机归入其触发工单。该批次包含必要的返工或重复试模，每个验收批次计一次。多个工单共同引起的换模应记录因果分配依据，共享量仅分配一次。 | ghgp-product-allocation; gao-pp-embodied-energy-2024 |
| `shared_utility` | grid_electricity | 优先计入直接仪表增量。对其余每项共享用电，按各自时间窗和实际使用者分配。共用冷水机可在有合理依据的可比工况时段中按分支实测移除热量归属，用实测设备运行活动单独归属待机或辅助负荷。记录所有使用方份额并与源表对账。剩余负荷若无法匹配可信因果指标，保留证据缺口。 | lucchetta-mould-cooling-2018; ghgp-product-allocation |
| `loop_and_waste` | pp_pellets, runner_waste, reject_waste, pp_purge_waste, pp_dust_waste | 分别记录洁净流道料和符合条件的不合格件在内部产生、回磨和回投的质量、来源与实际回磨耗电。遵循客户批准的牌号、回用比例和检验规则。按本路线将清机料和污染废料与内部投料隔离。向服务归属负担，并记录各项外部处理去向。内部回磨料、客户退料和废料回收方付款不会另行产生共产品或替代抵扣。按合同出售特定二次产品属于需另行审查的建模情形。 | ifc-plastics-2007; mannheim-pp-loops-2020; ghgp-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

按工单和批次分辨率保留原始场址证据。以下台账规定天工流标识尚待核实时应收集的数据。确认适用标识后，才可链接交换流级采集协议。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| sr_orders | contract_moulding | 验收和适用范围 | 客户工单及质量记录 | 脱敏客户和合同、牌号和适用范围、图纸版本、验收方案、批次和型腔、日期、数量、毛重及皮重、检验结果、返工或拒收、验收和交接标识 | 对照最终处置、交付记录与秤读数及检验结果。重新发运、重复登记和冲销均按原批次历史追踪。 | kg、件数 | 每批和每次事件 | 完整合格工单批次 | 场址收货、发运及有记录的客户验收 | 每参考流 | 校准秤、图纸确认、相互印证的纸质签收或电子验收和交接 |
| sr_press | contract_moulding | 有记录的工艺配置及生产阶段 | 设备及操作员日志 | 注塑机型号、驱动和额定锁模能力、模具及启用型腔、流道配置和单次注射质量、料筒和模具运行温度、冷却和总循环时间、停机及原因、工单启动和换模时段 | 保留带工单和时间标识的控制器数据或现场记录的设定值和运行状态。核查偏差并将废品与实际工况关联。 | kg、kN、°C、s 和 h | 每次设定、生产班次及变更 | 与 sr_orders 相同工单 | 适用的注塑机、模具和辅助设备 | 每参考流 | 适用设备记录校准、统一时间戳、可追溯的批次与测量 |
| sr_polymer | contract_moulding | 投料、库存和树脂去向 | 称量和保管台账 | 牌号和批号、入库或移库、领料和退料、期初期末状态、验收质量、流道料、不合格件、试样、清机料、撒漏及粉尘、回磨料的产生及回投、证实的去向 | 使用去皮称重和经验证的库存快照。分别记录未领用树脂、工单存料、洁净回磨料、清机料以及各单项废料，核对同一工单转移和回投入账。 | 各实物流 kg | 每次转移及批次边界 | 与 sr_orders 相同的已完成或取消批次 | 收货区、料斗、回磨和场内废料库 | 每参考流 | 树脂标识、客户批准、称量和领退料平衡、适用时的其他材料归属 |
| sr_power | contract_moulding | 设备用电 | 电量与负荷台账 | 电表 ID 及范围、供应方和电压、时间、累计 kWh、设备状态、总表和分表、停机及待机、辅助设备支路、所有共享用户和匹配分配指标 | 获取直接负荷和共享负荷各相关时段的表计差值并对齐工单阶段。核查场址总量、重叠计量，保留实际电源构成。 | 各工序 kWh、h | 分时段及状态变化 | 同一工单和全部相应共享时段 | 注塑机、冷水机、水泵、供料机、回磨机及可归属的辅助设备 | 每参考流 | 校准记录、计量边界图、全部已归属和残余电量的对账 |
| sr_cooling | contract_moulding | 模具冷却与水量平衡 | 水表和热量台账 | 回路 ID、来源、补水量、回路期初和期末水量、单独排水和损失、分支流量和供回水温度及时间、服务负荷、制冷剂类型、在用充注量、回收量、补加和损失 | 读取边界水表和分支热量表，或按同步实测数据计算实际移除热量。循环水流量、水的物理损失与电量分开记账。 | 水 m³、热量 kWh、制冷剂 kg | 各工单时段及每次维保或排水 | 同一公用工程观察窗和工单批次 | 已记录的场址循环水系统和冷水机 | 每参考流 | 水表、热量表或温度与流量计校准、维保钢瓶称量和原始记录 |
| sr_custody | contract_moulding | 包装、受管理废物和下游链接 | 移交和接收方台账 | 确切流别、毛重和皮重、随货包装、发出方和接收方、保管库存期初期末量、清运日期、污染状况、约定或证实的处理 | 根据净产生量、库存平衡与实测转移，分别追踪到首次接收方。所称处理方式需核对下游接收证据，并避免重复计入上游包装供应。 | 各流 kg 或实测 m³ | 每次收货、发料及转移 | 批次对应库存及后续有记录的转移 | 加工方储存点和外部交接接口 | 每参考流 | 称量及库存记录、包装供应边界、移交凭证和去向证据 |
| sr_air | contract_moulding | 有表征的外部排放 | 排气口及无组织监测记录 | 物种和环境介质、工况、时长、采样位置、气体干湿基准及参比状态、浓度和流量、净化装置效率与覆盖、检出限与不确定性 | 使物种、设备、牌号、工况与实际排放对应。使用排放点同步且参比条件一致的浓度和流量。按适用实测方法量化无组织排放，与捕集后作为废物输出的部分区分。 | 按物种的浓度、m³/h、h 和 kg | 代表性工况和异常排放事件 | 相关工单和监测到的启动、清机、运行及回磨工况 | 实际设备、管道和受纳环境介质 | 每参考流 | 采样校准、空白样和检出限、排放覆盖和元数据匹配 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | 所有清单流 | Q 为同一闭合核算批次内已移交且唯一验收的毛坯去皮质量千克数总和。对账和归属完成后，各交换总量除以正值 Q。合并可比工单，先分别加总分子和 Q，再相除，无需平均各工单强度。记录同一合格范围内工单批次的失败量及原因，单列 Q = 0 情形。 | sr_orders 和各相关交换台账 | 每参考流的数量 | ghgp-product-allocation |
| `net_polymer` | pp_pellets, accepted_moulding_service, runner_waste, reject_waste, pp_purge_waste, pp_dust_waste | 外部净用料 M = 新鲜 PP 领料量加上可归属期初 PP 库存，减去可归属期末 PP 库存及退往外部或未归属库存的未使用 PP。按新粒料、在制聚合物和留存回磨料分别记录互不重叠的库存。将 M 对照 Q 及其他有证据的物质流出，包括按保管台账对账的各废物流净产生量和已识别的工艺损失。已从 M 扣除的未用退料单列，不纳入对照的流出量。流道料内部回磨和回投在总量中抵消，分别保留观测数据。超出基于测量不确定性的容差时查明原因，不能强行分配给未知流。 | sr_polymer; sr_orders; sr_custody; sr_air | 归一化前的外部 PP 净消耗和已核实损失，单位 kg | mannheim-pp-loops-2020; ifc-plastics-2007 |
| `shared_power` | grid_electricity | 工单批次电量为直接用电 kWh，加上每一不重叠共享电表在各时段的待分配 kWh 乘以该批次占全部服务使用者的实测指标份额。采用热量归属时，按质量流量乘以水比热容和回水减供水温差后对时间积分计算移除热量。核查分支和时段可比性，热量结果只作分配指标。有证据时用实测运行活动归属相关待机基础负荷。已分配量与残余量之和应与表计对账。 | sr_power; sr_cooling; sr_press | 归一化前归属工单批次的已对账 kWh | lucchetta-mould-cooling-2018; ghgp-product-allocation |
| `water_and_waste` | mains_water, cooling_drain 及受管理废物 | 校验补水和回路期初存水之和是否匹配回路期末存水、排水、有证据的蒸发或泄漏以及其他实测净损失。外部水只计一次，循环水不计入交换量。各废物流净产生量按移交出库量加期末库存、减期初库存及有记录的其他工单新增量对账。处理前发生的场内损失、回用和流别间转移分别列出。 | sr_cooling; sr_custody; sr_polymer | 外部供水 m³ 和各项受管理废物数量 | ifc-plastics-2007; mannheim-pp-loops-2020 |
| `release_mass` | acrolein_air, pp_fines_air, r134a_air | 有监测的排气口按物种将排放点浓度乘以参比条件相符的同期实际体积流量，在代表时段积分并换算 kg。只加有独立证据且互不重叠的无组织排放。制冷剂按验证的排放记录或按期初在用充注量加补加量与期末充注量及回收量对账比较，推算的排放须有维保数据和不确定性支持。通用浓度或报告的检出限不能作为场址清单值。 | sr_air; sr_cooling; sr_press | 归一化前按物种分别计算的排放质量，或声明覆盖缺口 | ifc-plastics-2007; nie-plastics-vocs-2025 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | accepted_moulding_service | 将质量检验结果、唯一去皮净质量和交接对应到同一合格毛坯及工单批次。争议或待判批次保持开放。发票量、注射质量、标称收率和未经验证的单件质量均不能作为分母。 | sr_orders; sr_press |
| dq_balance | pp_pellets 和 PP 输出 | 核实批次纯度，分开核对库存保管、材料收率、回磨料来源与抽检、废物净产生量及排放评估。记录差额和不确定性，分别标识未测项目。 | sr_polymer; sr_custody; sr_air |
| dq_utilities | grid_electricity, mains_water, cooling_drain | 核实仪表层级及重叠支路、全部使用者、匹配日期、实际负荷工况、冷却水存量和有记录的排水工况。随归一化结果保留总量、缺失份额和不确定性。 | sr_power; sr_cooling |
| dq_coverage | 所有交换 | 所引研究支持工艺区分及采集方案。场址专属因子、质量限值、运行设定值和消耗或废物的数量范围均待确定。区分有证据的未发生、低于检出限和未知三种情况。各数据声明应具备具体研究的验收、供应、处理及测量证据。 | sr_orders; sr_press; sr_polymer; sr_power; sr_cooling; sr_custody; sr_air |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | accepted_moulding_service | 验证客户所有权、注塑服务购买、毛坯边界证据、合格 PP 及注塑机和流道配置，以及声明交接点的客户图纸与质量证据。外包制造用途可识别的塑料制品及自有货物销售按相应分类另行核查。 | unsd-cpc3-89200; krantz-cold-runner-2025 |
| `validate_q` | 所有清单流 | 要求单一参考输出，对应客户验收毛坯质量 1 kg 的服务，且有交接和去皮实测证据支持正值 Q。核查验收和归一化均只进行一次、纳入完整工单批次，并匹配边界库存、返工和失败工单。无验收输出的记录无归一化结果。 | ghgp-product-allocation; gao-pp-embodied-energy-2024 |
| `validate_stock` | pp_pellets 和 PP 输出 | 对账新料领用、未用退料、互不重叠的期初及期末库存、验收输出、清楚区分的流道料及不合格件去向、清机料、粉尘和适用损失。验证回磨料为内部转移且没有外部供应或抵扣，区分捕集和直接排放。清单使用前调查无法解释的质量差额或批次错配。 | ifc-plastics-2007; mannheim-pp-loops-2020 |
| `validate_utility` | grid_electricity, mains_water, cooling_drain | 将直接和共享用电、分支移除热量指标及相关仪表统一到同一时段进行对账。核查进水、回路库存、排水，循环量不归入消耗。适用时校验可归属的制冷剂损失及处理或排放链接。 | lucchetta-mould-cooling-2018; ifc-plastics-2007 |
| `validate_links` | 所有清单流 | 声明链接覆盖前确认实际原子交换流和供应方标识。核查唯一的上游树脂供应接口、分开的废物类别及已验证接收方、污染物形态及受纳介质、资本品和运输边界披露。将未知标识、数据缺口或未验证的处理与有证据的未发生区分列示。 | unsd-cpc3-89200; ifc-plastics-2007; nie-plastics-vocs-2025 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 作为客户 PP 中间件或最终产品模型的门到门加工服务环节，明确链接至单一供料节点和实际废物处理 |
| allowed_use | 委托服务和注塑工艺相同，注塑机、模具、材料、质量关口、工作负荷和公用工程条件可比 |
| excluded_use | 代表全部 CPC 89200、商品树脂或塑料制品供应、完整产品生命周期、独立回收服务、通用 PP 加工因子、工艺和质量不等效的能耗比较 |
| required_metadata | 全部参考限定信息、范围与验收记录、正值 Q 及匹配原始台账、供应记录的链接或缺口、分配和单位换算、水量平衡及各实际残余物去向 |
| required_quality_disclosure | 测量不确定性、库存及表计平衡、比较局限、条件性流、检出限、未验证标识、缺失数据及已排除的资本品或运输 |
| update_trigger | 树脂牌号或可准用回磨料、模具或启用型腔、工艺或注塑机、检验标准、上游供应方、公用工程、排放控制或废物接收方发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-89200 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，89200 第 487 页、88520 第 479 页及第 88 部第 473 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 分类边界及独立对照，第三方成型的用途不可辨识中间件和第 88 部受托制造 |
| krantz-cold-runner-2025 | literature | Krantz 等（2025），Machine Learning-Based Process Control for Injection Molding of Recycled Polypropylene，方法第 2.3 节。https://doi.org/10.3390/polym17070940 | 证实全电动 PP 注塑机和冷流道模具实验配置；不提供场址工艺配方或验收规格 |
| gao-pp-embodied-energy-2024 | literature | Gao 等（2024），Analysis of the Embodied Energy of Different Grades of Injection-Molded Polypropylene，第 2–3 节。https://doi.org/10.3390/jmmp8040182 | 实测模具和 PP 牌号差异、冷流道料质量损失、循环与加热用电核算 |
| lucchetta-mould-cooling-2018 | literature | Lucchetta、Masato 和 Sorgato（2018），Optimization of mold thermal control for minimum energy consumption in injection molding of polypropylene parts，第 2–4 节。https://doi.org/10.1016/j.jclepro.2018.01.258 | PP 注塑厂现场测量区分注塑机用电、冷却负荷、制冷和泵送，按实际冷却配置判断适用性 |
| mannheim-pp-loops-2020 | literature | Mannheim 和 Simenfalvi（2020），Total Life Cycle of Polypropylene Products: Reducing Environmental Impacts in the Manufacturing Phase，第 2.3–2.5 节。https://doi.org/10.3390/polym12091901 | 特定 PP 案例清单中回用废料、冷却水循环及外运废物的区分 |
| ifc-plastics-2007 | official_guidance | 国际金融公司/世界银行集团（2007），Environmental, Health, and Safety Guidelines for Metal, Plastic, and Rubber Products Manufacturing，第 9–11 和 22–23 页。https://www.ifc.org/content/dam/ifc/doc/2000/2007-metal-plastic-rubber-products-ehs-guidelines-en.pdf | 热塑料成型和回磨，废物和废水区分，潜在大气排放筛查 |
| nie-plastics-vocs-2025 | literature | 聂鹏等（2025），《典型塑料制品行业 VOCs 排放特征及环境健康风险评估》。https://doi.org/10.12153/j.issn.1674-991X.20240841 | ABS/PP 企业注塑与挤出现场监测，支持区分有组织和无组织排放及筛查丙烯醛，不推定单一 PP 场址数值 |
| ghgp-product-allocation | standard | 世界资源研究所和世界可持续发展工商理事会，GHG Protocol Product Life Cycle Accounting and Reporting Standard，第 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 过程拆分和物理分配、透明的共享分配方法和独立的回收处理判定 |
