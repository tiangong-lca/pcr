---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paper-and-paperboard
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 原封办公纸包私人消费者专门店零售

## 1. 范围与适用性

本候选方法覆盖全新未用完整独立原封声明纸幅、标称定量及每包张数的白色办公印刷纸包，实体纸品专门柜台私人非经营零售，适用受支持的actual_article及class_scope规则。品牌SKU、实际纸纤维填料表面处理、地区标签批次、制造路线、原包材和外箱包数BOM为g字段，不设Navigator/Universal/每箱五包门槛。声明纸幅/定量/张数用于识别实际配置，不证明实际净重纯纤维或精确未涂布子类；一完整原包为一服务，不按张数计服务。须实际纸包水分状态测量及来源原生D换算，开外箱不拆切单包，按实际兼容包数守恒外箱份额，不默认5。排除无独立包装散张/拆印重包/批发远程配送。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paper-and-paperboard |
| classification_refs | CPC 3.0 62294 — Specialized store retail trade services, of paper and paperboard; 实际子集为 narrower，321 且排除 32194；不是整个分类末级的等价覆盖 |
| covered_products | 全新未用完整独立原封声明纸幅、标称定量及每包张数的白色办公印刷纸包，实体纸品专门柜台私人非经营零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 无独立包装的散装纸张；单包拆封印刷裁切重包、纸浆、32194所列产品、企业批发/远程配送 |
| representative_product | 实际地区/标签版本/批次已匹配的 Navigator Universal A4 80 g/m² 500 张完整原封包；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 店内收货→按独立有据的实际内装包数开原运输外箱（不拆单包材）→货架存放→电子支付柜台验收→私人非营业最终消费者自提 |
| market_state | 未使用、完整出厂封装；拒收、解除、退回、转移、丢失和废物分开记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一次合格原封纸包零售交付服务 |
| 数量要求 | 1 Item(s) |
| 性能要求 | SKU/地区/标签/批次及原独立包材完整符合，私人非营业零售目的已核，最终验收仍有效；不声称纸张印刷表现 |
| 使用寿命或周期 | 从实际收货至最终有效柜台交付及可归属资源/废物终末；全量保留更正历史 |
| reference_flow_link | retail_handover |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 最终有效的原封办公纸包零售交付服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | actual_SKU; region; lot; label_revision; original_ream_ID; intact_factory_wrapper; private_nonbusiness_retail_channel; receiving_and_handover_gates; Q_version; facility_route; source_stage_register; period_and_owner_scope; configuration_ID; 纸幅、标称定量、每原封包正整数张数、纤维/填料/表面处理、水分基准及外箱实际内包数; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_reference | retail_handover | 物品数量 | Item(s) | 仅以唯一最终有效完整交付计数；1 Item(s) 是服务，不是标称纸净质量。 |
| same_reference | all inventory rows |  |  | 所有非参考数量先得独立实际原生分子及所有权，再仅除 Q 一次；Q=0 不归一。每卡属性/单位按自身实际物理对象，不把 kg/h/t*km 冒充数量。 |
| electricity_units | electricity | 净热值, 低位热值 | MJ | kWh 至 MJ 仅乘 3.6 一次，是单位换算而非排放因子；交流电身份不证明供应商、电压或组合。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际门店收货 gate 完整出厂原封纸包与原运输外箱 |
| starting_condition_role | foreground_gate |
| product_classification_scope | CPC 3.0 62294 的窄零售服务子集，不含 32194 |
| recursive_input_rule | 继续退回/转移保留原身份及来源责任；不得在同原包每次流转重新制造 |
| upstream_dataset_requirement | 原封原包 W、入店 I、独立外箱、资产及各支持/终末来源的完整原生 B/D/阶段证据 |
| disclosure | 实际 SKU/批次/状态、站点/期间、所有者/版本及科学/身份/现场待核条件 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：纸幅、标称定量、每原封包正整数张数、纤维/填料/表面处理、水分基准及外箱实际内包数。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 |  |
| scope_gate | store; cp_accept | 仅接纳有买方目的及渠道证据的专营店面向私人非营业最终消费者的到店零售；排除企业/批发采购（即使自用）、远程下单、零售商配送、打印、单纸包拆封、纸张分切、单纸包重包、无独立包装散张、纸浆和非办公纸品。原运输外箱开箱包含在内，独立于纸张分切或原封单纸包拆封。同一完整原包以后符合条件的最终消费者再售仍可纳入，并须保留完整历史。 | un-cpc-3-62294; navigator-universal |
| actual_article | failed_original_ream; retail_handover; cp_origin | 固定实际厂家地区SKU标签版本批次original_ream_ID、完整原包材及实际声明白色办公纸的纸幅、标称定量及原包张数配置。品牌依分别g证据变化，不设Navigator/Universal/五包外箱要求。核验供方完整纤维填料表面处理加工及纸包材外箱BOM来源边界与实际原数量，标签不证明纯纤维精确未涂布子类或面积乘克重为实际质量。案例仅证明销售配置，不证明门店库存交易净质量寿命因子合规，不卡纸节墨平滑宣传不作标准系数。实际外箱包数份额逐原件记录守恒，不假定5；仅开外箱保留原封包。实体专门店私人非经营最终消费者电子柜台自提及scope_gate排除仍强制，不打印裁切拆包重包远程配送。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | navigator-universal |
| class_scope | all inventory rows | 可复用类别：全新未用完整独立原封声明纸幅、标称定量及每包张数的白色办公印刷纸包，实体纸品专门柜台私人非经营零售。品牌SKU、实际纸纤维填料表面处理、地区标签批次、制造路线、原包材和外箱包数BOM为g字段，不设Navigator/Universal/每箱五包门槛。声明纸幅/定量/张数用于识别实际配置，不证明实际净重纯纤维或精确未涂布子类；一完整原包为一服务，不按张数计服务。须实际纸包水分状态测量及来源原生D换算，开外箱不拆切单包，按实际兼容包数守恒外箱份额，不默认5。排除无独立包装散张/拆印重包/批发远程配送。 采集前按厂家/场址/地区、实际纸张/纤维/填料/表面处理身份、造纸路线、地区标签/批次、原包材/外箱BOM及实际内装数、同状态原封毛质量实测及供应商放行/验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-3-62294; navigator-universal |
| foreground_gate | store; support; residual | 始于店内收货 gate 实际接收出厂原封纸包及原运输外箱；止于柜台最终有效交付，同时覆盖全部可归属失败/退回/留存原包、支持资源生命周期及零售商控制废物直至已验证终末去向。排除消费者提货后交通及成功交付商品的使用/处置。失败原包由零售商负责的入店运输仅按 origin_restore 恢复一次。 |  |
| eligible_facility | store; cp_energy; cp_assets | 本有界路线使用电阻空间加热、电动新风通风、电子 POS/支付、宽带和监控。数据完整前，须覆盖全期间所服务区域、房东/共享供给、临时设备、待机及闭店时段，证实本路线无制冷剂回路、燃烧或外购蒸汽/热；未知即不完整。存在这些设备的门店在本 PCR 明确修订前不属本特定路线，不得省略必要资源。不提供额外提袋、纸质小票、线上下单或配送；保留实际缺席及电子收据服务证据。 |  |
| complete_sources | cp_assets; cp_network; cp_payment; cp_cleaning; cp_sanitary; cp_intervention; cp_treatment; cp_partial; cp_freight | 每个 V 须为可独立检查的完整原生来源，声明原生单位、独立实际 D、实际消耗原生量 B、地域/时间/状态、原始 stage_ID 登记及底层资源记录。先恢复 V*B/D，再确定目标所有权；不得把目标交付数作为原生 D。采集供应商原始电力/燃料/材料/水、资产/寿命、劳动支持及实际残余/排放/接收介质，并含计量/校准/参考/计时资源来源、所含运输及终末阶段。须有具体清单和完整互斥包含关系，不得采用费用排放因子或不明全支持向量。缺供应商、来源或分母均阻碍完成。 |  |
| stage_exclusivity | all inventory rows | 每个原始资源阶段在 stage_ID、source_ID、owner_ID、pool_ID 和版本中恰归一次。店内交流电排除供应商已含电；店内资产排除供应商设备及建筑来源已含固定灯具。无完整发生证据不得假定提袋/小票打印来源为零。实际发生但未表示的材料、资产或基本流释放会阻碍适用性/完整性，不得隐藏于现有载体或差额。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| store | 门店收货、库存与交付 | required | 实际发生量全保留 | foreground | 每参考流 |
| support | 明确的店面支持服务 | required | 按固定原生合同及所有权 | support | 每参考流 |
| residual | 废物保管、运输与处理 | required | 已发生活动即计，未知不为零 | end_of_life | 每参考流 |

