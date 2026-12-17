---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-seaweeds-and-other-algae-fresh-frozen-or-dried-whether-or-not-ground-unfit-for-h-4d354344
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 养殖的海藻及其他藻，鲜、冻或干制，不论是否磨碎，不适于人类食用

## 1. 范围与适用性

本类别覆盖在声明交付边界经记录判定不适于人类食用的养殖大型藻及微藻整体生物质，状态为鲜、冻或干制，整藻或磨碎；跨品牌、规模和设备型号适用。饲料、工业或能源去向本身不能证明“不适于人类食用”：须声明实际批次规格、质量判定和市场限制。本方法用于生物质供应，不作食品/饲料安全认证。

排除野采或滩涂漂积采集、适合人食用藻、琼脂/海藻酸盐/卡拉胶或分离油脂/色素/蛋白提取、配合饲料、配方肥料、化妆品、燃料转化及有意沉海。干燥研磨保留整体生物质身份，提取化学转化则不属于本类别。繁殖、海区或陆基培养、浓缩及调理按实际路线纳入，不作通用配方。异养/混合营养须采实际底物、曝气和反应器。来源：`fao-seaweed-2003`；`fao-other-uses-2003`；`doe-algal-production`；`doe-algal-logistics`；`osu-algal-biomass-2015`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-seaweeds-and-other-algae-fresh-frozen-or-dried-whether-or-not-ground-unfit-for-h-4d354344 |
| classification_refs | CPC 3.0 04934 |
| covered_products | 有据养殖不适于人类食用整藻；鲜/冻/干，可磨碎 |
| excluded_products | 野采；适合人食用藻；提取物；配方或转化产品 |
| representative_product | 生产者出厂边界一个声明物种/藻株批次；须有实际状态及非食用判定 |
| production_route | 实际育苗及海区绳/筏/底播、陆基槽/池/附着/光生物反应器或经核实异养路线 |
| market_state | 鲜沥水藻体、冻藻体或干制整藻/粉体，实测水分及干固体 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 供应指定养殖非食用生物质；不声称共同饲料、肥料或能源功能等效 |
| How much | 1 kg |
| How well | 声明物种/藻株、养殖来源、批次不适于人类食用的判定、交付物态、水分、干固体、灰分/盐及磨碎粒径 |
| How long or cycle | 一个完整生产期及首次放行；披露所含储存时长 |
| reference_flow_link | reference_product |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 养殖不适于人类食用藻类生物质 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 物种/藻株; 养殖来源/场址; 大型藻/微藻; 营养/养殖/反应器路线; 生产期; 实际不适于人类食用判定及去向; 鲜/冻/干; 整藻/磨碎; 沥水/解冻/冰基准; 湿基水分; 干固体; 灰分/盐; 声明交付边界; 储存时间; 供应边界; 分配 |

各状态均按约定沥水或解冻规程采用首次验收净供应质量。扣除包装、外加冰、游离液、分离滴液及超规格稀释水，保留组织水及原有盐。微藻膏符合买方规格的非游离留存载水单独实测并计入一次，不得另选仅组织质量为分母。验收证据或适用的载水证据不足时禁止归一。干固体和组织质量分别作为补充量报告。产品 UUID 仍未验证。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_mass | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 清单和协议归集采用相同声明放行状态的每 1 kg 参考流；采用cp_release实测生产期净放行。 各状态均按约定沥水或解冻规程采用首次验收净供应质量。扣除包装、外加冰、游离液、分离滴液及超规格稀释水，保留组织水及原有盐。微藻膏符合买方规格的非游离留存载水单独实测并计入一次，不得另选仅组织质量为分母。验收证据或适用的载水证据不足时禁止归一。 |
| dry_solids | 参考及阶段质量 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 实测代表性配对湿质量和干固体分数；干固体=净质量乘干固体分数。不得用通用鲜干系数。 以含留存载水的验收膏体取样。供应方水分、灰分及盐分口径须匹配，否则须有配对实测换算。 |
| energy_units | 原生交流电及外购热 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh; MJ | 保留计量单位。原生交流电及外购热以净热值属性表达能量，其单位链已核；仅采用能量身份，不采用燃料热值因子。精确换算1 kWh = 3.6 MJ不能替代燃料质量换算；燃料能量须有实际组成及热值基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际种苗/培养建立和保留上游负担的供应投入，及实际安装资产 |
| starting_condition_role | foreground_starting_condition |
| product_classification_scope | 须证实实际养殖来源及不适于人类食用状态后才采用CPC 04934语境 |
| recursive_input_rule | 外购种苗或同类藻保留供应负担；内部种苗/回用配对，仅合并抵消；不得无负担外购或无限递归 |
| upstream_dataset_requirement | 匹配身份、化学性质、浓度、状态、技术、时间、地域、碳源、电力及处理边界 |
| disclosure | 批次；路线；水/碳源；资产；产出质量/固体；失败；库存；分配；残余处理及排除项 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_complete | 实际路线 | 纳入实际繁殖、养殖建造份额、养殖、收获浓缩、调理、包装和首次放行及完整供应投入；缺上游链为不完整，不能作零。 | fao-seaweed-2003; doe-algal-production; doe-algal-logistics |
| b_atomic | 全部交换 | 按实际路线证据启用条件行。所列盐不是配方或完整组方。实际硅酸盐、铵盐、维生素、微量金属、清洗消毒剂、滤材、燃料、制冷剂、运输方式和资产各新增一个具体行。外购完整制剂计一次并建组成子账，不重复计其成分投入。 | osu-algal-biomass-2015 |
| b_assets | 资本与维护 | 实际建筑、育苗、绳系泊、槽池反应器、泵、收获干燥冷冻资产以及安装、更换、维护和最终处理，按有据寿命处理量或合理服务份额纳入。未列实际物件逐项新增；不得无依据资本截断或整件组件双算。 |  |
| b_stocks | 生产期与交付边界 | 首次新放行仅计一次；期初期末种苗、在制品和成品保留继承负担。失败及零产出批次留在生产期总量，不对孤立零产出批次除法。储存、出库和复检不生产新藻。 跨期退回、复干、再磨及换包追溯首次放行。按损失或等级变化核对原净验收量。改级转移继承负担前冲回原计产量。新增能源、水、薄膜、箱、衬材、废弃物及处理归受益批一次。再放行不重复计产，调整追归原生产期，不除以零。 |  |
| b_carbon | 碳与信用 | 供应CO2为技术系统投入，产品碳为实测平衡属性。生长、溶解无机碳吸收、营养移除、废物转用和交付边界内碳保留不证明大气移除。基本流摄取须核来源、实际空气/水介质及完整平衡；无默认固碳、替代产品或营养信用。后续释放/持久性另披露。 | ghg-product-2011 |
| b_residual | 废物与排放 | 残余在产生阶段及实际运输处理至声明终点记录；汇于放行段不改变产生位置。送外处理废物与最终直接基本流排放分开。场内燃料/生物排放逐物种介质记录；不重复外购背景服务已含上游排放。内部回用不作避免负担信用。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| propagation | 种苗与育苗 | conditional | 实际种苗/接种物生产或采购 | foreground_production | 每 1 kg 参考流 |
| cultivation | 养殖与维护 | required | 实际海区大型藻或陆基路线 | foreground_production | 每 1 kg 参考流 |
| harvesting | 收获与浓缩 | required | 实际收获与浓缩 | foreground_production | 每 1 kg 参考流 |
| conditioning | 状态调理 | conditional | 实际清洗、冻结、干燥或研磨 | foreground_production | 每 1 kg 参考流 |
| release | 放行与残余责任 | required | 所有批次；废物及排放行仅在适用时启用 | foreground_production | 每 1 kg 参考流 |

分开维护两套账。首先采用各阶段的转移与水量采集协议逐批逐阶段核对未作负荷分配的物理投入、产出、库存变化、损失、湿质量、干固体和水。内部转移双方保留相同质量、状态及采样基准；负荷分配比例不得改变物理转移质量。随后对共用外部投入和服务建立单独负荷归属视图。已核对物理视图及已归属负荷视图均仅一次归一至同一首次净放行产品千克数，不在每个下游阶段重复归一转移。仅在合并相连前景阶段时抵消匹配内部转移对。鲜品绕过路线在放行端直接接收其实测收获产出份额；调理及绕过份额之和等于扣除库存/损失后的实测收获产出，不是两份整股产出。无场内繁殖时，propagation表示有据外购种苗接收备料阶段并保留供应方育苗负担。缺失起始繁殖材料及其他实际投入仍须分别新增具体行。不同状态分别建最终放行账：参考数据集仅以其选定声明状态作最终分母。其他鲜/冻/干分支保留独立物理共产品记录并作有据负荷归属，不得合并为鲜干混合参考产出。条件性不存在须有证据。未设类别数量范围。

### 阶段转移连接

| transfer_id | source_row_id | receiver_row_id | 启用及核对 |
| --- | --- | --- | --- |
| t_seed_macro | macro_seed_out | macro_seed_in | 相同记录批次/状态/固体；仅实际去向份额 |
| t_seed_micro | micro_seed_out | micro_seed_in | 相同记录批次/状态/固体；仅实际去向份额 |
| t_crop_macro | macro_crop_out | macro_crop_in | 相同记录批次/状态/固体；仅实际去向份额 |
| t_crop_micro | micro_crop_out | micro_crop_in | 相同记录批次/状态/固体；仅实际去向份额 |
| t_harvest_macro | macro_harvest_out | macro_condition_in; macro_bypass_in | 相同记录批次/状态/固体；仅实际去向份额 |
| t_harvest_micro | micro_harvest_out | micro_condition_in; micro_bypass_in | 相同记录批次/状态/固体；仅实际去向份额 |
| t_condition_macro | macro_condition_out | macro_release_in | 相同记录批次/状态/固体；仅实际去向份额 |
| t_condition_micro | micro_condition_out | micro_release_in | 相同记录批次/状态/固体；仅实际去向份额 |

### 过程：种苗与育苗（`propagation`）

#### 输入

##### 产品流

###### 养殖海藻营养繁殖种苗（`macro_seed`）

仅实际外购大型藻营养繁殖种苗；声明物种、供货水分和育苗负担。内部留种为配对转移，不重复采购。

- 选定流：养殖海藻营养繁殖种苗
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_propagation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_propagation`
- 来源：`fao-seaweed-2003`

###### 微藻接种培养物（`micro_seed`）

仅实际外购接种物；声明藻株、固体和载液。场内接种物逐项计其水、能源和化学品。

- 选定流：微藻接种培养物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_propagation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_propagation`
- 来源：`osu-algal-biomass-2015`

###### 电力，交流电（`nursery_power`）

仅实际育苗泵送、温控、曝气、灭菌和人工照明；用途分表与总表核对。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按cp_exchange_propagation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_propagation`
- 来源：`fao-seaweed-2003`; `osu-algal-biomass-2015`

###### 淡水（`nursery_water`）

所选身份为产品形式供应的天然淡水；处理/去离子水或其他规格供应须另列匹配流及供应方。 仅外购育苗淡水；直接取水为独立基本流。育苗海水采用海水取用行并建育苗子账。 按 calc_utility_supply 衔接出厂端与交付端，仅实际外供时启用。

- 选定流：淡水 `3842fefe-c0b0-4181-a247-bb3aa8daab4f`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：用 cp_exchange_propagation 核对库存和损耗。归属的出厂量（kg）仅除以生产期首次验收净放行 kg一次。到户供应商已含该产出时改按有据的交付基准核算。现场水平衡采用实际用水量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_propagation`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已备养殖大型藻种苗（`macro_seed_out`）

实际由场内育苗或外购接收后送养殖的大型藻种苗；保留原上游负担及实际库存变化。按同一转移记录将t_seed_macro与macro_seed_in配对；物理数量不作负荷分配。

- 选定流：已备养殖大型藻种苗
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_propagation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_propagation`
- 来源：

###### 已备微藻接种悬液（`micro_seed_out`）

实际送培养的微藻接种物；接种悬液质量、细胞固体及载水独立于大型藻种苗组织记录。按同一转移记录将t_seed_micro与micro_seed_in配对；物理数量不作负荷分配。

- 选定流：已备微藻接种悬液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_propagation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_propagation`
- 来源：

