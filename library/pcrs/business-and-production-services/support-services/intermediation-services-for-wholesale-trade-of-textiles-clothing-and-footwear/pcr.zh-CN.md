---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-textiles-clothing-and-footwear
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 全新成衣在线批发中介服务

## 1. 范围与适用性

本方法适用于收费的在线中介促成品牌方或成衣批发商与独立零售商之间的交易，零售商采购全新成衣用于转售。卖方与零售商直接签订货物买卖合同。中介始终不取得货物所有权，并能证明已完成的单卖方订单对应独立支付或扣留的服务费。服务范围涵盖订单转送、协调卖方接单，以及最终订单及服务费的核对。仅适用于完全由全新成衣组成、且款式、颜色和尺码明细可审计的单卖方订单。按长度或重量销售的纺织品、鞋类、服装配饰、二手商品及包含范围外商品的混合卖方订单均排除。CPC 3.0 85513 还涵盖纺织品和鞋类批发中介服务，本 PCR 的范围较窄。来源为 `unsd-cpc3-85513`。

Paris Fashion Shops（PFS）刊载 E&F 卖方的买家评论，仅向已下单的买家开放该评论功能。2026 年 8 月 17 日的评论描述了两次实际下单，包含受到零售商客户欢迎的连衣裙和 T 恤。10 月 22 日有买家报告针织成衣交付符合订单，11 月 6 日有买家报告同一订单再次到货后仍有短缺。这些记录是针对卖方的买家陈述。网页展示的成衣为独立证据项。PFS 2026 年 10 月 26 日版条款明确排除平台所有权，并说明双边买卖、订单确认和卖方开票安排。卖方结算指南提及从 PFS 仓库发货。平台运营方同时提供实物履约时，依据实际记录佐证实物履约与平台活动的拆分。卖方帮助文件说明了逐单佣金、净额付款及争议结算。使用实际适用的合同版本、订单、履约、贷项及费用记录验证所建模交易。公开评论证明发生过交付和交易，内部结算台账及前景计量记录须另行采集。来源为 `pfs-ef-buyers`、`pfs-terms`、`pfs-commission`、`pfs-settlement` 和 `pfs-claims`。

另一项法国历史实例中，LFC 零售商 Robin Chauvin 介绍其以男士成衣为主、兼营其他商品的精品店通过 Ankorstore 完成首批采购、部分订单直接付款和快速补货。Ankorstore 历史条款说明了由品牌方付费、中介不取得货物所有权、不占有货物也不库存的安排。访谈和条款相互印证这一业务模式。特定卖方订单或实物处理方式仍需各自的凭证。来源为 `ankor-lfc-2024` 和 `ankor-historic-terms`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-textiles-clothing-and-footwear |
| classification_refs | CPC 3.0 85513，纺织品、服装和鞋类批发贸易中介服务（较窄范围） |
| covered_products | 一个品牌方或成衣批发商向一个独立零售商销售全新成衣的单卖方订单，由中介提供有偿在线批发撮合及订单服务 |
| excluded_products | 取得商品所有权的批发、零售或消费端中介、成衣供应、纺织原料或中间品、鞋类、服装配饰、二手服装、含范围外商品的混合卖方订单、独立目录或广告、独立融资及实物履约 |
| representative_product | 一个已结算全新成衣卖方订单对应的批发中介服务 |
| production_route | 维护有关卖方商品刊登及准入 → 向卖方转送零售商订单 → 协调接单及异常处理 → 记录验收并核对卖方货款及服务费结算 |
| market_state | 卖方已接单，最终保留的商品明细有零售商验收证据，卖方货款及正额中介服务费已结算，订单已关闭 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 促成一个卖方与一个独立零售商直接进行全新成衣批发交易，完成一个卖方订单的收货验收及卖方货款和服务费结算核对 |
| How much | 一个符合条件的单卖方订单。按款式、颜色和尺码记录实际明细行数和验收成衣数量。 |
| How well | 用同一卖方订单键串联卖方接单、零售商对最终保留明细的验收或有证据支持的适用合同关闭记录、最终发票及贷项、卖方收款、已支付或扣留的服务费。解决影响这些记录的全部未结索赔。至少有一条服装明细含保留件数，且最终中介费净额为正。 |
| How long or cycle | 从提交卖方订单起，至在声明截止点前完成含重大更正和服务费核对的有据关闭。清单纳入归属的前期和共享平台活动。同一订单对应的多个包裹、调整或付款事件仍仅计作一次服务产出。 |
| reference_flow_link | `settled_order` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个已结算全新成衣卖方订单对应的批发中介服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 中介、合同卖方和独立零售商的职责；销售及收费协议版本与地区；中介不取得货物所有权；卖方订单键或受控引用；成衣、颜色和尺码明细及最终保留数量；首单或复购；支持和物流责任；验收及结算日期和凭证引用；异议与贷项处理；截止点、抽样规则、平台运营地及托管区域 |

