---
status: candidate
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-vessels-without-operator
language: zh-CN
sync_with: pcr.en-US.md
---

# 不配操作员的船舶租赁可用性

## 1. 范围与适用性

本跨供应商类别覆盖主要用于客货运输的、不配操作员的船艇、船舶及气垫船非融资租赁、出租及租用。保留客运、货运及混合功能，海洋及内河，有动力及无动力，以及气垫船分层；明确船体、运载能力、安全及技术适用性、推进及生活负荷配置。排除游艇、配操作员的水运服务及融资租赁。子类边界遵循UNSD上级7311及叶级73115，不取决于某品牌所有权。无动力租赁船舶采购拖带属于投入，不构成排除无动力船舶的理由。

完整研究将租赁可用性与分配的全生命周期物理负荷关联，包括实际承租方运行。船员雇佣不属于租赁分类，但不因此消除船舶使用造成的推进、生活及港口能源、维护和残留物。分开报告互不重叠的供给与运行部分，以便运输模型复用供给部分而不重复其自有运行。货物制造、乘客无关消费及独立造成的货物装卸活动不纳入；分配给船舶的生活、压载、卫生及港口职责仍纳入。JRC2022是海运综述，并非光船租赁PCR，也不能证明每种内河或气垫船技术；这些层须取得供应商及前景证据，并显式保留证据缺口。不规定寿命、质量、效率、排放因子、信用或经验范围。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-vessels-without-operator |
| classification_refs | CPC 3.0 73115；候选精确语义范围 |
| covered_products | 跨品牌客货船艇、船舶及气垫船的不配操作员租赁，海洋与内河，有动力与无动力 |
| excluded_products | 游艇（73240）；配操作员船舶（6602）；融资租赁（71152） |
| representative_product | 一艘已识别且技术适用、按合同提供可用性的船舶；单一型号不代表所有分层 |
| production_route | 资产供给、交付、实际使用、港口职责、维护改装、归还及退役 |
| market_state | 不提供操作员的非融资可用性合同 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一艘符合要求且不配操作员船舶的合同验收可用性 |
| How much | 1个服务Item(s)，定义为一个合格船舶责任位可用3600经过秒（一个船舶小时） |
| How well | 声明客货功能、容量、航行水域、适航及技术适用性和安装配置；仅比较等效层 |
| How long or cycle | 3600秒经过时间的验收可用性，不是发动机小时、公里或计费日 |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 不配操作员的船舶可用性租赁服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 客运/货运/混合功能; 海洋/内河/气垫船分层; 有动力/无动力及推进配置; 船舶身份和容量; 技术适用性; 合同、职责席位替代关联及可用性区间; 运行工况及负荷; 生命周期模式及资产阶段; 维护及处理归属; 供应商覆盖及未解决证据 |

Q是在同一分层及清单范围内验收独立船舶职责席位秒数之和除以3600。duty_slot_id标识承诺提供的一艘具有合格容量的船舶，而不是每条合同明细或替代船体。同一合同承诺同时独立交付两艘船舶时有两个席位。将每项已验收physical_vessel_id、substitute_of及备用分配关联到相应职责席位。同一席位的原船、替代船及备用船重叠覆盖先求并集，每一时刻最多计一艘交付船舶；维持的替代船贡献负荷，但不为该席位增加产出。求和前强制物理船舶排他分配：同一物理船舶不能履行不兼容的同时席位，也不能在保留为另一席位替代船时被计为独立供给。真正同时独立提供的船舶须有不同席位及未被其他职责占用的物理分配。按实际验收和分配记录解决矛盾承诺；履行情况未知时阻断受影响Q，不得假定两项承诺均已交付。同一职责席位的重复合同先求并集再求和；按UTC经过秒数将左闭右开[start,end)区间裁切到声明观测窗口，并明确本地时区偏移。实际闰日计入；不得假定每月30日或每年365日。已维持的合同可用性即使未使用也计入；交付前取消、失败、暂停或不可用区间不计入。其负荷及未签约闲置容量分别入账，不得消失。Q缺失、为零或非有限值时禁止归一化，不得报告零负荷。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| availability_time | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 使用cp_rental采集；Q=sum_s integral c_s(t)dt/3600，dt为经过秒数，并满足物理船舶排他分配；c_s(t)仅在独立职责席位s有合格验收覆盖时为1，否则为0。同席位替代及备用覆盖重叠只计一次。计数属性不能证明时间等价。 |
| native_units | 所有清单行 | 逐行原生量纲 | 各卡所述 | 记录原始单位、换算及供应商正参考量R。仅对匹配实测量使用kWh=3.6 MJ及吨=1000 kg。船舶小时、发动机小时、泊位小时、人公里及吨公里不可互换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别的原始船舶及支持资产、期初库存、已记负荷及当前阶段、合同及运行记录 |
| starting_condition_role | 采集锚点，不是上游截断 |
| product_classification_scope | UNSD73115整个船舶租赁类别，并以功能分层限定 |
| recursive_input_rule | 转租使用兼容且经核实的供应商清单一次；替换其中已包含的对应资本和运行，保留未覆盖职责 |
| upstream_dataset_requirement | 供应商产品清单须声明原始配置、正参考量R、技术地域时间、阶段、燃料燃烧及处理内容 |
| disclosure | 声明观测期、完整已结束寿命或前瞻全寿命模式、使用工况、来源覆盖、边界归属及剩余缺口 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_lifecycle | 所有过程 | 纳入船体、推进、电池及支持资产，原材料和制造、交付及调位、实际推进生活港口职责、维护改装及寿命终结。供应商整船向量替代其已包含部件，不得再加。纳入可归属的实际拖带及船员服务环境清单，不将工资作为物理投入。 | jrc-maritime-2022; ghg-product-2011 |
| sb_route | 所有分层 | 无动力船舶须证实无船上燃料，并计入实际拖带、卫生、港口和维护。保留内河、气垫船、帆船、电动及替代燃料配置。实际出现的电机、燃料电池、帆、复合材料船体、尿素、压载水处理、洗涤废水化学品、锌阳极、生活餐饮用品及危险物质须另建具体行；未列的实际投入或残留物属于缺口，不是零。 | un-cpc3-2025; jrc-maritime-2022 |
| sb_time | 所有过程 | 观测期账户将待发生的全寿命维护、更换及退役义务保留为另标情景或显式缺口，分配给负有责任的全寿命受益者。完整已结束寿命使用实际总量；前瞻模式使用有证据的假设及不确定性。不得将退役负荷全计入退役期Q。用实际或版本差额替换原情景，不得两者相加。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| asset | 船舶及支持资本 | required | 适用实际配置及明确不存在证据 | 互斥阶段归属 | 归属Q的原生期间或全寿命量 |
| operation | 实际船舶运行及港口负荷 | required | 适用实际配置及明确不存在证据 | 互斥阶段归属 | 归属Q的原生期间或全寿命量 |
| maintenance | 维护及改装 | required | 适用实际配置及明确不存在证据 | 互斥阶段归属 | 归属Q的原生期间或全寿命量 |
| retirement | 退役及实际处理 | required | 适用实际配置及明确不存在证据 | 互斥阶段归属 | 归属Q的原生期间或全寿命量 |
| rental | 合同租赁可用性 | required | 适用实际配置及明确不存在证据 | 互斥阶段归属 | 归属Q的原生期间或全寿命量 |