##### 废物流

##### 基本流

###### 水蒸气（`propagation_water_vapour`）

所选基本流为排入空气、子介质未特指、普通时段；不将室内、城市近地面或长期排放身份混用。仅记录本阶段实际蒸发，运行干燥时包括干燥蒸发；采用实测水平衡或有据监测定量。注明阶段、淡水/海水/载水来源及空气介质。不得把产品转移带水记作蒸发。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_propagation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_propagation`
- 来源：

###### 返入海洋的液态水（`propagation_water_to_sea`）

仅本阶段实际向海洋/近岸海水的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入海洋的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_propagation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_propagation`
- 来源：

###### 返入河流的液态水（`propagation_water_to_river`）

仅本阶段实际向河流的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入河流的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_propagation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_propagation`
- 来源：

### 过程：养殖与维护（`cultivation`）

#### 输入

##### 产品流

###### 已备养殖大型藻种苗（`macro_seed_in`）

实际由场内育苗或外购接收后送养殖的大型藻种苗；保留原上游负担及实际库存变化。按同一转移记录将t_seed_macro与macro_seed_out配对；物理数量不作负荷分配。

- 选定流：已备养殖大型藻种苗
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_cultivation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_cultivation`
- 来源：

###### 已备微藻接种悬液（`micro_seed_in`）

实际送培养的微藻接种物；接种悬液质量、细胞固体及载水独立于大型藻种苗组织记录。按同一转移记录将t_seed_micro与micro_seed_out配对；物理数量不作负荷分配。

- 选定流：已备微藻接种悬液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_cultivation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_cultivation`
- 来源：

###### 电力，交流电（`culture_power`）

仅实际水槽、池塘、附着生长或反应器的泵、搅拌、曝气、温控和照明；逐用途区分。不预设海上延绳有人工光照或泵。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`doe-algal-production`; `osu-algal-biomass-2015`

###### 柴油（`farm_diesel`）

仅实际安装、巡场、维护及回收燃油；外购船舶服务已含燃油不得重复计入。

- 选定流：柴油 `9d258d75-6792-4f1c-9856-81602ed8f816`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：

###### 淡水（`culture_water`）

所选身份为天然淡水产品，不是供水分配服务；实际处理和供应方另核。 仅实际外购补充淡水；记录供应方和处理。内部循环不作新淡水。 按 calc_utility_supply 衔接出厂端与交付端，仅实际外供时启用。

- 选定流：淡水 `3842fefe-c0b0-4181-a247-bb3aa8daab4f`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：用 cp_exchange_cultivation 核对库存和损耗。归属的出厂量（kg）仅除以生产期首次验收净放行 kg一次。到户供应商已含该产出时改按有据的交付基准核算。现场水平衡采用实际用水量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`doe-algal-production`

###### 硝酸钠，工业产品（`sodium_nitrate`）

该UUID为固体工业产品；外购不同原供溶液/制剂时，新增其具体行，不能把固体身份套给整股溶液。 仅实际使用该供应盐时纳入；记录纯度和浓度。

- 选定流：硝酸钠，工业产品 `0ed3a538-83f8-546f-8677-dd21a7cca03a`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 磷酸二氢钾（`phosphate_salt`）

仅实际使用该确切盐时纳入；产品质量与磷质量区分。

- 选定流：磷酸二氢钾
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 七水硫酸镁（`magnesium_salt`）

此身份为结晶工业级七水合物；实际等级、纯度和供应方仍须核实，其他水合物/制剂另列。 仅该实际水合物；其他水合形态另列行。

- 选定流：七水硫酸镁 `099ef12e-1a6c-4cfc-a320-fe42bd363a91`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 七水硫酸亚铁（`iron_salt`）

仅实际使用的该微量营养盐；螯合铁为不同交换。

- 选定流：七水硫酸亚铁
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 氯化钠（`culture_salt`）

仅外购氯化钠调盐；海水原有盐为组成，不重复采购。

- 选定流：氯化钠
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 碳酸氢钠（`bicarbonate`）

仅在实际碳酸氢钠供应符合原生记录的原生生产路线、并用作无机碳源或缓冲时启用。含量、原供形态、供应方和碳源另采。回收/再生或其他实际路线须另列兼容原子供应行，不得只因物质名称相同就套原生路线UUID。

- 选定流：碳酸氢钠 `4aef6625-223e-4097-8b0d-97eb9a3e1cb1`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 葡萄糖（`glucose`）

仅经核实异养/混合营养路线实际葡萄糖；其他底物逐项具名并保留供应负担。

- 选定流：葡萄糖 `7c6f0597-0a8b-4677-abca-a5f59b1c012c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 供应气态二氧化碳（`supplied_co2`）

仅实际供应CO2；声明化石/生物/捕集来源、纯度、捕集压缩运输。技术系统CO2采购不是大气移除。

- 选定流：供应气态二氧化碳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`doe-algal-production`; `osu-algal-biomass-2015`

###### 压缩空气（`compressed_air`）

仅外购压缩空气，记录交付实测绝对压力、温度和湿度。标准状态体积须另列基准并有据换算。场内压缩改计压缩机实际投入。

- 选定流：压缩空气
- 流属性/单位：体积 `93a60a56-a3c8-22da-a746-0800200c9a66` / 体积单位 `93a60a57-a3c8-12da-a746-0800200c9a66` / m3
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：`osu-algal-biomass-2015`

###### 聚丙烯养殖绳（`pp_rope`）

仅实际聚丙烯绳；记录更换、风暴损失和寿命。其他聚合物绳及附苗绳另列具体行。

- 选定流：聚丙烯养殖绳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_assets_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets_cultivation`
- 来源：`fao-seaweed-2003`; `doe-algal-production`

###### 高密度聚乙烯养殖浮具（`hdpe_float`）

仅实际HDPE浮具；整件按寿命服务分配。

- 选定流：高密度聚乙烯养殖浮具
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_assets_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets_cultivation`
- 来源：`fao-seaweed-2003`; `doe-algal-production`

###### 混凝土系泊锚（`concrete_anchor`）

仅实际混凝土锚；钢锚和连接件另列。纳入安装及最终处理。

- 选定流：混凝土系泊锚
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_assets_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets_cultivation`
- 来源：`fao-seaweed-2003`; `doe-algal-production`

###### 高密度聚乙烯池塘衬膜（`pond_liner`）

仅实际带衬膜池塘；记录安装质量、寿命和最终处理。

- 选定流：高密度聚乙烯池塘衬膜
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_assets_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets_cultivation`
- 来源：`fao-seaweed-2003`; `doe-algal-production`

###### 玻璃光生物反应器管（`reactor_tube`）

仅实际玻璃管反应器；实际有机玻璃管、框架、泵、水槽各另列行。

- 选定流：玻璃光生物反应器管
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_assets_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets_cultivation`
- 来源：`fao-seaweed-2003`; `doe-algal-production`

##### 废物流

##### 基本流

###### 海水（`seawater_intake`）

仅实际取入受控育苗/养殖的海水；记录盐度、地点和泵送。海绳周边环境水不得虚构为泵送投入。

- 选定流：海水 `172a3db9-6556-11dd-ad8b-0800200c9a66`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：

###### 自然资源淡水（`freshwater_intake`）

仅直接自然取水，使用前分别明确河流、湖泊或地下水身份。不重复外购水已含取水。

- 选定流：自然资源淡水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_cultivation记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_cultivation`
- 来源：

#### 输出

##### 产品流

###### 收获前养殖大型藻作物组织（`macro_crop_out`）

仅实际送收获的大型藻作物；声明水中/沥水测量条件，排除未随流跨界的环境海水。按同一转移记录将t_crop_macro与macro_crop_in配对；物理数量不作负荷分配。

- 选定流：收获前养殖大型藻作物组织
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_cultivation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_cultivation`
- 来源：

###### 微藻培养液（`micro_crop_out`）

仅实际送收获的培养液；采用实测培养液质量和代表性藻体固体、溶解盐及载水样品。按同一转移记录将t_crop_micro与micro_crop_in配对；物理数量不作负荷分配。

- 选定流：微藻培养液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_cultivation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_cultivation`
- 来源：

##### 废物流

###### 废弃聚丙烯养殖绳（`spent_rope`）

仅实际废绳；收集处置与未回收海上损失分开，逐去向计量，不设回收信用。

- 选定流：废弃聚丙烯养殖绳
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按 cp_residual_cultivation 记录实际报废日期和全部实物量。每 1 kg 参考流另记按寿命服务份额归属的外送处理量，与实物量分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual_cultivation`
- 来源：

##### 基本流

###### 水蒸气（`cultivation_water_vapour`）

所选基本流为排入空气、子介质未特指、普通时段；不将室内、城市近地面或长期排放身份混用。仅记录本阶段实际蒸发，运行干燥时包括干燥蒸发；采用实测水平衡或有据监测定量。注明阶段、淡水/海水/载水来源及空气介质。不得把产品转移带水记作蒸发。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_cultivation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_cultivation`
- 来源：

###### 返入海洋的液态水（`cultivation_water_to_sea`）

仅本阶段实际向海洋/近岸海水的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入海洋的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_cultivation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_cultivation`
- 来源：

###### 返入河流的液态水（`cultivation_water_to_river`）

仅本阶段实际向河流的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入河流的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_cultivation记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_cultivation`
- 来源：

### 过程：收获与浓缩（`harvesting`）

#### 输入

##### 产品流

###### 收获前养殖大型藻作物组织（`macro_crop_in`）

仅实际送收获的大型藻作物；声明水中/沥水测量条件，排除未随流跨界的环境海水。按同一转移记录将t_crop_macro与macro_crop_out配对；物理数量不作负荷分配。

- 选定流：收获前养殖大型藻作物组织
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_harvesting记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_harvesting`
- 来源：

###### 微藻培养液（`micro_crop_in`）

仅实际送收获的培养液；采用实测培养液质量和代表性藻体固体、溶解盐及载水样品。按同一转移记录将t_crop_micro与micro_crop_out配对；物理数量不作负荷分配。

- 选定流：微藻培养液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_harvesting记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_harvesting`
- 来源：

###### 电力，交流电（`harvest_power`）

仅实际收获泵送、筛分、过滤、离心或压榨；区分初级收获与后续浓缩。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按cp_exchange_harvesting记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_harvesting`
- 来源：`doe-algal-logistics`

###### 柴油（`harvest_diesel`）

仅实际收获船舶/发动机燃油；核对养殖日志和归属空返。

- 选定流：柴油 `9d258d75-6792-4f1c-9856-81602ed8f816`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_harvesting记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_harvesting`
- 来源：

###### 氯化铁溶液（`coagulant`）

仅实际使用该确切供应混凝剂；记录溶液含量、产品适用性和残留去向。其他混凝剂另列具体行；不作通用配方。

- 选定流：氯化铁溶液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_harvesting记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_harvesting`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已收获沥水养殖大型藻组织（`macro_harvest_out`）

记录本阶段全部实测收获产出，随后按实际批次/状态及湿干采样基准，分配物理去向至调理或鲜品直接放行；两去向份额与库存/损失核对后须等于本产出，不是各计整股。沿用同一transfer_id，与各实际接收行配对，物理质量不作负荷分配。

- 选定流：已收获沥水养殖大型藻组织
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_harvesting记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_harvesting`
- 来源：

###### 已收获浓缩微藻生物质膏（`micro_harvest_out`）

记录本阶段全部实测收获产出，随后按实际批次/状态及湿干采样基准，分配物理去向至调理或鲜品直接放行；两去向份额与库存/损失核对后须等于本产出，不是各计整股。沿用同一transfer_id，与各实际接收行配对，物理质量不作负荷分配。

- 选定流：已收获浓缩微藻生物质膏
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_harvesting记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_harvesting`
- 来源：

##### 废物流

###### 藻体收获水相废液（`harvest_effluent`）

仅实际送处理液；采集固体、碳氮磷、盐度及去向。回用液为内部配对转移，不作新水或废物。

- 选定流：藻体收获水相废液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_residual_harvesting记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual_harvesting`
- 来源：`doe-algal-logistics`

