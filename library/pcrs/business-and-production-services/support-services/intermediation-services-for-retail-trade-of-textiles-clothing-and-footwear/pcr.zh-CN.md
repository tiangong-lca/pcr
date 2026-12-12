---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-textiles-clothing-and-footwear
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 全新素面针织 T 恤零售的线上平台撮合服务

## 1. 范围与适用性

本 PCR 适用于为一件由买方最终保留的全新素面、无印花、非个性化的成人休闲短袖圆领针织 T 恤提供的有偿线上撮合服务。专业商家通过独立于商家的线上平台，在有据的英国零售渠道中向零售顾客出售自有商品。平台提供交易界面以及刊登、结账和数字化订单处理支持。在所建模服务中，平台既不取得商品所有权也不实际占有商品。商家是卖方并负责实物履约。[来源：`unsd-cpc3-clothing-marketplace` `ebay-uk-user-agreement` `ebay-fy2025-connection-service`]

本服务范围小于 CPC 3.0 子类 85523 的纺织品、服装及鞋类零售撮合。相关服装归入 28225，商家自营的互联网服装零售归入 62333。排除平台自营库存销售、二手及消费者之间的交易、批发、原布料、鞋类、促销印花或定制及其他服装。排除生产、商家库存和日常零售经营、实物履约和退货运输、消费使用、单独出售的广告、支付及运输服务。[来源：`unsd-cpc3-clothing-marketplace` `ebay-uk-user-agreement` `ebay-fy2025-connection-service`]