### 过程：门店收货、库存与交付（`store`）

#### 输入

##### 产品流

###### 原始出厂原封白色办公纸包（`failed_original_ream`）

仅最终划入 F 的原包在此承担原供应商 gate 制造 W 与实际原入店 I。本卡是原始原封投入状态，不是当前损坏废物状态。

- 选定流：原始出厂原封白色办公纸包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_origin`
- 来源：`navigator-universal`

###### 完整瓦楞纤维纸板运输外箱（`transit_carton`）

每实际接收原外箱均按含胶黏剂及原标识的完整制造外箱计，无论后续开箱、留存、丢失或报废，保留其自身来源与入店一次。

- 选定流：完整瓦楞纤维纸板运输外箱
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C_carton / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_carton`
- 来源：`navigator-universal`

###### 电力，交流电（`electricity`）

使用点交流电用于店内照明、电阻加热、通风、秤、POS、路由器和摄像设备。电压、供应商及组合须另行采集。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 * K_target / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_energy`
- 来源：

###### 完整零售单元建筑围护及固定照明安装（`asset_building`）

每个实际实例 a 使用自身完整 BOM/来源、净楼面 m2*h 暴露 e_a 及同单位寿命 L_a；A_building=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_building 乘任意代表来源。

- 选定流：完整零售单元建筑围护及固定照明安装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_building / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整纸品储存货架（`asset_rack`）

每个实际实例 a 使用自身完整 BOM/来源、净层板支承 m2*h 暴露 e_a 及同单位寿命 L_a；A_rack=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_rack 乘任意代表来源。

- 选定流：完整纸品储存货架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_rack / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整零售结账柜台（`asset_counter`）

每个实际实例 a 使用自身完整 BOM/来源、工作位 h 暴露 e_a 及同单位寿命 L_a；A_counter=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_counter 乘任意代表来源。

- 选定流：完整零售结账柜台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_counter / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整手动开箱刀（`asset_knife`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_knife=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_knife 乘任意代表来源。

- 选定流：完整手动开箱刀
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_knife / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整手动托盘搬运车（`asset_truck`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_truck=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_truck 乘任意代表来源。

- 选定流：完整手动托盘搬运车
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_truck / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整零售称重秤（`asset_scale`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_scale=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_scale 乘任意代表来源。

- 选定流：完整零售称重秤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_scale / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整电阻式空间加热器（`asset_heater`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_heater=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_heater 乘任意代表来源。

- 选定流：完整电阻式空间加热器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_heater / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整电动通风机（`asset_fan`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_fan=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_fan 乘任意代表来源。

- 选定流：完整电动通风机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_fan / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整电子 POS 终端（`asset_pos`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_pos=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_pos 乘任意代表来源。

- 选定流：完整电子 POS 终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_pos / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整固定宽带路由器（`asset_router`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_router=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_router 乘任意代表来源。

- 选定流：完整固定宽带路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_router / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整店内闭路监控系统（`asset_camera`）

每个实际实例 a 使用自身完整 BOM/来源、设备 h 暴露 e_a 及同单位寿命 L_a；A_camera=sum_a e_a/L_a。环境量为 sum_a f_a*V_asset_a，不得以 A_camera 乘任意代表来源。

- 选定流：完整店内闭路监控系统
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_camera / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

#### 输出

##### 产品流

###### 最终有效的原封办公纸包零售交付服务（`retail_handover`）

一个完整原包通过 SKU/批次/标签、实物完整性、零售渠道及最终验收 gate。标称张数和克重定义商品，不计量净 kg。

- 选定流：最终有效的原封办公纸包零售交付服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值 (`fixed_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：方法公式 (`method_formula`)
- 采集协议：`cp_accept`
- 来源：`navigator-universal`

### 过程：明确的店面支持服务（`support`）

#### 输入

##### 产品流

###### 固定宽带接入预留服务小时（`broadband`）

原生来源包括供应商侧接入/骨干、数据中心、电力、设备、维护和终末阶段；排除店内路由器及其电力。

- 选定流：固定宽带接入预留服务小时
- 流属性/单位：时间 / h
- 数量规则：B_net / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_network`
- 来源：

###### 电子支付收单账户预留小时服务（`payment`）

原生账户预留小时涵盖实际成功、拒绝、中止、部分请求及已消耗的非处理容量；排除店内 POS 和本地电力。

- 选定流：电子支付收单账户预留小时服务
- 流属性/单位：时间 / h
- 数量规则：B_pay / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_payment`
- 来源：

###### 专属零售单元清洁部署小时服务（`cleaning`）

一次完整原始专属班组部署包括出行、准备、等待、完整/部分清洁、投加物、水、设备及实际废水/固废去向；店内不再重复列清洁投入。

- 选定流：专属零售单元清洁部署小时服务
- 流属性/单位：时间 / h
- 数量规则：B_clean / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_cleaning`
- 来源：

###### 持续维护的共享员工卫生间设施小时服务（`sanitary`）

明确的持续维护卫生间服务包含水、肥皂、厕纸、设施、照明、清洁、废水和终末残余；排除店内楼面与店面清洁。

- 选定流：持续维护的共享员工卫生间设施小时服务
- 流属性/单位：时间 / h
- 数量规则：B_san / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_sanitary`
- 来源：

###### 专属零售资产维护校准部署小时服务（`intervention`）

每次干预有一个 asset_ID 与目标；其来源含实际零件、砝码/参考设备、校准、能源、技师出行、准备、失败/部分作业和去向；不得把证书或机械时钟视为无环境负荷。

- 选定流：专属零售资产维护校准部署小时服务
- 流属性/单位：时间 / h
- 数量规则：B_int / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_intervention`
- 来源：

### 过程：废物保管、运输与处理（`residual`）

#### 输入

##### 产品流

###### 不可用完整办公纸包完整再生纤维处理服务（`treat_ream`）

仅独立匹配且有完整最终处理证据的唯一原始处理前份额进入 U；发运及接收方入厂不是完成。

- 选定流：不可用完整办公纸包完整再生纤维处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_ream / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`
- 来源：

###### 废弃完整瓦楞外箱完整再生纤维处理服务（`treat_carton`）

仅独立匹配且有完整最终处理证据的唯一原始处理前份额进入 U；发运及接收方入厂不是完成。

- 选定流：废弃完整瓦楞外箱完整再生纤维处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_carton / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`
- 来源：

###### 专属再生纤维处理线部分执行及准备小时服务（`partial_treatment`）

实际专属作业时钟覆盖准备、等待及未完成处理，即使 U=0 亦保留；阶段 ID 防止后续完整来源重复收费。

- 选定流：专属再生纤维处理线部分执行及准备小时服务
- 流属性/单位：时间 / h
- 数量规则：H_partial / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_partial`
- 来源：