##### 基本流

###### 返入海洋的液态水（`harvesting_water_to_sea`）

仅本阶段实际向海洋/近岸海水的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入海洋的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_harvesting记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_harvesting`
- 来源：

###### 返入河流的液态水（`harvesting_water_to_river`）

仅本阶段实际向河流的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入河流的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_harvesting记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_harvesting`
- 来源：

### 过程：状态调理（`conditioning`）

#### 输入

##### 产品流

###### 已收获沥水养殖大型藻组织（`macro_condition_in`）

仅实际送调理的已收获大型藻组织；记录沥水及游离水分离。按实测去向数量在调理及鲜品绕过路线间拆分该产出。按同一转移记录将t_harvest_macro与macro_harvest_out配对；物理数量不作负荷分配。

- 选定流：已收获沥水养殖大型藻组织
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_conditioning记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_conditioning`
- 来源：

###### 已收获浓缩微藻生物质膏（`micro_condition_in`）

仅实际送调理的浓缩微藻生物质；记录残余水与固体。按实测去向数量拆分产出，不得每条路线都计整股产出。按同一转移记录将t_harvest_micro与micro_harvest_out配对；物理数量不作负荷分配。

- 选定流：已收获浓缩微藻生物质膏
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_conditioning记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_conditioning`
- 来源：

###### 电力，交流电（`condition_power`）

仅实际清洗、脱水、冻结、冷藏、电干燥和研磨；分用途和时长。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按cp_exchange_conditioning记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_conditioning`
- 来源：

###### 淡水（`wash_water`）

仅在匹配天然淡水供应时用此身份；其他实际处理/供应状态须另核匹配流。 仅实际清洗；记录去盐、固体损失及去向。不规定所有路线均清洗。 按 calc_utility_supply 衔接出厂端与交付端，仅实际外供时启用。

- 选定流：淡水 `3842fefe-c0b0-4181-a247-bb3aa8daab4f`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：用 cp_exchange_conditioning 核对库存和损耗。归属的出厂量（kg）仅除以生产期首次验收净放行 kg一次。到户供应商已含该产出时改按有据的交付基准核算。现场水平衡采用实际用水量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_conditioning`
- 来源：

###### 热能（`dry_heat`）

仅记录厂端常规工业供热的实际外购热能，采用原生MJ能量参考。该身份未指定燃料、温度等级、转换效率和地域，须另核实际供应证据。声明载体、供回温度、焓及水归属；实际蒸汽/载体质量另列物理行并避免供应边界双算。场内产出的干燥热不再记外购热。 按 calc_utility_supply 衔接出厂端与交付端，仅实际外供时启用。

- 选定流：热能 `4f19a302-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：用 cp_exchange_conditioning 核对库存和损耗。归属的出厂量（MJ）仅除以生产期首次验收净放行 kg一次。到户供应商已含该产出时改按有据的交付基准核算。分开记录干燥端实测有效热和热源出厂量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_conditioning`
- 来源：

###### 天然气（`dry_gas`）

仅实际场内燃气干燥；记录组成、数量和热值基准；场内热不得再记外购热。

- 选定流：天然气
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_conditioning记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_conditioning`
- 来源：

###### 制冷剂，R134a（四氟乙烷）（`r134a_input`）

仅在实际R134a供应符合原生常规化学合成路线时启用，保留该合成路线限定。按cp_refrigerant将资产未含的初充与经常性合成补充供应分别建事件及负荷子账。外来再生补漏与再生初充分别用r134a_reclaimed_supply及r134a_reclaimed_initial；内部回收罐复充不是外部供应。资产已含初充制造不得再购入一次。初充供应制造按calc_initial_charge_burden和同一设备服务基准归属，物理充注及泄漏保留实测kg。 使用前损失按 calc_handling_supply 另计，本行不含该量。

- 选定流：制冷剂，R134a（四氟乙烷） `210b4222-adda-4097-9e79-f2c9a6c172e4`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：原始账保留全部实测物理供应/充注kg。按cp_refrigerant记录每 1 kg 参考流单独归属的初充制造及经常性补充供应贡献；不得把整次安装初充当作经常性消耗全部除入安装期。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：

###### 制冷剂 R134a（`r134a_reclaimed_supply`）

仅记录外购回收/再生R134a实际用于冷冻设备或冷库补漏，保留原生身份的用途限定。原生记录未限制原生/回收来源；本行仅选择有据外来回收来源。该记录不核实再生过程、质量、回收率或供应清单：另采这些证据，并将实际再生/维护负荷计一次。不得用于初充或其他设备；待处理废制冷剂及场内回收罐复充均非新供应。同一外购kg与常规合成补充路线互斥。 使用前损失按 calc_handling_supply 另计，本行不含该量。

- 选定流：制冷剂 R134a `a4facd51-1e5c-422e-8461-e9562c045164`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：保留实测外来物理供应kg并单列供应/再生负荷；按cp_refrigerant将已归属供应贡献仅一次归一为每 1 kg 参考流。初充负荷与经常性补充及实测泄漏分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：

###### 用于系统初充的外部再生R134a（`r134a_reclaimed_initial`）

仅记录实际外购回收/再生R134a用于设备初充。尚未核实兼容产品UUID：冷库补漏身份不是初充身份，已收集废HFC-134a为废物而非获接纳再生供应。采溯源、质量、实际再生/供应负荷及完整物理初充；资产未含初充供应负荷按同一设备寿命服务基准归属。其他实际再生用途另列兼容原子行。 使用前损失按 calc_handling_supply 另计，本行不含该量。

- 选定流：用于系统初充的外部再生R134a
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：保留实测外来物理供应kg并单列供应/再生负荷；按cp_refrigerant将已归属供应贡献仅一次归一为每 1 kg 参考流。初充负荷与经常性补充及实测泄漏分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：

###### 充装前损失的合成 R134a 供应（`r134a_synthetic_handling`）

仅限外购常规化学合成 R134a 在收货后、该批首次使用前的已证实损失。核实工厂端路线、品级及供应商覆盖。剔除实际充装、退回或结转量。 按 calc_handling_supply 分路线核对库存。

- 选定流：制冷剂，R134a（四氟乙烷） `210b4222-adda-4097-9e79-f2c9a6c172e4`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按 cp_r134a_handling 取本路线未内含且归属的损失供应量，仅除以生产期首次验收净放行 kg一次。物理损失、直接排放与该产品投入分列。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_r134a_handling`
- 来源：

###### 充装前损失的外购再生 R134a 供应（`r134a_reclaimed_handling`）

仅限已收货但尚未首次使用即损失的外购充装级再生 R134a。核实再生处理与上游覆盖。剔除废制冷剂、内部回收及已充装量。合成路线和冷冻设备补充专用身份均不能证明该产品 UUID。 按 calc_handling_supply 分路线核对库存。

- 选定流：外购充装级再生 R134a
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按 cp_r134a_handling 取本路线未内含且归属的损失供应量，仅除以生产期首次验收净放行 kg一次。物理损失、直接排放与该产品投入分列。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_r134a_handling`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已调理养殖大型藻生物质（`macro_condition_out`）

仅实际调理后的大型藻，状态明确为鲜/冻/干及整藻/磨碎；放行接收端配对相同批次及采样状态。按同一转移记录将t_condition_macro与macro_release_in配对；物理数量不作负荷分配。

- 选定流：已调理养殖大型藻生物质
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_conditioning记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_conditioning`
- 来源：

###### 已调理养殖微藻生物质（`micro_condition_out`）

仅实际调理后的微藻，状态明确为鲜/冻/干及整藻/磨碎；保留调理中实际留存固体与水。按同一转移记录将t_condition_micro与micro_release_in配对；物理数量不作负荷分配。

- 选定流：已调理养殖微藻生物质
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_conditioning记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_conditioning`
- 来源：

###### 回收的1,1,1,2-四氟乙烷（`r134a_recovered`）

仅实际回收并获接纳再用的R134a转移；记录实测外送质量、接收方和质量。内部回收再充注作系统内配对，不作新外购或避免负担。

- 选定流：回收的1,1,1,2-四氟乙烷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_refrigerant记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：

##### 废物流

###### 废弃的1,1,1,2-四氟乙烷（`r134a_discarded`）

仅实际回收送销毁/处理而非获接纳再用的R134a；保留运输及最终处理证据。该量不得又作空气泄漏。

- 选定流：废弃的1,1,1,2-四氟乙烷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_refrigerant记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：

###### 藻体清洗废水（`wash_effluent`）

仅实际送处理废水；计溶解盐、碳、营养元素及固体；最终直排另列，不重复处理。

- 选定流：藻体清洗废水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_residual_conditioning记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual_conditioning`
- 来源：

##### 基本流

###### 水蒸气（`conditioning_water_vapour`）

所选基本流为排入空气、子介质未特指、普通时段；不将室内、城市近地面或长期排放身份混用。仅记录本阶段实际蒸发，运行干燥时包括干燥蒸发；采用实测水平衡或有据监测定量。注明阶段、淡水/海水/载水来源及空气介质。不得把产品转移带水记作蒸发。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_conditioning记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_conditioning`
- 来源：

###### 返入海洋的液态水（`conditioning_water_to_sea`）

仅本阶段实际向海洋/近岸海水的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入海洋的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_conditioning记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_conditioning`
- 来源：

###### 返入河流的液态水（`conditioning_water_to_river`）

仅本阶段实际向河流的最终直接返水；明确排口、水来源、温度、盐度及受纳地点。送处理废水及内部循环不纳入本卡。溶解硝酸根/磷酸根及其他实际污染物另列，其质量属于该水组成，不再增加整体水质量。其他受纳介质另列具体行。

- 选定流：返入河流的液态水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_water_conditioning记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_water_conditioning`
- 来源：

###### HFC-134a（`r134a_air`）

HFC-134a，CAS811-97-2，为普通时段排入空气、子介质未特指的基本流。仅计实际实测泄漏或有据区室平衡损失；供应制造归属量不是排放因子。原生记录未提供中文baseName，双语保留原生HFC-134a名称；仍须采实际空气子介质，必要时用更具体兼容身份。

- 选定流：HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_refrigerant记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`
- 来源：

### 过程：放行与残余责任（`release`）

#### 输入

##### 产品流

###### 已调理养殖大型藻生物质（`macro_release_in`）

仅实际调理后的大型藻，状态明确为鲜/冻/干及整藻/磨碎；放行接收端配对相同批次及采样状态。按同一转移记录将t_condition_macro与macro_condition_out配对；物理数量不作负荷分配。

- 选定流：已调理养殖大型藻生物质
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_release记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_release`
- 来源：

###### 已调理养殖微藻生物质（`micro_release_in`）

仅实际调理后的微藻，状态明确为鲜/冻/干及整藻/磨碎；保留调理中实际留存固体与水。按同一转移记录将t_condition_micro与micro_condition_out配对；物理数量不作负荷分配。

- 选定流：已调理养殖微藻生物质
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_release记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_release`
- 来源：

###### 已收获沥水养殖大型藻组织（`macro_bypass_in`）

仅鲜品未经清洗/冻结/干燥/研磨直接放行时启用：按实测绕过份额将t_harvest_macro与macro_harvest_out配对；不虚构该份额的调理投入产出或调理能耗。

- 选定流：已收获沥水养殖大型藻组织
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_release记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_release`
- 来源：

###### 已收获浓缩微藻生物质膏（`micro_bypass_in`）

仅鲜品未经清洗/冻结/干燥/研磨直接放行时启用：按实测绕过份额将t_harvest_micro与micro_harvest_out配对；不虚构该份额的调理投入产出或调理能耗。

- 选定流：已收获浓缩微藻生物质膏
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_stage_release记录每 1 kg 参考流的已核对物理数量；在负荷分配前保留原始转移/水/制冷剂总量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stage_release`
- 来源：

###### 聚乙烯包装薄膜（`pe_film`）

仅实际薄膜；记厚度、净质量、再生成分及复用。其他袋、封口、衬袋、托盘各新增具体行。