eBay 英国站商品 205351368366 是 TomsTshirtCabin 实际刊登的全新素面平针 T 恤，平台将该商家标识为专业卖方，页面展示英国增值税登记资料。该商品按尺码及颜色管理款式变体，页面说明纤维成分有所不同。“This item”下的已验证购买评价描述了收件及穿用，包括洗涤。仅在该刊登商品系列层面使用这些反馈。面向卖方所有商品的评价涵盖其他产品，公开记录也未提供与具体订单对应的变体、目的地、日期、退货结果、费用或商家结算。另有注明生效日期的卖家规则及平台 2025 财年报告证明有偿平台撮合。实际交易、变体、报酬和保留状态须从研究记录核对。[来源：`ebay-uk-tshirt-205351368366` `ebay-uk-business-fees` `ebay-uk-rate-card-feb2026` `ebay-fy2025-connection-service`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-textiles-clothing-and-footwear |
| classification_refs | CPC 3.0 85523，较窄 |
| covered_products | 英国市场的平台有偿撮合，连接独立专业商家及零售顾客，销售一件最终保留的全新素面成人休闲圆领针织 T 恤 |
| excluded_products | 消费者间交易、二手商品、平台自营库存、批发、布料、鞋类、促销或定制服装、制造、零售实物作业、运输及使用 |
| representative_product | 对应已核对订单行及变体的一件合格保留服装所获得的有偿撮合 |
| production_route | 支持有据变体刊登 → 提供匹配及结账 → 核对数字服务、订单及处置 → 截点确认合格保留件 |
| market_state | 已完成并核对商务事项的第三方有偿专业零售撮合 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供平台撮合服务，实现一件合格服装经第三方零售成交及由买方保留 |
| How much | 唯一已完成有偿零售订单行中一件被保留的合格服装 |
| How well | 核实独立专业商家、平台及零售顾客角色、具体订购变体及数量、成交情况、净保留量和匹配的撮合报酬。 |
| How long or cycle | 纳入可归属刊登活动至已付款订单及报告期结项，处理纳入的平台更正。记录取消、退货和退款实际适用的核查截点，另行追溯后续变动。 |
| reference_flow_link | `completed_mediation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 对一件最终保留的合格针织 T 恤已完成的有偿平台撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的平台及专业商家角色, 英国零售市场及研究期间, 服装适用性及全新状态, 刊登变体的尺码和颜色, 匹配订单行及数量, 保留处置及核查截点, 报酬及调整, 活动及资源覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_retained_unit` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 依据 cp_order，在声明的截点对已完成有偿订单行内每件唯一的保留服装计 1 Item(s)。多件商品需有据数量及处置。刊登、联系及退款事件均不独立形成产出。 |
| `match_resource_denominator` | 所有清单行 | 计量交换的流属性 | 各行规定单位 | 保留交换单位，将实测活动分配至已计量合格件对应的范围和区间。工作量、服务活动计数及货币总额分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 独立平台上专业商家发布的合格全新素面针织 T 恤商品条目 |
| starting_condition_role | foreground_start |
| product_classification_scope | 英国市场的第三方线上专业商家对消费者撮合，销售全新素面成人短袖休闲针织 T 恤，且有偿保留交易已核对 |
| recursive_input_rule | 把已生产的商家服装及其基础商品信息作为起始条件。纳入实测平台工作及外购撮合支持，另行标记明确要求且可归属的商家增量接口工作。 |
| upstream_dataset_requirement | 将实际能源、办公设备、计算服务、支持、材料及处理与实测资源单位、地区、技术及服务覆盖相匹配。 |
| disclosure | 声明参与方角色、服装变体与订单关联、付款及保留状态、截点及变动、报酬范围、变体和支持驱动量、供应商边界及数据缺口。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `bound_marketplace_work` | 纳入平台实际变体刊登支持及维护、匹配及结账付款、可归属的尺码和颜色问询支持，以及范围内数字订单、退货和退款处理。纳入支持这些活动的有据外购服务。排除商家服装、日常零售、储存、包装、正向及逆向运输、穿着和洗涤。商家增量接口交换须可明确归属且无重叠方可纳入。 | `ebay-uk-tshirt-205351368366` `ebay-uk-user-agreement` `ebay-fy2025-connection-service` `ghgp-product-standard` |
| `reconcile_sale_and_corrections` | 核对已付款订单行、已核实保留量和已核对的交易费或其他有据可归属撮合报酬。依据记录的履约或买方验收证明成交，并在有据截点核清适用的售后事项。取消、退货、全额冲回或未结事项对应的件数不予计入。仍有合格报酬的保留件经部分调整后计一次。换货追溯原件，独立实际成交只有具备其自身已核对的订单行才另计。 | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ebay-fy2025-connection-service` |
| `account_for_no_sale_work` | 将失败结账、未结或冲回交易及放弃刊登作为资源活动保留，合格产出为零。建模代表性样本组时将可比活动纳入相应期间的资源池。晚到更正及其资源关联同一原订单行并仅计一次，实际处置发生变化时调整产出计数。 | `ebay-uk-fee-credits` `ghgp-product-standard` |

## 6. 过程清单结构

按尺码及颜色变体记录平台商品目录作业，并分别记录结账及支付接口工作量、问询和数字更正处理。分别记录平台与各范围内供应商。按证据对其他重大公用工程、设备、供应商服务、出行、资源和处理增列原子交换。实测结账工作量及支持作业可作为活动驱动量。商品价格、佣金、费用抵扣、退款、税费、结算款和运输收费保留在商务台账。清单数量与实测资源对应，省略与核对编码订单行无关的买家详情。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tshirt_marketplace | 提供并核对平台撮合 | required | 第三方平台的有偿销售，包含一件合格保留服装 | foreground_production | 每参考流 |

### 过程：提供并核对平台撮合（`tshirt_marketplace`）

#### 输入

##### 产品流

###### 电网电力（`office_electricity`）

纳入可归属且有计量的平台办公室或终端用电。去除下级计量、托管计算和供应商支持覆盖的重叠。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流应归属的实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 笔记本电脑生产份额（`laptop_production`）

若有重大影响，纳入实际使用的笔记本电脑在生命周期内可归属的生产份额。运行能源归入相应清单。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_assets 取得每参考流应归属的笔记本电脑生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghgp-product-standard`

###### 托管计算服务（`hosted_computing`）

对实际外购且有重大影响、匹配供应商定义服务小时的计算服务予以纳入。分别记录目录、结账和更正的活动驱动量，并核对托管基础设施及能源覆盖。

- 选定流：托管计算服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_hosting 取得每参考流应归属的经核实计算服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hosting`
- 来源：`ghgp-product-standard`

###### 外包在线客户支持（`outsourced_support`）

对撮合实际使用且有重大影响的外购支持，包括适用的尺码或颜色问询和数字更正，采用有据的供应商服务小时。面向商家和买家的范围不同时分别记录覆盖。

- 选定流：外包在线客户支持服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_support 取得每参考流应归属且经核实的在线支持服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghgp-product-standard`

###### 办公打印纸（`office_paper`）

纳入平台或范围内供应商工作实际消耗的材料。排除包装、运输标签及其他实物履约材料。

- 选定流：办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的纸张质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已完成的有偿撮合（`completed_mediation`）

对截至声明截点更正后具有合格交易和报酬的一件匹配保留服装计一次。使用唯一的订单行及变体证据。

- 选定流：对一件最终保留的合格针织 T 恤已完成的有偿平台撮合服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_order`
- 来源：`unsd-cpc3-clothing-marketplace` `ebay-uk-tshirt-205351368366` `ebay-fy2025-connection-service`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

在实际可归属办公废纸移交至有据处理时计入。其他废物流或设备处理另行识别。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的办公废纸量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `subdivide_activity_pools` | 按角色、撮合及活动细分可直接归属的平台和外购工作。分配共用刊登资源时采用有据的变体活动，如活跃尺码和颜色目录的更新时间或可归属工作量。按匹配处理的订单行或实测工作量分配共用结账工作。按有据分钟数或实际供应商作业归属问询和更正。核对各资源池用量合计及余额。 | `ebay-uk-tshirt-205351368366` `ghgp-product-standard` |
| `separate_support_and_fulfilment` | 将刊登、结账及更正作为撮合服务的组成。将实物履约、广告、另行计价服务和仅属商家活动从共用资源覆盖中分开。对内部计量、托管供应商、支持和支付处理机构之间的共用投入去重。交易额、费用及退款不作为实物分配驱动量。 | `ebay-fy2025-connection-service` `ghgp-product-standard` |
| `deduplicate_paid_outcomes` | 将取消、换货、退货及抵扣逐笔追溯至原件和匹配报酬记录。按已核实订单行和处置拆分混合订单。刊登、曝光、退款、结算明细、发运件数和已付款结账次数均不另计共产品。 | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | tshirt_marketplace | completed_mediation | 刊登、订单及结算记录 | 假名化各方、刊登及变体标识、订单及订单行标识、状态和数量、履约或验收依据、费用或匹配的有偿报酬、调整和退货状态、截点 | 核实专业商家及合格变体。按同一订单行核对付款、实际完成、商品处置和报酬。组合报酬涉及该撮合时采用有据分配。 | Item(s) | 各订单及状态变更 | 自刊登工作、结账至截点结项，另标后续更正 | 英国零售渠道和负责的平台供应商 | 每参考流 | 带日期的刊登版本、已结订单、保留状态与费用或有偿服务证明 |
| cp_electricity | tshirt_marketplace | office_electricity | 计量表及运营记录 | 供电地区与电压、区间、kWh、计量层级、活动驱动量和匹配总量 | 将专用及剩余负荷匹配至过程活动并扣除供应商覆盖电量。共用资源池采用实测驱动量。 | kWh | 各计量及工作区间 | 可归属活动及共用计量期间 | 平台及覆盖的现场地区 | 每参考流 | 带日期的读数、作业记录和相匹配的电量平衡 |
| cp_assets | tshirt_marketplace | laptop_production | 资产、生产及使用记录 | 设备类别、已核实生产范围、可归属用量及对应总量、寿命和供应商覆盖 | 匹配实际设备及生产边界。按匹配寿命或期间使用量分配生产并核查共用设备。 | Item(s) | 各设备及期间 | 可归属使用及披露的寿命依据 | 合格作业及资产供应地区 | 每参考流 | 设备记录、使用量及相匹配的设备范围 |
| cp_hosting | tshirt_marketplace | hosted_computing | 供应商范围及计算用量 | 供应商地区和服务小时定义、按变体、结账或更正记录的归属工作量与总量、覆盖电力和硬件 | 逐项功能将已核实用量匹配供应商工作负荷数据及边界。核对覆盖范围及网络、资产及电力重叠。 | h | 各供应商及活动期间 | 纳入的刊登、结账及更正活动 | 实际供应商服务地区 | 每参考流 | 实测活动、已核实服务单位及重叠核对 |
| cp_support | tshirt_marketplace | outsourced_support | 支持供应商及工作记录 | 实际合同边界、服务小时、目录、尺码、颜色及订单问题工作量、已完成活动、范围及组合资源 | 将供应商履行和所记工时匹配至相关活动。区分数字作业、其他产品及实物履约。 | h | 各支持服务期间 | 截点前实际支持的刊登及订单问题期间 | 覆盖的线上供应商业务 | 每参考流 | 供应商已记录作业，并具备匹配范围或人员工时核算 |
| cp_materials | tshirt_marketplace | office_paper, office_paper_waste | 耗材使用及处置 | 品种、采购和领用量、实测质量、可归属活动及废物移交途径 | 匹配实际用量，称量或采用已核实的单位质量。核对范围内活动实测废物及处理。 | kg | 各领用及移交处理 | 办公实耗及有据处理期间 | 纳入的经营及处理地区 | 每参考流 | 实测物料及处置或处理记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_retained_connections` | completed_mediation | 对截至声明截点其有偿撮合已完成且被保留的每件唯一合格商品计一次。核对退货、取消、更正、调整及换货关联。分开未形成有偿保留成交的情形。 | cp_order | 合格保留商品的撮合数量，单位 Item(s) | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ebay-fy2025-connection-service` |
| `attribute_work_and_supply` | office_electricity, laptop_production, hosted_computing, outsourced_support, office_paper, office_paper_waste | 将专用量与各剩余资源池总量乘以适用可归属驱动量占同池正总量的份额所得的分配量相加。汇总前对混合订单、供应商、能源和设备重叠覆盖去重。匹配各范围活动和时段。 | cp_electricity、cp_assets、cp_hosting、cp_support、cp_materials | 按各自交换单位计量的归属数量 | `ghgp-product-standard` |
| `normalize_resources` | 所有清单行 | 将归属交换数量除以匹配的已完成保留撮合正计数。代表性样本组应纳入有记录的可归属刊登、结账及更正工作，含合格产出为零者。单列待结或后续更正，并核对仅计一次。 | cp_order、可归属交换量 | 每参考流的交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_verified_outcome` | completed_mediation | 匹配实际订单、变体、状态、已核实保留及真实条款下的撮合报酬或有据有偿分配。仅有公开评价、费率表、卖家总量或付款不足以支持资格。 | cp_order 及实际订单行的已核对记录 |
| `quality_measured_resources` | 所有清单行 | 所有重大交换及供应商组成应有匹配且有代表性的活动和实物证据。区分证实未发生、非重大活动及数据不可得。披露相关范围、排除项及分配敏感性。 | cp_electricity、cp_assets、cp_hosting、cp_support、cp_materials |
| `quality_cutoff_and_privacy` | 所有清单行 | 以编码标识及汇总工作量报告结项、后续更正与适用窗口。核对凭据由授权方留存，发布清单省略个人订单详情。 | 带日期的状态及调整记录与受控证据索引 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_marketplace_role` | 核实独立中介、专业商家、零售顾客角色和合格变体。排除平台持有库存或实物履约，以及布料、鞋类、促销定制、二手及批发。 | `unsd-cpc3-clothing-marketplace` `ebay-uk-user-agreement` |
| `validate_reference` | 对匹配的已完成有偿订单行中每件合格保留服装核实 1 Item(s)。识别重复订单、付款明细及换货。按声明截点核对退款、抵扣及保留状态。 | `ebay-uk-business-fees` `ebay-uk-fee-credits` `ebay-fy2025-connection-service` |
| `validate_resource_pools` | 要求实际可归属资源量、有效交换单位、正分母及可核对的资源池。识别排除的零售、物流或独立供应商组成，确认完整前披露计量缺口。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 为一件买方保留的合格全新针织 T 恤提供的线上平台有偿撮合 |
| downstream_use | 服务投入须匹配英国第三方零售渠道、专业商家角色、服装类别、有据截点和运营工作量 |
| allowed_use | 有据的合格保留件有偿撮合，或有归属资源且已确认结项的代表性样本组 |
| excluded_use | 服装制造及使用、自营库存零售、消费者间及二手销售、批发、运输、泛服装及基于货币强度的估算 |
| required_metadata | 编码的角色、订单行及变体关联、数量、状态、渠道和研究范围、保留状态与截点、补偿覆盖、活动及供应商边界 |
| required_quality_disclosure | 范围及实物排除、刊登和支持工作量、更正处理、数据缺口、共用资源驱动量和分配敏感性 |
| update_trigger | 服装或变体范围、各方角色或销售路线、费用覆盖、截点、基础设施、供应商覆盖或分配变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-clothing-marketplace | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 131、335 及 450–451 页，28225、62333 及 855–85523。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | 区分针织服装、商家的网络零售及零售撮合。 |
| ebay-uk-tshirt-205351368366 | literature | eBay 英国站商品 205351368366，商品详情、卖家商务资料、关于卖家及 This item 下的卖家评价，查阅于 2026 年 12 月 3 日。 https://www.ebay.co.uk/itm/205351368366 | 专业商家、全新素面平针服装、尺码和颜色变体及报告的收货和使用。可更新的刊登及刊登层面反馈均无法证明具体变体、订单、地理范围、费用或款项结算。 |
| ebay-uk-user-agreement | official_guidance | eBay 英国站《用户协议》第 1–2 节，对既有用户于 2026 年 8 月 10 日生效。 https://www.ebay.co.uk/help/policies/member-behaviour-policies/user-agreement?id=4259 | 平台关系、买卖双方直接订立销售合同及少数涉及实物占有的例外。研究须对应订单实际适用条款。 |
| ebay-uk-rate-card-feb2026 | official_guidance | eBay 英国站卖家中心，费用结构变更，2026 年 2 月 12 日起生效，涉及每订单及特定类别的成交费用。 https://www.ebay.co.uk/sellercentre/news/2026-january/rate-card-change | 有日期的英国站收费销售证据，无具体订单金额。 |
| ebay-uk-business-fees | official_guidance | eBay 英国站《专业卖家费用》，2026 年 12 月 1 日更新，成交费用及按类别列示的成交费用。 https://www.ebay.co.uk/help/selling/selling-fees/store-fees?id=4809 | 说明交易费用及费用类别，未提供既往具体订单证据。 |
| ebay-uk-fee-credits | official_guidance | eBay 英国站《费用抵扣》，退款及取消订单抵扣章节，查阅于 2026 年 12 月 3 日。 https://www.ebay.co.uk/help/selling/fees-credits-invoices/fee-credits?id=4128 | 不同取消及退款情形可能适用的费用和抵扣。研究需查明该订单实际处置及适用条款。 |
| ebay-fy2025-connection-service | literature | eBay Inc.，2025 财年 Form 10-K，第二部分第 7 项经营业绩及第 8 项附注 1，收入确认和市场平台收入。 https://www.sec.gov/Archives/edgar/data/1065088/000106508826000027/ebay-20251231.htm | 报告有偿撮合收入，将可选广告或运输列为不同业务。PCR 的净保留截点是清单边界。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能、系统边界、实测资源采集及分配。无个案数值。 |
