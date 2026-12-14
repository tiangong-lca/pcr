---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-mineral-exploration-and-evaluation
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 矿产勘探与评价信息使用许可服务


## 1. 范围与适用性

本类别覆盖允许使用矿产勘探与评价信息的许可，涵盖石油、天然气及非石油矿床，不限品牌、权利人、陆地或海域、原件形式和许可渠道。授权对象为勘探/评价信息及其规定使用权；不是开采矿权。UN 的完整733父类及73350定义支持此识别（`un-cpc-2025`）。

按功能分层声明：地震/其他地球物理调查信息、钻孔与取芯信息、地球化学/样品分析信息、解释模型/资源评价信息；新建、历史原件再许可、已购权利转许可；一次交付与有期限访问/更新义务。陆上地震、取芯、岩芯分析是清单示例，不限制海洋调查、非地震调查或其他矿床信息。未示例的路线必须取得相应完整来源清单，逐项增设具体原子卡及协议；未补齐之前不得声称该路线数据完整。

排除独立的矿产勘探执行/工程咨询、开采权租让、矿山建造和商品采掘销售，除非其中具体活动对本信息许可存在经记录的来源或合同归属。有限终端产品许可、权利法律服务及独立权利管理不是本733类别。WIPO2015仅支持明确许可标的、交付、验收及支持职责的商业语义，不提供现行法律、环境因子或分摊年限。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-mineral-exploration-and-evaluation |
| classification_refs | CPC 3.0 73350 |
| covered_products | 石油、天然气、非石油矿床的勘探评价信息使用许可 |
| excluded_products | 独立勘探执行、采掘权、矿山与商品采掘、有限终端许可、法律/权利管理 |
| representative_product | 具明确地域/版本/用途/期限及交付标准的评价信息使用许可；不是统一市场默认包 |
| production_route | 原始采集与评价或已核验原件/权利→权属/质量核验→授权与交付→合同支持→归属废物义务 |
| market_state | 新信息或历史信息的已接受许可；披露完整度、保密/访问约束 |



## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 允许按声明用途使用明确的矿产勘探评价信息 |
| How much | 1 个定义完整且已接受的信息许可授权单位；数据集汇总 Q 个兼容单位 |
| How well | 版本/勘测范围、分辨率与不确定性、地质及方法适用性、数据完整性、允许用途、交付/访问与验收标准 |
| How long or cycle | 合同开始到结束以及归属的支持/更正/归档和结算事件；期限由合同记录，不设默认年数 |
| reference_flow_link | licensed_output |


| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 矿产勘探与评价信息使用许可 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 信息标识与版本; 矿床类型及地域/空间范围; 获取方法与质量/不确定性; 允许用途与排他性; 许可方/受益方; 合同起止及支持义务; 交付/验收; Q兼容性; 原件来源与历史/剩余负担; 边界及供应商参考 |


必需限定信息必须进入实际数据包。计数属性只支持计量，不证明服务流身份；许可参考流 UUID 留空待核验。不同地域、版本、用途、质量或期限不自动等效。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| grant_unit | licensed_output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 仅已接受兼容单位组成 Q>0；完整许可服务不是金额、吨矿、储量或字节。 |
| native_units | 所有清单 | 角色特定原生属性 | MJ; kg; m; km; item; passenger-km | 每行记录原生 N、原生单位、换算证据与独立供应商 R/单位；N/R 为无量纲。排放、废物交接和参考输出不设虚构 R。 |
| normalize_once | 所有过程 | 参考流 | item | 先在原生数量/向量层分配，再只除 Q 一次；已归一数据须恢复基准或直接保持其已归一状态，不能二次归一。 |



## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确的信息版本、来源调查/评价、现有权利及已记账/剩余负担 |
| starting_condition_role | 原始信息来源或范围匹配的递归上游权利 |
| product_classification_scope | 矿产勘探评价信息使用许可；非采掘权 |
| recursive_input_rule | 同类别外购许可仅以完整且相容的已核验上游数据集终止递归；记录缺失原件负担，不作零负担起点 |
| upstream_dataset_requirement | 记录供应方产品/地理/技术/时期/原生参考R、所含原件/设备/废物及排除项；重叠过程仅选一次 |
| disclosure | 原件归属、历史受益方、未来合同事件、上游缺口及情景/实际区别；本候选方法不是批准 |


| rule_id | 规则 | source_ids |
| --- | --- | --- |
| information_scope | 纳入对许可信息有归属的信息创建、勘探调查、钻探/采样/分析、解释评价、核验、交付及真实合同支持；来源可以直接清单或完整上游服务，但不能静默省略。 | un-cpc-2025; ghg-product-2011 |
| causal_boundary | 不自动分配未来全矿山建设/采掘/炼制/矿产品运输或宣称信息带来避免排放。只有有记录的信息来源或本许可义务活动才纳入；真正下游采掘研究须另立产品系统。 | un-cpc-2025; ghg-product-2011 |
| complete_routes | 所有适用能源、单独化学品、运输、设备、各废物和各物种排放须覆盖。未示例的海上/航空/其他地球物理、流体样品、复杂分析或支持路线需具体补卡及完整供应证据；缺少即数据不完整，不设统一处置或零排放默认。 | ghg-product-2011 |
| future_events | 完整服务期内合同义务按事件保留实际/情景/待完成状态、责任与原始 Q。后续实际替换对应情景或只记版本差量一次；不把当前运营处理自动分摊为终身独立义务。 | wipo-licensing-2015; ghg-product-2011 |



## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| origin | 原始信息采集与评价 | conditional | 自有原件或归属原件份额；记录来源历史 | foreground | 原件版本及完整受益方集合 |
| grant | 授权核验与交付 | required | 所有已接受授权 | foreground | Q 个已接受等效授权单位 |
| support | 合同支持与未来事件 | conditional | 明确授权义务，含交付后 | foreground | 关联原始 Q 的事件 |
| end | 废物义务结算 | conditional | 归属的所产废物或实际退役义务 | foreground | 关联原始 Q 的已完成处理 kg |


以下为作者声明的候选采集框架；不是 UN、GHG 或 WIPO 提供的工艺配方/定额。供应商完整服务与自营现场卡对同一作业互斥。每条适用行必须由真实证据启用；缺失不等于零。

### 过程：原始信息采集与评价（`origin`）


#### 输入


##### 产品流


###### 陆上地震测线采集服务（`seismic`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：陆上地震测线采集服务
- 流属性/单位：长度 / km
- 数量规则：仅陆上地震原件路线：由 cp_origin 分配采集测线 km；供应边界须覆盖其现场燃料、相关运输/设备和废物。若同一作业由直接现场卡覆盖则排除。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_origin`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_seismic)
  - 上限：max(H_seismic)
  - 单位：km
  - 基准：每参考流，按 qa_matched_records 独立核对 seismic
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 矿产勘探取芯钻探服务（`borehole`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：矿产勘探取芯钻探服务
- 流属性/单位：长度 / m
- 数量规则：委托取芯钻探时：按 cp_origin 分配实际钻进米数，不用储量或只用成功米数。供应边界包含钻探燃料、泥浆化学品、取芯、排放及实际废物义务；同一米数不得同时用直接现场卡。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_origin`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_borehole)
  - 上限：max(H_borehole)
  - 单位：m
  - 基准：每参考流，按 qa_matched_records 独立核对 borehole
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 岩芯地球化学测定服务（`assay`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：岩芯地球化学测定服务
- 流属性/单位：样品数量 / item
- 数量规则：按 cp_origin 分配实际分析样品及失败/重做分析，记录方法和检出质量；供应边界须覆盖各试剂、能源及危险分析残渣。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_origin`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_assay)
  - 上限：max(H_assay)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 assay
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 交流电（`origin_electricity`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：将解释、评价及原始数据准备电表量与现场供应商用电分开；kWh × 3.6 后按 cp_origin 分配原件版本。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_origin`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_origin_electricity)
  - 上限：max(H_origin_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 origin_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 柴油（`field_diesel`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：仅自营现场调查/钻探：计量实际燃烧燃料；cp_field 保留物理库存提取量及单独的尚未记账制造当量。供应商已覆盖的作业不再添加。 cp_field 对本行另以 original_edition_id/source_event_id/source_row_id 保存信息原件的 source_N0/H/Nrem/current/remaining_after 及 source_B0/Bposted/Brem/Bcurrent/Bremaining_after、完整历史/剩余受益方与容量/一次记账。库存制造或钻机折旧账本不替代原件许可归属账本；历史行只转移原生分摊当量或携带向量，不重新燃烧、取水、耗料、排放或产废。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_field`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_field_diesel)
  - 上限：max(H_field_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 field_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 工艺用水（`field_water`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：工艺用水
- 流属性/单位：质量 / kg
- 数量规则：自营钻探适用：称重或以有密度证据的仪表计量外供水；不得把净耗水或购入泥浆自带水再列为采购。 cp_field 对本行另以 original_edition_id/source_event_id/source_row_id 保存信息原件的 source_N0/H/Nrem/current/remaining_after 及 source_B0/Bposted/Brem/Bcurrent/Bremaining_after、完整历史/剩余受益方与容量/一次记账。库存制造或钻机折旧账本不替代原件许可归属账本；历史行只转移原生分摊当量或携带向量，不重新燃烧、取水、耗料、排放或产废。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_field`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_field_water)
  - 上限：max(H_field_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 field_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 膨润土粉（`bentonite`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：膨润土粉
- 流属性/单位：质量 / kg
- 数量规则：仅实际自营钻井配方含膨润土时：计量干粉消耗及不可逆未使用损失；其他化学品必须另设具体卡片。 cp_field 对本行另以 original_edition_id/source_event_id/source_row_id 保存信息原件的 source_N0/H/Nrem/current/remaining_after 及 source_B0/Bposted/Brem/Bcurrent/Bremaining_after、完整历史/剩余受益方与容量/一次记账。库存制造或钻机折旧账本不替代原件许可归属账本；历史行只转移原生分摊当量或携带向量，不重新燃烧、取水、耗料、排放或产废。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_field`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_bentonite)
  - 上限：max(H_bentonite)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 bentonite
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 取芯钻机（`drill_asset`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：取芯钻机
- 流属性/单位：物品数量 / item
- 数量规则：仅自营钻机：cp_field 保存原始台数 N0、已记账 H、剩余 Nrem 及当前分配的制造当量台数；技术运行小时为独立容量指标。不假定单机质量或寿命。 cp_field 对本行另以 original_edition_id/source_event_id/source_row_id 保存信息原件的 source_N0/H/Nrem/current/remaining_after 及 source_B0/Bposted/Brem/Bcurrent/Bremaining_after、完整历史/剩余受益方与容量/一次记账。库存制造或钻机折旧账本不替代原件许可归属账本；历史行只转移原生分摊当量或携带向量，不重新燃烧、取水、耗料、排放或产废。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_field`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_drill_asset)
  - 上限：max(H_drill_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 drill_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


##### 废物流


##### 基本流


#### 输出


##### 产品流


##### 废物流


###### 废膨润土钻井泥浆（`drilling_mud`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：废膨润土钻井泥浆
- 流属性/单位：质量 / kg
- 数量规则：仅实际自营膨润土钻井：计量所产湿废物及组成、含水率、去向和原始 Q；物理废物交接不是上游供应商投入。 cp_field 对本行另以 original_edition_id/source_event_id/source_row_id 保存信息原件的 source_N0/H/Nrem/current/remaining_after 及 source_B0/Bposted/Brem/Bcurrent/Bremaining_after、完整历史/剩余受益方与容量/一次记账。库存制造或钻机折旧账本不替代原件许可归属账本；历史行只转移原生分摊当量或携带向量，不重新燃烧、取水、耗料、排放或产废。 本行不设供应商 R。 既往已完成的原件废物处理保留 cp_end 结算引用及已记账/剩余携带向量，不再形成当前物理处置；未完成/新增真实义务仍由 cp_end 按原批次/Q另行结算。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_field`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_drilling_mud)
  - 上限：max(H_drilling_mud)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 drilling_mud
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


##### 基本流


###### 化石二氧化碳，排入空气（`fossil_co2`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：仅直接燃料：实测化石 CO2，或以燃料特定碳衡算结合实测碳含量、氧化比例、留存/转出碳；无默认因子。其他物种须有单独实测或物种特定模型卡。 cp_field 对本行另以 original_edition_id/source_event_id/source_row_id 保存信息原件的 source_N0/H/Nrem/current/remaining_after 及 source_B0/Bposted/Brem/Bcurrent/Bremaining_after、完整历史/剩余受益方与容量/一次记账。库存制造或钻机折旧账本不替代原件许可归属账本；历史行只转移原生分摊当量或携带向量，不重新燃烧、取水、耗料、排放或产废。 本行不设供应商 R。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_field`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fossil_co2)
  - 上限：max(H_fossil_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fossil_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：授权核验与交付（`grant`）


#### 输入


##### 产品流


###### 矿产勘探与评价信息使用许可（`incoming_right`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：矿产勘探与评价信息使用许可
- 流属性/单位：物品数量 / item
- 数量规则：仅外购/再许可信息权利：cp_grant 支持已接受授权实际需用的许可单位。递归原件以范围匹配上游数据集终止；不得把委托调查替换为许可。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_grant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_incoming_right)
  - 上限：max(H_incoming_right)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 incoming_right
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 交流电（`grant_electricity`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：按 cp_grant 计量合同准备、来源/质量验证、安全交付与归档访问用电；纳入有归属依据的共享设施份额并仅归一一次。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_grant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grant_electricity)
  - 上限：max(H_grant_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 grant_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 数据归档服务器（`server_asset`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：数据归档服务器
- 流属性/单位：物品数量 / item
- 数量规则：cp_grant 分别记录原生原始数量 N0（item）与独立供应商参考量 R（item），要求 R>0，并记录历史记账、阶段资源小时容量和剩余负担；N/R 仅为无量纲系数；分配含必要闲置预留的实际服务份额，绝不把 N/R 当作台数交换。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_grant`
- 来源：`ghg-product-2011`


##### 废物流


##### 基本流


#### 输出


##### 产品流


###### 矿产勘探与评价信息使用许可（`licensed_output`）

Q 为声明完整期限内已接受且不重复的合同授权单位。每参考流输出 Q/Q = 1 item；被拒工作留在归属分子，不进入 Q。

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：矿产勘探与评价信息使用许可
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_grant`
- 来源：`ghg-product-2011`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


##### 废物流


###### 废数据归档服务器（`weee`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：废数据归档服务器
- 流属性/单位：质量 / kg
- 数量规则：仅实际退役送处理服务器：按 cp_grant 称重与交接，不从台数推断质量；保留原始受益方分配与产生责任 Q。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_grant`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_weee)
  - 上限：max(H_weee)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 weee
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


##### 基本流


### 过程：合同支持与未来事件（`support`）


#### 输入


##### 产品流


###### 交流电（`support_electricity`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：实际合同解释咨询、更正、重交与更新：cp_support 事件计量电力；未来待完成/情景事件单列，保留原授权 Q，并版本化替换。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


###### 铁路旅客运输服务（`rail`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：铁路旅客运输服务
- 流属性/单位：旅客距离 / passenger-km
- 数量规则：仅实际归属支持/现场访问：cp_support 旅客距离、席别、路线及供应商基准；不含采掘后矿产品货运。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`


##### 废物流


##### 基本流


#### 输出


##### 产品流


##### 废物流


##### 基本流


### 过程：废物义务结算（`end`）


#### 输入


##### 产品流


###### 废膨润土钻井泥浆处理服务（`mud_treatment`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：废膨润土钻井泥浆处理服务
- 流属性/单位：已完成处理输入质量 / kg
- 数量规则：仅有证据且匹配实际泥浆化学组成的运营商路线：cp_end 实际完成处理的输入 kg 及供应商 R kg/完整路线边界。发运或接收不等于完成处理。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_end`
- 来源：`ghg-product-2011`


###### 废数据归档服务器回收服务（`server_treatment`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：废数据归档服务器回收服务
- 流属性/单位：已完成处理输入质量 / kg
- 数量规则：仅称重服务器批次实际适配回收：cp_end 完成处理的输入质量；保留原产生 Q 与路线证据；不自动给替代制造抵扣。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_end`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_server_treatment)
  - 上限：max(H_server_treatment)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 server_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


