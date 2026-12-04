---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metal-treatment-and-coating-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 已制成钢件的批次热浸镀锌委托服务

## 1. 范围与适用性

本规则适用于在车间内单独收费的批次热浸镀锌订单。对象限于一个声明类别的、新制成且未涂镀的普通碳钢件。钢件自接收入场至返还均归客户所有。加工方在镀锌场址将经首次书面确认合格的镀锌件交还客户或其授权提货方时，交付锌层防腐服务。有实质性异议而尚未结案的检验不构成验收。SIGNUM 和 ERLEN 的条款记载了客户供件、收费及验收。BHEL 公布的招标文件从买方角度说明了镀锌订单下客户保有产权的物件如何发放、收回和核销。应根据实际订单核实这些关系。[erlen-galvanizing-terms; signum-galvanizing-terms; bhel-galvanizing-2020]

CPC 3.0 第 481 页列出金属处理和涂镀服务，并指向第 473 页第 88 部门说明。该说明要求投入物及加工产出归其他单位所有，并以加工费计量服务价值。ISIC 第 4 次修订版第 2592 类独立印证了金属表面处理所属的活动类别。本路线范围窄于 CPC 子类。排除炼钢、制件、通用机加工、带钢或线材连续涂镀、其他涂镀路线、单独委托的除层或其他处理、现场涂镀、安装及加工方销售自有镀件。[unsd-cpc3-2025; unsd-isic4-2592; jrc-ferrous-bref-2022]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metal-treatment-and-coating-services |
| classification_refs | CPC 3.0 金属处理和涂镀服务，范围较窄。接受决定见清单与规范映射。 |
| covered_products | 对一个声明类别的新制成、未涂镀普通碳钢件开展有偿批次热浸镀锌，钢件始终归客户所有，边界止于首次合格返还。 |
| excluded_products | 炼钢、制件或机加工、连续涂镀、其他涂镀方法、独立预处理或除层、现场涂镀、安装和加工方自有镀件。 |
| representative_product | 对订单指定的一类新制普通碳钢支架开展批次热浸镀锌服务。 |
| production_route | 场内接收与保管、配套表面准备及批次镀锌负荷、检验及首次合格返还。 |
| market_state | 单独收费并已完成的涂镀服务，镀锌件已书面验收并在镀锌场址返还客户。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成订单约定的批次热浸镀锌服务，至客户所有的已制钢件首次合格返还。 |
| How much | 对首次验收的 1 kg 镀锌件提供服务。净质量含附着镀层，扣除包装、夹具和其他皮重。 |
| How well | 符合声明的订单及其版本中关于类别、镀层和验收的要求。保留引用的适用标准或约定准则、检验批、抽样覆盖、规定的厚度或覆盖情况等实测结果、处置结果和签署的验收记录。[gaa-performance; signum-galvanizing-terms] |
| How long or cycle | 从场址接收至首次合格返还的同一订单及交付批组，包含边界内可归属的加工尝试和返工。 |
| reference_flow_link | galvanizing_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 首次验收合格钢件的批次热浸镀锌委托服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址和产线; 期间与批组标识; 零件类别与普通碳钢牌号或记录的材质标识; 新制且未涂镀状态; 委托批次涂镀及可区分收费依据; 客户所有权与交接; 验收规格与检验记录; 对应的接收与首次合格返还; 进件与镀后净质量及各自状态; 实测皮重; 拒收与返工处置; 库存与在制品; 公用工程及排放记录覆盖 |

服务输出以实际交接的镀锌件净质量作为实物计量依据。镀锌件作为客户财产单独追踪。适配该服务的原生产品流尚未确认。

## 4. 计量与单位规则