每个所列选定流均为独立候选，流UUID未解决。kg等量纲标签不声称Tiangong支持身份已核实。在声称完整前，为每个实际额外交换增建具体卡。每卡B均为原生可归属数量，不是环境向量。协议区分实际不存在与未知。

### 过程：船舶及支持资本（`asset`）

#### 输入

##### 产品流

###### 船体总成（不含单独建账的推进装置和电池） (`hull`)

必须执行的数量推导：capital_phase产生原始配置件数原生B；supplier_expansion给出I=(B/R)×V/Q一次。不得从V反推B或再次施加利用率或航次份额。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


原始配置船体及不重叠的永久装置；不同船体材料使用不同供应商配置。

- 选定流: 船体总成（不含单独建账的推进装置和电池）
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_asset`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`

###### 船用推进发动机 (`engine`)

必须执行的数量推导：capital_phase产生原始配置件数原生B；supplier_expansion给出I=(B/R)×V/Q一次。不得从V反推B或再次施加利用率或航次份额。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用内燃机层；辅助发动机及更换发动机须另建卡。

- 选定流: 船用推进发动机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_asset`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`

###### 磷酸铁锂动力电池组 (`battery`)

必须执行的数量推导：capital_phase产生原始配置件数原生B；supplier_expansion给出I=(B/R)×V/Q一次。不得从V反推B或再次施加利用率或航次份额。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用已安装的该化学体系和配置；其他电池、电机和燃料电池须另建具体卡。