计数单位 `item` 对应订单层级的一次服务。商品数量、包裹数、平台会话数、金融交易数和多卖方购物篮标识描述活动负荷，不能取代卖方订单计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| order_count | 参考产品 | 物品数量 | item | 完成验收和服务费结算后，依据 cp_order 将每个符合条件的唯一卖方订单键计一次，清单按每参考流归一化。 |
| electricity_conversion | office_electricity; hosting_electricity | 净热值 | MJ | 按 kWh 采集计量用电，再按 1 kWh 等于 3.6 MJ 换算。保留场址、供电类型及电压。 |
| hardware_mass | laptop_share; server_share; retired_laptop | 质量 | kg | 使用对应实际配置的净质量 kg。设备制造负荷按寿命期使用份额归属；实际退役废物使用独立证据分配。 |
| cloud_usage | hosted_compute | 时间 | h | 使用有记录的指定配置和区域的实例小时。实例分钟除以 60 换算为小时。选用同一计量基准的服务数据集。 |
| storage_usage | hosted_storage | 存储容量时间 | GB h | 将同一存储层级和地点的使用容量乘经过小时数。注明供应商采用十进制还是二进制容量，并以字节统一换算。 |
| transfer_usage | hosted_data_transfer | 传输数据量 | GB | 将实际传输字节数除以十亿得到十进制 GB，按传输方向和网络路径匹配。不兼容的计量基准分别记录。 |
| payment_events | payment_processing | 物品数量 | item | 按供应商凭据确定的单位统计计费技术事件。授权、扣款及退款的单位或资源特性不同时分别核算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 合格的专业交易方、受版本控制的卖方成衣刊登，以及零售商提交的批发卖方订单请求，附可追溯的款式、颜色、尺码与数量 |
| starting_condition_role | 订单请求标志交易的可归属部分开始。纳入能证明为范围内订单服务的主体资质核验、卖方刊登维护、目录与检索及其他平台支持工作份额。 |
| product_classification_scope | 面向独立零售商转售全新成衣的收费在线批发中介服务，中介不取得货物所有权，属于 CPC 3.0 85513 的子范围 |
| recursive_input_rule | 可归属外包技术作业仅记录一次。使用匹配的上游服务，或以拆分的清单替代该输入。核对已包含的设施、设备、网络和运营层。 |
| upstream_dataset_requirement | 按适用情况匹配供电市场、电压、时间、技术、设备配置、服务单位及所含过程。披露未匹配环节及其预期重要性。 |
| disclosure | 说明实际合同、所有权和处理责任的划分、关闭证据、资源及供应商边界、留存记录、分配依据、截止点以及未解决的环节。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_matching | 平台刊登及交易 | 纳入中介执行的供应商与零售商主体核验、在售商品刊登校验和索引、订单转送、接单通信、状态跟踪和个案处理。归属有据的年度或更短期间的共享工作，包括主交易平台内为订单引流的工作。有证据支持过程细分时，拆分独立出售的广告与未使用或范围外商品刊登。 | pfs-terms; ankor-historic-terms; ghg-product-standard-2011 |
| b_title | 成衣与履约边界 | 货物买卖发生在卖方与零售商之间。生产、卖方库存及损耗、拣货、包装、运输、可选集运或仓储、实物退货、下游零售均在本服务之外。核实中介无货物所有权并拆分实物履约活动及负荷，即使同一服务商另行提供这些活动。仅纳入中介针对这些接口实施的数字状态跟踪及异常处理。无法有据拆分的打包路线超出本方法。 | unsd-cpc3-85513; pfs-terms; ankor-historic-terms; pfs-claims |
| b_settlement | 记录及财务流 | 纳入关闭平台订单所需的可归属电子开票、货款与服务费核对及技术处理。货款、折扣、税款、付款、融资本金和利息为财务记录。拆分独立信贷、独立支付产品及其费用。以价格和卖方记录证实服务交易。 | pfs-terms; pfs-commission; pfs-settlement |
| b_resources | 自营和外购基础设施 | 纳入中介实际使用的工作站、电力、托管及归属的存储、备份和网络资源。分别排查所测热力、冷却水、备用燃料、制冷剂损失、打印、电子废物及其他重要资源。对适用环节逐项增加有证据的交换和相应上游链接，并保留未解决环节。不得根据账单、事件个数或电子交付推定实物流或直接排放。 | gsf-sci-1-1-0; ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare | 维护范围内参与方及成衣刊登 | required | 归属为本服务提供的且有证据的准入、刊登和检索工作份额 | 下单前支持 | 每参考流 |
| route | 转送订单并协调卖方接单 | required | 跟踪有版本的 SKU 和尺码明细、卖方接单、履约状态通知及异常 | 交易作业 | 每参考流 |
| close | 核对收货、贷项及服务费结算 | required | 计入产出前解决影响验收明细、发票或结算的索赔 | 订单中介最终产出 | 每参考流 |
| support | 提供平台及运营资源 | required | 纳入适用自营和外购路径中互不重叠的资源 | 共享或专用支持清单 | 每参考流 |