| rule_id | 适用于 | 必需属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_mass | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 采用首次合格返还时经校准衡器称得的沥干、表面无可见水分的镀锌件净质量。记录实测状态，扣除实际包装、夹具及其他皮重。部分验收时，单独记录已实物分隔的合格子批。 |
| measured_states | 对应的钢基材与镀锌件 | 质量 | kg | 对标识相同的件或实物分隔子批分别称量未涂镀进件与镀后返还件。保留实际接收和返还状态、已观察到的表面污染、衡器标识、毛重与皮重及非镀层质量变化。毛重差值或不可比差值列为未解决。 |
| commercial_basis | 服务结算 | 声明的计费基准与实测净质量 | 参考流用 kg | 按原始基准保留报价、计费、发料账与称量值。ASI 记载镀后称重和协商按件计价。Hereford 说明镀前报价及按镀后重量结算。BHEL 以发料账面重量为计费依据。上述情形的服务分母均采用实测验收净质量。[asi-galv-cost-2018; hereford-galv-cost; bhel-galvanizing-2020] |
| cohort_basis | 全部清单流 | 各流声明的属性 | 各流声明的单位 | 对同一声明订单、零件类别、产线和场址内符合要求且首次验收的镀件净质量去重求和，得到正值 Q。各批组归属量仅以 Q 归一化一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 场址按有偿订单接收新制成、未涂镀的普通碳钢件，所有权、交接、零件类别、净质量和初始状态可追溯。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | 范围窄于金属处理和涂镀服务，限于声明的车间委托批次镀锌及合格返还。 |
| recursive_input_rule | 进场已制成钢件属于业主上游材料。内部在制品、可归属返工和场内循环在本服务内结转其数量与负荷。单独购买的服务只有在声明边界内且有独立凭证时才作为明确投入。 |
| upstream_dataset_requirement | 在关联产品模型中将业主有据可查的钢材及制件负荷、相关损耗和进场运输计入一次，并纳入实际供应的公用工程、耗材和外部处理负荷。 |
| disclosure | 说明实物与合同边界、纳入的产线和辅助活动、抽样与归属覆盖、期初和期末在制品、业主材料关联及残余物流向。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_route | batch_galvanizing | 纳入可归属的场内搬运、配套表面准备、涂镀、检验、返还前周转、能源、用水、耗材、污染控制和场内处理。即使示例流卡未列出，也应逐一按物质或商品记录现场计量的实际交换。 | jrc-ferrous-bref-2022 |
| b_title | 客户财产与服务 | 根据实际订单核实客户持续拥有产权、实物交接及可独立辨认的服务费。关联返还镀锌件与独立交付的服务，无需再分配一笔钢件销售。 | unsd-cpc3-2025; bhel-galvanizing-2020; signum-galvanizing-terms; erlen-galvanizing-terms |
| b_gate | galvanizing_service | 自场址接收入场开始，对每件或每个合格子批在首次合格返还时终止。关联检验放行、验收和返还交接凭证。纳入合格前可归属的失败加工以及已结案合格订单中有据可查的最终拒收处置。后续仓储、运输、现场施工、保修及使用均在边界外。未结在制品及负荷结转至有据可查的最终处置。 | signum-galvanizing-terms; gaa-performance |
| b_outlets | 场址排放与残余物 | 区分场内循环、捕集物质、外运废物及实际向环境排放。场外废物处理位于场址边界之外，在更广泛的清单中关联已核实的处理路线。只有对应路径和期间均有凭证时，才记录无场内排放。 | jrc-ferrous-bref-2022 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| batch_galvanizing | 批次委托镀锌与合格返还 | required | 声明的车间产线及匹配订单批组，分别具备交接、涂镀、辅助活动、检验、放行及残余物流向凭证。 | foreground | galvanizing_service |

### 过程：批次委托镀锌与合格返还（`batch_galvanizing`）

#### 输入

##### 产品流

###### 未涂镀的已制普通碳钢件（`steel_in`）

采用归属已结批组且可追溯的客户物料净量。分别核对发料、未用退回、未验收退回、损耗及库存。

- 选定流：未涂镀的已制普通碳钢件
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：bhel-galvanizing-2020

###### 电网电力（`grid_power`）

采用产线和归属辅助活动实测的外购电量。核对专用和共用计量，避免重叠。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 场址供应的天然气（`natural_gas`）

外供天然气实际归属本批组时，按配对的气量、参比状态及实报热值核算净供量。纳入有证据的门内未燃损失，扣除退回、外转及未用库存。另行核实实际燃烧。

- 选定流：场址供应的天然气
- 流属性/单位：能量 / MJ
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 外供自来水（`supplied_water`）

记录管网实测取水量并分配共用用量。循环量与外部补水分开，其他实际水源单列。

- 选定流：外供自来水
- 流属性/单位：体积 / m3
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 锌金属锭（`zinc_metal`）

核对外购锌锭供应、发料、库存与锌浴存量变动。外部再生金属及内部回用另行追踪。