###### 质量约束的载货废物公路运输（`freight_loaded`）

独立的实际原生阶段来源包括车辆制造、运行、驾驶支持、维护及终末责任。本卡与原商品入店 I 及接收方准备/处理互斥。

- 选定流：质量约束的载货废物公路运输
- 流属性/单位：质量距离 / t*km
- 数量规则：T_loaded / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_freight`
- 来源：

###### 废物车辆空驶调位服务（`freight_empty`）

独立的实际原生阶段来源包括车辆制造、运行、驾驶支持、维护及终末责任。本卡与原商品入店 I 及接收方准备/处理互斥。

- 选定流：废物车辆空驶调位服务
- 流属性/单位：距离 / km
- 数量规则：K_empty / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_freight`
- 来源：

###### 废物车辆实际静止服务（`freight_idle`）

独立的实际原生阶段来源包括车辆制造、运行、驾驶支持、维护及终末责任。本卡与原商品入店 I 及接收方准备/处理互斥。

- 选定流：废物车辆实际静止服务
- 流属性/单位：时间 / h
- 数量规则：H_idle / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_freight`
- 来源：

#### 输出

##### 废物流

###### 不可用完整办公纸包（`waste_ream`）

实际完整载体离开店内保管。原供应商投入为原封状态；当前拒收对象可以封口损坏，但须保留全部原纸品/包装对象，并按实测封口/水分/污染状态取得实际接收方准入；纸、包材、胶黏剂及内含物不再另作废物或排放重复计。当前实测质量独立于原始来源责任。

- 选定流：不可用完整办公纸包
- 流属性/单位：质量 / kg
- 数量规则：D_ream / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_carriers`
- 来源：

###### 废弃完整瓦楞纤维纸板运输外箱（`waste_carton`）

实际使用后的空运输外箱于开箱后离开门店保管，保留完整原瓦楞组件、胶黏剂和标识。记录实际已开/折叠状态、当前实测质量、水分/污损/污染状态及实际接收方对该状态准入。本卡为已开空外箱，不是原封纸包。完整载体及内含物不得另作废物或排放重复计；当前质量独立于原完整外箱制造和入店责任。

