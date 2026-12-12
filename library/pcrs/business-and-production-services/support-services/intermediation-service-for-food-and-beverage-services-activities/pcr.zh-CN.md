---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-food-and-beverage-services-activities
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 餐厅外带自取订单的线上平台撮合服务

## 1. 范围与适用性

本规则适用于一笔已完成的 DoorDash Marketplace Pickup 订单，即一位顾客通过 DoorDash 找到一家美国独立餐厅，订购其制作的外带餐食并亲自到店取餐。DoorDash 展示商家、转交并管理订单、通知顾客，且对账处理付款和餐厅支付的自取佣金。独立餐厅接受订单、制作和包装餐食，并将餐食交给顾客。须用适用的商户协议、Marketplace 补充条款和费率表核实双方角色，并确认结算后该笔订单保有正额佣金。以交易发生时适用的条款为准。2022 年 4 月 21 日生效的公开补充条款说明了服务结构，公开方案价格仅为商业条款的示例。来源见 `dd-marketplace-addendum`、`dd-merchant-faq`、`dd-marketplace-plans` 和 `dd-order-pickup`。

CPC 3.0 子类 85650 包括通过收费或收取佣金撮合顾客和独立餐饮服务提供方的业务，也包含餐厅预订服务。本规则适用于其中范围较窄的 Marketplace 现制餐食自取。餐厅自身提供餐食的活动归入餐厅系统（CPC 633）。对零售杂货和预包装商品订单独立判断其零售或零售撮合范围，适用时包括 85522。CPC 85640 明确包括用于预订送餐的平台。本规则排除快递预约及其履约，独立签约的物流或配送服务按自身边界评估。排除食品生产、实物分销、顾客取餐出行、餐厅预订、独立广告、单独支付服务及餐厅自营渠道。餐厅通过 DoorDash 白标 Direct Ordering 直接接单，即使另有支付处理费，免收撮合佣金的订单也在范围外。来源见 `unsd-cpc3-food-intermediation-2025` 和 `dd-direct-ordering`。

DoorDash 公布的 2024 年第一季度 Marketplace 指标包含已完成的 Pickup 业务。俄亥俄州凯霍加福尔斯的 Twisted Tomato Pizzeria 是家族经营的独立餐厅实例。DoorDash 门店页面 849352 提供现制食品自取选项，且展示一则发布于 2022 年 1 月 23 日、描述当面取餐的顾客评论。该评论是顾客对已取餐的公开陈述，早于所引补充条款，缺少经验证的收据、费用和取餐记录。餐厅官网的下单链接通往独立的 Toast 直订渠道。前景数据须采用对应 Marketplace 渠道的经验证记录。来源见 `dd-q1-2024-results`、`dd-twisted-tomato`、`twisted-tomato-restaurant` 和 `twisted-tomato-locations`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-food-and-beverage-services-activities |
| classification_refs | CPC 3.0 85650（较窄范围） |
| covered_products | 一位顾客从一家美国独立餐厅亲自自取现制外带餐食的 DoorDash Marketplace Pickup 收费撮合服务 |
| excluded_products | 餐厅提供餐食及实物交接、餐食生产或实物销售和分销、杂货和预包装商品零售、配送及快递预订、顾客出行、餐厅直接下单及白标结账、独立支付、广告和餐厅预订 |
| representative_product | 已完成且产生佣金的 Marketplace 餐厅外带自取撮合服务 |
| production_route | 餐厅及菜单检索 → Marketplace Pickup 下单及付款授权 → 商家接单及通知顾客取餐 → 经证实的餐厅向顾客交接 → 顾客扣款、商户佣金和订单支持对账 |
| market_state | 一笔餐厅确认且已取餐的自取订单，顾客扣款和正额净商户佣金完成对账，并在记录的截止日结清该订单的异常事项 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一笔通过 DoorDash Marketplace Pickup 下单、由顾客亲自到店领取的现制外带餐食提供独立撮合和订单中介服务。 |
| How much | 一笔已完成、已对账且产生佣金的自取订单。 |
| How well | 用同一订单标识关联实际适用的协议及费率表、渠道、餐厅接单、顾客收据及最终扣款、取餐交接、商家佣金入账和调整。须解决退款、争议或支持异常，并确认实际取餐及正额佣金仍成立。 |
| How long or cycle | 从首次提交 Marketplace 订单追踪至取餐、财务对账，以及截至有明确依据的观察截止日时该订单支持事项关闭。将订单准备、失败尝试和重试工作归入对应队列。 |
| reference_flow_link | `completed_pickup` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成且产生佣金的 Marketplace 餐厅外带自取撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | Marketplace Pickup 渠道及美国餐厅场址; 独立餐厅、顾客与平台的角色; 适用协议和费率表版本及生效日; 现制外带餐食菜单范围; 订单标识及接单版本; 扣款、收据、取餐、佣金、财务调整和结案证据; 队列观察及随访日期; 资源场址、供应商及覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| pickup_order_count | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 清单统一以每参考流为基准。每个符合条件且完成接单、取餐、最终扣款与佣金对账的唯一订单计一笔产出。重复、取消、未取餐、全额冲销或未决订单的产出为零。 |
| electricity_unit | office_electricity; merchant_terminal_electricity; hosting_electricity | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实测电量按 1 kWh = 3.6 MJ 换算。记录区域、电压、供电技术和计量边界。 |