- 选定流：锌金属锭
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 盐酸水溶液（`hydrochloric_acid`）

如有采购和消耗记录，单独追踪到货状态的质量及凭证所示计量基准。

- 选定流：盐酸水溶液
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 氯化锌（`zinc_chloride`）

仅在采购与发料记录可单独识别时记录氯化锌发料量。外购混合制剂须另行明确身份与基准。

- 选定流：氯化锌
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 氯化铵（`ammonium_chloride`）

仅在采购与发料记录可单独识别时记录氯化铵发料量，避免与所购制剂重复。

- 选定流：氯化铵
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 木托盘（`wood_pallet`）

纳入至返还门点应归属的实供木托盘。按发放和实际复用分别记录移交托盘与周转托盘，参考量扣除托盘皮重。

- 选定流：木托盘
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ilcd-2010

#### 输出

##### 产品流

###### 首次验收合格钢件的批次热浸镀锌委托服务（`galvanizing_service`）

仅计入已通过检验并首次合格返还的镀件正净质量，实物交接独立列行。

- 选定流：首次验收合格钢件的批次热浸镀锌委托服务
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：signum-galvanizing-terms; gaa-performance

###### 验收合格的热浸镀锌碳钢件（`coated_return`）

在交接台账记录同一合格质量 Q，包含附着镀层。交接记录门点上的客户财产。

- 选定流：验收合格的热浸镀锌碳钢件
- 流属性/单位：质量 / kg
- 数量规则：Q / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：bhel-galvanizing-2020; signum-galvanizing-terms

###### 未使用且未涂镀的已制普通碳钢件（`uncoated_return`）

按客户财产记录未使用的实际退回量，单独保留未涂镀状态。

- 选定流：未使用且未涂镀的已制普通碳钢件
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：bhel-galvanizing-2020

###### 退回业主的拒收镀锌碳钢件（`coated_reject_return`）

对作为客户财产退回的拒收件使用实测返还净量和产权记录，不纳入合格返还量。

- 选定流：退回业主的拒收镀锌碳钢件
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：signum-galvanizing-terms; bhel-galvanizing-2020

##### 废物流

###### 报废镀锌碳钢件（`coated_steel_scrap`）

采用实测废品量并保留表面状态、业主授权和流向凭证。如有未镀废钢则单列。

- 选定流：报废镀锌碳钢件
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 批次热浸镀锌底渣（`zinc_dross`）

追踪外运分收底渣的净量及核实的流向。有凭证的回收产品需单独核实身份及建模决定。

- 选定流：批次热浸镀锌底渣
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 批次热浸镀锌撇出的锌灰（`zinc_ash`）

将实测外运锌灰与底渣和场内回库分开记录。

- 选定流：批次热浸镀锌撇出的锌灰
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 废盐酸酸洗液（`spent_acid`）

送场外处理或回收时，记录实测废液净量、必要的组成实测值、运输及接收方。

- 选定流：废盐酸酸洗液
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 捕集的含锌过滤粉尘（`filter_dust`）

追踪场内治理设施捕集粉尘的实测移出量和凭证流向。捕集量与环境排放量分别登记。

- 选定流：捕集的含锌过滤粉尘
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 镀锌废水处理污泥（`water_sludge`）

报告污泥净质量、实测状态和去向。金属核算另用组成数据。

- 选定流：镀锌废水处理污泥
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 送外部处理的镀锌废水（`effluent_transfer`）

记录外送处理实测体积并关联接收处理凭证。经排水系统转移与直接环境排放分别核算。

- 选定流：送外部处理的镀锌废水
- 流属性/单位：体积 / m3
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

##### 基本流

###### 排入空气的化石源二氧化碳（`fossil_co2_air`）

场内化石燃料燃烧采用相符的排放实测，或使用实际燃烧量及相容热值与因子计算。上游供应排放不计入本直接流。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 排入空气的实际加热装置燃烧化石源甲烷（`heater_fossil_methane_air`）

按实际燃烧活动采用匹配源实测或兼容因子。独立核实的未燃气体损失按实际出口及组成追踪。

- 选定流：排入空气的实际加热装置燃烧化石源甲烷
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属排放质量除以匹配批组的正值 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### 排入空气的实际加热装置燃烧氧化亚氮（`heater_nitrous_oxide_air`）