### 过程：维护范围内参与方及成衣刊登（`prepare`）

#### 输入

##### 产品流

记录准入核验、刊登审核、索引和归属的检索活动。保留卖方、刊登和类别标签，并记录操作人员或工作负荷分配因子。卖方成衣目录数据用于描述信息初始状态。

### 过程：转送订单并协调卖方接单（`route`）

#### 输出

##### 产品流

保留卖方决定、款式、颜色和尺码明细各版本，以及部分接单、库存替代、放行和发货状态消息。以关联的订单事件记录。卖方实施的实物发货为另一项作业。

### 过程：核对收货、贷项及服务费结算（`close`）

#### 输出

##### 产品流

###### 已结算批发中介服务（`settled_order`）

已关闭卖方订单、最终验收明细、卖方结算记录及已支付或扣留的服务费共同证明一次服务。全部取消、全部退货、试单或未解决订单在截止点不计作已完成服务。

- 选定流：一个已结算全新成衣卖方订单对应的批发中介服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_order`
- 来源：`unsd-cpc3-85513`；`pfs-terms`；`pfs-commission`；`pfs-settlement`
- 数量范围：每个合格且已关闭卖方订单的规定参考计数
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`pfs-terms`；`pfs-settlement`

### 过程：提供平台及运营资源（`support`）

#### 输入

##### 产品流

###### 中介办公室电力（`office_electricity`）

纳入归属于人工处理的实测用电和相应的共用办公用电份额。在确认办公室的供电类型及电压后选择电力交换。

- 选定流：办公室供电交流电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：归属办公室电量从 kWh 换算为每参考流的 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`

###### 中介自营托管场址电力（`hosting_electricity`）

在中介运营托管设施时使用。信息技术设备和设施辅助用电分别划分且仅归属一次。核实交付电力的供电类型、电压及地理市场。