食品件数、餐食份数、菜单浏览、支付事件、货币金额和出行次数均不用于换算订单数。餐食子项和财务金额用于适用判断、对账和研究描述。

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 第三方 Marketplace 有独立可识别的商户页面，展示一家美国独立餐厅的现制外带菜单。顾客针对该门店提交 Marketplace Pickup 订单。 |
| starting_condition_role | 从首次提交订单开始计入该案例。分配为该渠道所需的商户注册、菜单与商户页面、检索和失败结账活动的相应资源。 |
| product_classification_scope | 独立餐厅向顾客直接提供餐食、由商家支付佣金的现制食品自取订单线上撮合与管理服务 |
| recursive_input_rule | 外购 ICT、数据传输和支付服务按已核实的上游服务或相应已取证的实物清单计入一次。以订单、工作负载及供应商界面交叉核对重叠。 |
| upstream_dataset_requirement | 数量、单位、技术、时间和地理区域应与实际供应商及业务场址匹配。区分实测活动量、供应商特定环节及公开披露的估计值。 |
| disclosure | 披露渠道、订单和商户范围、实际生效合同与费率、队列和观察截止日、取消和失败案例、共享资源分配方法、电力和供应商区域、排除的实物履约和重要数据缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_matching | 撮合服务 | 纳入应归属的商家开通和菜单维护、市场内检索和结账、订单转交、商家应答、通知及平台支持。纳入应归属的扣款管理、对账、异常处理、失败尝试和必要的记录留存。 | dd-marketplace-addendum; dd-order-pickup; dd-order-management; dd-financials |
| b_handoff | 实物服务 | 以餐厅向顾客交接餐食为完成证据。食材、备餐、烹调、保温、餐食包装、搬运和实物交接归入餐厅系统。顾客出行、快递行程、末端配送及其他物流位于参考系统之外，按研究需要单列。只纳入应归属于平台渠道的商家数字化订单操作。 | unsd-cpc3-food-intermediation-2025; dd-marketplace-addendum; dd-order-pickup |
| b_resource_boundary | 运营方和供应商 | 纳入应归属的平台办公与支持设备、商家接单终端、应用计算、数据存储与备份、数据传输、设施能源、设备制造和报废处理、外购支付处理。对有证据表明适用且重要的设施冷却用水、备用柴油和制冷剂泄漏分别筛查，并分别列出经核实的单项交换。 | gsf-sci-1-1-0; ghg-product-standard-2011; dd-marketplace-addendum |
| b_overlap | 独立渠道与供应商 | 分配前区分其他 Marketplace 产品、广告、餐厅品牌直订、餐饮本身及配送。协调平台、商家及供应商过程中的重叠负荷。处理商发票或合并佣金可用于确认服务范围，实物清单数量须依靠活动记录。 | dd-direct-ordering; dd-marketplace-addendum; ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| discover | 维护适用店铺页面并支持检索 | required | 分配所声明渠道的菜单、检索、商户开通和未成功结账活动。 | supporting | 每参考流 |
| accept | 转交订单并取得餐厅接单确认 | required | 核对订单渠道、自取方式、付款授权及商家应答。 | foreground | 每参考流 |
| close | 核实取餐并对账和关闭支持事项 | required | 通过订单标识核实取餐、实扣收据、商户佣金和最终处理结果。 | foreground | 每参考流 |
| resources | 运营应归属的平台和供应商资源 | required | 按场址和活动采集数据，各项辅助交换只记录一次。 | supporting | 每参考流 |