仅对有证据的门内实际燃烧装置采用匹配物种实测或适用因子计入。

- 选定流：排入空气的实际加热装置燃烧氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属排放质量除以匹配批组的正值 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### 排入空气的实际加热装置燃烧一氧化碳（`heater_carbon_monoxide_air`）

实际加热燃烧装置有实质性一氧化碳排放证据时，采用匹配的控制后数据或兼容因子。

- 选定流：排入空气的实际加热装置燃烧一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属排放质量除以匹配批组的正值 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement

###### 以二氧化氮计排入空气的加热装置氮氧化物（`heater_nitrogen_oxides_air`）

记录有实际燃烧装置及出口证据的实质性氮氧化物合计，以已核实的二氧化氮当量报告。区分单独识别的物种，防止重叠。

- 选定流：以二氧化氮计排入空气的加热装置氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属排放质量除以匹配批组的正值 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-ap42-natural-gas-combustion-supplement

###### 排入空气的氯化氢（`hcl_air`）

记录相关监测排口有现场凭证的环境排放，明确评估未计量的无组织排放覆盖。

- 选定流：排入空气的氯化氢
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 排入空气的总颗粒物（`dust_air`）

采用场址监测中有明确排口且按总颗粒物报告的数据。保留监测方法。必要时单列实测粒级，明确各自的流身份并核查重叠。

- 选定流：排入空气的总颗粒物
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

###### 镀锌锅排入空气的颗粒物中锌，以锌元素计（`kettle_zinc_particulate_air`）

使用已证实排放的镀锌锅或助镀颗粒物中的实际控制后锌量。以锌的元素质量报告，另行核实任何具名化合物的身份及质量基准。

- 选定流：镀锌锅排入空气的颗粒物中锌，以锌元素计
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属排放质量除以匹配批组的正值 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-hot-dip-galvanizing-study

###### 排入空气的助镀颗粒物中氯化铵（`flux_ammonium_chloride_air`）

仅当实际助镀或精整事件和终端排放证据证明氯化铵为实测或已核实的颗粒化合物时采用。气相物种单独追踪。

- 选定流：排入空气的助镀颗粒物中氯化铵
- 流属性/单位：质量 / kg
- 数量规则：经核实的可归属排放质量除以匹配批组的正值 Q。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：epa-hot-dip-galvanizing-study

###### 排入受纳水体的锌（`zinc_water`）

有凭证的直接排放采用与排水量相匹配的锌实测组分；间接转移时，该负荷用于废水表征，进入受纳水体的排放在处理环节计入一次。

- 选定流：排入受纳水体的锌
- 流属性/单位：质量 / kg
- 数量规则：可归属的批组实测量或推导量 / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：jrc-ferrous-bref-2022

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | batch_galvanizing | 优先进行过程细分，使用专用仪表及物料和工单记录。将可辨认的准备、待机、失败加工和返工归属至导致这些活动的工单。未结物料与其归属负荷转入最终处置。对有合格交付的已结工单，将可归属的最终失败负荷纳入该工单。完全失败的订单服务输出为零，应单独披露并明确研究处理方法。 | jrc-ilcd-2010 |
| a_shared | 共用公用工程、储存和治理设施 | 在相同时间窗和计量或库存边界内，核对涉及的所有工单与产线的共用资源。采用与负荷相关且有凭证的物理驱动因子，例如实测运行时间乘以设备实测负荷，或有记录的供热需求。仅当证据表明加工质量能解释各受益类别和状态的共用负荷时，才以质量为驱动因子。分配待机负荷，核对份额合计并披露未归属量与敏感性。 | jrc-ilcd-2010; jrc-ferrous-bref-2022 |
| a_custody | 客户物料 | 进场基材、返还制件及经授权的损耗分别记入实物交接或去向台账。可追踪外购锌、耗材及加工负荷至服务。在关联产品模型中对业主上游制造及其可归属损耗计入一次。服务费和钢件价值不用作环境负荷分配依据。 | unsd-cpc3-2025; bhel-galvanizing-2020; jrc-ilcd-2010 |
| a_recovery | 含锌残余物与废钢 | 以闭路方式追踪场内回用、库存变动及实际归属负荷。跨越场址门点的物料应记录数量、必要的组成、所有方、接收方和最终已知处理。对有独立用途的产出，须有质量、去向和用途证据，按研究方法审查细分或合理分配后处理多功能性。单凭回收凭证不授予替代或避免处置信用。 | jrc-ilcd-2010; jrc-ferrous-bref-2022 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