- 选定流：聚乙烯包装薄膜
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_release`
- 来源：

###### 瓦楞纸箱（`board_box`）

仅实际纸箱；核对数量、实测单件质量及采购。

- 选定流：瓦楞纸箱
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_exchange_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange_release`
- 来源：

###### 公路货运服务（`road_freight`）

仅到门实际外购进料/场间货运；采载重距离及归属空驶。其他方式另列；不重复自营燃油。

- 选定流：公路货运服务
- 流属性/单位：货物运输（质量*距离） `838aaa20-0117-11db-92e3-0800200c9a66` / 质量*长度单位 `838aaa21-0117-11db-92e3-0800200c9a66` / t*km
- 数量规则：按cp_freight记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 养殖不适于人类食用藻类生物质（`reference_product`）

每数据集一个声明物种/藻株及鲜、冻或干状态；不混合不可比水分。产品流UUID留空。

- 选定流：养殖不适于人类食用藻类生物质
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：1 千克
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_release`
- 来源：`ghg-product-2011`

##### 废物流

###### 不合格养殖藻类生物质（`rejected_biomass`）

仅实际废弃藻体；保留拒收原因和处理路线。销售须有接纳证据及分配审查才作共产品。

- 选定流：不合格养殖藻类生物质
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_residual_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual_release`
- 来源：

###### 废藻类培养排污液（`culture_purge`）

仅尚未计入收获废液的实际排污；保留碳氮磷、固体、盐和去向。

- 选定流：废藻类培养排污液
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_residual_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual_release`
- 来源：

##### 基本流

###### 二氧化碳（化石源）（`fossil_co2`）

所选基本流为排入空气、子介质未特指、普通时段；不将室内、城市近地面或长期排放身份混用。仅实际前景燃烧或化石CO2放空；不重复供应背景已含排放。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_emissions_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_emissions_release`
- 来源：`ghg-product-2011`

###### 二氧化碳（生物源）（`bio_co2`）

所选基本流为排入空气、子介质未特指、普通时段；不将室内、城市近地面或长期排放身份混用。仅记录实际呼吸、降解或场内处理CO2中有据生物来源份额；化石衍生碳仍归化石CO2行，未知来源碳待解。仅生物加工不证明来源或负号。

- 选定流：二氧化碳（生物源） `08a91e70-3ddc-11dd-9c15-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_emissions_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_emissions_release`
- 来源：`ghg-product-2011`

###### 一氧化二氮（`n2o`）

所选基本流为排入空气、子介质未特指、普通时段；不将室内、城市近地面或长期排放身份混用。仅适用实际生物培养/处理排放，实测或有据场址模型；无监测不证明零。

- 选定流：一氧化二氮 `08a91e70-3ddc-11dd-94c3-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_emissions_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_emissions_release`
- 来源：`ghg-product-2011`

###### 甲烷 (化石源)（`methane_fossil`）

所选基本流为排入空气、子介质未特指、普通时段；不将室内、城市近地面或长期排放身份混用。仅记录有据化石碳来源的实际甲烷，包括化石CO2或其他化石碳投入经生物转化形成的甲烷。按cp_carbon_release/cp_emissions_release计物种质量及来源分率；溯源缺失不假定生物源。

- 选定流：甲烷 (化石源) `08a91e70-3ddc-11dd-9610-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_emissions_release记录每 1 kg 参考流有据化石来源甲烷，来源分率证据按cp_carbon_release采集。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_emissions_release`
- 来源：`ghg-product-2011`

###### 排入空气的生物源甲烷（`methane`）

仅记录实际甲烷中有据生物来源碳份额；由化石CO2、化石底物或化石DIC转化的碳不因微生物产甲烷而成为生物源。未知来源分率待解；捕集、燃烧和放空分列。

- 选定流：排入空气的生物源甲烷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_emissions_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_emissions_release`
- 来源：`ghg-product-2011`

###### 排入水体的硝酸根（`nitrate`）

仅向明确受纳水体最终直排；硝酸根离子与总氮及送外处理废水区分。

- 选定流：排入水体的硝酸根
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_emissions_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_emissions_release`
- 来源：`ghg-product-2011`

###### 磷酸盐（`phosphate`）

所选基本流为CAS14265-44-2磷酸盐，水体未特指、普通时段；不证明具体河流/海洋介质。保留实际受纳位置元数据，需细分时采用兼容更具体身份。 仅向明确受纳水体最终直排；磷酸根离子质量不等于磷质量。