- 选定流: 磷酸铁锂动力电池组
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_asset`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_battery)
  - 上限：max(H_battery)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 浮式泊位浮桥 (`berth`)

必须执行的数量推导：capital_phase产生原始配置件数原生B；supplier_expansion给出I=(B/R)×V/Q一次。不得从V反推B或再次施加利用率或航次份额。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用未包含在港口服务数据集中的支持泊位资本。

- 选定流: 浮式泊位浮桥
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_asset`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`

#### 输出

### 过程：实际船舶运行及港口负荷（`operation`）

#### 输入

##### 产品流

###### 交流电 (`electricity`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


计量岸电充电、生活负荷、港口或办公用电；按电压、供应商和过程归属拆分。

- 选定流: 交流电
- 流属性/单位: 原生数量 / kWh
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity)
  - 上限：max(H_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 船用柴油 (`mgo`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


柴油推进或发电机配置。

- 选定流: 船用柴油
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_mgo)
  - 上限：max(H_mgo)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 mgo
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 重质燃料油 (`hfo`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


重油配置，附实际硫含量及净化规格。

- 选定流: 重质燃料油
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfo)
  - 上限：max(H_hfo)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfo
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液化天然气 (`lng`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


液化天然气配置，核对蒸发气及甲烷逃逸。

- 选定流: 液化天然气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lng)
  - 上限：max(H_lng)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lng
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 甲醇 (`methanol`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


甲醇配置；分别保留化石和生物来源。

- 选定流: 甲醇
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_methanol)
  - 上限：max(H_methanol)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 methanol
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氢气 (`hydrogen`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


氢能配置；实际制氢及压缩来源。

- 选定流: 氢气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hydrogen)
  - 上限：max(H_hydrogen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hydrogen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水 (`water`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际饮用或清洗供水，不含已计入采购服务的水。

- 选定流: 自来水
- 流属性/单位: 原生数量 / m3
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 拖轮拖带服务 (`tow`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


被拖带无动力船舶或实际操纵辅助；供应商拖轮运行在此计一次。

- 选定流: 拖轮拖带服务
- 流属性/单位: 原生数量 / h
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tow)
  - 上限：max(H_tow)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 tow
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 船舶泊位服务 (`port`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；attribute_once产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际港口泊位采购，明确电力、资本和处理覆盖范围。

- 选定流: 船舶泊位服务
- 流属性/单位: 原生数量 / berth-h
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_port)
  - 上限：max(H_port)
  - 单位：berth-h
  - 基准：每参考流，按 qa_matched_records 独立核对 port
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 含油舱底废水 (`bilge`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际外运舱底废水，附含油量。

- 选定流: 含油舱底废水
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_bilge)
  - 上限：max(H_bilge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 bilge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 船舶生活污水 (`sewage`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际收集生活污水及转移去向。

- 选定流: 船舶生活污水
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sewage)
  - 上限：max(H_sewage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 sewage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 尾气洗涤器污泥 (`scrubber`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用已安装洗涤器配置；水排放须另建按化学物种区分的基本流卡。

- 选定流: 尾气洗涤器污泥
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_scrubber)
  - 上限：max(H_scrubber)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 scrubber
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 化石二氧化碳，排入空气 (`co2_fossil`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际氧化成二氧化碳的化石碳；不得重复计量尾气。

- 选定流: 化石二氧化碳，排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2_fossil)
  - 上限：max(H_co2_fossil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2_fossil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 生物源二氧化碳，排入空气 (`co2_bio`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用有证据的生物燃料碳氧化成二氧化碳，单独报告。

- 选定流: 生物源二氧化碳，排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2_bio)
  - 上限：max(H_co2_bio)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2_bio
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 甲烷，排入空气 (`ch4`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


按来源记录燃烧逃逸、蒸发气释放或实测泄漏。

- 选定流: 甲烷，排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ch4)
  - 上限：max(H_ch4)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ch4
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氮氧化物（以二氧化氮计），排入空气 (`nox`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


燃烧尾气；保留一氧化氮及二氧化氮测量换算证据。

- 选定流: 氮氧化物（以二氧化氮计），排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`

###### 二氧化硫，排入空气 (`so2`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际净化后的硫平衡或实测烟囱净排放。