- 选定流：托管场址供电交流电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：归属的托管场址实测电量从 kWh 换算为每参考流的 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_host`
- 来源：`gsf-sci-1-1-0`

###### 外购虚拟计算实例服务（`hosted_compute`）

使用有据的供应商实例配置、订购服务和实际实例小时。核对供应商数据是否涵盖用电、制冷和设备。对计算服务未涵盖的外购存储和数据传输分别计量，各独立交换仅关联一次。

- 选定流：外购虚拟计算实例服务
- 流属性/单位：时间 / h
- 数量规则：指定配置的实例小时数归属至每参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_cloud`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 外购托管对象存储服务（`hosted_storage`）

适用于中介在匹配的计算服务之外外购对象存储。跟踪实际供应商计量容量、存储层级、区域以及归属副本及计费时长。仅当供应商计量单位和关联的服务清单未计入副本或备份时另行纳入。

- 选定流：外购托管对象存储服务
- 流属性/单位：存储容量时间 / GB h
- 数量规则：归属的容量乘以小时数，按每参考流的十进制 GB h 计。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_storage`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 外购平台出站数据传输（`hosted_data_transfer`）

适用于中介外购且单独记录的目录、订单或客服数据出站传输。匹配供应商服务的网络区段和地区。其他重要网络路径如未纳入该出站服务，应分别记录交换。

- 选定流：外购平台出站数据传输服务
- 流属性/单位：传输数据量 / GB
- 数量规则：每参考流在对应路径上归属的数据传输量，单位为十进制 GB。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_transfer`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 外购电子支付交易处理（`payment_processing`）

纳入中介外购且归属于符合条件的订单技术处理事件，包括实际撤销记录。批量付款的单个处理事件可服务多个卖方订单，按有代表性的事件工作量归属一次。排除独立信贷，并避免重复计入供应商已涵盖的环节。