以下为独立的场址记录要求。即使原生流身份尚未解决，也应保存原始记录及可复现的关联。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | batch_galvanizing | 工单、所有权与基材对账 | 收费工单及交接台账 | 工单、可验收零件类别及材质标识、供应方和所有方、批次及追溯标识、发料净重与状态、实测毛重与皮重、库存变动、计价基准、拒收及返还标识、在制品及结转负荷 | 依据工单和件或分隔子批关联签署条款、业主发料及场址收料、检验和返还记录 | kg，件数用于核对 | 每次接收、发料、处置或期末 | 接收到返还或其他有凭证的最终处置，含期初结转 | 场内接收、保管和返还 | 按标识和状态核对去重后的交接数量。分别保留开票量及实测收料和返还质量 | 签署条款、交接凭证、衡器校准、物料台账和处置记录 |
| cp_acceptance | batch_galvanizing | 检验、异议处理和首次合格返还 | 检验结果、称量及返还记录 | 件或子批标识、牌号和类别、毛重与实测皮重、衡器、镀后称量状态、镀层规格和版本、规定检验结果、抽样覆盖、失败加工、异议及最终接受时间和签署返还凭证 | 将镀件称量及检验结果与签署的验收和返还凭证匹配。部分合格时，对实物分隔的合格件称量 | kg，件数用于核对，检验项目单位 | 每次合格返还及关联复验 | 声明的结案窗口及归属于该批组的较早加工尝试 | 镀锌场址的检验及出场交接门点 | 每个合格标识的首次验收镀件净质量只计一次，并保留待定、拒收和未镀退回记录 | 校准记录、签署的验收与返还凭证、可追溯检验记录和不确定性 |
| cp_heater_flux | batch_galvanizing | 实际燃烧及助镀烟气 | 支路表计、装置和作业记录、终端排放采样 | 装置及出口、气质、参比状态和热值、净供量、实际燃烧状态和时段、未燃路径和去向、负荷及控制、干法或湿法助镀及实际配方、浸镀和精整事件、颗粒或气相物种、边界和控制、排气或逸散量、兼容采样基准 | 分开核对实际有燃料的镀锅、干燥和辅助装置与酸洗、助镀、浸镀及精整排口。把活动燃烧、使用物料和控制监测与相应工单和时段配对。 | kg、参比状态 m3、MJ 和 kg 污染物 | 每个运行或实际控制/排放情形和有关时段 | 同批组，含可归属的启停、异常和返工 | 门内加热装置、酸洗、助镀与镀锌锅及实际终端出口 | 按装置及排放物种核对供量、实耗、不燃去向和无重叠排放 | 计量与气质、作业和配方、实际控制、出口及其覆盖记录 |
| cp_utilities | batch_galvanizing | 能源、水和共用辅助设施 | 公用工程、燃料和时间台账 | 公用工程类别、仪表位置和起止读数、时间、区间损失和嵌套仪表、实测负荷、时长、关联工单、气体状态和热值、水源、循环及存量 | 将产线、场址和支路计量与覆盖工作量同步。核对仪表层级、代表性和同时间基准的物理驱动因子 | kWh、MJ、m3、h、kW | 每个计量时段、工单和账期 | 批组运行、待机及可归属的失败加工与返工，含结转 | 声明产线及门点内的共用设施 | 优先直接归属。将共用计量值分至全部相关用户并与原始总量核对，保留未归属差额 | 计量图与校准凭证、账单、气体基准、运行台账和物理驱动因子测量 |
| cp_materials | batch_galvanizing | 耗材、镀层与锌库存 | 入库、发料、期末库存与物料证据 | 耗材身份、供应方和批号、到货状态质量及基准、相关工单、期初及期末库存与锌浴估计、金属锌加入量、内部回库、可获得的镀层和残余物锌质量分数以及非镀层质量变化 | 核对交付、库存和发料。有证据时使用已验证的组成数据及配对质量。区分核算记录与内部循环 | kg、kg/kg | 每次到货、发料、关联生产批次和库存结账 | 覆盖同一服务及共用用户的存量变动和消耗时段 | 耗材仓、镀锌线、可辨认的场内循环和留存残余物 | 按物料计算归属的外部净用量和匹配的存量变化。单列内部回库，避免重复 | 供应和库存记录、称量凭证、组成分析及库存估计不确定性 |
| cp_outlets | batch_galvanizing | 残余物、外部处理与直接排放 | 称量联单与大气或水监测记录 | 物流身份和实物状态、期初及期末留存量、毛重和皮重、接收方和路线、排放源或排口、区室、监测时长和流量、匹配浓度、参比状态及检出限、适用的燃料数据 | 将实际转移关联至联单和接收凭证。将场址监测或有依据的估算匹配至排放源和期间。分别识别捕集、直接、间接、未监测及有据未发生的路径 | kg、m3、按记录用 mg/m3 或 mg/L、h | 每次转移及监测时段或报告期 | 有证据支持归属基准的完整匹配批组 | 声明的治理设施、排气筒或无组织源、排水交接点和实际排放边界 | 按物流及区室对归属的净转移和排放质量分别求和一次。区分捕集残余物和排放 | 称量凭证、排口及接收方记录、监测与实验室证据和期间关联 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | galvanizing_service | 对每个唯一的合格返还，以镀件实测毛重扣除实测皮重。对相匹配的已结批组的首次验收净重求和，得到大于零的 Q。失败、待定、重复或未镀退回均不产生服务输出。 | cp_custody; cp_acceptance | 正值 Q，以 kg 表示首次验收镀件净质量，并保留对应标识 | signum-galvanizing-terms; bhel-galvanizing-2020; gaa-performance |
| c_substrate | 基材交接与镀层增量 | 在台账中核对去重的进场件、期初在制品及其验收、暂存、返还和报废状态。仅比较标识相同且计量状态可比的进出净量。差值作为物件净质量变化。沉积锌通过验证的组成数据或通过经验证的物料平衡单独定量，计及基材及附着污染物损失、残留水分、其他质量变化和不确定性。 | cp_custody; cp_acceptance; cp_materials; cp_outlets | 按件交接核销、匹配实测质量、有证据支持的沉积锌量和未解释差值 | bhel-galvanizing-2020; jrc-ferrous-bref-2022 |
| c_zinc | 锌平衡 | 在共同场址边界和期间内，比较外部含锌投入和期初锌存量与合格件、拒收件及其他返还件中的锌，以及外运残余物中的锌、直接排放和期末存量。使用可追溯的组成及基准将各流总质量折算为锌质量。场内回收按内部移动处理。报告未解决项和平衡差额，无需强行闭合。 | cp_custody; cp_acceptance; cp_materials; cp_outlets | 分区室和物流的锌平衡、不确定性及缺口 | jrc-ferrous-bref-2022 |
| c_share | 可归属的公用工程、物料和流出 | 在每个相容时段，将去重的共用总量乘以目标批组在全部用户中的有据驱动因子份额，再加上直接追踪量。以实测或核对后的源总量核销所有份额、待机和未归属量。 | cp_custody; cp_utilities; cp_materials; cp_outlets | 逐流归属量及闭合检查 | jrc-ilcd-2010 |
| c_heater_firing | 实际有燃料的门内镀锅、干燥和其他相关装置 | 分开核对外供燃料净量、实耗燃料和不燃去向。仅当有实际燃烧状态及时段证据，并核清表计下游旁通、吹扫、回收和退回等未燃气路径时，才用燃烧器计量代表实耗。采用相符的净排放实测，或将实耗燃料乘以与实际气质、设备、工况、控制及单位相符的物种因子。燃烧实际供料与购热上游分别计一次。未燃气按实际去向和物种报告。 | cp_heater_flux; cp_utilities; c_share | 设备实耗燃气和按实际排放源归属的污染物量 | epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006 |
| c_flux_species | 实际助镀、浸镀与精整烟气 | 按真实干法或湿法助镀、实际浸镀和精整条件记录，并匹配有组织及逸散终端出口和控制。优先采用同物种、排口及时段的排放质量，或匹配浓度乘以排气体积并换算。没有独立的化学分析时，氯化物合计、总颗粒物、含锌捕集尘及助镀剂配方仅作为证据，不能代替化合物排放量。若适用，按验证的锌元素及已识别化合物口径核对其成分和总颗粒物的同源覆盖，防止重复记入。同批次镀锅烟气独立于炉燃烧排放及酸洗氯化氢记录，采用共用监测时按覆盖范围计一次。 | cp_heater_flux; cp_outlets; c_zinc | 按实际物种、相态及出口归属的烟气质量 | epa-hot-dip-galvanizing-study; jrc-ferrous-bref-2022 |
| c_release | 直接环境排放 | 在各监测物质的匹配时段用浓度乘以实测排放体积，采用相容单位。缺少直接实测总质量时，采用有代表性的监测覆盖或有记录的场址推导。使用燃料因子时，保留因子边界、热值口径和单位换算。说明独立评估的无组织排放覆盖及检出限处理。 | cp_utilities; cp_outlets; c_heater_firing; c_flux_species | 分物质和区室的归属排放、覆盖及不确定性 | jrc-ferrous-bref-2022 |
| c_normalize | 所有清单流 | 各可归属流量仅除以用 kg 表示的 Q 一次，保留原始数值和单位。服务固定为 1 kg，返还交接量为 Q 除以 Q。纳入已结工单的拒收和返工负荷，未结在制负荷待处理后归属。 | cp_custody; cp_acceptance; cp_utilities; cp_materials; cp_outlets; cp_heater_flux; c_heater_firing; c_flux_species | 服务清单及可独立审计的实物交接链 | jrc-ilcd-2010 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_applicability | 工单、所有权及交接门点 | 证明可辨认的收费、客户保有产权、规定的零件类别、实际场址批次涂镀和符合合同的返还。 | 已签工单、交接对账、相关工单和检验、首次合格返还凭证 |
| dq_mass | 参考流和清单 | 要求正质量、实测皮重和同标识的配对状态。记录衡器量程和校准、关联覆盖、实际抽样及现场证据支持的不确定性。报告定量结果前查明重大差异。 | 称量凭证、工单标识、物料证据、检验报告和不确定性记录 |
| dq_closure | 批组、公用工程与锌 | 保留边界内的所有尝试及处置、期初和期末库存、计量期间对应关系、所有共用用户及待机覆盖。解释重大差异并披露未匹配项。 | 库存及在制品台账、公用工程对账、分配记录、物料平衡及不确定性 |
| dq_fate | 处理、回收和排放 | 废物和回收须有去向证据，排放须证实排放源和期间覆盖。区分实测、估算、低于检出限、有证据证明未发生及缺数据。重大缺口记录为未解决。 | 流向和处理回执、排放源图、现场监测、计算证据、方法和检出限 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_fit | 数据集适用性 | 核实已签收费约定和客户所有权、新制未涂镀件类别、明确的批次路线及场内首次合格返还。涂镀贡献无法与制件、现场施工或零件销售分开时，中止适用性审查。 | unsd-cpc3-2025; unsd-isic4-2592; bhel-galvanizing-2020; signum-galvanizing-terms |
| v_basis | galvanizing_service | 确认固定为 1 kg 的单一服务参考流，以正值且去重的首次验收镀件净质量 Q 归一化。要求合格件或实物分隔子批的称量及皮重凭证。发票量、毛重及估计锌增量换算值不得替代实测净量。 | asi-galv-cost-2018; hereford-galv-cost; bhel-galvanizing-2020 |
| v_reconcile | 归属与追溯 | 核查批组与各已分摊数据源期间具有相容边界。要求交接和共用总量对账并记录差异及不确定性。检查内部返还、在制品、直接排放及单独关联的上游负荷只计一次。 | jrc-ilcd-2010; jrc-ferrous-bref-2022 |
| v_fate | 排放与残余物证据 | 核查无佐证的配对称重差值未被作为沉积锌量，且残余物流向、组成及监测覆盖支持定量排放或回收处理。声称完整前审查所有重要缺口。 | jrc-ferrous-bref-2022 |
| v_identity | 原生数据复用和比较 | 构建关联原生数据集前，验证所需交换流身份及适配性。比较前须有零件类别、验收基准、批组范围、计量、分配及去向处理等效的证据。 | jrc-ilcd-2010 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 将合格的镀锌服务数据集用作业主镀件清单中的一个归属阶段，或用于研究同一服务。按需以各自凭证关联实际基材、运输、后续使用和寿命终止阶段。 |
| allowed_use | 有证据证明批次路线、零件类别、验收镀件净量参考基准、门点、场址与期间代表性及建模规则匹配的用途。 |
| excluded_use | 完整镀锌钢制件清单、钢制造、安装、镀层耐久性声明、其他处理路线及未经验证的跨类别比较。 |
| required_metadata | 全部参考限定信息及标识关联、采用的规则版本、记录及期间覆盖、细分和分配依据、排除范围、区室边界、上游关联及去向。 |
| required_quality_disclosure | 披露计量、平衡及监测覆盖缺口、身份、不确定性和待审事项。所引证据未给出目标匹配净镀件合格返还基准下的耗用量、沉积锌量、产率、排放或回收量数值区间。记录实际数值并保留外部对照的原始基准。 |
| update_trigger | 合同产权或验收、基材类别、路线或场址、分母或边界、公用工程供应、污染控制、归属或残余物去向发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 473、481 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的产权与收费边界、金属处理和涂镀子类以及相邻机加工分类的排除。 |
| unsd-isic4-2592 | official_guidance | [联合国统计司《ISIC 第 4 次修订版》第 2592 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2592) | 金属表面处理和机加工的独立活动分类依据。 |
| erlen-galvanizing-terms | handbook | [ERLEN 加工合同一般条款，第 4–7 节](https://www.erlen.cz/wp-content/uploads/2024/ERLEN_GTC_EN.pdf) | 服务商关于客户供件、费用和验收的条款。 |
| signum-galvanizing-terms | handbook | [SIGNUM 热浸镀锌条款，第 3–6 节](https://signumcz.com/wp-content/uploads/Terms_and_conditions_for_hot_dip_galvanizing.pdf) | 客户供料、服务价款、计费基准、书面交还及验收。 |
| bhel-galvanizing-2020 | handbook | [BHEL Ranipet 镀锌年度单价合同招标 650002E，2020–21 年，第 V 部分第 3 节](https://www.bhel.com/sites/default/files/arc-galvanizing-2020-21-1601471569.pdf) | 买方发料、回收、按账面重量收费及保留产权的凭证。 |
| asi-galv-cost-2018 | extension_guidance | [澳大利亚钢铁协会《热浸镀锌涂层成本因素》INGALSM3，2018 年](https://www.steel.org.au/resources/elibrary/resources/cost-factors-for-hot-dip-galvanised-coatings-ingal/) | 镀后称量与协商按件计价的背景。 |
| hereford-galv-cost | extension_guidance | [Hereford 和 Shropshire 镀锌商热浸镀锌计价问答](https://galvanizers.co.uk/faq/how-much-will-my-hot-dip-galvanizing-cost/) | 区分镀前报价与按镀后重量应用费率。 |
| gaa-performance | extension_guidance | [澳大利亚镀锌协会《性能声明》](https://gaa.com.au/statement-of-performance/) | 书面约定时按抽样检验并报告镀层实测厚度。 |
| jrc-ferrous-bref-2022 | official_guidance | [欧盟委员会联合研究中心《黑色金属加工行业最佳可行技术参考文件》，2022 年，第 6.2–6.3、9.10 节](https://publications.jrc.ec.europa.eu/repository/handle/JRC131649) | 批次加工路线、实测环境流类别、资源用量与排放覆盖、捕集、残余物和排水路径。 |
| epa-hot-dip-galvanizing-study | official_guidance | [美国 EPA《热浸镀锌工艺排放》1976 年](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=94001BY2.TXT)，第 1.2、1.3、3.2、4 和 5 节 | 助镀、浸镀及选择性氯化物精整的烟气和控制，化学物种和数量须按实际场址核实。 |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [美国 EPA AP-42 §1.4 天然气燃烧](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf)，§§1.4.2–1.4.4 及表 1.4-1、1.4-2 | 仅在实际燃料、装置、工况和控制相符时作为燃烧物种依据。 |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 指南第 2 卷第 2 章固定燃烧](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf)，§2.3.1 及公式 2.3 | 实际燃烧活动量和相符技术的温室气体因子。 |
| jrc-ilcd-2010 | official_guidance | [欧盟委员会联合研究中心《ILCD 手册：生命周期评价通用指南，详版》，2010 年，第 7.4 和 7.9 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | 清单系统记录、细分与物理分配、多功能性处理及证据质量。 |