- 选定流：废弃完整瓦楞纤维纸板运输外箱
- 流属性/单位：质量 / kg
- 数量规则：D_carton / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_carriers`
- 来源：

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| owner_priority | all inventory rows | 优先采用直接实测物理划分。在得知成功与否前保留原始所有者分配。其余每层共享按下列固定同单位驱动覆盖所有受益者、失败、空闲/预留及非目标目的；来源活动为正时，其独立实测完整分母必须为正。所有所有者份额和为一；未知份额属不完整，不得重新归一或塞给最后受益者。 |  |
| origin_partition | failed_original_ream; cp_origin | 每个 original_ream_ID 有一个互斥终末责任：S（最终有效合格交付）、F（零售最终报废/确认丢失）、T（保留来源责任的继续供应商退回/转移）、O（尚未解决/留存）。本增量服务排除 S 商品制造但不赋予抵扣；F 恰承担一次 W 及实际入店 I；T/O 保留未解决责任直至后续去向。不得删除 T/O 来源历史或在同原包再售时再加制造。W 覆盖供应商发运 gate 完整原封纸包，明确排除外箱来源。供应商退回再用无自动抵扣；后续 F 会重分类原来源及旧池。 |  |
| asset_owner_map | cp_assets | 建筑 a 使用实际零售单元实测净楼面多边形，重叠取并集并扣孔洞。货架 a 在各 shelf_level_ID 内同样处理，再加各不同层板净面积，即使 XY 重叠亦分别计。柜台 a 使用实际预留工作位小时。开箱刀、搬运车、秤、加热器、风机、POS、路由器及完整监控系统采用实物设备小时、单一实际对象时钟及原预留所有者。区间 i 中 duration_i=interval_end_i-interval_start_i 秒，h_i=duration_i/3600；建筑/货架 e_a_target=sum_i area_a_i*h_i*share_a_i，其他资产为 sum_i h_i*share_a_i。份额为面向每一原始目的（含空闲时段）的实测预留楼面/层板/工作位/设备分配，不得按收入或交付数分配。各实例独立来源，数量 sum_a f_a，向量 sum_a f_a*V_asset_a。 |  |
| asset_lifetime | cp_assets; cp_intervention | 每个实际 a 的 f_a=e_a_target/L_a，L_a 为独立证据支持、物理量维度及层板/配置集合完全相同的预期全寿命服务暴露。L_a 必须覆盖跨所有期间/所有者的累计实测暴露；sum_owner_period f_a<=1。V_asset_a 是恢复的单实例来源 V_source_a*native_B_a/native_D_a，含完整资产 BOM 制造、安装及单独标识的终末生命周期阶段，排除运行与干预来源。终末责任仅按寿命份额计一次，不得 f_a 平方或全给退役期。退役时以最终实际总 E_a 替换预期 L_a，并替换 V_source_a 中实际终末阶段并重算 V_asset_a；对每个旧池及旧 Q 保留带符号更正。V_source_a 或寿命修订均重算全历史。不虚构代表设备质量或推测终末去向；缺乏有据生命周期分项须保持待完成。 |  |
| service_owners | support; cp_staff | 网络和支付采用所有原生受益者实际预留连接/账户 h，含非处理及失败/部分请求；阶段来源仅覆盖其供应商侧边界。专属清洁作业部署人时涵盖全部实际班组出行/准备/等待/执行/收尾时钟；共享班组须有物理分离的原始作业时钟，不得以总量除清洁面积。卫生间设施 h 每区间按各实际有权所有者明确预留的使用者人时分配；员工实际 person_ID 须连原 shift_ID，访客/顾客有自身实测访问窗口，不得借员工班次。保留空闲预留使用权所有者。店员时间线按原任务/预留所有者划分，覆盖收货/开箱、销售、失败、库存、管理及空闲。H_staff 仅为所有权/对账驱动，不是劳动 Product 投入或独立购入派遣服务。不得接通用劳动背景或工资排放因子，亦不得重复定义来源已含员工支持；排除通勤及膳食。 |  |
| intervention_owners | intervention; cp_intervention | 每次资产干预 j 具有完整实际部署人时 B_j、以人时计的原生 D_j 及完整阶段来源 V_j。恢复 V_j*B_j/D_j 后，按同单位暴露 e_j/L_remaining_j 及完整余寿命所有者历史分给干预后受益者；干预前 f_j=0。校准/计量作业含实际砝码、参考仪器、能源状态、计时、技师支持和运输，须包含于本来源或一个精确互斥父阶段。所含阶段更正须替换原来源内该阶段 V 并传播至旧所有者/Q；仅独立实际原生计量更正才改 D。 |  |
| no_credit | residual; cp_treatment | 不采用经济分配、替代产品抵扣或自动回收抵扣。实物废物、来源责任及处理服务活动采用不同账本。退回绝不创建第二次原商品/外箱投入；即使当前 D=0，历史库存产生的独立实测处理活动仍保留。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | store | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_accept | store | retail_handover | 不可变链接原始账本 | ledger_ID; record_ID; original_ream_ID; SKU; region; lot; label_revision; intact_status; order_ID; customer_purpose; channel; gate_time; acceptance_ID; physical_event; financial_event; rescission_status; final_state; pool_ID; version | 门店保管人于柜台记录每次原包交付/拒收/实物退回/无移动更正及支付状态，并保留买方零售目的证据；最终审查独立链接原包及唯一仍有效验收，保留更正链和全部旧 Q。 汇总方法：Q=唯一最终有效原包验收之和；每参考流 | Item(s)；时间戳；分类状态 | 逐事件及最终关账 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 柜台证据、SKU/标签照片、签收及历史审计 |
| cp_origin | store | failed_original_ream | 不可变链接原始账本 |ledger_ID; record_ID; original_ream_ID; receiving_ID; supplier_gate; SKU; lot; gate_gross_kg; W_source_ID; W_B; W_D; W_V; I_source_ID; I_leg_ID; I_stage_type; I_all_cargo_kg; I_owner_gross_kg; I_reserved_kg; I_all_reserved_kg; I_distance_km; I_clock_start; I_clock_end; I_B; I_D; I_V; native_unit; stage_ID; terminal_SFTO; source_owner_ID; pool_ID; version;configuration_g;manufacturer_site_ID;paper_fibre_filler_record_ID;surface_treatment_record_ID;papermaking_route;wrapper_BOM_ID;actual_moisture_state;regional_release_ID |供应商来源保管人独立记录各原生入店装载 gate 的原封原包实际毛 kg 为 I_owner_gross_kg 及全所有者载荷 kg；店内收货毛 kg 是独立 QA，不得替代不同原状态。收货保管人保持出厂原包不拆封，用经校准秤固定原包 ID 和实际收货毛 kg，链接原完整封装对象供应商来源 W 与实际运输 I。供应商来源保管人提供独立原生单位/B/D 及阶段清单；不得从当前废物 kg 推断 W。完整原包 W 含原包材而排除外箱。原入店 I 是实际载货 t*km、空驶 km 与静止 h 阶段来源的互斥集合，采用 freight_stages 相同固定质量约束、实测全货/原预约 kg 规则；各原生 B/D 保持各自单位并含已消耗失败/空载/空闲活动。其原入店来源/路段记录与废物路段独立，任何共享视图仅读同一不可变原 ledger_ID/record_ID 一次。准入送货合同由承运人保留供应商托盘/打包带/装载载体；其制造、实际退回再用及终末责任含于原 I 服务，不得免费丢弃或再作店内资产/废物。若有零售商留存额外载体，须明确表示后本路线才可完成。 汇总方法：N_F=唯一 F 数量；保留 sum_F(W_V*W_B/W_D + sum_stage I_V*I_B/I_D*I_owner_share)，再仅除 Q 一次；每参考流 记录实际configuration_g、厂家场址、纸张/纤维/填料/表面处理身份、造纸路线、包材BOM、实际水分状态及地区供应放行的同批原记录；这些字段逐实际类别成员独立有据，标称克重张数及Navigator案例均不提供实际质量、纯纤维组成或通用来源。 | Item(s)；收货毛质量kg；W_B/W_D为Item(s)；I_B/I_D逐阶段分别使用同一原生t*km、km或h | 逐原包收货及每次去向更改 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 原供应商/BOM 与货运记录、秤校准及来源阶段审计 |
| cp_carton | store | transit_carton | 不可变链接原始账本 | ledger_ID; record_ID; original_carton_ID; receiving_ID; receipt_time; supplier_packing_record_ID; supplier_packing_count; m0_c; I_carton_load_kg; I_carton_load_gate; I_all_payload_kg; supplier_original_empty_carton_scale_record; opened_full_carton_gross_kg; opened_child_gross_kg; child_original_ream_IDs; purpose_child_count; Wc_source_ID; Wc_B; Wc_D; Wc_V; Ic_source_ID; Ic_stage_type; Ic_owner_reserved_kg; Ic_all_reserved_kg; Ic_B; Ic_D; Ic_V; state; stage_ID; pool_ID; version | 每次实际原收货时，收货保管人记录 original_carton_ID、receiving_ID 及 receipt_time，并取得独立供应商原装箱/计数和原包目的证据，以及原生 Wc 与原装载 gate 的 Ic 来源。已开、未开、留存及开箱前丢失/报废外箱均须有该收货记录；缺装箱/数量/来源证据保留为不完整，不得省略或从标称容量推断。 对每个实际开箱外箱，在实际开箱 gate 的同一实测状态未变开箱事件内，用经校准秤称满箱、同一原封纸包及同一完整空箱。m0_c kg 仅记录实际首次开箱皮重 QA，用满箱毛量减同原包毛量之和对账独立空箱称量。未开/丢失/报废外箱以独立供应商装箱记录保留原来源/原包目的；不得虚构开箱 QA，亦不得用它确定制造或装载 gate 的 I。记录状态/不确定度；不得假定组件或水分交换不存在。数实际原始内装纸包；p_c 为目标原包目的数除全部实际原包数，包含失败、转移和未结库存。若称量前状态/组件改变，不得以以后湿质量替代；须取得同原箱可追溯早期皮重，否则不完整。 汇总方法：C_carton=sum_c p_c 完整原箱，与 sum_c p_c*(Wc_V*Wc_B/Wc_D+sum_stage Ic_V*Ic_B/Ic_D*Ic_owner_share)，仅除 Q 一次；每参考流 | m0_c为kg；原包数为Item(s)；Wc_B/Wc_D为Item(s)；Ic_B/Ic_D逐阶段分别使用同一原生t*km、km或h | 每次实际原收货及供应商装箱/来源核查；每次实际首次开箱 QA；每次保管/去向/来源更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 匹配外箱/原包、原空箱状态质量、供应商原生来源及阶段排除 |
| cp_energy | store | electricity | 不可变链接原始账本 | ledger_ID; record_ID; meter_ID; segment_ID; start_time; end_time; start_kWh; end_kWh; correction_kWh; reset_endpoints; submeter_ID; parent_inclusion; branch_asset_ID; reservation_owner; share; supply_voltage; supplier; stage_ID | 能源保管人读取同仪表无复位区间，保留实际复位/更换端点及真值减示值的带符号校准更正一次。仅扣除证实已包含的子表一次，独立表分开保留。先用直接支路；共享加热/风机/照明回路按实测服务净楼面 m2*h 的所有目的预留份额，POS/秤/路由器/监控回路按实际物理设备 h 预留份额。未计量混合负荷若缺完整拆分即不完整。 汇总方法：K_target=sum 更正支路 kWh*实际全所有者份额；3.6*K_target/Q MJ；每参考流 | kWh；秒；所列支路驱动量为m2*h或设备h | 逐表区间及复位；完整服务时钟 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 仪表安装图、无复位读数、校准、房东/共享/待机/闭店覆盖 |
| cp_assets | store | asset_building; asset_rack; asset_counter; asset_knife; asset_truck; asset_scale; asset_heater; asset_fan; asset_pos; asset_router; asset_camera | 不可变链接原始账本 | ledger_ID; record_ID; asset_ID; row_id; full_BOM; source_ID; native_B_a; native_D_a; V_source_a; installed_components; shelf_level_ID; surveyed_polygons; holes; interval_start; interval_end; area_a_i; share_a_i; owner_ID; L_a; E_a; terminal_stage_ID; original_pool_ID; version | 资产保管人于准入时核实每个实物实例及完整 BOM，在对象完整时钟（含储存/空闲/闭店）逐预留边界记录，核原独立寿命证据及完整来源阶段包含。由端点得秒，再换 h 一次；几何逐层实测。每次生命周期/来源更正重算所有所有者/期间（含旧 Q）。不得从待售库存领展示/运行资产：本路线要求单独采购且原始谱系独立的资产。 汇总方法：逐卡 A=sum_a f_a；环境总量=sum_a f_a*V_asset_a，仅除 Q 一次；每参考流  asset_knife 视图按上述逐实例规则采集自身实际完整开箱刀 BOM/来源、独立 native_B_a/native_D_a、实物设备小时预留时钟及同单位寿命。 | Item(s)；秒；m2；建筑/货架为m2*h；其他资产为h；原生B/D单位相同 | 准入、逐边界及每次来源/寿命/去向更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 实例/来源表、层板测量、完整时钟、寿命出处、原生来源及终末证据 |
| cp_staff | store | staff_time_owner_driver | 不可变链接原始账本 | ledger_ID; record_ID; person_ID; original_shift_ID; interval_start; interval_end; task_ID; reservation_owner_ID; original_pool_ID; signed_correction; version | 主管将每个实际班次分为互斥原任务/预留区间，含失败服务及空闲责任；卫生间使用权引用同一员工原始记录 ID，不因不同视图重复时间。 汇总方法：H_staff=sum 目标区间秒/3600；每参考流 | 秒；h | 逐任务边界及班次关账 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 独立时钟/排班覆盖及所有者闭合 |
| cp_network | support | broadband | 不可变链接原始账本 | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; connection_ID; account_ID; interval_start; interval_end; owner_ID; reserved_share; native_B; native_D; V; stage_ID; native_B_all; measured_owner_extent | IT/来源保管人计实际所有原生连接预留 h，含失败/空闲；供应商原始 D 是其来源边界实际供给连接 h 总量，不是纸包或流量费。保留底层电力、网络/服务器设备生命周期、维护、传输和来源去向，排除店内路由器。 native_B_all 定义为独立实测完整原来源消耗量，native_B=native_B_all；measured_all_owner_extent=sum 同单位同来源时钟全部受益者 measured_owner_extent。original_owner_share=measured_owner_extent/measured_all_owner_extent，各原生层分别保留。专属清洁的实测原作业只有一个门店所有者故该份额=1；干预改用 post_e/L_remaining 及余寿命全所有者历史。目标份额不得用两次。 汇总方法：B_net=sum 目标预留连接 h；恢复向量=sum V*native_B/native_D*owner_share；每参考流 | h；原生连接h | 逐原区间/作业/阶段及更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 完整原生来源资源/阶段登记、独立 D、原始时钟及全所有者闭合；实际合同/供应商仍待取得 |
| cp_payment | support | payment | 不可变链接原始账本 | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; acquiring_account_ID; request_ID; attempt_ID; request_state; execution_state; interval_start; interval_end; reserved_share; native_B; native_D; V; stage_ID; owner_ID; native_B_all; measured_owner_extent | 支付保管人记录每个原始收单请求/尝试、状态及独立账户预留时钟。尝试始于供应商收到一次授权请求；重试有不同且关联的尝试 ID。失败/部分/未执行但已消耗容量通过实际预留账户 h 保留，未来未消耗预约排除。电子收据消息及其服务器/网络资源含于收单来源。来源 D 是所有供应商账户实际原生账户 h；包含供应商处理/服务器/网络/设备/支持阶段，排除商户 POS/本地电力。 native_B_all 定义为独立实测完整原来源消耗量，native_B=native_B_all；measured_all_owner_extent=sum 同单位同来源时钟全部受益者 measured_owner_extent。original_owner_share=measured_owner_extent/measured_all_owner_extent，各原生层分别保留。专属清洁的实测原作业只有一个门店所有者故该份额=1；干预改用 post_e/L_remaining 及余寿命全所有者历史。目标份额不得用两次。 汇总方法：B_pay=sum 实际目标预留账户 h；向量=sum V*native_B/native_D*owner_share；每参考流 | h；原生账户h | 逐原区间/作业/阶段及更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 完整原生来源资源/阶段登记、独立 D、原始时钟及全所有者闭合；实际合同/供应商仍待取得 |
| cp_cleaning | support | cleaning | 不可变链接原始账本 | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; job_ID; crew_person_ID; stage_ID; start_time; end_time; execution_state; original_job_owner; native_B; native_D; V; dose_ID; actual_dose; water_record; equipment_ID; effluent_ID; waste_ID; transport_ID; owner_ID; native_B_all; measured_owner_extent | 合同/来源保管人记录实际专属部署时钟及每个原阶段资源，投加物和水经校准计量，并保留设备/计量来源及实际接收去向。即使无完成清洁，来源仍含全部部署阶段。仅接纳直接原始专属作业；未分离共享作业不合格。 native_B_all 定义为独立实测完整原来源消耗量，native_B=native_B_all；measured_all_owner_extent=sum 同单位同来源时钟全部受益者 measured_owner_extent。original_owner_share=measured_owner_extent/measured_all_owner_extent，各原生层分别保留。专属清洁的实测原作业只有一个门店所有者故该份额=1；干预改用 post_e/L_remaining 及余寿命全所有者历史。目标份额不得用两次。 汇总方法：B_clean=sum 目标部署人时；向量=sum V*native_B/native_D；每参考流 | 人员h；原生部署人员h；底层资源单位 | 逐原区间/作业/阶段及更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 完整原生来源资源/阶段登记、独立 D、原始时钟及全所有者闭合；实际合同/供应商仍待取得 |
| cp_sanitary | support | sanitary | 不可变链接原始账本 | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; facility_ID; accessor_person_ID; original_staff_shift_ID; visitor_access_ID; entitlement_start; entitlement_end; reserved_person_share; facility_start; facility_end; native_B; native_D; V; stage_ID; owner_ID; native_B_all; measured_owner_extent | 设施保管人记录持续维护房间时钟及全部实际使用者预留使用权窗口。员工身份连同一个不可变 cp_staff ledger_ID/record_ID 的实际班次；访客用自身访问记录。每设施小时按固定全所有者预留人时份额分配，含空闲使用权；缺所有者/访客历史即不完整。保留实测水、用品、设施/来源寿命、照明、清洁及废水/处理出处。 native_B_all 定义为独立实测完整原来源消耗量，native_B=native_B_all；measured_all_owner_extent=sum 同单位同来源时钟全部受益者 measured_owner_extent。original_owner_share=measured_owner_extent/measured_all_owner_extent，各原生层分别保留。专属清洁的实测原作业只有一个门店所有者故该份额=1；干预改用 post_e/L_remaining 及余寿命全所有者历史。目标份额不得用两次。 汇总方法：B_san=sum 设施 h*目标使用权份额；向量=sum V*native_B/native_D*目标使用权份额；每参考流 | 设施h；使用者使用权人员h；原生设施h | 逐原区间/作业/阶段及更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 完整原生来源资源/阶段登记、独立 D、原始时钟及全所有者闭合；实际合同/供应商仍待取得 |
| cp_intervention | support | intervention | 不可变链接原始账本 | ledger_ID; record_ID; source_ID; source_boundary; pool_ID; version; job_ID; asset_ID; objective; stage_ID; technician_ID; start_time; end_time; native_B; native_D; V; part_ID; reference_asset_ID; calibration_resource_ID; energy_state; L_remaining; owner_ID; native_B_all; measured_owner_extent | 维护/计量保管人记录每次实际专属干预部署、完整原阶段、原生来源及实际参考/能源状态。作业时钟含出行、准备、等待及失败/部分工作。秤校准和日常核查、店内计时器、原始计量来源支持明确包含于本来源或精确父阶段。同单位干预后余寿命暴露分配资源；修订替换完整原所有者历史。 native_B_all 定义为独立实测完整原来源消耗量，native_B=native_B_all；measured_all_owner_extent=sum 同单位同来源时钟全部受益者 measured_owner_extent。original_owner_share=measured_owner_extent/measured_all_owner_extent，各原生层分别保留。专属清洁的实测原作业只有一个门店所有者故该份额=1；干预改用 post_e/L_remaining 及余寿命全所有者历史。目标份额不得用两次。 汇总方法：B_int=sum_j native_B_j*post_e_j/L_remaining_j；向量=sum_j V_j*native_B_j/native_D_j*post_e_j/L_remaining_j；每参考流 | 人员h；原生部署人员h；post_e与L_remaining采用同一暴露单位 | 逐原区间/作业/阶段及更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 完整原生来源资源/阶段登记、独立 D、原始时钟及全所有者闭合；实际合同/供应商仍待取得 |
| cp_carriers | residual | waste_ream; waste_carton | 不可变链接原始账本 | ledger_ID; record_ID; carrier_ID; original_portion_ID; origin_ream_or_carton_ID; owner_ID; state; open_kg; generated_kg; physical_return_kg; measured_state_change_kg; dispatch_kg; confirmed_missing_kg; observed_close_kg; dispatch_ID; return_ID; receiver_ID; pool_ID; version | 门店废物保管人以经校准秤在声明的同一当前状态/gate 称每完整载体及实际退回子集。退回子集是同批若干完整已标识载体，各按实际状态独立称量；绝不指某原件碎片、拆下包材/组件或任意 kg 份额。完整纸包保留全部原张纸及包材，完整外箱保留原完整组件；封口损坏与完整性有别。记录实际封口、水分、污损/污染及实际接收方对该状态书面准入，不发明通用水分/污染限值。不匹配碎片/组件、缺内容或未知状态/准入保持未表示/不完整，同时保留全部实际活动、保管及原来源义务；不得静默改为本完整载体流。分开原份额/所有者及实际共用载体组件，以同状态实测所有者份额计。不假设退回质量比例。店内发运和接收方入厂有各自独立原始计量/出处，通过份额 ID 关联。期末留存独立盘点称量；同一留存份额状态变化须独立实测，不从平衡反推。 汇总方法：D_ream/D_carton=sum 实际外发 kg；毛退回另记；按 carrier_ledger 闭合；每参考流 | 声明的同一当前状态kg；时间戳 | 逐产生、移动、状态观察及关账 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 经校准称重、原载体/份额谱系、独立期末库存与接收单 |
| cp_treatment | residual | treat_ream; treat_carton | 不可变链接原始账本 | ledger_ID; record_ID; dispatch_ID; intake_ID; original_portion_ID; carrier_ID; intake_R_kg; original_pre_treatment_kg; completion_ID; complete_status; completion_time; source_ID; native_B; native_D; V; completed_U_all; stage_ID; original_owner_ID; original_pool_ID; version | 接收方保管人独立记录入厂 R 及其再生纤维路线最终完整处理的唯一原处理前份额，保留包材/胶黏剂/残余实际拒收或处理终末记录。仅已准入完整原载体全部最终处理且子谱系完整才许可 U。内部处理细分本身不使父件部分完成：仅全部必要子项/终末阶段完成才以原处理前质量计 U。未准入或后来拒收状态的接收方入厂/搬运/实际准备仍保留于专属部分/非处理来源，含实际返运及保留所有权，不得因拒收即清零。D、R、U 独立。完整来源 D 是同来源/状态/期间所有实际完整处理原处理前 kg，不是入厂或目标 U。记录所有来源资源及每个排除的入厂前/部分 stage_ID。 汇总方法：U_ream/U_carton=sum 唯一已完成原 kg；向量=sum V*native_B/native_D*matched_owner_U/completed_U_all；每参考流 | 原处理前状态kg；原生已完成U的kg | 逐独立入厂、完成阶段及更正 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 独立接收方质量/完成/子去向证据及完整原生 D；仅接收单不足 |
| cp_partial | residual | partial_treatment | 不可变链接原始账本 | ledger_ID; record_ID; job_ID; stage_ID; carrier_ID; original_portion_ID; dedicated_line_ID; start_time; end_time; execution_state; native_B; native_D; V; staff_clock_ID; energy_meter_ID; original_owner_ID; original_pool_ID; later_completion_ID; version | 仅用直接专属原作业物理划分。接收方在准备/等待/处理/换线边界实际启停处理线与班组资源时钟，物理隔离作业，纳入全部空载/中止/部分已消耗资源及计时/校准不确定度。每区间有一个原始所有者或执行前已记录预留所有者；未知间隙或未拆共享区间即不完整。即使 U=0 仍保留实际来源；未来预约不是消耗小时。 汇总方法：H_partial=sum 目标实际消耗阶段 h；向量=sum V*native_B/native_D；每参考流 | 处理线h；原生专属阶段h；底层资源单位 | 逐实际专属阶段边界 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 物理隔离、完整作业时钟/仪表及带符号阶段替换谱系 |
| cp_freight | residual | freight_loaded; freight_empty; freight_idle | 不可变链接原始账本 | ledger_ID; record_ID; carrier_job_ID; leg_ID; stage_ID; loading_gate; unloading_gate; all_cargo_kg; owner_portion_kg; actual_distance_km; reservation_owner_kg; all_reserved_kg; start_time; end_time; loaded_native_B; loaded_native_D; loaded_V; empty_native_B; empty_native_D; empty_V; idle_native_B; idle_native_D; idle_V; original_pool_ID; version | 运输保管人仅凭载荷/轴荷/容量证据接纳质量约束公路收运；不纳体积约束混装。每实际载货路段以全部同状态实称所有者货物 kg 和路程得 t*km。实际空驶 km 与静止 h 有独立阶段来源，并按执行前原作业已预约废物载体 kg 目的份额分给全部原作业，含已消耗活动的取消/失败预留。全预约分母缺失/非正会阻碍正空驶/静止来源。 汇总方法：T_loaded=sum owner_portion_kg*km/1000；K_empty=sum empty_km*reservation_share；H_idle=sum 秒/3600*reservation_share；各自 V*B/D 后乘所有者份额；每参考流 | 货物kg；km；秒/h；原生载货t*km、空驶km和静止h | 逐路段、载荷变化及实际静止区间 | 含闭店/待机、历史更正及终末的完整声明期间 | 门店及精确命名来源/接收边界 | 每参考流 | 同状态全货称重、距离/时钟证据、质量约束、全作业预留图及阶段分离 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| final_acceptance | retail_handover | Q=具有仍有效最终合格验收的唯一 original_ream_ID 之和。仅调价或保留交付的部分退款不改 Q；无实物移动的完全解除删除该验收，实物退回删除验收并另改保管；拒收、取消、重复尝试、内部转移和失败不加 Q。同原包后续合格再售替换原验收及旧池历史，不删除已消耗资源。Q=0 保留所有分子但不得归一。 | cp_accept; original_ream_ID; acceptance_ID; rescission_status; final_state; physical_event; financial_event | Q |  |
| origin_restore | failed_original_ream | N_F=唯一终末 F 原包数；W_F=sum_F W_V*W_B/W_D；I_F=sum_F sum_stage (I_V*I_B/I_D)*I_owner_share。I_B 为所有权分配前独立实测完整实际原阶段量：载货为全部货物 kg*实际 km/1000，空驶为实际 km，静止为实际秒/3600。载货 I_owner_share=I_owner_gross_kg/I_all_cargo_kg，空驶/静止为 I_reserved_kg/I_all_reserved_kg，采用执行前原预约及所有目的。这是来源到原包份额，不是再除 Q。原生 W_D/I_D 是独立实测完整供应商参考，各实际 B 先恢复原完整来源量再定目标所有权。W 的固定原生单位是完整出厂原封纸包数：W_D 是来源中独立实测实际完整同配置纸包数，W_B 是实际原完整纸包数。仅质量计的纸张来源若无完整封装对象来源及原生包装清单即不足；不得用标称克重乘张数或后期湿废物。原入店载体直接份额按全部载体受益者（含失败/空闲目的）的实际原同装载 gate I_owner_gross_kg；失败投入环境量=(W_F+I_F)/Q 一次。须证明已打包入来源的入店阶段，并从第二个 I 来源排除。 | cp_origin; N_F; W_B; W_D; W_V; I_B; I_D; I_V; I_owner_gross_kg; I_all_cargo_kg; I_reserved_kg; I_all_reserved_kg; I_distance_km; I_clock_start; I_clock_end; terminal_SFTO; Q; cp_accept | failed_original_ream |  |
| carton_origin | transit_carton | p_c=目标原包目的数/全部实际原包数；C_carton=sum_c p_c 完整原箱；外箱制造的固定原生单位为完整箱数：Wc_B 为该实际完整原箱数，Wc_D 为原生来源独立实测全部完整外箱数，不是估算材料 kg。原入店 Ic 以供应商装箱/装载 gate、装入内容前同一原空箱实际称量的 I_carton_load_kg，作为各适用原路段独立实测全所有者载荷 kg 中的份额；原生 Ic_B 为目标所有权前独立实测完整载货 t*km、空驶 km 或静止 h 阶段量；逐载货段 Ic_owner_share=I_carton_load_kg/I_all_payload_kg，空驶/静止段为 Ic_owner_reserved_kg/Ic_all_reserved_kg。先恢复各 Ic_V*Ic_B/Ic_D，再施此来源到外箱份额；p_c 随后是独立的外箱到原目的层，各仅施一次。原生载货/空驶/静止来源采用固定 freight_stages 方法。供应商来源/状态/时钟记录保留实际逐阶段质量变化；以后首次开箱皮重 m0_c 仅作 QA，不得替代装载 gate 原质量。缺原装载证据保持不完整，包含开箱前丢失外箱。来源量=sum_c p_c*(Wc_V*Wc_B/Wc_D+sum_stage Ic_V*Ic_B/Ic_D*Ic_owner_share)/Q。唯一原箱 ID 处于互斥留存/已开/丢失/报废/转移保管状态；每次实际原收货按原有据内装目的归完整外箱制造及实际入店责任一次，包含开箱前报废/丢失外箱和未开库存。未开内装以原供应商装箱/计数证据识别，标称五包容量本身不足。缺原包数/皮重/来源不得作零。发运、开箱和退回均不得再归制造/入店。来源对象数独立于当前载体 kg。m0_c 为首次开箱 QA，仅原 I_carton_load_kg 用于指定入店 gate 份额。 | cp_carton; C_carton; m0_c; I_carton_load_kg; I_all_payload_kg; Ic_owner_reserved_kg; Ic_all_reserved_kg; p_c; purpose_child_count; child_original_ream_IDs; Wc_B; Wc_D; Wc_V; Ic_B; Ic_D; Ic_V; Q; cp_accept | transit_carton |  |
| electricity_meter | electricity | 同仪表区间 k 的 corrected_kWh=end_kWh-start_kWh+correction_kWh。互斥更正区间求和，仅扣已证实包含子表一次，再逐支路乘完整实际所有者份额得 K_target。实际复位/更换用实测端点，不跨表相减或再加复位因子。电力=3.6*K_target/Q MJ。 | cp_energy; start_kWh; end_kWh; correction_kWh; parent_inclusion; share; K_target; Q; cp_accept | electricity |  |
| asset_exposure | asset_building; asset_rack; asset_counter; asset_knife; asset_truck; asset_scale; asset_heater; asset_fan; asset_pos; asset_router; asset_camera | h_i=(interval_end_i-interval_start_i)/3600；建筑/货架 e_a=sum_i area_a_i*h_i*share_a_i，其他资产 e_a=sum_i h_i*share_a_i。f_a=e_a/L_a；A_row=sum_a f_a；清单数量=A_row/Q，向量=sum_a f_a*V_asset_a/Q。每实例有单一外时钟划分、不同完整原生来源及完整寿命/终末历史；先以 V_asset_a=V_source_a*native_B_a/native_D_a 恢复一个实际实例，再施 f_a。native_B_a 为该实际完整资产以来源原生单位计的独立有据数量，native_D_a 为独立实际来源参考。V_asset_a 后不得再施 B/D。不得在逐区间求和内再次加完整外时间线。 | cp_assets; interval_start; interval_end; area_a_i; share_a_i; L_a; E_a; V_source_a; native_B_a; native_D_a; Q; cp_accept | A_row |  |
| staff_clock | all inventory rows | H_staff=sum 目标原班次区间 (interval_end-interval_start)/3600，保留全部实际失败/空闲/管理预留份额。这是所有权与对账驱动；若报告驱动强度 H_staff/Q，亦不是清单交换或增接通用劳动背景的许可。 | cp_staff; interval_start; interval_end; reservation_owner_ID; Q; cp_accept | H_staff |  |
| network_source | broadband | B_net 为 cp_network 中实际目标原生 h；归一活动=B_net/Q；环境向量=sum 原 V*native_B/native_D*original_owner_share/Q。固定原生及分配单位为连接 h。 | cp_network; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_net |  |
| payment_source | payment | B_pay 为 cp_payment 中实际目标原生 h；归一活动=B_pay/Q；环境向量=sum 原 V*native_B/native_D*original_owner_share/Q。账户预留 h 包含实际消耗的失败/非处理容量，不仅成功交易。 | cp_payment; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_pay |  |
| cleaning_source | cleaning | B_clean 为 cp_cleaning 中实际目标原生 h；归一活动=B_clean/Q；环境向量=sum 原 V*native_B/native_D*original_owner_share/Q。专属部署人时包含出行/准备/等待/部分消耗；不得除完成清洁面积。 | cp_cleaning; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_clean |  |
| sanitary_source | sanitary | B_san 为 cp_sanitary 中实际目标原生 h；归一活动=B_san/Q；环境向量=sum 原 V*native_B/native_D*original_owner_share/Q。每维护设施 h 按全实际员工/访客使用权人时份额；原生设施 D 独立于目标份额。 | cp_sanitary; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_san |  |
| intervention_source | intervention | B_int 为 cp_intervention 中实际目标原生 h；归一活动=B_int/Q；环境向量=sum 原 V*native_B/native_D*original_owner_share/Q。每原干预 j 仅施 post_e/L_remaining_j 一次，分别用于各实际来源 V_j 及数量；保留全部来源/寿命更正。 | cp_intervention; native_B; native_B_all; native_D; V; measured_owner_extent; measured_all_owner_extent; original_owner_share; owner_ID; Q; cp_accept | B_int |  |
| carrier_ledger | waste_ream; waste_carton | predicted_close=open_kg+generated_kg+physical_return_kg+measured_state_change_kg-dispatch_kg-confirmed_missing_kg；residual=observed_close_kg-predicted_close。正差额为实盘超额，负为短缺；均调查，不得虚构转移、化学排放、处理或来源份额。实际退回有实测匹配份额及毛移动，不作负新废物或抵扣。D_ream/D_carton=sum 实际外发载体 kg，并保留独立原责任历史。 | cp_carriers; open_kg; generated_kg; physical_return_kg; measured_state_change_kg; dispatch_kg; confirmed_missing_kg; observed_close_kg; Q; cp_accept | D_ream; D_carton |  |
| completed_treatment | treat_ream; treat_carton | U_material=sum 唯一完整处理原处理前份额 kg；native_D=同原生来源/状态全部已完成原 U kg；先恢复完整来源 V*native_B/native_D，再得目标向量=(恢复来源)*matched_owner_U/completed_U_all。不得用入厂 R、发运 D 或再乘去向/组成比例。清单 U/Q 和向量/Q 是活动/环境不同投影，不是两次乘数。当前 D=0 而历史 U>0 仍保留 U 及原所有者/Q。 | cp_treatment; U_ream; U_carton; native_B; native_D; V; completed_U_all; original_portion_ID; original_owner_ID; Q; cp_accept | treat_ream; treat_carton |  |
| partial_treatment_source | partial_treatment | H_partial=sum 实际专属已消耗阶段 (end_time-start_time)/3600，除 Q 前向量=sum 这些原阶段 V*native_B/native_D。原生 D 为独立实测同专属阶段 h；部分/非处理活动不采用完整 U 分母。后续完成时用互斥并集替换原部分/完整阶段记录，保留旧所有者、source_ID/stage_ID 和旧 Q，不得重复加原阶段。 | cp_partial; start_time; end_time; native_B; native_D; V; stage_ID; later_completion_ID; Q; cp_accept | H_partial |  |
| freight_stages | freight_loaded; freight_empty; freight_idle | 每载货段目标原生活动=owner_portion_kg*actual_distance_km/1000 t*km，所有者份额=owner_portion_kg/all_cargo_kg；先恢复原生来源 loaded_V*loaded_native_B/loaded_native_D 再乘该份额。空驶 km 与静止 h 用独立实际来源及 reservation_owner_kg/all_reserved_kg，含已消耗的取消/失败预留。T_loaded、K_empty、H_idle 分别加各自目标活动，再各除 Q 一次。保留全部实际载货、卸货、卸货后空返/调位及车辆怠速时钟至其真实资源结束 gate。接收方准备/等待有自身实际设备/班组时钟，可与不同车辆资源真实重叠。按精确 source_ID/stage_ID 及资源包含恰去重一次，不得强迫不同资源时间不重叠，绝不在卸货时截断真实车程。 | cp_freight; owner_portion_kg; all_cargo_kg; actual_distance_km; reservation_owner_kg; all_reserved_kg; start_time; end_time; loaded_native_B; loaded_native_D; loaded_V; empty_native_B; empty_native_D; empty_V; idle_native_B; idle_native_D; idle_V; Q; cp_accept | T_loaded; K_empty; H_idle |  |
| derived_aliases | all inventory rows | 派生记录字段不是独立原始观察：N_F 和 Q 计指定原去向/验收记录；p_c 来自实际原包目的数；C_carton=sum p_c；K_target 来自更正表区间及实际支路所有者；h_i 是端点差/3600 一次；e_a_target=e_a 来自原面积/时钟/预留记录；A_building/A_rack/A_counter/A_knife/A_truck/A_scale/A_heater/A_fan/A_pos/A_router/A_camera 为各类 A_row 之和。V_asset_a 为恢复后的单实例来源，不是另一个原生向量。H_staff、B_net、B_pay、B_clean、B_san、B_int、D_ream、D_carton、U_ream、U_carton、H_partial、T_loaded、K_empty、H_idle 恰为命名规则输出。measured_all_owner_extent=sum 实际同单位所有者暴露；original_owner_share 为指定来源比例。post_e 使用同一 cp_assets 原区间，仅限实际干预时间之后，资产维度相同且余寿命时钟完整，不是第二个原始表。cumulative_exposure 加总所有所有者/期间版本互斥原区间。Inputs 可引用这些明确链接派生别名，不得冒充独立实测。 | cp_accept; cp_origin; cp_carton; cp_energy; cp_assets; cp_staff; cp_network; cp_payment; cp_cleaning; cp_sanitary; cp_intervention; cp_carriers; cp_treatment; cp_partial; cp_freight | derived_record_fields |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| pool_time | all inventory rows | 本规则中每个 Q 均指接收该资源的原所有者/池/版本的最终有效验收分母。先按此键汇集原活动和来源历史，再除 Q。后续处理、来源/寿命更正或退回均相对已更正的原 Q 替换原后代；绝不把历史 U 或寿命资源除无关当前日历销售。Q=0 保留全部实际分子活动和未结来源义务为不完整，不转入虚构新队列。 | 原所有者/池/版本历史及保留旧 Q |
| identity | all inventory rows | 绑定任何缺失 UUID 前须独立确认精确原子对象/状态/角色/方向/属性/单位。数量支持不是流身份；未知流/供应商/去向待完成，不是零。 | 官方原始直读记录及供应商/来源证据 |
| metrology | all collection protocols | 每原始记录须有仪器/计时器 ID、校准/参考来源、能源状态、实际频次、覆盖、不确定度、复位/间隙及责任保管人。仅用经校准可追溯实际质量/时钟/能量读数；不以标称每张克重或包数换质量。未知状态变化及间隙保持不完整；不得推断连续储存合规或发明数值容差。 | 校准/来源包含关系及带符号不确定度/间隙表 |
| versions | all collection protocols | 保留不可变原 ledger_ID/record_ID 链。一个物理事件的不同视图读取同原始记录一次；独立供应商、承运人、门店、接收方、原生来源及完成观察保留各自出处。版本替换以带符号变化重算全部原后代、分子、Q、寿命/来源及去向历史。 | 原始/更正谱系及全所有者对账 |
| readiness | all inventory rows | 这是候选方法。完整现场数据集须有实际准入门店、来源合格供应商和资产、全部原数量/分母/身份/去向及科学审核；本文给方法，不宣称已取得合格合同或合规站点。 | 现场/来源/科学审核卷宗 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | retail_handover; cp_accept | 要求精确原配置和每原包唯一仍有效最终验收；对账实物与仅财务事件、S/F/T/O、Q 及旧版。拒绝以毛销售/收入/标称质量为 Q。 |  |
| validate_sources | all inventory rows | 要求精确来源/阶段包含、正活动的独立正原生 D、实际 B、全所有者闭合、原 W/I/外箱分离及无来源重复。未分配差额、未知缺席和缺来源计量保持不完整。 |  |
| validate_assets | cp_assets; cp_intervention | 验证完整实例/BOM、e/L 相同维度/配置、完整区间时钟及层板多边形、逐实例数量/向量求和、累计份额及来源/寿命/终末更正全历史替换。 |  |
| validate_residual | residual | 独立对账实际发运、毛退回、接收方入厂、已完成唯一 U 及留存状态库存；正/负差额不得创建排放或来源份额。U=0 时仍须有已执行部分/准备/等待/空驶/静止活动，实际原处理/货运阶段所有权及无重复后续完成。 |  |
| validate_projection | all inventory rows | 读取 EN/ZH 实际解析数组：有序行/规则、方向/类型/单位/公式/reference_flow 基准、协议/原始输入、来源及全部强制规则文本须对齐。未绑定身份和现场/科学缺口阻碍方法批准；Schema/指纹/有限计量检查不能单独批准科学或翻译。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 该窄路线零售服务比较，须保持同一配置/渠道/gate 与参考流 |
| allowed_use | 经身份/现场/科学审核后的增量零售前景服务；商品全生命周期须另接成功商品来源且避免 F/外箱重复 |
| excluded_use | 纸张生产通用数据、其他品类/渠道、印刷性能或合规批准、将候选来源当现场实测 |
| required_metadata | actual_SKU; region; lot; label_revision; original_ream_ID; Q_version; facility_route; source_stage_register; period_and_owner_scope |
| required_quality_disclosure | 未绑定卡/原生支持、来源/现场/寿命/终末/科学待核、Q=0 池及不确定度 |
| update_trigger | 实际 SKU/标签/状态/渠道/gate、设施/来源/寿命/计量/去向或原始验收变更；回算原历史 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-3-62294 | official_guidance | United Nations Statistics Division, CPC Version 3.0, subclass 62294, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62294 | 原始分类说明：321 组纸浆、纸和纸板，但排除 32194；仅界定分类范围，不证明商品、门店或方法合格。 |
| navigator-universal | handbook | The Navigator Company, Navigator Paper — UNIVERSAL 80 g/m², https://navigator-paper.com/en/range/office/universal | 实际厂家配置事实：A4 210x297 mm、500 张/包、5 包/箱；区分 A3 与 FastPack。不用宣传作计量/限值/因子，不证明门店或质量。 |