- 选定流: 二氧化硫，排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`

###### 粒径小于2.5微米的颗粒物，排入空气 (`pm25`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实测或有证据的粒径部分；不设通用默认因子。

- 选定流: 粒径小于2.5微米的颗粒物，排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm25)
  - 上限：max(H_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化碳，排入空气 (`co`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


含碳尾气，与二氧化碳分开核对。

- 选定流: 一氧化碳，排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co)
  - 上限：max(H_co)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铜，排入水体 (`copper`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际防污涂层溶出或释放铜，不是采购涂料铜总量。

- 选定流: 铜，排入水体
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_operation`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_copper)
  - 上限：max(H_copper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 copper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：维护及改装（`maintenance`）

#### 输入

##### 产品流

###### 钢板 (`steel`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；lifetime_obligation将维护事件分配给负责的全寿命受益者一次，直接或已归属量跳过再次分配，产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际维修或改装钢板牌号和质量，排除原船体供应商已覆盖部分。

- 选定流: 钢板
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steel)
  - 上限：max(H_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氧化亚铜基防污涂料 (`paint`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；lifetime_obligation将维护事件分配给负责的全寿命受益者一次，直接或已归属量跳过再次分配，产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际配方涂料规格及涂装事件。

- 选定流: 氧化亚铜基防污涂料
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_paint)
  - 上限：max(H_paint)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 paint
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 润滑油 (`oil`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；lifetime_obligation将维护事件分配给负责的全寿命受益者一次，直接或已归属量跳过再次分配，产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


采购维修服务未覆盖的实际新润滑油供应。

- 选定流: 润滑油
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_oil)
  - 上限：max(H_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷（R134a） (`r134a`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；lifetime_obligation将维护事件分配给负责的全寿命受益者一次，直接或已归属量跳过再次分配，产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用已安装R134a设备；其他制冷剂须另建具体卡。

- 选定流: 1,1,1,2-四氟乙烷（R134a）
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a)
  - 上限：max(H_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 船用推进发动机大修服务 (`repair`)

必须执行的数量推导：native_supply换算原始量并核对库存及已记账状态；lifetime_obligation将维护事件分配给负责的全寿命受益者一次，直接或已归属量跳过再次分配，产生原生B；supplier_expansion给出I=(B/R)×V/Q一次。燃料供应与实际燃烧及排放分开。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用实际或另标前瞻情景的大修，明确供应商覆盖内容。

- 选定流: 船用推进发动机大修服务
- 流属性/单位: 原生数量 / overhaul
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair)
  - 上限：max(H_repair)
  - 单位：overhaul
  - 基准：每参考流，按 qa_matched_records 独立核对 repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废润滑油 (`wasteoil`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际分类收集的废润滑油。

- 选定流: 废润滑油
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wasteoil)
  - 上限：max(H_wasteoil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wasteoil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含铜废防污层喷砂磨料 (`blast`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际去除涂层及磨料废物流，附成分检测。

- 选定流: 含铜废防污层喷砂磨料
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_blast)
  - 上限：max(H_blast)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 blast
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 1,1,1,2-四氟乙烷（R134a），排入空气 (`r134a_air`)

必须执行的数量推导：elementary_balance产生直接采集的可归属B；E=B/Q一次，不进行供应商展开。实测净尾气不得再扣除捕集量。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


由独立未用库存、已安装设备和回收平衡证实的空气释放。

- 选定流: 1,1,1,2-四氟乙烷（R134a），排入空气
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_maintenance`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`

### 过程：退役及实际处理（`retirement`）

#### 输入

##### 产品流

###### 含油舱底废水物化处理服务 (`bilgetreat`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


经油水分离实际处理的舱底废水质量；核实后续油及污泥覆盖。

- 选定流: 含油舱底废水物化处理服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_bilgetreat)
  - 上限：max(H_bilgetreat)
  - 单位：kg-treated
  - 基准：每参考流，按 qa_matched_records 独立核对 bilgetreat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 船舶生活污水岸上活性污泥曝气及二沉处理服务 (`sewagetreat`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


条件候选：实际分类船舶生活污水由岸上传统活性污泥曝气及二沉池接收处理。须证明实际处理商路线及进水兼容性，或使用显式标记的前瞻路线情景；不假定路线普及率。供应商范围须明确泵送曝气、二沉、处理水排放及实际后续污泥和栅渣处理。未覆盖污泥、栅渣及出水物种须具体卡或显式缺口。船上处理、膜生物反应器及其他技术须另建具体卡或缺口，不因此排除其船舶。

- 选定流: 船舶生活污水岸上活性污泥曝气及二沉处理服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_sewagetreat)
  - 上限：max(H_sewagetreat)
  - 单位：kg-treated
  - 基准：每参考流，按 qa_matched_records 独立核对 sewagetreat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油真空蒸馏及加氢精制再生服务 (`oilregen`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


条件候选：分类收集的废船用润滑油经接收后脱水、真空蒸馏及加氢精制为再生基础油。须证明实际处理商路线、油品成分及接收条件，或使用显式标记的前瞻路线情景。供应商范围须明确收集运输覆盖、脱水、蒸馏、加氢投入和能源、产品边界、废水、轻馏分、蒸馏残渣及实际后续残渣路线。未覆盖阶段和残渣须具体卡或缺口。其他再生技术、燃烧及处置须另建具体卡或缺口；不设默认路线份额或避免原生油信用。

- 选定流: 废润滑油真空蒸馏及加氢精制再生服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_oilregen)
  - 上限：max(H_oilregen)
  - 单位：kg-treated
  - 基准：每参考流，按 qa_matched_records 独立核对 oilregen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含铜喷砂磨料稳定化及危险废物填埋服务 (`hazland`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


仅适用有记录的实际稳定化及填埋路线。

- 选定流: 含铜喷砂磨料稳定化及危险废物填埋服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`

###### 尾气洗涤器污泥稳定化及危险废物填埋服务 (`scrubtreat`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际洗涤器污泥路线，不得自动等同喷砂废物。

- 选定流: 尾气洗涤器污泥稳定化及危险废物填埋服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_scrubtreat)
  - 上限：max(H_scrubtreat)
  - 单位：kg-treated
  - 基准：每参考流，按 qa_matched_records 独立核对 scrubtreat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 分选船舶废钢电弧炉熔炼及精炼回收服务 (`steeltreat`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


条件候选：已识别的分选船舶铁质废钢由电弧炉接收并熔炼精炼为再生钢。须证明实际处理商路线及废钢接收污染条件，或使用显式标记的前瞻路线情景。供应商范围须说明预处理运输覆盖、炉内熔炼精炼、铸钢出厂边界、电力和投入、收集粉尘、炉渣、尾气净化及实际后续残渣。未覆盖清洗、粉尘炉渣处理及释放物种须具体卡或显式缺口。其他回收技术通过新增具体卡或缺口保留在船舶类别中；不设默认路线份额或自动避免原生钢信用。

- 选定流: 分选船舶废钢电弧炉熔炼及精炼回收服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_steeltreat)
  - 上限：max(H_steeltreat)
  - 单位：kg-treated
  - 基准：每参考流，按 qa_matched_records 独立核对 steeltreat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废磷酸铁锂电池湿法冶金回收服务 (`battreat`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际匹配的电池化学体系及湿法冶金路线；闭合残渣去向。

- 选定流: 废磷酸铁锂电池湿法冶金回收服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_battreat)
  - 上限：max(H_battreat)
  - 单位：kg-treated
  - 基准：每参考流，按 qa_matched_records 独立核对 battreat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收R134a高温销毁服务 (`gastreat`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际销毁服务，覆盖残余气体及含氟残渣。

- 选定流: 回收R134a高温销毁服务
- 流属性/单位: 原生数量 / kg-treated
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gastreat)
  - 上限：max(H_gastreat)
  - 单位：kg-treated
  - 基准：每参考流，按 qa_matched_records 独立核对 gastreat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 船体拆解服务 (`dismantle`)

必须执行的数量推导：lifetime_obligation从实际处理量（或另标未来情景）产生原生B，分配给负有责任的受益者；supplier_expansion给出I=(B/R)×V/Q一次。外运本身不能证明已处理。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际或前瞻的原始配置船体拆解，明确废料及处理范围。

- 选定流: 船体拆解服务
- 流属性/单位: 原生数量 / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_dismantle)
  - 上限：max(H_dismantle)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 dismantle
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 船舶拆解废钢 (`scrap`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


供应商负责拆解或处理范围之外实际外运废钢。

- 选定流: 船舶拆解废钢
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_scrap)
  - 上限：max(H_scrap)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 scrap
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废磷酸铁锂动力电池组 (`wastebattery`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际退役的指定化学体系电池组，不重复计入供应商已覆盖电池。

- 选定流: 废磷酸铁锂动力电池组
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wastebattery)
  - 上限：max(H_wastebattery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wastebattery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送销毁的回收R134a制冷剂 (`recoveredgas`)

必须执行的数量推导：waste_ledger记录实测可归属外运B及产生库存核对；D=B/Q仅为外运账，不展开处理或给予避免生产信用。实际处理另有归属。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


实际离开回收库存的回收气体；不得推定为空气排放。

- 选定流: 送销毁的回收R134a制冷剂
- 流属性/单位: 原生数量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_retirement`
- 来源: `jrc-maritime-2022`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recoveredgas)
  - 上限：max(H_recoveredgas)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recoveredgas
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：合同租赁可用性（`rental`）

#### 输入

#### 输出

##### 产品流

###### 不配操作员的船舶可用性租赁服务 (`rental_output`)

必须执行的数量推导：1 vessel-h参考产出；cp_rental采集Q并应用availability_time。该产出不计入清单影响求和。

原始采集及归一化条件：每1 vessel-h参考流；采集归属于同一Q的原生数量


已验收的合同可用性，单艘符合要求的船舶及对应分层。

- 选定流: 不配操作员的船舶可用性租赁服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式: `fixed_value`
- 适用范围: `site_specific`
- 归一化基准：每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_rental`
- 来源: `un-cpc3-2025`; `ghg-product-2011`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_disjoint | 所有清单行 | 优先拆分及直接计量。直接或已归属B跳过再次分配。正共享原生池S使用B=S×d_target/sum(d_all)；所有驱动量有限、非负、完整，目标不超过总量；分母包括其他产品、失败工作及闲置容量。零池跳过除法；正池分母未知即未解决。披露单独闲置负荷及合理再分配，不得静默删除。金钱及租金不是物理分配量。 | ghg-product-2011 |
| allocation_capital | 资产及全寿命义务 | 守恒原始原生资本量及原始供应商向量。使用版本化重述或守恒剩余比例，不得按新容量重算整个历史寿命后再叠加旧记账。每阶段同时冻结残余和剩余容量分母，或两者一致更新。生命周期义务先分配至负责的受益者，包括以往、当前、剩余及闲置，再按Q归一化。不自动给予回收信用或采用财务折旧因子。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

服务项约定：1 Item(s)恰为一个已验收船舶责任位的3600经过秒，与原记号1 vessel-h表示同一服务量子。Q、全部容量／质量限定及实体指派互斥规则仍按本文定义。这是明确服务量子的计数，不是船数、合同数或发动机运行小时；不据此断言服务流数据库身份，也不从无条件件数推定服务等价。

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rental | rental | 参考产出及失败闲置工作 | 合同、交付、归还及可用性日志 | 物理船舶编号; 分层; 合同编号; 职责席位编号; 承诺船舶数量及容量; 替代船关联; 备用预留关联; 物理分配区间; UTC开始; UTC结束; 偏移; 验收; 暂停; 失败; 窗口; 容量 | 核实交付、技术适用性及已交付独立席位；将原船、替代及备用覆盖关联至每席位；逐席位求并集，强制物理船舶排他分配并解决不兼容承诺；保留失败及闲置记录 | s; vessel-h | 每事件 | 声明并裁切的左闭右开窗口 | 目标分层所有船舶 | Q=sum_s integral c_s(t)dt/3600，使用席位并集及物理排他分配后的经过秒数；c_s为二元值；不重复计替代产出，不可用不产生输出 | 签字验收、职责席位及替代名册、船舶排他分配核对、时间核对及缺口日志 |
| cp_asset | asset | 原生资本及阶段分配 | 资产清单、供应商清单及容量阶段账 | 资产编号; 配置; 原始N0; 原生单位; 原始R和V; 供应商范围; 继承原始参考单位范围模式及归一化状态; 继承互斥分支; 阶段编号; 期初比例f_open; 期初容量C_open; 全部受益者容量时间驱动; 以往记账; 当前阶段记账; 退役; 已记账状态 | 匹配原始船体、发动机和支持规格与供应商参考；检查安装部件，并连同全部受益者及闲置冻结阶段期初 交付前必须执行的推导及核对：capital_phase以原生件数核算；分别核对当前阶段之和加残余及全历史之和 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); h; 无量纲 | 取得、修订及退役 | 原始寿命及全部版本阶段 | 逐项船舶、发动机、电池及支持泊位 | 每参考流 | 原始供应商清单、容量依据及核对记账 |
| cp_operation | operation | 实际供应、使用、排放及废物 | 燃料、电表、航次、港口、尾气及废物转移记录 | 船舶编号; 事件编号; 燃料等级来源; 期初期末批次; 已记账比例; 收货退货转移; 燃烧; 损失丢弃; 岸电kWh; 生活港口负荷; 发动机小时; 拖带泊位参考; 碳硫物种; 空气水实测排放; 捕集; 废物产生储存外运; 去向; 继承原始参考单位范围模式及归一化状态; 继承互斥分支; 驱动量 | 读取实际日志电表及运行分层；核对批次库存、供油与燃烧、污染物及实测外运；取得供应商已含范围 交付前必须执行的推导及核对：native_supply；attribute_once；elementary_balance；waste_ledger；直接量跳过共享分配 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; m3; kWh; h; berth-h | 每事件及期间核对 | 全部可用、调位、失败及闲置区间 | 归属船舶及实际港口拖带供应商 | 每参考流 | 校准、加油记录、港口日志、分析报告、转移联单及不存在证据 |
| cp_maintenance | maintenance | 维修改装投入、制冷剂及废物 | 工单、涂层部件清单、三边界气体账及转移记录 | 事件编号; 船舶配置; 原供应商范围; 部件涂料油量; 批次已记账比例; 使用丢弃退回库存; 未用气库存; 安装充注; 回收库存; 投运退役带气设备转移; 外部直接充注; 回收转移; 实测空气泄漏; 非排放处置; 废物外运; 全寿命受益者驱动; 继承原始参考单位范围模式及归一化状态; 继承互斥分支 | 检查服务覆盖；分别核算未用、已安装及回收质量平衡，配对内部转移；识别实际材料及化学品等级 交付前必须执行的推导及核对：native_supply及lifetime_obligation；仅已消耗未记账子质量及不可逆未记账损失新增上游负荷 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; overhaul | 每次服务及库存核对 | 观测工作及另标未来义务 | 归属船舶及每个车间 | 每参考流 | 工单、称重、气体称量、铭牌及转移联单 |
| cp_retirement | retirement | 全寿命拆解、外运及实际处理量 | 退役计划记录及处理商凭据 | 资产编号; 废物事件编号; 原始配置; 产生; 期初期末储存; 外运; 实际处理; 路线; 化学体系; 供应商R和V; 继承原始参考单位范围模式及归一化状态; 继承互斥分支; 残渣; 处理归属; 未来情景编号版本; 全寿命受益者; 以往当前记账 | 独立核实外运与处理；读取具体处理技术、兼容废物、实际或前瞻路线证明及后续残渣；核实继承原始参考、范围、归一化状态及互斥分支；具备时取得实际处理凭据；待处理保留缺口或情景 交付前必须执行的推导及核对：waste_ledger记录外运；lifetime_obligation将实际或未来处理分配一次；替换旧情景而非叠加 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; kg-treated; Item(s) | 每次转移处理、计划修订及闭合 | 负有责任的全寿命，不仅退役期间 | 每项保留或退役船舶部件及处理场址 | 每参考流 | 实际转移记录无需已完成处理证明；实际处理须路线凭据、成分、阶段覆盖及残渣闭合 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| availability_time | rental_output | Q=sum_s integral_window c_s(t)dt/3600，dt为经过秒数；c_s(t)表示独立承诺船舶职责席位s的合格验收覆盖二元值。将[start,end)裁切窗口，同席位原船、替代及备用覆盖求并集，并在求和前强制跨不兼容席位的物理船舶排他分配。真正同时独立供给船舶须有不同席位及不同可用物理船舶。要求Q有限且大于0；未解决分配冲突阻断受影响Q。 | cp_rental; 验收席位秒数; 物理船舶排他分配 | Q vessel-h |  |
| native_supply | 所有清单行 | 按有证据的原生单位换算收货和库存。新增上游B覆盖以往未记账的消耗子质量及不可逆损失丢弃，不是每次采购再记一次。配对转移保留批次已记账状态。净供应已扣未用退货时不得再给退货信用。燃烧量与供应量分开。 | cp_operation; cp_maintenance; 库存 及 已记账状态 | 原生数量 | ghg-product-2011 |
| attribute_once | 所有清单行 | 直接B保持直接。共享B=S*d_target/sum(d_all)；S为零跳过除法。S为正时要求有限非负完整驱动及正分母，目标不超过总量；保留失败及闲置受益者。 | cp_asset; cp_operation; cp_maintenance; cp_retirement; 驱动量 | 原生B | ghg-product-2011 |
| capital_phase | hull; engine; battery; berth | N0为原始原生件数，V为每个正原始参考量R件的供应商向量。阶段p同时冻结f_p∈[0,1]及C_p>0；B_pk=N0*f_p*d_pk/C_p，N0有限且大于0，d完整有限非负且总和不超过C_p。f_close=f_p-sum_k B_pk/N0，仅扣当前阶段记账。全历史另含以往阶段核对。退役将残余N0*f_close分配给负责的全寿命及闲置受益者一次，不再扣以往记账。新阶段使用守恒残余比例及新剩余容量，禁止由V反推件数。 | cp_asset; 原始 N0,R,V; 阶段 f_p,C_p; 容量时间 驱动量 | 原生件数B |  |
| lifetime_obligation | 所有清单行 | 每项维护、更换、拆解及处理义务记录原始原生总量T、实际或另标未来状态及证据。按互斥有证据的驱动将T分配给全部负责的全寿命受益者（含闲置）；阶段变更如capital_phase守恒剩余T。处理保留来源废物事件及责任份额：特定运行事件废物沿用其产生受益者及原Q，资产退役则沿用负责的全寿命受益者。已归属份额跳过二次分配。仅目标原生B匹配其Q。实际处理替换对应未来情景或版本化差额；未知未来总量属于缺口，不是零。 | cp_maintenance; cp_retirement; T; 全寿命 驱动量 | 按受益者区分的原生B | ghg-product-2011 |
| elementary_balance | 所有清单行 | 直接E=B/Q，不展开供应商。燃料碳分区为C_fuel=C_oxidized_to_CO2_gross+C_in_CH4+C_in_CO+C_other+C_retained；捕集碳属于C_oxidized_to_CO2_gross的一部分，不是另一分区。捕集前CO2=C_oxidized_to_CO2_gross*44/12；仅其已含捕集碳时减去捕集kgC*44/12；实测净尾气不得再扣。完全氧化须证据。化石及生物碳分开；每种非CO2物种及水释放须测量或说明。未解释库存残差不得自动视为空气排放。 | cp_operation; cp_maintenance; 碳/物种/库存 记录 | 直接E | ghg-product-2011 |
| waste_ledger | 所有清单行 | 产生量=外运+期末储存-期初储存，并核对配对转移；实测外运为主，不因该核对再调整。外运D=B/Q不是已处理质量。分别记录去向、实际处理量及处理供应商范围；不自动给予回收信用。 | cp_operation; cp_maintenance; cp_retirement; 外运 及 储存 | 外运D；实际处理账 | ghg-product-2011 |
| supplier_expansion | 所有清单行 | 对原生B选择Q之后供应商展开：互斥采购产品P及本方负责实际处理服务T，I_j=(B_j/R_j)*V_j/Q，R_j有限正值且原生单位匹配，V_j为原始配置。每项继承负荷仅选择一个互斥基准分支。H_total是已展开但未归一化的可归属总量，严格对应同一目标清单范围、职责席位Q定义及观测或生命周期模式；其参考为整个目标范围，而非1 vessel-h，贡献为H_total/Q一次。另一分支K_ref已经展开、归属并按经核实匹配目标范围、分层、Q定义及模式的每1 vessel-h归一化；贡献为原值K_ref，不得再除Q。同一负荷不得进入两个分支。其他供应商参考或范围的继承清单，须先进行有证据的单位参考换算及对目标范围的互斥责任归属，并保留原始分母；兼容性未知时禁止使用。两个分支均不再展开供应商，也不重复已完成归属。直接基本流E=B/Q。最终I_total=sum_P I_j+sum_T I_j+sum_direct E+sum_inherited_total H_total/Q+sum_inherited_normalized K_ref。排除参考产出及废物外运账；供应商已含运行处理不得再加。待处理情景另标，由实际替换，不得静默混入观测总量。 | cp_asset; cp_operation; cp_maintenance; cp_retirement; B,R,V,H_total,K_ref,Q; 继承原始参考及范围 | 每vessel-h的I_total | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

合成量纲检查（不是船舶经验值）：同船两个验收区间[0,7200)及[3600,10800)得到Q=3 vessel-h，而非4。Q=3、原生燃料B=6 kg、供应商R=2 kg时，每vessel-h的V倍数为1；燃烧4 kg另做平衡。期初10 kg批次已记账60%，消耗4 kg且不可逆丢弃1 kg，仅新增2 kg上游（5×0.4）；剩余5 kg保留其已记账比例。

资本检查：N0=2原始件，以往阶段已分配0.5件，所以新f_p=0.75。修订后有证据的剩余容量为2件×100 h=200件小时。目标使用2件×20 h=40件小时；其他使用100、闲置60，合计200。B_target=2×0.75×40/200=0.3件，其他0.75、闲置0.45，总计1.5；f_close=0.75-1.5/2=0。全历史0.5+1.5=2，不重复减0.5。若阶段仅在目标记账后结束，则残余1.2件，退役时分配给剩余负责受益者。

义务检查：有证据的全寿命12 kg-treated处理义务，目标、其他及闲置驱动40/100/60，总200，先分配目标2.4 kg-treated，再除其Q=3，得0.8 kg-treated/vessel-h。随后实际14 kg-treated以版本化2 kg差额按同一责任基础替换12。碳检查：12 kg燃料碳分为10 kg氧化成CO2、1 kg作为甲烷碳、1 kg残留；10中有1 kgC被捕集。净化石CO2=(10-1)×44/12=33 kg，CH4=1×16/12 kg。将12全部氧化后再加甲烷违反碳守恒。

职责席位检查：一个承诺席位由船A覆盖[0,7200)秒，其已验收替代船B覆盖[3600,10800)秒。并集为10800秒，Q=3 vessel-h，而非4。B重叠备用覆盖不增加产出，但其可归属负荷仍保留。独立承诺的第二席位由未被其他职责占用的船C覆盖[3600,10800)秒，增加2 vessel-h，总Q=5。将A同时分配至该不兼容第二席位无效；未解决分配时阻断受影响产出，而不是叠加两项承诺。

继承向量检查，仅使用一个清单坐标：目标Q=5 vessel-h，已展开未归一化可归属H_total=30 kg CO2，得6 kg CO2/vessel-h。另一表示为经核实匹配的K_ref=6 kg CO2/vessel-h，原值贡献6，不是6/5=1.2。兼容供应商向量每3 vessel-h为18 kg CO2时，先换算为每1 vessel-h的6，保留原始参考，并完成必要的互斥目标归属；功能范围等价未知时禁止换算。它们是同一负荷的替代表示，不得相加。

制冷剂核对使用三个独立边界，数量为有限非负实测原生kg，并配对事件编号。未用库存：U_close=U_open+new_receipts+unused_transfer_in-unused_charge_issued-unused_returns-unused_transfer_out-unused_irreversible_loss。已安装设备：E_close=E_open+unused_charge_issued+external_direct_charge+charged_equipment_in-recovered_from_equipment-charged_equipment_out-air_release_E-nonemitted_disposal_E。回收库存：G_close=G_open+recovered_from_equipment+recovered_transfer_in-reused_charge-recovered_dispatch-air_release_G-nonemitted_disposal_G。回用充注reused_charge同时为已安装设备投入，以相同配对事件向E_close加一次。各符号依次对应期末、期初、新收货、未用或回收转入、未用发出充注、退回、转出、不可逆损失、外部直接充注、带气设备转入转出、设备回收、空气释放、非排放处置、回用充注及回收外运。未用库存的空气释放与非排放损失分别测量，不得从未解释残差推定。带气设备转移携带实际安装充注量，并区别于未用钢瓶。外部直接充注及未记账不可逆未用损失只记一次新供应；已记账回收及内部转移不是新制制冷剂。部分子批次的剩余库存保留已记账和未记账比例。送销毁外运与实际销毁分别入账。这些作者平衡用于核对实测，不将每项制冷剂库存损失转为空气排放。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_scope | 所有分层 | 不得无依据跨客货、内河海洋气垫船或动力配置代理；保留技术证据缺口 | 原始规格、合同、航行适用性及供应商范围 |
| dq_identity | 所有清单行 | 最终数据集使用前核实每个选定流及支持链；空UUID代表未解决，不是不存在交换 | 官方直读记录及单位换算证据 |
| dq_coverage | 所有过程 | 完整部件阶段残渣覆盖、明确不存在及待处理情景账；无未解释零值或通用寿命质量因子 | 覆盖矩阵、原始记录、供应商纳入排除及不确定性 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_Q | 参考产出 | 要求Q有限正值、唯一关联rental_output及完整等效分层限定。核实职责席位编号、替代及备用关联、逐席位并集及物理排他分配；计入真正同时独立供给的船舶，拒绝重复替代产出及不兼容双重承诺。拒绝未解决履行情况、发动机小时或吨公里替代 | un-cpc3-2025; ghg-product-2011 |
| validate_conservation | 所有清单行 | 审计原生B单位、阶段归属、批次记账、阶段及全历史守恒、原始R及V，未归一化目标总量仅除Q一次。逐项继承向量核实原始范围参考、换算及互斥H_total/Q或已归一化K_ref分支；禁止K_ref二次除法及重复分支。核对燃料碳、制冷剂及外运处理账 | ghg-product-2011 |
| validate_completeness | 所有过程 | 报告已执行和跳过检查及未解决身份证据；有限计量检查器不能认证这些生命周期公式。实际运行、未来义务、污染物或处理残渣缺失使全生命周期完整性无定论。不得删除困难分层以求通过。 | jrc-maritime-2022; ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 分层匹配的船舶可用性或透明供给运行拆分 |
| allowed_use | 兼容Q及来源绑定的生命周期模式，明确实际与情景覆盖 |
| excluded_use | 未限定的海运吨公里、跨不兼容分层比较、科学批准或完整验证方法学声明 |
| required_metadata | 限定、Q及窗口、原始资产阶段、供应商参考、清单归属、来源版本及处理路线 |
| required_quality_disclosure | 身份缺口、实际与前瞻及待处理、未覆盖分层阶段污染物、人工审查检查及不确定性 |
| update_trigger | 合同适用配置、燃料、路线、供应商、容量寿命阶段或实际维护退役证据变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Ver.3.0 Explanatory Notes,30 June2025, PDF397–398, parent7311/leaf73115. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅分类纳入排除，不提供清单因子 |
| jrc-maritime-2022 | official_guidance | Istrate et al., Quantifying Emissions in the European Maritime Sector, EUR31050EN,JRC128870,2022, DOI10.2760/496363; PDF33–38,76–78. https://publications.jrc.ec.europa.eu/repository/bitstream/JRC128870/JRC128870_01.pdf | 有限海运LCA综述：不同功能对象、整船与动力系统阶段、燃料供应与燃烧及港口遗漏；不是租赁内河气垫船默认值或现行法律 |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard,2011, chapters6,7,9; PDF29–32,34–40,67–69. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 产品温室气体的功能参考、可归属生命周期及分配原则；不是全影响LCA证明或来源强制租赁公式。本文公式是须前景证据支持的作者核算规则。 |