### 过程：维护适用店铺页面并支持检索（`discover`）

用商户和渠道记录标记范围内餐厅的开通、菜单更新、检索和结账工作负载。相应资源交换记录在 `resources`。

### 过程：转交订单并取得餐厅接单确认（`accept`）

保存餐厅接单、拒单、订单修改、支付授权失败和通知操作记录。将订单修订关联至初始订单案例。

### 过程：核实取餐并对账和关闭支持事项（`close`）

#### 输出

##### 产品流

###### 已完成且产生佣金的 Marketplace 餐厅外带自取撮合服务（`completed_pickup`）

取餐、扣款和佣金证据相符并且该订单的支持事项均关闭时，计入一笔服务。通过 `c_completed_count` 确认适用性和观察队列分母。

- 选定流：已完成且产生佣金的 Marketplace 餐厅外带自取撮合服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`dd-marketplace-addendum`; `dd-order-pickup`; `dd-order-management`; `dd-financials`

### 过程：运营应归属的平台和供应商资源（`resources`）

确认交换身份后，以第 8 节的资源采集协议和匹配的队列计算确定适用交换量。顾客终端用于下单的活动若属重要资源，单独筛查。在有证据支持的边界内记录实际运行及设备负荷。

#### 输入

##### 产品流

###### 平台办公用电（`office_electricity`）

纳入订单支持工作站和应归属的建筑共享用电。确认每个重要供电接口对应的独立电力交换。

- 选定流：办公用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流实际应分配的 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### 商家接单终端用电（`merchant_terminal_electricity`）

分配商家平板或收银终端处理适用平台订单的实测耗电份额。单独核对共用打印机或其他设备的使用。餐厅用于实物履约的设备归入餐厅系统。

- 选定流：商家接单终端用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流实际应分配的 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`dd-marketplace-addendum`; `dd-order-pickup`; `gsf-sci-1-1-0`

###### 单列的托管用电（`hosting_electricity`）

对单独计量或有证据支持拆分的托管活动，纳入应归属的数据中心用电。协调 ICT 计量和设施附加耗电。已覆盖该用电的打包托管服务采用其服务清单。

- 选定流：数据中心用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流实际应分配的 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### 外购订单应用托管（`purchased_hosting`）

为订单服务记录有证据的实际供应商托管单位。采用实例小时计量时，核对实例配置、区域和生命周期覆盖。供应商提供其他交换时，核实实际单位及范围。

- 选定流：订单应用托管服务
- 流属性/单位：时间 / h，适用于经核实的托管实例小时
- 数量规则：以经核实的实例小时为服务单位时，记录每参考流应归属的实际托管实例小时。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### 外购电子订单支付处理（`payment_processing`）

以经核实的支付处理事件单位计量应归属的服务，覆盖实际提供的授权、请款、冲销或清算。区分独立处理事件和镜像状态记录。记录所有合并服务计量单位，并核对其组成。

- 选定流：电子订单支付处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：支付方按事件计量时，记录每参考流经核实的应归属支付处理事件数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`dd-marketplace-addendum`; `ghg-product-standard-2011`