- 选定流：外购电子支付交易处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：按供应商范围及单位归属至每参考流的已处理事件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_payment`
- 来源：`pfs-settlement`；`ghg-product-standard-2011`

###### 中介运营人员笔记本电脑制造份额（`laptop_share`）

适用于中介自有的特定配置笔记本电脑，且其制造未包含在外购服务中。依据实际使用与有据的使用寿命归属。

- 选定流：便携式笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：每参考流归属的笔记本电脑净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`gsf-sci-1-1-0`

###### 中介自有机架式服务器制造份额（`server_share`）

仅用于中介自有的实际配置服务器。重要的存储设备和网络设备如未包含在服务器出厂配置中，分别核算。

- 选定流：机架式服务器
- 流属性/单位：质量 / kg
- 数量规则：每参考流归属的服务器净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`gsf-sci-1-1-0`

#### 输出

##### 废物流

###### 单独收集的退役运营笔记本电脑（`retired_laptop`）

使用有记录的退役事件，称量移交废物处理路径的整机。另行移交的电池或其他拆除部件应独立列项并核对重量。观测记录未见退役事件的，在声明全生命周期覆盖情况时披露设备退役环节的覆盖程度。

- 选定流：单独收集的废弃笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：每参考流归属的单独收集废弃笔记本电脑实测净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_separate | 平台、履约及其他服务 | 先按服务活动拆分负荷、计量、供应商记录和人工时间。将中介活动台账与其成本中心或等效运营记录匹配，并核对实物履约、广告、信贷与其他服务的收费范围。财务台账用于划定服务责任。环境量依据实测活动或具物理因果依据的分配因子归属。成衣货值、佣金率及毛利不得用于估算实物负荷。 | pfs-terms; pfs-commission; ghg-product-standard-2011 |
| a_pool | 共享设备、人员及平台负荷 | 先直接归属专用计量。其余办公电力按有据的功率加权设备时长及适用设施因子归属；计算按实测电能或经配置和负荷校准的计算时长；存储按分配的容量与持续时间的乘积；网络按可比网络路径的数据传输量。订单审核、支持和共享支付使用实测处理负荷或按资源需求加权的经校准事件。依据有证据的负荷向所有实测受益类别分摊刊登和检索工作。将已纳入、其他受益方和未分配空闲份额与原资源池核对。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | 重试、投诉、取消及全部退货订单 | 将更正、工单、替代、退款和重试归入原卖方订单键。为交付该服务产生的无产出尝试保留在相匹配的服务批次并计入环境负荷。当有批次关联凭证时归属未转化的检索和核验。披露无法归属的负荷和未解决份额。 | pfs-ef-buyers; pfs-claims; pfs-commission; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | settled_order | 订单事件、验收、开票和付款台账 | 编码后的参与方和卖方订单键；刊登版本；各 SKU、款式、颜色、尺码；下单、验收和退回数量；验收、索赔与贷项；明细金额、费用和卖方结算引用；付款批次；截止点和物流职责 | 关联卖方、买方及平台的版本化记录。结合卖方收款核对独立服务费和卖方订单发票。核实明确验收，或核实记录在案的合同关闭规则及实际关闭凭证。保留未成功尝试的关联。每个符合条件且已关闭的卖方订单键计一次，工作负荷按每参考流归一化。 | item | 每个提交的卖方订单及处理事件 | 提交窗口及至声明截止点的跟踪期 | 适用市场、平台和专业交易相对方 | 每参考流 | 适用合同及脱敏的验收、订单、发票、费用、付款和更正记录 |
| cp_tasks | prepare | 交易工作负荷 | 服务活动台账 | 刊登、参与方和类别键；事件类型；适用时的订单 ID；人工分钟；实测或校准的资源因子；成本中心与排除项 | 按商业服务标记任务和平台负荷，核对责任分工与运营资源池，包括没有订单产出的工作。 | min | 每个负荷期间及人工任务 | 与资源池一致的观测及跟踪期 | 实际运营团队和技术场址 | 按受支持服务与资源分别汇总 | 分配因子记录、任务标签和边界核对 |
| cp_office | support | office_electricity | 计量和工作场所记录 | 办公场址、供电和电压；周期 kWh、任务或设备使用；其他受益方 | 读取经校准的分表或边界明确的办公室电表，核对专用和共享数量。每参考流汇总不重叠份额。 | kWh | 每个电表周期 | 实际工作流程观测及跟踪期 | 服务商办公场址 | 每参考流 | 电量记录和分配因子核对 |
| cp_host | support | hosting_electricity | 设施与基础设施日志 | 实际区域、电压、设施及信息技术设备 kWh、电表边界、计算负荷、存储容量时长及网络范围 | 优先核对设施电表或分表。仅当实测信息技术设备用电未含设施辅助用电时，按同场址同期间有据的 PUE 修正一次。区分实测层与估计层。按资源及供电类型汇总至每参考流。 | kWh | 每个计量周期及托管作业 | 观测及归属的可用容量、重试、备份与留存期 | 自营托管场址 | 每参考流 | 实测电力、调度或使用标签、设施辅助用电凭据 |
| cp_cloud | support | hosted_compute | 供应商用量及边界凭据 | 供应商实例类型、区域、归属使用时间和利用率、保留容量、冷却、设备、电力和独立供应的资源 | 以实际供应商计量池核对归属实例时长和有据的保留容量。对照供应商清单核对内含和遗漏环节。每参考流按相同配置和区域汇总。 | h | 每个负荷及供应商报告期间 | 观测与跟踪期及归属的预置容量 | 实际外购托管区域 | 每参考流 | 供应商使用数据及匹配的背景服务 |
| cp_storage | support | hosted_storage | 供应商存储用量及服务清单 | 存储层级、账户、对象及区域；时间戳；归属容量字节数；小时数；副本及留存；供应商单位及涵盖层 | 匹配订单或服务标签，或用有据的共享容量使用量。累加相关时段内的容量与时长乘积，统一将容量换算为十进制 GB。 | GB h | 每个计费间隔及供应商期间 | 截止点前的存储，包括可归属的备份和留存 | 实际购买的存储服务区域 | 每参考流 | 实测容量、归属依据及匹配清单 |
| cp_transfer | support | hosted_data_transfer | 供应商网络传输日志 | 时间、字节、方向、路径及区域；服务和活动标签；缓存或复制边界及供应商覆盖 | 将归属字节与供应商计费边界匹配，包含相关重试。换算为十进制 GB 并核对字节数，同一网络层只计一次。 | GB | 各实测间隔及供应商报告期 | 观测及跟踪直至截止点 | 外购网络路径及实际供应商区域 | 每参考流 | 供应商使用记录、独立网络路径和清单匹配证据 |
| cp_payment | support | payment_processing | 支付处理事件与服务台账 | 哈希事件 ID、事件类型及日期、卖方订单和批次关联、供应商服务单位、内含清单、退款及撤销 | 通过受控记录匹配支付处理商与订单；依照有据的工作负荷拆分批量事件。确定同范围的供应商清单。每参考流汇总同类事件的数量。 | item | 每个归属事件及供应商报告周期 | 自订单受理至有据关闭 | 受托服务商及适用的处理地点 | 每参考流 | 脱敏的事件追踪、服务单位和供应商清单 |
| cp_assets | support | laptop_share; server_share | 资产和使用台账 | 场址、资产及硬件配置、净质量 kg、实测使用或容量时长、寿命期资源池及凭据 | 对实际配置称重或使用可追溯的配置净质量；仅根据有据的设备记录估算使用寿命。保留所有受益方分摊总量。按设备类型分摊质量至每参考流。 | kg | 每次设备配置变更及分摊周期 | 设备使用寿命期，区分实测与预测期间 | 自营场址及自有设备 | 每参考流 | 资产、质量及分配因子证据 |
| cp_waste | support | retired_laptop | 退役和移交台账 | 退役日期、设备配置质量、处理路径和接收者、已移除组件、按设备使用归属 | 从实际移交记录读取质量和处理方式，并核对设备使用记录。分开核算废物处理范围差异。归属废弃质量按每参考流计。 | kg | 每次退役事件 | 有证据的退役及相关实际寿命分摊 | 实际运营商及处理地点 | 每参考流 | 移交凭证及质量核对台账 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| seller_reconciliation | settled_order | 按有版本的 SKU 核对验收及最终保留数量。核对最终卖方发票、贷项记录和在实际有据的费用及其他加扣款后支付的净额。追溯批量付款中各订单的份额，计数前解决未说明差异。仅当全部关闭条件满足时每个唯一键计一次。 | cp_order | 每参考流的 item | pfs-terms; pfs-commission; pfs-settlement |
| asset_pool | laptop_share; server_share; retired_laptop | 用有据的配置质量或实际废弃质量乘以相应使用寿命资源池的归属份额。核对互不重叠的使用份额总和不超过一，并披露剩余或未来使用。 | cp_assets; cp_waste; cp_tasks | 每参考流的 kg | gsf-sci-1-1-0; ghg-product-standard-2011 |
| apportioned_pool | 共享资源池 | 从每个实测资源池中减去直接归属量。将共享余量乘以同一期间范围内驱动量与所有受益方可比驱动量之比，再加回直接归属量。避免资源池与场址重叠，并披露未解释余量。 | cp_tasks; cp_office; cp_host; cp_cloud; cp_payment | 每参考流的资源数量，保留原单位 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| electricity_mj | office_electricity; hosting_electricity | 使用归属的办公及设施 kWh。仅在托管数据为不含设施辅助用电的信息技术设备用电时，乘一次有据的同场址同期间无量纲 PUE。各供电流分别乘 3.6 MJ/kWh。 | cp_office; cp_host | 每参考流的 MJ | gsf-sci-1-1-0 |
| separate_items | hosted_compute; payment_processing | 使用计算服务实际供应区域的实例小时或不同支付处理事件的计数，并按有据的工作量分配。核对服务单位，移除所选供应商服务已覆盖的重复独立资源交换。 | cp_cloud; cp_payment; cp_tasks | 分别记录每参考流的特定配置服务 h 或支付处理 item | ghg-product-standard-2011; gsf-sci-1-1-0 |
| storage_capacity_time | hosted_storage | 将归属的实测存储容量换算为十进制 GB，乘以同层级时段的小时数。加总可比时段。对于副本和设备辅助负荷，在供应商和另行供应之间仅归属一次。 | cp_storage; cp_tasks | 每参考流的 GB h | gsf-sci-1-1-0; ghg-product-standard-2011 |
| outbound_transfer | hosted_data_transfer | 将归属出站传输字节除以十亿，按可比的外购路径和区域求和。核对供应商服务范围，不再增加与计算服务或外购网络重叠的环节。 | cp_transfer; cp_tasks | 每参考流的 GB | gsf-sci-1-1-0; ghg-product-standard-2011 |
| cohort_mean | 重复订单 | 按提交日期选择可比卖方订单请求，保留同一批次的有关尝试并按共同声明的关闭规则跟踪。将各项可归属的批次交换量（包括截止点前未完成或被拒工作的负荷）除以同批次符合条件且已结算的唯一卖方订单正计数。记录未完成工作，重大迟发调整改变验收或清单时重新计算。 | cp_order; cp_tasks; cp_office; cp_host; cp_cloud; cp_storage; cp_transfer; cp_payment; cp_assets; cp_waste | 每参考流各交换的数量，分别保留其单位 | pfs-claims; ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_trace | settled_order | 保留从款式、颜色、尺码明细数量及验收到最终贷项、卖方结算及服务费的可审计链路。共享数据集只提供脱敏标识或汇总引用。买家评论、形式发票或费率表不能替代实际关闭凭证。 | cp_order |
| dq_coverage | 共享和外购作业 | 核对平台活动和资源池，披露实测与估算部分、供应商覆盖缺口和不确定性。对重要共享分配用合理的替代方案开展敏感性检查并记录结果。 | cp_tasks; cp_office; cp_host; cp_cloud; cp_storage; cp_transfer; cp_payment; cp_assets; cp_waste |
| dq_comparability | 重复订单 | 披露订单明细行数、成衣件数、首单与复购分布、取消和争议强度、服务边界以及地区。如果显著不同的工作量或所含服务会掩盖计算比率，应分别设立批次。 | cp_order; cp_tasks |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_title_order | 适用性及 settled_order | 核实专业交易方、独立零售商转售、卖方所有权链条、收费协议，以及范围内的全部款式、颜色和尺码明细。依据订单适用协议核实最终验收数量、关闭记录、卖方结算和独立服务费。拒绝含范围外商品的混合卖方订单、不合格产出、重复计数及中介取得所有权的交易。 | unsd-cpc3-85513; pfs-terms; pfs-commission; pfs-settlement |
| v_attempts | 分子和分母 | 工作量和订单须使用同一合格批次和截止点。核对部分退货或拆批交付仍关联原订单键，且全部退货、被拒或未关闭订单计为零。核对迟发事件的披露。 | pfs-ef-buyers; pfs-claims; ghg-product-standard-2011 |
| v_layers | 运营清单及分配 | 核对物理上合理的驱动因子、数值和单位换算、分开的计量与供应商边界，检查物流和托管无重复计算、分子有效且分母为正，并核对未解决环节的处理。形成实证区间前核实证据。佣金或交易货值不能校验能耗或物耗。 | ghg-product-standard-2011; gsf-sci-1-1-0; pfs-commission |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个全新成衣已结算卖方订单所对应的在线批发中介服务前景清单，附匹配的上游链接 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 表示范围、工作量、异常情况、场址和结算边界可比的有偿订单级批发中介服务 |
| excluded_use | 成衣生产、批发毛利或成衣货值代理、包裹与运输、实物履约、金融产品、消费端零售、更广泛的混合贸易及不同服务配置 |
| required_metadata | 参考限定信息、抽样请求与关闭订单数量、验收及结算凭证引用、核算责任划分、验算日期和数据期间、适用规则、场址及供应商范围、分配和归一化因子 |
| required_quality_disclosure | 观测和估算份额、未解决的流身份或环节、排除的工作量、证据限制、不确定性，以及等效性或覆盖限制 |
| update_trigger | 订单资格、参与方及所有权或货物处理责任、付款或关闭规则、架构、费用和独立供应的服务、分配因子、订单类型或实际生命周期清单发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85513 | official_guidance | 联合国统计司，CPC 3.0 解释说明，2025 年 6 月 30 日，第 450 页第 85 类、第 855 组、第 8551 类和第 85513 子类，相邻第 8552 类见第 451 页；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | 批发中介、商品范围及其与零售中介的区分；该子类仅列名称，未给出更细纳入项 |
| pfs-ef-buyers | literature | Paris Fashion Shops，ROBE PULL 页面 E&F 卖方评价区，评价资格及 2026 年 8 月 17 日、10 月 22 日、11 月 6 日评论；https://parisfashionshops.com/fr/femme/produit/ef-robe-pull_6af36a48e2c0d?color=ECRU | 批发渠道的实际成衣采购、到货及同单发货短缺实例。所据卖方层级陈述未披露所展示 SKU、约定费用、物流方式或非公开验收凭证 |
| pfs-terms | handbook | Paris Fashion Shops，2026 年 10 月 26 日版通用条款及销售条款，通用条款前言以及销售条款前言、第 2.3–2.4 节及第 7 节；https://parisfashionshops.com/fr/conditions | 专业主体准入、品牌方或批发商与零售商的双边买卖、中介角色、平台订单流程和卖方责任；以具体订单的实际适用版本为准 |
| pfs-commission | handbook | Paris Fashion Shops 卖方帮助，Est-ce que vous prenez des commissions？费用、全部撤回退款和结算时点条款；https://faq-wholesaler.parisfashionshops.com/fr/inscription/est-ce-que-vous-prenez-des-commissions | 独立卖方佣金、退款和净付款；采集实际适用费用，不导入公开费率 |
| pfs-settlement | handbook | Paris Fashion Shops 卖方帮助，Quand puis-je recevoir les virements de mes commandes？，佣金账单及付款章节；https://faq-wholesaler.parisfashionshops.com/fr/inscription/quand-puis-je-recevoir-les-virements-de-mes-commandes | 记录订单总额、平台佣金、卖方净收款、待争议解决时暂停付款、结算关联及独立的 PFS 仓储接口 |
| pfs-claims | handbook | Paris Fashion Shops 零售商帮助，Comment effectuer une réclamation？，收货后对特定订单提出索赔的流程；https://faq.parisfashionshops.com/fr/reclamation/detaillants/comment-effectuer-une-reclamation/ | 订单异常个案与关闭的关联；使用实际合同约定的处理窗口 |
| ankor-lfc-2024 | literature | Ankorstore 对 LFC 零售商 Robin Chauvin 的访谈，2024 年 2 月 26 日，品牌选择、首批订单、补货和付款问答；https://blog.ankorstore.com/retailers-stories-robin/ | 以男士成衣为主、兼营其他类别的零售商实际使用批发中介服务，未披露卖方订单和费用记录 |
| ankor-historic-terms | handbook | Ankorstore 零售商历史条款，第 2.1–2.4 节；https://www.ankorstore.com/docs/legal/en/20211209_TOS_Retailer_EN.pdf#page=2 | 中介不持有货物所有权和库存的历史模式、品牌方就所促成采购支付佣金及专业主体资格 |
| gsf-sci-1-1-0 | standard | Green Software Foundation，Software Carbon Intensity Specification v1.1.0 的软件边界、能源、隐含排放和量化；https://sci.greensoftware.foundation/ | 软件能源及基于证据的资源、硬件归属，不提供默认利用率、PUE 或寿命 |
| ghg-product-standard-2011 | standard | WRI/WBCSD，Product Life Cycle Accounting and Reporting Standard，第 7–9 章；https://ghgprotocol.org/product-standard | 清单边界、活动采集及分配依据，本 PCR 不声明符合该标准 |