##### 废物流


###### 废膨润土钻井泥浆（`received_mud`）

本原子交换按下述适用条件跨越所属过程边界，由该过程采集协议证明数量与归属。

- 选定流：废膨润土钻井泥浆
- 流属性/单位：质量 / kg
- 数量规则：按 cp_end 实际接收 drilling_mud 同一废物批次，保留原产生者/Q及危险性分类。交接不设虚构供应商参考。
- 数值来源模式：calculated_value (`calculated_value`)
- 适用范围：site_specific (`site_specific`)
- 归一化基准：每参考流
- 基准类型：reference_flow (`reference_flow`)
- 证据类型：calculated_from_collection (`calculated_from_collection`)
- 采集协议：`cp_end`
- 来源：`ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_received_mud)
  - 上限：max(H_received_mud)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 received_mud
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


##### 基本流


#### 输出


##### 产品流


##### 废物流


##### 基本流


## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_order | 优先直接归属与拆分。不可拆共享资源以实测资源需求/预留及一致的完整受益方分母分配，先于上游展开和 Q 归一；无法建立关系时明确备选/经济分配及敏感性，不把版税、储量或产量当默认物理因果。 | ghg-product-2011 |
| original_history | 每一原件/资产行保留 N0、已记账 H、剩余 Nrem=N0−H（均为卡片原生单位）、完整原始向量 B0、历史向量 Bposted 与剩余 Brem。历史自用、历次许可、失败/闲置活动及其他受益方均须在账本，不把历史已记账负担再分配。当前份额 x=Nrem×s，只对剩余负担作用。原生逐行展开与已展开 Brem×s 是互斥路径。 自营来源须由 cp_field 为每原件/来源事件/源行维护独立原件分配账本，覆盖柴油、水、膨润土、钻机归属量、直接CO2和废物；先对库存/资产阶段去重，再保存原件层完整/历史/当前/剩余原生当量与向量及全部受益方。实际物理活动仅发生在原事件；已完成处理继承既有结算，后续真实义务按原批次另记。 | ghg-product-2011 |
| capacity_revision | s 的容量/受益方依据必须独立于金额并有限可审计：信息原件需有完整固定版本受益群或经论证的有限使用容量，资产另有阶段技术容量及资源小时记录。不得假定信息寿命/未来许可数量或机器重量。不能确定未来受益方时保留情景与未解决人工审查。修订仅前瞻重分剩余量，历史冻结；终止/退役残余记给实际责任受益方，完成终端处置后未来容量归零，不能永远悬留负担。 | ghg-product-2011 |
| stock_and_treatment | 原库存物理提取、已记账部分、携带向量及未记账制造当量分列；消耗与不可逆未使用损失均须结算，不能按物理提取重复制造。废物生成/储存/发运/接收/完成分别记账，原批次历史 Q 保留；处理投入按实际完成量及匹配供应商 R 展开，不给单纯物理交接或排放虚构供应商。 | ghg-product-2011 |



## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_origin | origin | seismic; borehole; assay; origin_electricity | 原件行及受益方账本 | edition_id; origin_scope; deposit_type; route; native_row_id; N0; H; Nrem; native_unit; supplier_R; R_unit; conversion; B0; Bposted; Brem; expansion_state; past_beneficiaries; failed_idle; cohort_remaining_capacity; current_share; allocation_reason; revisions; Q; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | 逐原件读调查航迹/测线、钻探日志、样品链/实验室报告、电表、来源合同及历史负担记录；核对供应范围。 汇总规则：先逐行 Nrem×s；互斥选择原生展开或 Brem×s；未定容量留人工审查。 | km; m; item; MJ; 原生向量单位 | 每原件/每修订 | 从原件形成至当前及可论证未来群 | 全来源地域及全部受益方 | 每参考流 | 原件校验和、日志/发票、完整受益方及守恒账本 |
| cp_field | origin | field_diesel; field_water; bentonite; drill_asset; drilling_mud; fossil_co2 | 自营现场、库存/资产及独立原件来源历史账本 | job_id; drilling_metres; survey_route; supplier_overlap; diesel_burn_kg; water_supplied_kg; density; bentonite_kg; stock_open; receipts; consumed; irreversible_unused_loss; stock_close; physical_withdrawal; posted_fraction; carried_vector; unposted_equivalent; rig_N0; rig_H; rig_Nrem; rig_B0; rig_Bposted; rig_Brem; phase_hours_capacity; used_reserved_failed_idle_hours; asset_revision; retirement_residual; fossil_carbon_fraction; oxidized_fraction; retained_exported_carbon; measured_species; compartment; method; mud_generated_kg; mud_composition; mud_water; waste_id; producer; Q; allocation_share; native_unit; supplier_R; R_unit; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state; rig_all_beneficiaries; rig_past_hours; rig_remaining_capacity; rig_current_hours; original_edition_allocation; original_edition_id; source_event_id; source_row_id; source_role; source_native_unit; source_N0; source_H; source_Nrem; source_current; source_remaining_after; source_B0; source_Bposted; source_Brem; source_Bcurrent; source_Bremaining_after; source_posting_ids; source_past_beneficiaries; source_complete_remaining_beneficiaries; source_failed_idle; source_capacity_basis; source_remaining_capacity; source_current_weight; source_all_remaining_weight; source_prospective_revision; source_retirement_residual; source_original_Q; source_expansion_state; original_waste_lot_id; original_waste_generated_history; original_treatment_completed_input_history; original_treatment_Bposted; prior_cp_end_settlement_id; later_duty_id; later_duty_original_Q; source_posting_once 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 逐作业燃料/水表、配方称量、库存收发、钻机台账、按物种排放监测及废物称量；实际化学/工艺决定新增卡。 汇总规则：实物库存守恒；供应展开用未记账当量或携带向量一次；原件分配后归一一次；排放/废物不设 R。 为每版本/事件/源行读取来源原件及完整许可/自用/失败/闲置受益历史；在库存制造和设备阶段账之外，逐行核对 source_N0=source_H+source_current+source_remaining_after 及相应向量；历史 source_H 冻结，只分配 source_Nrem，物理源事件不重发生。已有处理完成记录与原件负担记账不同，引用 cp_end 已完成量及其向量历史，不重复采购处理；后来真实未完成义务单列。 | kg; item; h; m; 原生向量单位 | 每现场作业/资产阶段 | 原始现场事件及原件全历史至当前/有证据剩余受益群和后续义务 | 直接运营现场及所有共享作业 | 每参考流 | 仪表/密度/配方/碳与物种方法、库存及资产历史证据；原件来源行历史、完整受益群、容量证据与 cp_end 既往结算链接 |
| cp_grant | grant | incoming_right; grant_electricity; server_asset; licensed_output; weee | 合同交付/设施及资产记录 | grant_id; version_hash; licensor; beneficiaries; deposit_type; territory; permitted_use; exclusivity; start; end; quality; acceptance; accepted_compatible_Q; rejected_work; right_native_N; native_unit; supplier_R; R_unit; recursion_scope; delivery_meter_kWh; facility_share_basis; server_N0; server_H; server_Nrem; server_B0; server_Bposted; server_Brem; phase_resource_hours; current_reserved_hours; all_beneficiary_hours; failed_idle_hours; remaining_capacity; prospective_revision; retirement_residual; weee_kg; waste_id; generating_Q; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | 核对合同标的/权利链、验收与交付记录、分表/云计量、资产使用及退役称重；失败作业不得删去。 汇总规则：兼容已接受 Q；服务器按剩余原生台数及剩余容量份额，不按 N/R 台数；用电扣除已含供应量。 | item; kWh; MJ; resource-h; kg | 每授权/资产阶段 | 合同全期及资产历史/剩余阶段 | 许可方与实际交付/归档设施及全部共享用户 | 每参考流 | 权利与版本/质量、验收、原始资产/供应参考和用电证据 |
| cp_support | support | support_electricity; rail | 合同事件记录 | event_id; original_grant; original_Q; duty; due_date; actual_scenario_pending; kWh; passenger_count; distance_km; class; route; native_unit; supplier_R; R_unit; conversion; provider_scope; completion; scenario_id; replaced_version; delta; settlement_once; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | 合同排程与工单、电表、实名出行票据/距离及事件完成凭证；情景不用伪造实测。 汇总规则：关联原始 Q；实际替换情景或记差量一次，不能叠加。 | kWh; MJ; passenger-km; event | 每事件/结算 | 完整合同期限含交付后义务 | 实际支持/访问地点 | 每参考流 | 合同/工单/旅程、电表与版本化结算 |
| cp_end | end | received_mud; mud_treatment; server_treatment | 废物责任与完成账本 | waste_id; producer; original_Q; original_allocation_share; composition; hazard; generated_kg; pending_producer_open_kg; pending_producer_close_kg; pending_transit_open_kg; pending_transit_close_kg; pending_operator_open_input_kg; pending_operator_close_input_kg; pending_other_open_kg; pending_other_close_kg; inprocess_pending_input_equivalent_kg; dispatched_kg; received_kg; completed_input_kg; pretreatment_loss_kg; pretreatment_loss_species; pretreatment_loss_compartment; pretreatment_loss_route; pretreatment_loss_evidence; transformation_input_kg; transformation_auxiliary_input_kg; transformation_residue_output_kg; transformation_species_outputs_kg; transformation_other_outputs_kg; transformation_evidence; route; operator; treatment_completion_evidence; native_unit; supplier_R; R_unit; supplier_boundary; actual_scenario_pending; scenario_id; replacement_version; delta; settlement_once; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | 逐批磅单、转移联单、接收回执与实际完成证明；completed_input_kg 是已完成操作所接收的匹配处理输入质量，非残渣质量。pending_open/close 汇总产生者、运输在途、运营商及其他具名保管者的全部未完成量；运营商未完成在制品按原处理输入当量记，并另存实际物质量。处理前损失 仅指处理输入边界之前实测且有单独物种/环境区室或路线证据的损失，不含已完成处理内部转化。内部残渣/排放/其他输出另与输入及辅助投入守恒，不能从 completed_input 再减一次。 汇总规则：分配 completed_input/R 的完整供应向量，内部已含排放不再叠加；原份额/原Q及一次替换保留。 | kg; 原生向量单位 | 每批移交/完成 | 原产生批次至实际完成或明确待完成 | 产生者、运输/暂存及实际运营商 | 每参考流 | 逐保管者输入基准守恒、处理前损失物种/路线证据、完成输入及内部转化分账、原Q和一次结算 |


### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| expand_native | 适用产品/服务投入 | a_i = N_i,allocated / R_i; B_i = a_i × b_i(R_i). N 与 R 须同维且边界相容；R>0；N/R 无量纲。 | N_i; R_i; b_i | 未归一向量 | ghg-product-2011 |
| remaining_share | 原件/资产 | Nrem=N0−H; x_j=Nrem×s_j; s_j=w_j/sum(w_all_remaining); sum(x_j)+Nremaining_after=Nrem. Bposted+sum(B_j)+Bremaining_after=B0。容量必须有独立证据，历史 H 不回写。 | N0; H; Nrem; B0; Bposted; Brem; w_j; w_all_remaining | 当前原生份额或携带向量，二选一 | ghg-product-2011 |
| stock_balance | field_diesel; bentonite | opening+receipts+unused_transfer_in=consumed+irreversible_unused_loss+closing+returns+unused_transfer_out; physical_withdrawal=consumed+irreversible_unused_loss. 另记已记账与携带负担；仅未记账制造当量进入采购展开，或仅释放携带向量一次。 在同一批次、计量状态和期间内，收货、退回与未用调拨互斥。完整调拨不计耗用或损失，接收方承接原数量、已记账历史及未记制造负担。控制边界内的调拨相抵。 | stock_open; receipts; consumed; irreversible_unused_loss; stock_close; posted_fraction; carried_vector | 守恒实物与负担 | ghg-product-2011 |
| electricity_conversion | 电力行 | E_MJ=3.6×E_kWh；先扣重叠供应量再按适用原件/服务份额分配；供应电源/电压/地域另证。 | kWh; allocation_share; overlap | MJ | ghg-product-2011 |
| species_balance | fossil_co2 | CO2 = burned_fuel_kg × measured_fossil_carbon_fraction × oxidized_fraction ×44/12，仅在碳衡算含留存/转出并可核对时使用；CH4/N2O/NOx 等不得复制此式，须各自原件/模型与物种卡。 | burned_fuel_kg; fossil_carbon_fraction; oxidized_fraction; retained_exported_carbon | 排入空气的化石CO2质量（kg） | ghg-product-2011 |
| waste_settlement | end | generated+pending_open=completed_input+pending_close+pretreatment_loss；pending 汇总产生者/在途/运营商（含未完成在制品的输入当量）/其他具名保管者；只扣有独立物种/路线证据的处理前损失。completed_input 为已完成处理的输入kg；内部另核对 completed_input+auxiliary_inputs=residues+species_releases+other_outputs，不重复扣转化损失。completed_input/R 供应展开保留原份额/Q，供应向量已含内部释放时不叠加。 | generated_kg; pending_producer_open_kg; pending_producer_close_kg; pending_transit_open_kg; pending_transit_close_kg; pending_operator_open_input_kg; pending_operator_close_input_kg; pending_other_open_kg; pending_other_close_kg; completed_input_kg; pretreatment_loss_kg; transformation_auxiliary_input_kg; transformation_residue_output_kg; transformation_species_outputs_kg; transformation_other_outputs_kg; supplier_R; original_Q | 实际/待完成/情景分列 | ghg-product-2011 |
| final_normalization | 全部过程 | I=(sum(B_allocated)+direct_species_allocated)/Q；已展开携带量不再除供应 R；所有项只除相同的 Q 一次。 | B_allocated; direct_species_allocated; Q | 每1 item许可清单 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 合成守恒示例

以下数值纯为合成算例，不是默认值或实证：Q=2 个兼容已接受授权，另有失败/闲置作业，其负担已包含分子。一个原件地震来源 N0=120 km，供应 R=20 km，B0=600 向量单位；历史 H=40 km、Bposted=200，剩余80 km/Brem=400。独立证据给剩余容量8个权重单位，当前授权占2、其他受益方占6，所以当前份额20 km/100向量单位，未来剩余60 km/300；40+20+60=120，200+100+300=600。若新证据把当前后剩余权重由6改为3，只前瞻改分余下60 km/300，不改历史60 km/300；若最终不再使用，余量记给责任终止群并置未来容量0。

当前交付电力30 kWh=108 MJ，供应 R=36 MJ、向量9/该R，展开为27；与原件来源100合并后除 Q 一次得63.5向量单位/item。服务器原生 N0=2 item，R=2 item，B0=80；历史0.5 item/20向量，剩余1.5 item/60向量；当前与全部剩余容量为20/60资源小时，当前0.5 item/20向量，余1 item/40，0.5+0.5+1=2，20+20+40=80。N/R=0.25 是当前展开系数，不是0.25台。

旧膨润土库存10 kg全部携带未结算制造向量50，已记账制造0，当前消耗3 kg、不可逆未用损失1 kg、余6 kg；物理提取4 kg，当前释放20、余30向量，未再采购展开4 kg；若其制造已全部记账，未记账当量为0而不是再释放50。湿泥浆另称重10 kg（包括水，不能据此反推膨润土采购）；完成处理输入8 kg、待处理2 kg，供应R=4 kg、向量6/R，当前实际处理12向量，按原Q=2为6/item；剩余2 kg为待完成而非已处理。情景此前覆盖10 kg为15向量时，更新为实际8 kg的12加余2 kg情景3，不能把原15再加12；以后完成余量只替换其3或记差量一次。上述各例是不同账本演示，不合并为环境结果。

### 历史自营现场与处理输入守恒合成例

下例仍为独立合成账本演示，不是默认工艺。历史现场事件只发生一次，原件完整受益方证据给原始份额：历史40%，当前20%，未来40%；当前 Q=2，当前占剩余容量权重2/6。下表 N 列为来源行原生归属当量，不代表当前重新发生的物理活动；B 列为该行上游示意向量单位，CO2 行单独保留 kg 物种向量，废物交接不设环境供应向量。库存/设备阶段去重已先完成，不能以其历史替代此原件账本。

| source_row | unit | N0 | H | Nrem | current | remaining_after | supplier R | B0 | Bposted | Brem | Bcurrent | Bremaining_after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| field_diesel | kg | 100 | 40 | 60 | 20 | 40 | 25 kg | 200 | 80 | 120 | 40 | 80 |
| field_water | kg | 200 | 80 | 120 | 40 | 80 | 100 kg | 20 | 8 | 12 | 4 | 8 |
| bentonite | kg | 20 | 8 | 12 | 4 | 8 | 10 kg | 10 | 4 | 6 | 2 | 4 |
| drill_asset | item | 0.4 | 0.16 | 0.24 | 0.08 | 0.16 | 2 item | 20 | 8 | 12 | 4 | 8 |
| fossil_co2 | kg CO2 | 300 | 120 | 180 | 60 | 120 | — | 300 kg CO2 | 120 kg CO2 | 180 kg CO2 | 60 kg CO2 | 120 kg CO2 |
| drilling_mud | kg | 240 | 96 | 144 | 48 | 96 | — | — | — | — | — | — |
| mud_treatment (历史已完成量) | 投入质量kg | 240 | 96 | 144 | 48 | 96 | 60 kg | 48 | 19.2 | 28.8 | 9.6 | 19.2 |

逐行 N0=H+current+remaining_after 且 Nrem=current+remaining_after；有向量的行同样守恒 B0=Bposted+Bcurrent+Bremaining_after。当前柴油原件当量20 kg/供应R25 kg×50向量/R=40向量；按Q=2为20向量/item。当前直接CO2携带60 kg，即30 kg/item，不新燃烧或新排放，也不设R。原件泥浆240 kg在历史已全部完成处理；96/48/96 kg只是信息原件归属当量，绝不重新生成48 kg或采购48 kg处理。实际完整旧处理输入240/R60×12向量/R=48，当前仅携带其未记账份额9.6，再按Q=2为4.8向量/item；该份额与历史19.2和未来19.2守恒，完成事实不等于已全部分摊。若未来发生真实新增/未完成义务，cp_end 以独立事件、原批次与原Q结算，不把既往完成量重记。

处理输入与内部转化另举一例：当期无新生成、期初待完成12 kg（产生者3、在途2、运营商7），处理前实测损失0；已完成处理输入10 kg，期末待完成2 kg（产生者0、在途0、运营商2），所以12=10+2+0。该已完成操作无辅助物料，内部10 kg输入变为8 kg残渣与2 kg实测水蒸气释放，10=8+2；水蒸气是已完成处理的内部物种输出，不得把保管账写成12=10+2+2。处理供应R=5 kg输入、向量4/R，实际向量10/5×4=8，原Q=2时4/item；供应向量已含该内部释放，不另叠加。余2 kg继续待完成。若此前12 kg全量情景为9.6向量，更新为实际8加剩余2 kg情景1.6，仍为9.6；后来只替换余1.6或记其差量一次。真实处理前损失另按实际物种/区室/路线建卡，不得使用无证据“损失”填平存量。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| origin_completeness | origin | 全部地质信息来源、失败/闲置活动、受益方/历史/容量缺口必须显式；没有完整上游或原子卡则不能声称完整。 | cp_origin; cp_field |
| identity_quality | all | 未核验服务/物质UUID与其支持字段留空；实际流必须具体并先核验属性/单位/供应范围。 | 官方直读对象; 前景来源记录 |
| temporal_quality | all | 原件年份、地域、地质/技术、许可版本、Q兼容性及未来情景一致性；因资料老旧而不能假定零负担。 | 所有采集协议 |
| complete_events | support; end | 无已完成证明的支持/处理只能情景或待完成；原始Q/责任不可迁至新许可。 | cp_support; cp_end |



## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_identity | 核验完整限定信息、73350信息许可适用性、已接受兼容Q>0；金额/矿产品/储量不能代替服务。 | un-cpc-2025 |
| validate_ledgers | 检查实际各行属性/原生单位、协议过程归属、适用供应投入的 N 与 R 单位相容且 R>0（允许有实际证据的零分子）、历史/剩余/当前守恒、受益方/失败闲置容量、库存损失、互斥来源路径及只归一一次。 | ghg-product-2011 |
| validate_coverage | 无法取得完整地震/钻探/样品/解释来源、其他适用化学品/物种、遗留资产或未来义务证据时，结果为不完整/人工审查；不得用示例默认填充或宣称方法批准。 | ghg-product-2011 |
| validate_waste | 逐批验证质量与完成凭证、生成者原Q、实际/待完成/情景的互斥一次结算；终端退役后不得留下未来技术容量分摊残余。 | ghg-product-2011 |
| verify_stock_transfers | 逐批核对调出与接收记录，查明差额后再结账，不得把未解释差额当成损耗。 | ghg-product-2011 |



## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 信息许可前景服务数据集；原件/供应参考完整后可供递归使用 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 适用地域/版本/用途/质量/期限下的信息许可建模及有证据的比较 |
| excluded_use | 采掘许可、整矿环境绩效、矿石/油气默认强度、政策合规或节排断言 |
| required_metadata | 全限定信息、Q、原件及版本、原生与供应R、分配/历史、合同事件与废物责任 |
| required_quality_disclosure | 实测/模型/情景、UUID及来源缺口、容量/受益方不确定性、排除项与边界敏感性 |
| update_trigger | 信息/权利版本、质量/地域/期限、原件剩余容量、合同/废物实际结算、供应资料变化 |



## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes 30Jun2025, PDF402–404; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整733父类与73350信息许可识别/邻界；不提供环境方法。 |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF30,33,38,44,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般碳方法的功能/服务量质量期限、边界及分配层级；本原生账本/归一算法为显式候选采集规则，不是行业默认或全影响认证。 |
| wipo-licensing-2015 | official_guidance | WIPO, Successful Technology Licensing, second edition (2015), PDF4,7–9,18–19,32; https://www.wipo.int/edocs/pubdocs/en/licensing/903/wipo_pub_903.pdf | 历史商业语境中许可标的、实际知识交付/验收、更新与支持职责；不采纳法律建议、不作为现行法律/环境因子/容量或分摊公式。 |