###### 外购数据传输（`network_service`）

适用于经核实的托管服务之外应归属的数据传输。识别所涵盖的线路，避免重复分配流量及设施。使用经核实的区域性供应商活动量。

- 选定流：互联网数据传输服务
- 流属性/单位：数据量 / GB，适用于供应商按数据量计量
- 数量规则：确认使用数据量作为服务单位时，记录每参考流应归属的传输 GB。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### 平台笔记本电脑制造（`laptop_manufacture`）

使用设备资产记录及有依据的寿命使用份额。选取与设备配置一致的交换。其他重要设备及其报废处理单独筛查并使用各自经核实的交换。

- 选定流：便携式笔记本电脑
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：每参考流应分配的实际设备配置净质量，单位为 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`gsf-sci-1-1-0`; `ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_resource_share | 共享资源 | 直接归属可分离的活动。用有因果关系的实物驱动量，把同一场址和期间的剩余资源分给所有受益服务。设备按功率加权的运行时间归属，计算使用有标记的计算活动或预留量，存储用 GB·小时，网络用传输 GB，同类支付活动用分类事件数。对账实测和分配部分，披露未覆盖的空闲负荷。 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| a_failures | 已结案与未决案例 | 将重试、重复消息、修订、失败支付、取消、未取餐、冲销和支持归入原始订单或应归属的失败结账资源池。失败案例相关资源保留在分子中，完成产出为零。记录待处理案例并追踪至结案。存在重要未决工作时，该队列不能视为完整。 | dd-order-management; dd-financials; ghg-product-standard-2011 |
| a_one_service | 共产品与款项 | 履约的一笔订单计一项产出，与菜品件数、服务动作或结算行数无关。各项资金记录用于对账。不得按订单总额或佣金分配，不计避免配送或出行的抵扣。餐厅提供餐食的活动排除在共享平台资源池之外，防止重复计入商家接单操作。 | dd-marketplace-addendum; dd-financials; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | 适用产出计数基准 | 平台订单、商家收银、取餐及结算记录 | 假名化原始订单和修订标识; 商家和顾客角色; 渠道、履约方式和门店; 现制餐食范围; 报价、首次提交、接单和通知时间; 实际取餐时间和认证确认; 收据和实扣; 适用协议和费率表; 费用承担方、佣金、币种、调整、退款、冲销及支持结案 | 通过订单标识关联 Marketplace 订单、商家对账和交接记录。使用经认证的实际取餐记录或关联该订单的同期商家交接记录。核对顾客扣款、收据、实际订单的餐厅佣金和最终付款。保留失败及冲销案例的历史。 | Item(s) | 每个订单案例及每次财务或支持状态更新 | 首次提交落在所声明观察期，追踪至有明确依据的结案截止日 | 选定的美国独立餐厅及匹配的 Marketplace 渠道 | 每个原始标识只计一笔符合条件的最终订单。对重试、补印、支付及结算记录去重。未决和失败订单产出为零。 | 归档的日期和条款、经认证的订单及取餐状态和事件关联、最终交易及付款记录和支持处理结果 |
| cp_energy | resources | 分时用电及驱动量 | 仪表、终端监测和资源池记录 | 电量 kWh; 场址、供电技术、电压和边界; 设备实测功率和应归属及总设备分钟数; ICT 与设施电表关系; 覆盖的工作负载和时间 | 将账单或仪表数据匹配至时间段，按日志或设备实测负载分配。区分办公室、商家接单终端和数据中心电表。设施耗电在 ICT 电表外时才记录实际设施与 ICT 电量的比值。 | kWh; 设备分钟; W | 每个计量时段和工作负载事件 | 选定队列的匹配运营时段和随访期间 | 实际平台办公地、商家终端和披露的数据中心 | 对重复电表、公共负荷和供应商覆盖用电去重。用相应实物驱动量向全部受益渠道分配剩余部分。 | 电表对账、终端和场址标识、相同时间段、供电和工作负载覆盖情况 |
| cp_workload | resources | ICT 工作负载驱动量和供应商活动 | 工作负载监测和供应商资源记录 | 计算及实例配置、实际使用或预留的核心小时及实例小时; 存储和备份 GB·小时; 传输 GB 和路由范围; 资源组、场址区域、匹配期间及全部受益方; 供应商实际交付单位和 ICT 环节 | 将有标记的工作负载与设施和供应商导出记录相匹配。使用抽样时，记录覆盖情况并按渠道、结果和资源类型分层。 | 核心小时; 实例小时; GB·小时; GB | 按事件和供应商报告周期 | 与订单队列匹配的活动时段及容量时段 | 实际云服务、数据中心、备份和传输区域 | 区分计算、存储和传输驱动量。将实物覆盖界面与外购托管单位或实物清单对账，每个环节只计一次。 | 用量导出数据、核实交付单位的账单、区域和服务清单边界 |
| cp_payment | resources | 支付服务活动量 | 处理商事件与对账记录 | 假名化订单和处理商事件标识; 操作、尝试和结果; 实际服务及单位; 供应商及区域、已纳入的处理环节和时间 | 用事件标识匹配供应商、订单及结算记录，独立保存结算金额。记录失败活动和调整。 | 按类统计事件数或已核实合同服务单位 | 每个事件及每个供应商报告周期 | 队列首次提交订单至财务结案 | 处理商边界及可得的实际服务区域 | 对重传状态记录去重，每项支付活动只计入一次经证实的服务。 | 处理商报告或匹配的平台记录，以及供应商职能、区域和纳入范围 |
| cp_assets | resources | 设备使用和生命周期活动 | 硬件及报废资产台账 | 设备、净质量 kg、实际配置和地区、有效和预留设备小时、投用日期、有依据的寿命、报废路径和供应商边界 | 记录不含包装的设备质量，把使用日志和寿命匹配到实际配置。对实际报废和其他重要适用设施活动按单项交换计入。 | kg; 设备小时 | 购置、使用时段和报废时 | 资产全寿命及队列活动期 | 实际使用地，以及上游设备或废物处理所在区域 | 采用队列使用量占设备全寿命总用量的份额。避免重复计入供应商清单中的硬件，运行用电与设备制造和报废分别核算。 | 资产记录、工作负载日志、寿命依据和报废记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_completed_count | completed_pickup | 选择在声明期首次提交 Marketplace Pickup 订单的案例。追踪相关重试、实物交接、扣款、佣金调整和支持至截止日。每个符合条件的完成订单标识只计一次。取消、拒单、未取餐、全额冲销、免佣和未决案例单独记录，产出为零。 | cp_order | 已完成且产生佣金的订单数，单位为 Item(s) | dd-marketplace-addendum; dd-order-management; dd-financials |
| c_shared_quantity | 共享交换 | 按每种资源和匹配时段，从资源池扣除直接归属量。资源池余额乘以队列因果驱动量占全部受益渠道同类驱动量的比例。队列直接归属量只加一次。分配失败案例的工作负载，在有证据时包括结账失败，明确保留未覆盖的数据缺口。 | cp_energy; cp_workload; cp_payment; cp_assets; cp_order | 队列各项交换的归属量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| c_energy | 电力 | 以 3.6 MJ/kWh 换算电量。以 ICT 用电为起点且设施覆盖不全时，使用有依据的同场址同期间设施系数一次。该设施环节只计一次。 | cp_energy; cp_workload | 每个适用供电接口的 MJ | gsf-sci-1-1-0 |
| c_asset | laptop_manufacture | 实际配置设备的净质量乘以队列使用量占有依据的全寿命总使用量的比例。核对有效和预留使用，避免重复计入供应商内含的硬件。 | cp_assets | 应归属的配置设备质量，单位为 kg | gsf-sci-1-1-0 |
| c_per_order | 全部量化输入 | 将每项交换应归属的数量除以同一队列中已完成且产生佣金的独立订单正数。分子包括应归属的失败活动，并匹配工作负载、电表及支付随访期间。产出为零或存在重要未决资源或案例时，披露覆盖缺口，不出具完整结果。 | cp_order; cp_energy; cp_workload; cp_payment; cp_assets | 每参考流的原生交换量 | ghg-product-standard-2011; gsf-sci-1-1-0 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_pickup_proof | completed_pickup | 用假名化标识保存订单、收据、经认证的取餐和商家结算证据。识别实际商家与顾客角色，关闭支持事项及扣款异常。对客广告、公开费率、备餐完成状态或公开评论均不可替代真实订单证据。 | cp_order |
| dq_matching_population | 观察队列 | 披露开始、随访和资源统计期间，已接单和取餐的订单、取消和失败订单、未决差异，以及未匹配日志和供应商环节缺口。记录剩余或因截止而未完全观测的活动。 | cp_order; cp_energy; cp_workload; cp_payment; cp_assets |
| dq_resource_provenance | 清单交换 | 保留实际电表、资产、用量和供应商记录的来源及用途。核实每个场址、单位及方法，披露抽样不确定性以及每个重要未解决交换。其他服务模式的运营指标须经匹配驱动量分配后方可纳入。 | cp_energy; cp_workload; cp_payment; cp_assets |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_route | 适用性 | 确认一家合格的美国独立餐厅制作餐食并直接交给顾客。核实实际订单为 Marketplace 和 Pickup，且无快递员。排除直订、配送、杂货及预包装商品渠道、餐厅预订和独立广告。 | unsd-cpc3-food-intermediation-2025; dd-marketplace-addendum; dd-order-pickup; dd-direct-ordering |
| v_closure | completed_pickup | 以同一订单标识核实最终接单、顾客实际取餐、收据和实扣、适用协议和费率表下的商家正额净佣金、已结清的调整及无未决支持事项。仅有备餐完成状态、汇总收据、支付授权或产生费用的已取消订单均不能证明完成自取。 | dd-order-pickup; dd-order-management; dd-financials; dd-marketplace-addendum |
| v_pool | 归一化清单 | 各量与已完成订单正数分母须采用同一队列及归属基准。核对取消和失败案例的零产出，排查重复扣款、供应商交换及资源池分配，披露重要剩余负荷及未知资源覆盖。 | dd-order-management; ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_physical | 下游边界 | 核实数据集用于撮合服务。下游研究需要时，分列餐食制作和包装、顾客出行或物流。该渠道不计避免配送或出行抵扣。 | unsd-cpc3-food-intermediation-2025; dd-marketplace-addendum; ghg-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在声明的服务、取餐和资源边界内，以每笔已完成订单计量产生佣金的 Marketplace 外带自取撮合服务。 |
| allowed_use | 作为独立可识别的撮合服务投入，或比较具有相容的合同和费率、终端、订单完成条件及匹配资源边界的同类 Marketplace 自取渠道。 |
| excluded_use | 不作为烹调、食品或零售、实物配送、避免出行、餐厅预订、直接结账供应商或全部 CPC 85650 服务的替代数据。 |
| required_metadata | 平台、商户及顾客角色，订单和结案标准，合同费用适用范围，订单场址地理分布，设施及供应商区域，队列及覆盖范围、分配驱动量和原生单位。 |
| required_quality_disclosure | 失败、取消和未决案例的处理，订单及资源证据覆盖范围，供应商及硬件范围，重要遗漏、不确定性和分配对账。 |
| update_trigger | 渠道、合同、佣金或结算基准、商户或顾客角色、配送纳入情况、资源区域、平台和供应商服务或重要覆盖发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-food-intermediation-2025 | official_guidance | 联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日。PDF 第 453 页含 85640 和 85650，第 63 部分含餐厅服务，8552 类含零售撮合。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=453 | 区分收费的餐饮服务撮合、餐厅主营活动与送餐预订。 |
| dd-marketplace-addendum | standard | DoorDash 美国 Marketplace 产品补充条款，2022 年 4 月 21 日生效，第 2 至 4、6 至 7 节。https://help.doordash.com/en-us/merchants/article/merchant-terms-of-service-us-english-marketplace-product-addendum | 渠道定义、各方责任、适用费率表、佣金、处理商和设备。需另核实实际合同版本。 |
| dd-merchant-faq | handbook | DoorDash 美国商家常见问题，佣金解释和美国自取费率适用条件，查阅于 2026 年 12 月 2 日。https://merchants.doordash.com/en-us/faq | 确定由商家承担佣金及公开渠道费用。 |
| dd-marketplace-plans | handbook | DoorDash Marketplace 产品功能及佣金方案表，查阅于 2026 年 12 月 2 日。https://merchants.doordash.com/en-us/products/marketplace | 公开的自取和配送条款。具体订单需以实际条款及费用记录为准。 |
| dd-order-pickup | handbook | DoorDash 商户支持，自取订单工作流程、定价及销售报告，查阅于 2026 年 12 月 2 日。https://help.doordash.com/en-us/merchants/article/order-pickup | 顾客下单和在线支付、厨房备餐、出餐、顾客自取、商户费率及履约类型记录。 |
| dd-order-management | handbook | DoorDash 商户支持，商家后台的订单详情及取消订单，查阅于 2026 年 12 月 2 日。https://help.doordash.com/en-us/merchants/article/merchant-portal-orders | 独立的渠道与履约标识、订单状态、可用的实际时间和取消证据。 |
| dd-financials | handbook | DoorDash 商户支持，商家后台财务报表中的交易及付款页面，查阅于 2026 年 12 月 2 日。https://help.doordash.com/en-us/merchants/article/how-can-i-receive-my-weekly-pay-statements | 区分初步交易数据和可用于财务对账的最终订单级付款数据。 |
| dd-direct-ordering | handbook | DoorDash 餐厅直接订购系统的定价和流程，查阅于 2026 年 12 月 2 日。https://merchants.doordash.com/en-us/products/online-ordering | 餐厅品牌直订渠道免平台撮合佣金，但可能收取支付处理费。 |
| dd-q1-2024-results | literature | DoorDash 2024 年第一季度财报，2024 年 5 月 1 日，关键业务指标的 Marketplace GOV 定义。https://ir.doordash.com/news/news-details/2024/DoorDash-Releases-First-Quarter-2024-Financial-Results/default.aspx | 报告的 Marketplace 业务包括已完成的自取订单，Storefront 和 Drive 另计。汇总数据无法给出本范围的完成数、佣金或资源强度。 |
| dd-twisted-tomato | literature | DoorDash 凯霍加福尔斯 Twisted Tomato Pizzeria 门店 849352，自取选项及 2022 年 1 月 23 日描述自取的评论。https://www.doordash.com/store/twisted-tomato-pizzeria-cuyahoga-falls-849352/ | 具名的 Marketplace 餐食及未经认证的顾客取餐陈述。页面标注为 DoorDash 评论，缺少认证交易详情。 |
| twisted-tomato-restaurant | handbook | Twisted Tomato Pizzeria 餐厅主页，家族经营说明及凯霍加福尔斯与斯托门店。https://twisted-tomato.com/ | 独立餐厅身份和经营范围的第一方证据。 |
| twisted-tomato-locations | handbook | Twisted Tomato Pizzeria 门店列表，凯霍加福尔斯及在线订购栏目，列明 Bailey Road 1909 号和餐厅独立的 Toast 链接。https://twisted-tomato.com/locations | 第一方餐厅场址及独立的餐厅直订渠道。 |
| ghg-product-standard-2011 | standard | WRI 与 WBCSD《产品生命周期核算与报告标准》第 7 至 9 章。https://ghgprotocol.org/product-standard | 生命周期边界、数据采集和分配原则。 |
| gsf-sci-1-1-0 | standard | 绿色软件基金会《软件碳强度规范》v1.1.0，软件边界、能源和隐含排放章节。https://sci.greensoftware.foundation/ | 位置特定的软件、托管、设备边界和资源归属依据。 |