- 选定流：磷酸盐 `08a91e70-3ddc-11dd-9789-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按cp_emissions_release记录每 1 kg 参考流归属数量；不存在时记录不适用证据。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_emissions_release`
- 来源：`ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_hierarchy | 共用过程 | 先细分独立计量操作。无法避免时采用有证明的物理因果关系；物理分配不适用时才采用经济/其他有据关系。披露数量、水分基准、价格、时段和敏感性；不得自动按湿质量分配干粉与鲜藻。 | ghg-product-2011 |
| a_nonfood | 降级及综合养殖 | 食用降级批次保留生产历史；低价/非食用去向不使负担为零。综合多营养层养殖保留动物/藻/处理独立功能并作因果分配；不重复饲料替代或营养移除信用。 | ghg-product-2011 |
| a_waste | 残余与碳 | 以实际接收/规格记录证明共产品接纳状态；否则保留残余处理。产品碳、回用水及废物不是负采购。碳分配一致，另有依据后果情景与本生物质清单分列。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

各协议仅用于其指定过程中的适用事件。按批次和事件 ID 配对转移两端。共享库存和资产只登记一次，各阶段份额须与同一本总账核对。下游清单行汇总多个阶段时保留来源阶段 ID，不再叠加底层事件。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_release | release | reference_product | weighing_and_lot | 批次；物种；来源；非食用判定；状态；毛/皮/净重；沥水/解冻；水分；干固体；灰分/盐；首次放行；库存；产品/种苗/在制/成品库存实测碳含量；湿基/干基/无灰基含量基准；配对水分灰分换算；总碳/有机/无机碳方法及采样日；碳来源分率及证据；检出限和不确定性；首次事件和母批编号、验收毛重及扣除项、买方规格、实测留存载水量与方法、组织质量、退回、返工和原计产量 | 核查称重和批次记录。校准称重，配对代表水分/固体检测，批次和库存核对。各期初期末库存及阶段转移的碳kg及来源分率关联cp_carbon_release；保留固体与载水碳子账，不重复总碳检测已含组成。 各状态均按约定沥水或解冻规程采用首次验收净供应质量。扣除包装、外加冰、游离液、分离滴液及超规格稀释水，保留组织水及原有盐。微藻膏符合买方规格的非游离留存载水单独实测并计入一次，不得另选仅组织质量为分母。验收证据或适用的载水证据不足时禁止归一。 | kg；质量分数 | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_exchange_propagation | propagation | 各原子投入 | meter_and_purchase | row_id；供应方；化学身份；纯度；浓度；路线；表差；采购；库存；退回；工时；分配份额；含碳row_id（supplied_co2、glucose、bicarbonate、燃料及其他各实际碳投入）；供应kg；组成/纯度/水合形态；含碳基准和方法；有供应/采样证据的化石/生物/未知来源分率；气体实际体积、绝压、温度、湿度、供应方换算数据及溶液水分 公用工程来源和表计编号、出厂量、分批库存、全部交付、退回、输配损耗、分摊依据、供应范围、水量 m3 及对应工况密度 | 根据表计、称重和采购记录，按实际配方、材料与用途分别核对消耗量和服务。按cp_carbon_propagation采用实际原供组成；不设通用藻类CO2需求或葡萄糖纯度。碳来源按溯源判定，不按生物过程标签判定。 按 calc_utility_supply 核对同一期间的源端和交付记录。 | kg; kWh; MJ; m3; t*km | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 propagation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_exchange_cultivation | cultivation | 各原子投入 | meter_and_purchase | row_id；供应方；化学身份；纯度；浓度；路线；表差；采购；库存；退回；工时；分配份额；含碳row_id（supplied_co2、glucose、bicarbonate、燃料及其他各实际碳投入）；供应kg；组成/纯度/水合形态；含碳基准和方法；有供应/采样证据的化石/生物/未知来源分率；气体实际体积、绝压、温度、湿度、供应方换算数据及溶液水分 公用工程来源和表计编号、出厂量、分批库存、全部交付、退回、输配损耗、分摊依据、供应范围、水量 m3 及对应工况密度 | 根据表计、称重和采购记录，按实际配方、材料与用途分别核对消耗量和服务。按cp_carbon_cultivation采用实际原供组成；不设通用藻类CO2需求或葡萄糖纯度。碳来源按溯源判定，不按生物过程标签判定。 按 calc_utility_supply 核对同一期间的源端和交付记录。 | kg; kWh; MJ; m3; t*km | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 cultivation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_exchange_harvesting | harvesting | 各原子投入 | meter_and_purchase | row_id；供应方；化学身份；纯度；浓度；路线；表差；采购；库存；退回；工时；分配份额；含碳row_id（supplied_co2、glucose、bicarbonate、燃料及其他各实际碳投入）；供应kg；组成/纯度/水合形态；含碳基准和方法；有供应/采样证据的化石/生物/未知来源分率；气体实际体积、绝压、温度、湿度、供应方换算数据及溶液水分 | 根据表计、称重和采购记录，按实际配方、材料与用途分别核对消耗量和服务。按cp_carbon_harvesting采用实际原供组成；不设通用藻类CO2需求或葡萄糖纯度。碳来源按溯源判定，不按生物过程标签判定。 | kg; kWh; MJ; m3; t*km | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 harvesting 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_exchange_conditioning | conditioning | 各原子投入 | meter_and_purchase | row_id；供应方；化学身份；纯度；浓度；路线；表差；采购；库存；退回；工时；分配份额；含碳row_id（supplied_co2、glucose、bicarbonate、燃料及其他各实际碳投入）；供应kg；组成/纯度/水合形态；含碳基准和方法；有供应/采样证据的化石/生物/未知来源分率；气体实际体积、绝压、温度、湿度、供应方换算数据及溶液水分 公用工程来源和表计编号、出厂量、分批库存、全部交付、退回、输配损耗、分摊依据、供应范围、水量 m3 及对应工况密度、供回热状态、载体质量和焓值 | 根据表计、称重和采购记录，按实际配方、材料与用途分别核对消耗量和服务。按cp_carbon_conditioning采用实际原供组成；不设通用藻类CO2需求或葡萄糖纯度。碳来源按溯源判定，不按生物过程标签判定。 按 calc_utility_supply 核对同一期间的源端和交付记录。 | kg; kWh; MJ; m3; t*km | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 conditioning 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_exchange_release | release | 各原子投入 | meter_and_purchase | row_id；供应方；化学身份；纯度；浓度；路线；表差；采购；库存；退回；工时；分配份额；含碳row_id（supplied_co2、glucose、bicarbonate、燃料及其他各实际碳投入）；供应kg；组成/纯度/水合形态；含碳基准和方法；有供应/采样证据的化石/生物/未知来源分率；气体实际体积、绝压、温度、湿度、供应方换算数据及溶液水分 | 根据表计、称重和采购记录，按实际配方、材料与用途分别核对消耗量和服务。按cp_carbon_release采用实际原供组成；不设通用藻类CO2需求或葡萄糖纯度。碳来源按溯源判定，不按生物过程标签判定。 | kg; kWh; MJ; m3; t*km | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 release 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_assets_propagation | propagation | 各实际物件 | asset_register | asset_id；整件边界；材料/安装质量kg；已含初充kg；更换维护物件质量kg；安装报废；生产期实测服务h或产量kg；有据预计/实际寿命服务h或产量kg；产品服务份额；证据和不确定性；设备/初充批次关联；供应数据集初充制造已含/未含；初充kg及供应负荷证据；相同生产期/寿命服务分子分母及产品份额；初充负荷累计已归属及余留结转；提前报废/寿命改变证据；按去向记录退出日期及实物量、处理凭证、供应方重叠项、已提负担和各生产期服务量；逐服务事件工艺编号及地点、共享资产编号、所有者、供应边界及已含部分、工艺与用户份额、闲置与失败服务、分配依据 | 实测原始资产及组件质量，核查资产和服务台账。按calc_asset_service采用有据兼容寿命分母；使用一种因果服务基准，不同时按小时和处理量分摊。实际更换维护计一次；排除完整物件数据集已含组件及资产供应已含初充制冷剂。未知寿命或供应范围保留待解及敏感性，不猜寿命。按calc_initial_charge_burden将资产未含初充制造/再生关联同设备服务分母；物理制冷剂kg留在cp_refrigerant，回路充注和泄漏不乘资产服务比。逐项盘查繁育、养殖、采收、调理和放行实际资产。每项资产只建一份台账，各阶段日志关联该台账。识别供应方清单内已含的外包资产。对未单列资产贡献的阶段，记录有据的不适用原因或缺口。 | kg; h | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 propagation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_assets_cultivation | cultivation | 各实际物件 | asset_register | asset_id；整件边界；材料/安装质量kg；已含初充kg；更换维护物件质量kg；安装报废；生产期实测服务h或产量kg；有据预计/实际寿命服务h或产量kg；产品服务份额；证据和不确定性；设备/初充批次关联；供应数据集初充制造已含/未含；初充kg及供应负荷证据；相同生产期/寿命服务分子分母及产品份额；初充负荷累计已归属及余留结转；提前报废/寿命改变证据；按去向记录退出日期及实物量、处理凭证、供应方重叠项、已提负担和各生产期服务量；逐服务事件工艺编号及地点、共享资产编号、所有者、供应边界及已含部分、工艺与用户份额、闲置与失败服务、分配依据 | 实测原始资产及组件质量，核查资产和服务台账。按calc_asset_service采用有据兼容寿命分母；使用一种因果服务基准，不同时按小时和处理量分摊。实际更换维护计一次；排除完整物件数据集已含组件及资产供应已含初充制冷剂。未知寿命或供应范围保留待解及敏感性，不猜寿命。按calc_initial_charge_burden将资产未含初充制造/再生关联同设备服务分母；物理制冷剂kg留在cp_refrigerant，回路充注和泄漏不乘资产服务比。逐项盘查繁育、养殖、采收、调理和放行实际资产。每项资产只建一份台账，各阶段日志关联该台账。识别供应方清单内已含的外包资产。对未单列资产贡献的阶段，记录有据的不适用原因或缺口。 | kg; h | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 cultivation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_assets_harvesting | harvesting | 各实际物件 | asset_register | asset_id；整件边界；材料/安装质量kg；已含初充kg；更换维护物件质量kg；安装报废；生产期实测服务h或产量kg；有据预计/实际寿命服务h或产量kg；产品服务份额；证据和不确定性；设备/初充批次关联；供应数据集初充制造已含/未含；初充kg及供应负荷证据；相同生产期/寿命服务分子分母及产品份额；初充负荷累计已归属及余留结转；提前报废/寿命改变证据；按去向记录退出日期及实物量、处理凭证、供应方重叠项、已提负担和各生产期服务量；逐服务事件工艺编号及地点、共享资产编号、所有者、供应边界及已含部分、工艺与用户份额、闲置与失败服务、分配依据 | 实测原始资产及组件质量，核查资产和服务台账。按calc_asset_service采用有据兼容寿命分母；使用一种因果服务基准，不同时按小时和处理量分摊。实际更换维护计一次；排除完整物件数据集已含组件及资产供应已含初充制冷剂。未知寿命或供应范围保留待解及敏感性，不猜寿命。按calc_initial_charge_burden将资产未含初充制造/再生关联同设备服务分母；物理制冷剂kg留在cp_refrigerant，回路充注和泄漏不乘资产服务比。逐项盘查繁育、养殖、采收、调理和放行实际资产。每项资产只建一份台账，各阶段日志关联该台账。识别供应方清单内已含的外包资产。对未单列资产贡献的阶段，记录有据的不适用原因或缺口。 | kg; h | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 harvesting 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_assets_conditioning | conditioning | 各实际物件 | asset_register | asset_id；整件边界；材料/安装质量kg；已含初充kg；更换维护物件质量kg；安装报废；生产期实测服务h或产量kg；有据预计/实际寿命服务h或产量kg；产品服务份额；证据和不确定性；设备/初充批次关联；供应数据集初充制造已含/未含；初充kg及供应负荷证据；相同生产期/寿命服务分子分母及产品份额；初充负荷累计已归属及余留结转；提前报废/寿命改变证据；按去向记录退出日期及实物量、处理凭证、供应方重叠项、已提负担和各生产期服务量；逐服务事件工艺编号及地点、共享资产编号、所有者、供应边界及已含部分、工艺与用户份额、闲置与失败服务、分配依据 | 实测原始资产及组件质量，核查资产和服务台账。按calc_asset_service采用有据兼容寿命分母；使用一种因果服务基准，不同时按小时和处理量分摊。实际更换维护计一次；排除完整物件数据集已含组件及资产供应已含初充制冷剂。未知寿命或供应范围保留待解及敏感性，不猜寿命。按calc_initial_charge_burden将资产未含初充制造/再生关联同设备服务分母；物理制冷剂kg留在cp_refrigerant，回路充注和泄漏不乘资产服务比。逐项盘查繁育、养殖、采收、调理和放行实际资产。每项资产只建一份台账，各阶段日志关联该台账。识别供应方清单内已含的外包资产。对未单列资产贡献的阶段，记录有据的不适用原因或缺口。 | kg; h | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 conditioning 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_assets_release | release | 各实际物件 | asset_register | asset_id；整件边界；材料/安装质量kg；已含初充kg；更换维护物件质量kg；安装报废；生产期实测服务h或产量kg；有据预计/实际寿命服务h或产量kg；产品服务份额；证据和不确定性；设备/初充批次关联；供应数据集初充制造已含/未含；初充kg及供应负荷证据；相同生产期/寿命服务分子分母及产品份额；初充负荷累计已归属及余留结转；提前报废/寿命改变证据；按去向记录退出日期及实物量、处理凭证、供应方重叠项、已提负担和各生产期服务量；逐服务事件工艺编号及地点、共享资产编号、所有者、供应边界及已含部分、工艺与用户份额、闲置与失败服务、分配依据 | 实测原始资产及组件质量，核查资产和服务台账。按calc_asset_service采用有据兼容寿命分母；使用一种因果服务基准，不同时按小时和处理量分摊。实际更换维护计一次；排除完整物件数据集已含组件及资产供应已含初充制冷剂。未知寿命或供应范围保留待解及敏感性，不猜寿命。按calc_initial_charge_burden将资产未含初充制造/再生关联同设备服务分母；物理制冷剂kg留在cp_refrigerant，回路充注和泄漏不乘资产服务比。逐项盘查繁育、养殖、采收、调理和放行实际资产。每项资产只建一份台账，各阶段日志关联该台账。识别供应方清单内已含的外包资产。对未单列资产贡献的阶段，记录有据的不适用原因或缺口。 | kg; h | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 release 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_residual_propagation | propagation | 各残余流 | weighing_and_analysis | 来源；质量；水分；固体；盐；碳氮磷；回用/内部量；运输；处理；接收 | 逐流称重，分析代表性样品，核对配对转移记录并追踪至最终处理。 对 spent_rope，将报废日期、数量和实际处理按 calc_asset_service 关联资产台账。 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 propagation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_residual_cultivation | cultivation | 各残余流 | weighing_and_analysis | 来源；质量；水分；固体；盐；碳氮磷；回用/内部量；运输；处理；接收 | 逐流称重，分析代表性样品，核对配对转移记录并追踪至最终处理。 对 spent_rope，将报废日期、数量和实际处理按 calc_asset_service 关联资产台账。 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 cultivation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_residual_harvesting | harvesting | 各残余流 | weighing_and_analysis | 来源；质量；水分；固体；盐；碳氮磷；回用/内部量；运输；处理；接收 | 逐流称重，分析代表性样品，核对配对转移记录并追踪至最终处理。 对 spent_rope，将报废日期、数量和实际处理按 calc_asset_service 关联资产台账。 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 harvesting 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_residual_conditioning | conditioning | 各残余流 | weighing_and_analysis | 来源；质量；水分；固体；盐；碳氮磷；回用/内部量；运输；处理；接收 | 逐流称重，分析代表性样品，核对配对转移记录并追踪至最终处理。 对 spent_rope，将报废日期、数量和实际处理按 calc_asset_service 关联资产台账。 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 conditioning 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_residual_release | release | 各残余流 | weighing_and_analysis | 来源；质量；水分；固体；盐；碳氮磷；回用/内部量；运输；处理；接收 | 逐流称重，分析代表性样品，核对配对转移记录并追踪至最终处理。 对 spent_rope，将报废日期、数量和实际处理按 calc_asset_service 关联资产台账。 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 release 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_emissions_propagation | propagation | 各排放物种 | monitoring_or_balance | 物种；介质；碳源；气体流量；浓度；方法；燃料分析；制冷剂充注/回收；因子；不确定性 | 采用现场监测或有依据的场址平衡计算或模型，区分技术投入、排放和处理；不得猜零 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 propagation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_emissions_cultivation | cultivation | 各排放物种 | monitoring_or_balance | 物种；介质；碳源；气体流量；浓度；方法；燃料分析；制冷剂充注/回收；因子；不确定性 | 采用现场监测或有依据的场址平衡计算或模型，区分技术投入、排放和处理；不得猜零 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 cultivation 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_emissions_harvesting | harvesting | 各排放物种 | monitoring_or_balance | 物种；介质；碳源；气体流量；浓度；方法；燃料分析；制冷剂充注/回收；因子；不确定性 | 采用现场监测或有依据的场址平衡计算或模型，区分技术投入、排放和处理；不得猜零 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 harvesting 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_emissions_conditioning | conditioning | 各排放物种 | monitoring_or_balance | 物种；介质；碳源；气体流量；浓度；方法；燃料分析；制冷剂充注/回收；因子；不确定性 | 采用现场监测或有依据的场址平衡计算或模型，区分技术投入、排放和处理；不得猜零 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 仅限 conditioning 阶段的适用活动。各贡献场址及外包阶段 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_emissions_release | release | 各排放物种 | monitoring_or_balance | 物种；介质；碳源；气体流量；浓度；方法；燃料分析；制冷剂充注/回收；因子；不确定性 来源过程 ID、事件 ID、来源协议 ID 和排放测量边界 | 采用现场监测或有依据的场址平衡计算或模型，区分技术投入、排放和处理；不得猜零 按 calc_stage_trace 汇总各阶段记录，保留实际排放地点。 | kg | 每批及每表计周期 | 一个完整代表生产期，含失败和停机 | 覆盖各贡献阶段的放行汇总台账，单列本地事件 | 每 1 kg 参考流 | 校准；保管链；供接记录；核对；不确定性 |
| cp_stage_propagation | propagation | 各配对藻体转移 | stage_weighing_and_sampling | transfer_id；源/接收row_id；批次；物种/藻株；路线；发送接收阶段/时间；鲜冻干状态；毛皮净质量kg；游离/载水kg；干固体及灰分盐分分数；样本编号、采样位置和检测方法；期初期末在制品/种苗库存；沥水/解冻损失；去向份额；产品/种苗/在制/成品库存实测碳含量；湿基/干基/无灰基含量基准；配对水分灰分换算；总碳/有机/无机碳方法及采样日；碳来源分率及证据；检出限和不确定性 | 各阶段用校准秤称重，或用经核实的体积流量乘实测密度换算质量流量；代表性发送/接收配对采样，记录水/固体方法及保样条件。先核未分配原始湿质量、干固体及载水/游离水，差异解决后才归属负荷。双方用同一转移凭证；鲜品绕过及调理份额分记。各期初期末库存及阶段转移的碳kg及来源分率关联cp_carbon_propagation；保留固体与载水碳子账，不重复总碳检测已含组成。 | kg; 质量分数 | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 propagation 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_stage_cultivation | cultivation | 各配对藻体转移 | stage_weighing_and_sampling | transfer_id；源/接收row_id；批次；物种/藻株；路线；发送接收阶段/时间；鲜冻干状态；毛皮净质量kg；游离/载水kg；干固体及灰分盐分分数；样本编号、采样位置和检测方法；期初期末在制品/种苗库存；沥水/解冻损失；去向份额；产品/种苗/在制/成品库存实测碳含量；湿基/干基/无灰基含量基准；配对水分灰分换算；总碳/有机/无机碳方法及采样日；碳来源分率及证据；检出限和不确定性 | 各阶段用校准秤称重，或用经核实的体积流量乘实测密度换算质量流量；代表性发送/接收配对采样，记录水/固体方法及保样条件。先核未分配原始湿质量、干固体及载水/游离水，差异解决后才归属负荷。双方用同一转移凭证；鲜品绕过及调理份额分记。各期初期末库存及阶段转移的碳kg及来源分率关联cp_carbon_cultivation；保留固体与载水碳子账，不重复总碳检测已含组成。 | kg; 质量分数 | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 cultivation 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_stage_harvesting | harvesting | 各配对藻体转移 | stage_weighing_and_sampling | transfer_id；源/接收row_id；批次；物种/藻株；路线；发送接收阶段/时间；鲜冻干状态；毛皮净质量kg；游离/载水kg；干固体及灰分盐分分数；样本编号、采样位置和检测方法；期初期末在制品/种苗库存；沥水/解冻损失；去向份额；产品/种苗/在制/成品库存实测碳含量；湿基/干基/无灰基含量基准；配对水分灰分换算；总碳/有机/无机碳方法及采样日；碳来源分率及证据；检出限和不确定性 | 各阶段用校准秤称重，或用经核实的体积流量乘实测密度换算质量流量；代表性发送/接收配对采样，记录水/固体方法及保样条件。先核未分配原始湿质量、干固体及载水/游离水，差异解决后才归属负荷。双方用同一转移凭证；鲜品绕过及调理份额分记。各期初期末库存及阶段转移的碳kg及来源分率关联cp_carbon_harvesting；保留固体与载水碳子账，不重复总碳检测已含组成。 | kg; 质量分数 | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 harvesting 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_stage_conditioning | conditioning | 各配对藻体转移 | stage_weighing_and_sampling | transfer_id；源/接收row_id；批次；物种/藻株；路线；发送接收阶段/时间；鲜冻干状态；毛皮净质量kg；游离/载水kg；干固体及灰分盐分分数；样本编号、采样位置和检测方法；期初期末在制品/种苗库存；沥水/解冻损失；去向份额；产品/种苗/在制/成品库存实测碳含量；湿基/干基/无灰基含量基准；配对水分灰分换算；总碳/有机/无机碳方法及采样日；碳来源分率及证据；检出限和不确定性 | 各阶段用校准秤称重，或用经核实的体积流量乘实测密度换算质量流量；代表性发送/接收配对采样，记录水/固体方法及保样条件。先核未分配原始湿质量、干固体及载水/游离水，差异解决后才归属负荷。双方用同一转移凭证；鲜品绕过及调理份额分记。各期初期末库存及阶段转移的碳kg及来源分率关联cp_carbon_conditioning；保留固体与载水碳子账，不重复总碳检测已含组成。 | kg; 质量分数 | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 conditioning 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_stage_release | release | 各配对藻体转移 | stage_weighing_and_sampling | transfer_id；源/接收row_id；批次；物种/藻株；路线；发送接收阶段/时间；鲜冻干状态；毛皮净质量kg；游离/载水kg；干固体及灰分盐分分数；样本编号、采样位置和检测方法；期初期末在制品/种苗库存；沥水/解冻损失；去向份额；产品/种苗/在制/成品库存实测碳含量；湿基/干基/无灰基含量基准；配对水分灰分换算；总碳/有机/无机碳方法及采样日；碳来源分率及证据；检出限和不确定性 | 各阶段用校准秤称重，或用经核实的体积流量乘实测密度换算质量流量；代表性发送/接收配对采样，记录水/固体方法及保样条件。先核未分配原始湿质量、干固体及载水/游离水，差异解决后才归属负荷。双方用同一转移凭证；鲜品绕过及调理份额分记。各期初期末库存及阶段转移的碳kg及来源分率关联cp_carbon_release；保留固体与载水碳子账，不重复总碳检测已含组成。 | kg; 质量分数 | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 release 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_water_propagation | propagation | 各物理水去向 | water_balance | 阶段；批次；水来源及取水计量kg；外购水kg；进出藻体带水kg；回用转移编号；期初期末水库存kg；沥水/解冻水kg；蒸发kg；外送处理废水中水kg；最终排口水kg；受纳介质/地点；溶解盐氮磷及样本编号；不确定性；溶液与冰投入、湿残余及制剂水分、实测或有据反应水项及不确定性 | 逐条路线计量和采样，核对水平衡。水质量与废水总质量及溶解/悬浮固体分开。将原始水投入加期初库存，与产品/转移带水、蒸发、送处理水、最终直返水及期末库存核对。内部返水对仅在合并时抵消；无默认损耗或信用。 对所有载水物流执行 calc_water，含液体混凝剂及湿滤饼。 | kg | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 propagation 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_water_cultivation | cultivation | 各物理水去向 | water_balance | 阶段；批次；水来源及取水计量kg；外购水kg；进出藻体带水kg；回用转移编号；期初期末水库存kg；沥水/解冻水kg；蒸发kg；外送处理废水中水kg；最终排口水kg；受纳介质/地点；溶解盐氮磷及样本编号；不确定性；溶液与冰投入、湿残余及制剂水分、实测或有据反应水项及不确定性 | 逐条路线计量和采样，核对水平衡。水质量与废水总质量及溶解/悬浮固体分开。将原始水投入加期初库存，与产品/转移带水、蒸发、送处理水、最终直返水及期末库存核对。内部返水对仅在合并时抵消；无默认损耗或信用。 对所有载水物流执行 calc_water，含液体混凝剂及湿滤饼。 | kg | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 cultivation 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_water_harvesting | harvesting | 各物理水去向 | water_balance | 阶段；批次；水来源及取水计量kg；外购水kg；进出藻体带水kg；回用转移编号；期初期末水库存kg；沥水/解冻水kg；蒸发kg；外送处理废水中水kg；最终排口水kg；受纳介质/地点；溶解盐氮磷及样本编号；不确定性；溶液与冰投入、湿残余及制剂水分、实测或有据反应水项及不确定性 | 逐条路线计量和采样，核对水平衡。水质量与废水总质量及溶解/悬浮固体分开。将原始水投入加期初库存，与产品/转移带水、蒸发、送处理水、最终直返水及期末库存核对。内部返水对仅在合并时抵消；无默认损耗或信用。 对所有载水物流执行 calc_water，含液体混凝剂及湿滤饼。 | kg | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 harvesting 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_water_conditioning | conditioning | 各物理水去向 | water_balance | 阶段；批次；水来源及取水计量kg；外购水kg；进出藻体带水kg；回用转移编号；期初期末水库存kg；沥水/解冻水kg；蒸发kg；外送处理废水中水kg；最终排口水kg；受纳介质/地点；溶解盐氮磷及样本编号；不确定性；溶液与冰投入、湿残余及制剂水分、实测或有据反应水项及不确定性 | 逐条路线计量和采样，核对水平衡。水质量与废水总质量及溶解/悬浮固体分开。将原始水投入加期初库存，与产品/转移带水、蒸发、送处理水、最终直返水及期末库存核对。内部返水对仅在合并时抵消；无默认损耗或信用。 对所有载水物流执行 calc_water，含液体混凝剂及湿滤饼。 | kg | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 conditioning 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_water_release | release | 各物理水去向 | water_balance | 阶段；批次；水来源及取水计量kg；外购水kg；进出藻体带水kg；回用转移编号；期初期末水库存kg；沥水/解冻水kg；蒸发kg；外送处理废水中水kg；最终排口水kg；受纳介质/地点；溶解盐氮磷及样本编号；不确定性；溶液与冰投入、湿残余及制剂水分、实测或有据反应水项及不确定性 | 逐条路线计量和采样，核对水平衡。水质量与废水总质量及溶解/悬浮固体分开。将原始水投入加期初库存，与产品/转移带水、蒸发、送处理水、最终直返水及期末库存核对。内部返水对仅在合并时抵消；无默认损耗或信用。 对所有载水物流执行 calc_water，含液体混凝剂及湿滤饼。 | kg | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 仅限 release 阶段的适用活动。各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_freight | release | 各实际货运段 | payload_and_distance | leg_id；起讫点；供应方；日期；实际货物/包装载运质量kg；路线距离km；货票份额；外购服务单位及账单量；供应方载荷利用率及空返边界；已含供应交付段 | 称量含运输包装的载重，核实实际路线距离。按calc_freight汇总（载运kg / 1000）乘载货段km；其他账单单位按供应合同有据换算。空返燃油/排放须含于供应服务模型或另有据自营操作，不能虚构货物吨公里。排除供应数据集已含段及自营燃油行。 | kg; km; t*km | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_refrigerant | conditioning | 各R134a供应/回收/泄漏账 | purchase_charge_and_recovery | 回路E、回收储存R及未用钢瓶U区室编号；各自期初期末制冷剂库存S0/S1 kg；配对转移编号T_E_R、T_R_E、T_U_E及其他各内部转移kg；按区室分列外入X_in kg（独立采购、实际初充补充、资产预充或外来回收气）；按区室分列外出X_out kg（接纳再用外送、销毁及每项有据其他转移）；直测泄漏；事件/日期/接收方；供应负荷边界；不确定性；初充/经常性事件编号；外来合成/再生来源及原生路线；同设备asset_id/批次；初充供应制造/再生是否含于资产供应并留边界证据；未含初充物理I0 kg；同资产生产期服务、寿命服务及产品份额；初充上游负荷向量及期初期末/累计负荷结转；外部维护/再生服务范围及已含供应 | 结合采购、充注及回收记录，分别称量核对设备回路、回收罐及未用钢瓶。每次内部回收/复充在同一期双方配对；内部库存增减不能消失。每项其他转移必须具编号、kg、时间及明确源/去向，不用未知差额补账。资产预充为接收区室的实际外来物理到货，但供应数据集已含时仅作完整资产组成子账，不重复独立制冷剂负荷。钢瓶未用采购量不等于充注或泄漏。采用calc_refrigerant并披露未闭合/不确定平衡。初充制造/再生、经常性补充及物理库存/排放分账。资产未含初充供应采用calc_initial_charge_burden；经常性外来补充及实际外部维护/再生归属其服务生产期，核库存变化、分配和供应重叠。购入完整服务已含再生供应/再生负荷时不再重复增加。内部回收复充不产生采购或新制造分配。 | kg | 每批/转移/事件 | 完整生产期，含库存失败及适用资产安装报废 | 各实际贡献阶段及供应方 | 每 1 kg 参考流 | 校准；配对凭证；原始账；不确定性；未解缺口 |
| cp_r134a_handling | conditioning | r134a_synthetic_handling; r134a_reclaimed_handling | foreground_record | 供应商、路线、批次、容器、事件日期及编号、首次使用状态、期初末未用 kg、收货、转移、首次充入、退回、其他去向、实测损失及去向、不确定性、资产及服务份额、供应商覆盖 | 按批次称重扣皮，转移配对并按事件关联 cp_refrigerant。分配前核实路线、库存来源、既有负荷及损失证据。 | kg | 每次操作及期末 | 完整队列含跨期未用库存 | 全部相关仓储及设备 | per 1 kg reference flow | 校准称量、交接记录、损失报告和供应商清单 |
| cp_carbon_propagation | propagation | 各含碳流、库存及释放 | carbon_assay_and_provenance | row_id/转移/库存/区室编号；产品/种苗/在制/成品期初期末kg；湿基/干基/无灰基含碳基准kg C/kg；TC/TOC/TIC方法及样本；配对干固体灰分；实际CO2/葡萄糖/碳酸氢盐/燃料及其他投入组成纯度水合形态；化石/生物/其他有据/未知来源分率及证据；进水/返水/送处理/回用水体积L或kg及密度kg/L；DIC和DOC mg C/L；悬浮颗粒碳分列；水气期初期末碳库存；气体物种kg或声明条件下实测流量浓度；采样频率代表性、检出定量限及不确定性 | 对有代表性的藻体、库存和水进行含碳量检测及溯源，或明确合理的供应/组成/方法证据；记录实际采样、保样、方法、基准换算及不确定性。各库存转移及含碳投入关联cp_release/cp_stage_propagation/cp_exchange_propagation。DIC/DOC为分析碳总量，不是虚构的合集基本流；需要交换时另核实际碳物种及受纳介质。按可追溯供应/混合证据拆来源分率；相同碳基准上化石、生物、其他单独有据来源及未知的非负分率之和为一。已知其他来源单列，不强归化石/生物类。未知分率明确保留，不将所有生物产出称生物源。不得编测量、用通用因子或缺项当零；证据缺失则碳平衡不完整。 | kg C; kg C/kg; mg C/L; L; kg/L | 每批/阶段/库存期及代表性水气采样间隔 | 相同完整生产期及库存边界 | 仅限 propagation 阶段的适用活动。各实际含碳阶段及外部交换 | 每 1 kg 参考流 | 检测溯源基准记录、配对库存核对及明确未知项 |
| cp_carbon_cultivation | cultivation | 各含碳流、库存及释放 | carbon_assay_and_provenance | row_id/转移/库存/区室编号；产品/种苗/在制/成品期初期末kg；湿基/干基/无灰基含碳基准kg C/kg；TC/TOC/TIC方法及样本；配对干固体灰分；实际CO2/葡萄糖/碳酸氢盐/燃料及其他投入组成纯度水合形态；化石/生物/其他有据/未知来源分率及证据；进水/返水/送处理/回用水体积L或kg及密度kg/L；DIC和DOC mg C/L；悬浮颗粒碳分列；水气期初期末碳库存；气体物种kg或声明条件下实测流量浓度；采样频率代表性、检出定量限及不确定性 | 对有代表性的藻体、库存和水进行含碳量检测及溯源，或明确合理的供应/组成/方法证据；记录实际采样、保样、方法、基准换算及不确定性。各库存转移及含碳投入关联cp_release/cp_stage_cultivation/cp_exchange_cultivation。DIC/DOC为分析碳总量，不是虚构的合集基本流；需要交换时另核实际碳物种及受纳介质。按可追溯供应/混合证据拆来源分率；相同碳基准上化石、生物、其他单独有据来源及未知的非负分率之和为一。已知其他来源单列，不强归化石/生物类。未知分率明确保留，不将所有生物产出称生物源。不得编测量、用通用因子或缺项当零；证据缺失则碳平衡不完整。 | kg C; kg C/kg; mg C/L; L; kg/L | 每批/阶段/库存期及代表性水气采样间隔 | 相同完整生产期及库存边界 | 仅限 cultivation 阶段的适用活动。各实际含碳阶段及外部交换 | 每 1 kg 参考流 | 检测溯源基准记录、配对库存核对及明确未知项 |
| cp_carbon_harvesting | harvesting | 各含碳流、库存及释放 | carbon_assay_and_provenance | row_id/转移/库存/区室编号；产品/种苗/在制/成品期初期末kg；湿基/干基/无灰基含碳基准kg C/kg；TC/TOC/TIC方法及样本；配对干固体灰分；实际CO2/葡萄糖/碳酸氢盐/燃料及其他投入组成纯度水合形态；化石/生物/其他有据/未知来源分率及证据；进水/返水/送处理/回用水体积L或kg及密度kg/L；DIC和DOC mg C/L；悬浮颗粒碳分列；水气期初期末碳库存；气体物种kg或声明条件下实测流量浓度；采样频率代表性、检出定量限及不确定性 | 对有代表性的藻体、库存和水进行含碳量检测及溯源，或明确合理的供应/组成/方法证据；记录实际采样、保样、方法、基准换算及不确定性。各库存转移及含碳投入关联cp_release/cp_stage_harvesting/cp_exchange_harvesting。DIC/DOC为分析碳总量，不是虚构的合集基本流；需要交换时另核实际碳物种及受纳介质。按可追溯供应/混合证据拆来源分率；相同碳基准上化石、生物、其他单独有据来源及未知的非负分率之和为一。已知其他来源单列，不强归化石/生物类。未知分率明确保留，不将所有生物产出称生物源。不得编测量、用通用因子或缺项当零；证据缺失则碳平衡不完整。 | kg C; kg C/kg; mg C/L; L; kg/L | 每批/阶段/库存期及代表性水气采样间隔 | 相同完整生产期及库存边界 | 仅限 harvesting 阶段的适用活动。各实际含碳阶段及外部交换 | 每 1 kg 参考流 | 检测溯源基准记录、配对库存核对及明确未知项 |
| cp_carbon_conditioning | conditioning | 各含碳流、库存及释放 | carbon_assay_and_provenance | row_id/转移/库存/区室编号；产品/种苗/在制/成品期初期末kg；湿基/干基/无灰基含碳基准kg C/kg；TC/TOC/TIC方法及样本；配对干固体灰分；实际CO2/葡萄糖/碳酸氢盐/燃料及其他投入组成纯度水合形态；化石/生物/其他有据/未知来源分率及证据；进水/返水/送处理/回用水体积L或kg及密度kg/L；DIC和DOC mg C/L；悬浮颗粒碳分列；水气期初期末碳库存；气体物种kg或声明条件下实测流量浓度；采样频率代表性、检出定量限及不确定性 | 对有代表性的藻体、库存和水进行含碳量检测及溯源，或明确合理的供应/组成/方法证据；记录实际采样、保样、方法、基准换算及不确定性。各库存转移及含碳投入关联cp_release/cp_stage_conditioning/cp_exchange_conditioning。DIC/DOC为分析碳总量，不是虚构的合集基本流；需要交换时另核实际碳物种及受纳介质。按可追溯供应/混合证据拆来源分率；相同碳基准上化石、生物、其他单独有据来源及未知的非负分率之和为一。已知其他来源单列，不强归化石/生物类。未知分率明确保留，不将所有生物产出称生物源。不得编测量、用通用因子或缺项当零；证据缺失则碳平衡不完整。 | kg C; kg C/kg; mg C/L; L; kg/L | 每批/阶段/库存期及代表性水气采样间隔 | 相同完整生产期及库存边界 | 仅限 conditioning 阶段的适用活动。各实际含碳阶段及外部交换 | 每 1 kg 参考流 | 检测溯源基准记录、配对库存核对及明确未知项 |
| cp_carbon_release | release | 各含碳流、库存及释放 | carbon_assay_and_provenance | row_id/转移/库存/区室编号；产品/种苗/在制/成品期初期末kg；湿基/干基/无灰基含碳基准kg C/kg；TC/TOC/TIC方法及样本；配对干固体灰分；实际CO2/葡萄糖/碳酸氢盐/燃料及其他投入组成纯度水合形态；化石/生物/其他有据/未知来源分率及证据；进水/返水/送处理/回用水体积L或kg及密度kg/L；DIC和DOC mg C/L；悬浮颗粒碳分列；水气期初期末碳库存；气体物种kg或声明条件下实测流量浓度；采样频率代表性、检出定量限及不确定性 | 对有代表性的藻体、库存和水进行含碳量检测及溯源，或明确合理的供应/组成/方法证据；记录实际采样、保样、方法、基准换算及不确定性。各库存转移及含碳投入关联cp_release/cp_stage_release/cp_exchange_release。DIC/DOC为分析碳总量，不是虚构的合集基本流；需要交换时另核实际碳物种及受纳介质。按可追溯供应/混合证据拆来源分率；相同碳基准上化石、生物、其他单独有据来源及未知的非负分率之和为一。已知其他来源单列，不强归化石/生物类。未知分率明确保留，不将所有生物产出称生物源。不得编测量、用通用因子或缺项当零；证据缺失则碳平衡不完整。 汇总排放时按 calc_stage_trace 逐事件保留碳来源及来源阶段的测定记录。 | kg C; kg C/kg; mg C/L; L; kg/L | 每批/阶段/库存期及代表性水气采样间隔 | 相同完整生产期及库存边界 | 与全部贡献阶段碳记录关联的放行汇总台账 | 每 1 kg 参考流 | 检测溯源基准记录、配对库存核对及明确未知项 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | 所有清单行 | 先按各阶段的转移与水量采集协议核原始未分配物理账和配对转移。共用外部投入另建负荷分配。每项已核物理交换或已归属负荷仅一次除以同一首次净放行千克；转移质量不得乘负荷分配比例。reference_product恰为1千克。制冷剂初充制造/再生在本次单一归一前采用单独记录的设备寿命服务份额，不以完整安装I0除生产期产量替代该负荷贡献。物理充注/泄漏及碳水平衡质量不乘制造服务份额。 | cp_release; cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release; cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_freight; cp_refrigerant; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release | 每 1 kg 参考流交换 | ghg-product-2011 |
| calc_stage_trace | all inventory rows | 各协议仅用于其指定过程中的适用事件。按批次和事件 ID 配对转移两端。共享库存和资产只登记一次，各阶段份额须与同一本总账核对。下游清单行汇总多个阶段时保留来源阶段 ID，不再叠加底层事件。 转出和接收按相同实物基准核对。分流须在分配前与所有去向、损耗和库存变动闭合。仅在合并边界内抵消成对内部转移，保留外部供应带入的负荷。 放行阶段汇总行须按来源过程、事件、物种和环境区室追溯原记录。放行台账仅汇总一次原记录和互不重叠的本地事件。 | cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_carbon_propagation; cp_carbon_cultivation; cp_carbon_harvesting; cp_carbon_conditioning; cp_carbon_release | 归一化前已核对的各阶段记录 |  |
| calc_utility_supply | nursery_water; culture_water; wash_water; dry_heat | 逐水源按实测质量或体积乘相同工况密度确定 kg。 热量在相同焓基准下按 MJ 独立平衡。核实净热表或对供回焓流之差作时间积分，回送不得重复扣减。载体水另行核算。 各来源、各期间核对期初库存 + 出厂量 + 调入 = 期末库存 + 全部净交付 + 调出 + 有证据的损耗。库存量沿用原负荷，内部转移配对一次。现场收货与实际耗用及现场库存变动核对。按可追溯交付量及各用户承担的管网损耗归属出厂量，损耗按覆盖全部用户的实测路径驱动量分摊。共享损耗 L 按各用户非负驱动量占正的驱动量总和之比分摊，合计核回 L，保留闲置及储存损耗。直接归属的损耗不得再分。现场实物量与上游归属量分列，不默认出厂量等于现场量。未覆盖的输配能源、处理和基础设施补计一次。到户供应数据已含生产及损耗时改用匹配的交付交换，不再加出厂供应或已含损耗。来源、损耗或覆盖证据不足时衔接关系待核实。 | cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_conditioning | 归一化前分列归属出厂量与现场物理量 |  |
| calc_solids | 阶段及参考质量 | 干固体=净质量乘实测干固体分数；水分分数=水质量 / 对应湿质量。声明灰分/盐是否纳入；核对阶段固体、损失和库存变化。归一/归属前，按transfer_id比较发送接收湿质量和干固体kg；每项阶段差异须由库存结转、实测沥水及实际固体损失解释。 膏体使用含留存载水的验收湿基分母。组织和干固体分报，载水中的水已含在实测总水分中，不得重扣或由干固体推定组织质量。 | cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release | 固体/水账 |  |
| calc_carbon | 碳平衡 | 每项流/库存碳kg = 物料kg乘碳质量分数；由实测湿基/干基/无灰基含量及配对水分灰分记录换至相同原供基准。水中DIC碳kg = 水体积L乘DIC mg C/L / 1000000；DOC同样换算。若由kg推体积，采用适用实测密度kg/L。区分固体已含颗粒碳及总碳检测已含溶解碳，不重复增加。实际CO2/CH4释放用实测物种kg乘经核分子式/组成的碳质量分数，再按有据化石/生物/未知来源分率拆分。逐来源 s 核算碳平衡差 closure_s = 期初碳库存 stock_s + 外部碳流入 inflow_s - 外部碳流出 outflow_s - 期末碳库存 stock_s；保留各产品、种苗/在制、培养液/水、供应碳及残余库存，以及气体释放和实际物理环境交换。仅同一边界时段匹配内部碳转移可抵消，库存变化保留。非零或未知闭合差待解，不假定为大气摄取、中和或固碳。生物转化不能将化石来源碳变成生物源CO2或CH4。不设通用生物量含碳或CO2需求因子。 | cp_carbon_propagation; cp_carbon_cultivation; cp_carbon_harvesting; cp_carbon_conditioning; cp_carbon_release; cp_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release | 按来源分列kg C及明确未解闭合差 | ghg-product-2011 |
| calc_water | 阶段水账 | 期初水 + 外来水和冰 + 生物质、混凝剂、营养液、清洗剂等物料带水 + 反应产水 + 内收水 = 期末水 + 产品、湿滤饼、废弃物等带水 + 蒸发水 + 外送处理物流中水 + 最终直排水 + 反应耗水 + 内发水。各组分只计一次。湿质量乘扣除全部溶质及悬浮固体后的实测水分，体积以实际密度换算。重要反应水项须有实测或有据化学计量支持。转移按编号匹配后抵消。重要项缺失或差额未明时保留未闭合。 | cp_water_propagation; cp_water_cultivation; cp_water_harvesting; cp_water_conditioning; cp_water_release; cp_stage_propagation; cp_stage_cultivation; cp_stage_harvesting; cp_stage_conditioning; cp_stage_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release; cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release | 未分配水平衡 |  |
| calc_asset_service | 各资产服务份额 | 归属资产质量kg = 实际整件或不重叠组件质量kg × 生产期服务量 / 有据兼容寿命服务量 × 合理产品服务份额。服务基准选择产出kg或运行h，分子分母相同。仅在生产期服务分子包含多个功能时再应用产品服务份额；已仅含目标产品的分子不得重复乘份额。实际更换维护按其各自服务期纳入；原始安装质量和不确定寿命另留。所得负荷贡献按calc_normalize一次归一；不减少物理账安装报废质量。资产未含初充制冷剂供应按calc_initial_charge_burden采用完全相同设备服务基准、分子分母及不重复产品份额。 退役时按收集处理、再用、库存和海上遗失分列完整实物量及日期。仅将未内含的末端处理负担按各目标服务量除以实际寿命总服务量分摊至全部受益生产期，产品份额只用一次。提前退役也须将历期预提与实际总额核对，追调原批，禁止尾期独担。环境损失另列。共享资产同一服务区间在各阶段及用户间仅分配一次，含并行使用。全部已分份额与单列未用容量合计须与总区间一致。先合计互不重叠的目标份额再按寿命归属，禁止各阶段各计完整区间或重复施加分子已含的产品份额。按资产、生命周期环节及期间排除供应方重叠。 | cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_release | 独立于物理库存的资产负荷服务量 |  |
| calc_freight | road_freight | 载货段服务t*km = 载运质量kg / 1000 × 实际段距离km；仅汇总归属且不重叠路段。实际货票份额只用一次。核供应数据集载荷/空返约定及账单单位换算；空驶不得虚构产品质量，其燃油排放保留于披露运输模型。 | cp_freight; cp_release | 外购服务t*km |  |
| calc_refrigerant | R134a充注及损失 | 对k属于{运行回路E、内部回收储存R、未用供应钢瓶U}逐区室计算带符号平衡差B_k = S0_k + X_in_k - X_out_k + sum(T_j_k) - sum(T_k_j) - S1_k；同一时段边界，单位kg。E到R回收是回路负转移及储存正转移，R到E复充反向记录，不是新采购。X_in按实际接收区室计外部初充/补充、外来回收供应及预充各一次；X_out含实测外送再用、销毁及逐项具名其他外出。仅跨全部纳入区室求和且同一期双方匹配时，内部转移抵消：B_total = sum(S0) + sum(X_in) - sum(X_out) - sum(S1)。实测泄漏L_k单列，未解闭合差 = B_k - L_k，不自动成为核实泄漏或负排放。库存增加保留于S1。先保留物理平衡，再另归属供应/资产负荷；独立供应量排除完整资产已计预充。 | cp_refrigerant; cp_emissions_propagation; cp_emissions_cultivation; cp_emissions_harvesting; cp_emissions_conditioning; cp_emissions_release | 分列供应数量、充注平衡及泄漏结果 |  |
| calc_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | 逐供应批次及路线核对未用期初 kg + 外购收货 + 可追溯调入 = 未用期末 kg + 首次充入量 + 退回及其他有据去向 + 调出 + 已确认使用前损失。各项事件互斥，配对内部转移抵消。混合回收库中也须追溯外购再生批次。无法解释的残差不作损失。库存负荷跨期结转。已确认损失即使当期没有充装，也须计入一次上游制造或再生负荷，扣除供应商或资产已含部分。损失不并入实际初充或补充 kg。调试损失与对应初充采用相同寿命服务基准，日常损失按有因果依据的全部用户份额归属，含闲置及失败作业责任。逐路线汇总各事件未内含损失 kg 乘相应受益份额，份额非负，跨全部受益者和期间合计为一。仅归一化一次。保留完整物理量。仅有证据的实际大气排放在原排放账中计一次，同一损失不得重复排放。内部回收不新增供应负荷。来源或归属不明时保留未解决状态。 | cp_r134a_handling; cp_refrigerant | 每参考流按路线归属的使用前供应损失 kg |  |
| calc_initial_charge_burden | 资产未含初充R134a供应制造/再生 | I0为完整资产供应边界未含制造/再生的实际初充物理供应kg。s_asset = 生产期设备服务 / 有据设备寿命服务，再乘该设备同一合理产品份额；服务分子已仅含目标产品时不再重复乘份额。每参考kg初充供应等效负荷量 = I0 × s_asset / 生产期净放行产品kg。该量关联实际匹配的合成供应或再生供应上游清单；这是制造/再生负荷视图，不是新物理质量或泄漏。资产供应已含初充制造/再生时，重复独立初充负荷为零，但完整物理I0仍计一次。各生产期保留初充上游负荷向量及累计归属/结转，不每期重复初充制造，也不在报废时丢掉余留负荷。寿命、分母、供应是否已含或负荷结转未知则待解，不编默认寿命或让负荷消失。经常性外来补充/维护依实际生产期服务消耗及库存另计。回路/储存物理kg及实测排放不变，仅用calc_refrigerant做质量闭合。 | cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_refrigerant; cp_release | 初充供应负荷量及明确余留负荷结转 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | 批次及引用身份 | 养殖来源及实际不适于人类食用状态独立于去向证明。UUID绑定前核实际化学、状态、路线、介质和官方双语名；属性身份不核实流身份。 | cp_release |
| dq_campaign | 代表性 | 覆盖季节、失败、闲耗和完整周期；实验室/历史案例值不是类别基准或范围。 | cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_release |
| dq_complete | 全部交换 | 逐条件行核实际配方、BOM、表计和处置账；缺失交换逐项新增。披露实测、估计、不可得数量及不确定性。 | cp_exchange_propagation; cp_exchange_cultivation; cp_exchange_harvesting; cp_exchange_conditioning; cp_exchange_release; cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release; cp_residual_propagation; cp_residual_cultivation; cp_residual_harvesting; cp_residual_conditioning; cp_residual_release |
| dq_comparison | 比较 | 须物种、营养路线、功能/质量、状态、水分/固体、边界、分配、时间和地域兼容；干固体作附加信息，不暗换参考。 | cp_release |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_reference | 参考产品 | 须全部限定、首次放行质量、状态、水分协议、干固体及reference_product关联；拒绝湿干分母替换。未核产品UUID不能自动匹配。 拒绝任意扣除留存载水、买方规格缺失、供应计量口径不匹配及重复放行。 |  |
| v_coverage | 清单 | 查实际路线、原子配方、资产、运输、损失、库存及最终废物处理完整性。缺必需测量或漏路线为不完整，不能通过。 要求水组分闭合并核对含历期的寿命处理负担归属。按 cp_assets_propagation; cp_assets_cultivation; cp_assets_harvesting; cp_assets_conditioning; cp_assets_release 逐阶段核对资产台账，含共用制冷及外包作业。范围证据缺失或服务重复不得判定完整。 |  |
| v_utility_supply | nursery_water; culture_water; wash_water; dry_heat | 检查源端和用户端平衡、覆盖互斥及仅一次归一化。拒绝无依据的等量假设或重复交付负荷。 |  |
| v_handling_supply | r134a_synthetic_handling; r134a_reclaimed_handling | 损失批次与已充、未用、退回、外供库存核对。损失上游负荷遗漏、供应或排放重复、无据库存差额推定排放均不通过。 |  |
| v_stage_trace | all inventory rows | 转移未配对、汇总量重复包含来源事件或阶段份额超过共用库存或资产总负荷均不通过。分配须在全部用户间闭合。 |  |
| v_carbon | 碳 | 查来源/介质平衡，并排除无据负采购、固碳、营养、废物或替代信用。养殖摄取本身不证明净移除。 | ghg-product-2011 |
| v_reporting | 证据 | 报告已查/跳过项、来源局限、不确定性和未解决身份/范围。技术一致性与科学、翻译、方法及监管批准分开。 |  |
| v_initial_refrigerant_burden | 初充供应、设备服务及泄漏 | 核对同设备批次、资产供应已含边界、初充物理kg、匹配生产期/寿命服务基准及产品份额、上游供应/再生清单、累计负荷结转及不重复资产已含初充。未按所需服务归属而将完整初充制造全计安装期，须拒绝。经常性外来供应/维护另核，核外来再生补漏及初充身份限制，不把场内复充作新购。物理初充/库存及实测泄漏不得按制造分配缩小；寿命/供应边界未知使负荷归属不完整。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 兼容材料/饲料/肥料/能源研究的非食用生物质供应 |
| allowed_use | 仅声明兼容物种、路线、状态、固体、质量及边界 |
| excluded_use | 食品/饲料认证；通用藻混合；提取物/成品燃料；移除认证；不可比鲜干排序 |
| required_metadata | 全部限定；场址时间；投入身份；上游边界；库存；分配；固体；残余去向 |
| required_quality_disclosure | 实测/估计/缺失覆盖；空UUID；无类别范围；不确定排放/碳源及缺失链 |
| update_trigger | 物种、营养路线、配方、资产、状态水分、非食用判定、供应方、碳源、排放、分配或处理变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| fao-seaweed-2003 | official_guidance | McHugh, A guide to the seaweed industry, FAO Fisheries Technical Paper 441 (2003), ch.1, especially 1.5; https://www.fao.org/4/y4765e/y4765e04.htm | 条件养殖/育苗分解；仅历史语境，无当前经济/产量默认 |
| fao-other-uses-2003 | official_guidance | McHugh (2003), ch.9, especially 9.2–9.3; https://www.fao.org/4/y4765e/y4765e0c.htm | 非食用用途及养殖饲料先例；整藻干磨与提取物区别；不证明实际批次不适食 |
| doe-algal-production | official_guidance | US DOE, Algal Production, updated 2026-05-25; https://www.energy.gov/cmei/fuels/algal-production | 开放池、附着及光反应器资源操作覆盖，无通用配方 |
| doe-algal-logistics | official_guidance | US DOE, Algal Logistics, updated 2026-06-02; https://www.energy.gov/cmei/fuels/algal-logistics | 收获脱水浓缩及内部水循环；转化在生物质交付边界之外 |
| osu-algal-biomass-2015 | extension_guidance | Dunford, Algal Biomass Production, OSU FAPC-191 (2015); https://extension.okstate.edu/fact-sheets/algal-biomass-production | 条件营养型、藻株、营养盐、搅拌曝气光照及卫生操作；不采数字培养条件或碳因子 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), ch.6–9 and 11; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 参考一致性、分配及碳/避免排放分开披露；仅温室气体标准，不是完整多影响方法 |

网页检索日期2026-12-09。不采用文献数字清单、培养配方、范围、燃料因子或移除因子。
