---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-chemical-and-pharmaceutical-products
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 家用洗衣液整箱批发的平台撮合服务

## 1. 范围与适用性

本方法适用于独立企业间数字交易平台撮合的一笔加拿大境内批发订单。平台以取得佣金为报酬，撮合一个独立品牌或授权批发卖家，将一整箱由相同独立瓶装组成的普通家用洗衣液出售给一家经审核、为转售而采购的企业零售商，交付至一处收货地点。符合条件的平台代表卖方促成卖方与零售商之间的直接销售，平台不取得商品库存所有权，也不转售该箱商品。须以订单级记录核实实际交易和转售目的。完成服务须确认卖方最终接受、买方收货和该卖方在同一订单产生的正额平台佣金已完成最终对账。数据源 `faire-brand-terms-2026`、`faire-retailer-terms-2026` 和 `faire-direct-policy`。

CPC 3.0 将按收费或合同提供的化学品和医药产品批发撮合服务归于 8551 类的 85517 子类。2025 年 6 月 30 日的解释性说明仅列出该子类标题，未另作解释。所交易的洗涤剂和洗涤制品属于化学产品第 35 类下的 35322 子类。CPC 2.1 的 61275 解释条目将 3532 类商品的代理批发纳入范围，联合国统计司也说明了按收费或合同提供的交易中介服务迁入 CPC 3.0 第 855 组。据此，本方法的洗衣液平台批发撮合服务范围比 85517 窄。按实际交易和经证实的转售目的确定批发属性。同一种洗衣液仍可涉及零售撮合，其代码为 85527。自营化学产品批发属 6107 类，独立的商品挂牌、支付处理或运送安排也不属于本服务。数据源 `unsd-cpc3-notes-2025`、`unsd-cpc3-detergents`、`unsd-cpc21-wholesale-detergents`、`unsd-cpc3-introduction` 和 `unsd-cpc3-own-account`。

Faire 于 2026 年 10 月 19 日发布的平台采购指南按商店类型报告了实际洗衣液订购情况。品牌榜基于品类过去滚动十二个月的销售数据，约每八周更新。指南未说明典型订单数据的订单总体、国家筛选条件或最终处理状态。Faire 加拿大站的 Guests on Earth 绿桧香型瓶装洗衣液商品页列出 SKU LDR-GH-FB-W，以及 2026 年 9 月 16 日和 29 日由加拿大所在地用户发布的该商品专属评价。按 Faire 的评价政策，商品评价须关联一笔已交付订单。另一家加拿大零售商 Goodness Me! 将同款 750 毫升瓶装商品向消费者挂牌出售，通用商品码同为 628693220705。上述资料可佐证实际交付和该商品在加拿大的转售市场，无法把该零售商与评价订单关联，也无法证明任一评价订单的实际转售目的、整箱数量、订单及其适用条款的日期、正额佣金或结案状态。有一条评价提到赠礼，不能证明转售。数据源 `faire-laundry-orders-2026`、`faire-guests-on-earth-sku`、`faire-delivered-order-reviews` 和 `goodness-me-detergent`。

采用实际订单生效时适用的品牌与零售商条款。2026 年 9 月 15 日生效的美加品牌条款分别规定代表卖方接受订单的授权、平台佣金和支付处理。2023 年 7 月 5 日的历史版本曾明确规定美国境内交易由平台短暂取得所有权。本方法限定加拿大境内直接销售，须确认平台未取得所有权，排除平台转售退回库存的业务，并考虑合格 Faire Direct 订单可免收佣金。首单或复购须有订单级证据证明最终佣金和订单完成，方可纳入。数据源 `faire-brand-terms-2026`、`faire-brand-terms-2023`、`faire-retailer-terms-2026` 和 `faire-direct-policy`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-chemical-and-pharmaceutical-products |
| classification_refs | CPC 3.0 85517（较窄范围） |
| covered_products | 数字平台收佣撮合一笔加拿大境内企业间批发订单，由一家独立卖方将一整箱相同的预包装普通家用瓶装洗衣液卖给一家经审核的零售商转售 |
| excluded_products | 消费者或自用订单、免佣金渠道、中介持有的库存、混合或多箱订单、工业洗涤剂、特殊管制品或危险品、药品及医疗用品、洗衣液和包装生产、实物履约、独立的支付、广告和物流服务 |
| representative_product | 已完成的一笔境内洗衣液整箱批发平台撮合服务 |
| production_route | 核验卖方、零售商和挂牌 → 撮合、接受及确认有约束力的订单 → 跟踪收货及异常 → 对账卖方佣金并结案 |
| market_state | 卖方最终接受的一份订单，买方已收齐整箱商品，正额平台佣金已对账，且有结案记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付一次符合条件的加拿大境内批发平台撮合服务，交易双方为独立卖方与经审核、为转售而采购的企业零售商。 |
| How much | 一份已完成的批发订单，仅含同一洗衣液货号的一整箱卖方定义的批发包装。记录实际瓶数、包装形式和单瓶标称容量作为限定信息。 |
| How well | 将卖方接受、买方整箱收货、异常处理完毕及卖方实际正额佣金关联至同一订单。核验直接销售、出货与收货均在加拿大，以及零售商的转售目的。 |
| How long or cycle | 自符合条件的订单请求进入系统起，跟踪至收货、最终对账及适用退货或争议处理后的正式结案。将相关前期资格与挂牌工作、重试、未成功工作和范围内存档归入服务。采用真实时间戳与适用条款。 |
| reference_flow_link | `closed_case_order` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的一笔境内洗衣液整箱批发平台撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 渠道与适用条款版本; 独立卖方、经审核零售商及转售证据; 卖方向零售商直接销售及平台所有权状态; 加拿大境内出货和收货地点; 单一货号、箱规、瓶数和容量; 不识别个人的订单键及最终版本; 接受、收货、佣金及结案状态; 订单队列选取和报告时段; 实际运营地点、信息通信技术地区和供应商范围; 未成功活动和覆盖缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| closed_order_count | 参考产品 | 物品数量 | Item(s) | 按 cp_order 对每个最终结案的合格订单键计数一次。箱规订正、分单状态消息、履行同一义务的补发或支付重试均不增加产出。待结、取消、全额退款、争议未结和不合格订单均不计参考产出。清单按每参考流计量。 |
| electricity_unit | office_electricity; operated_hosting_electricity | 净热值 | MJ | 按 1 kWh = 3.6 MJ 换算匹配的电量。区分各供应方、地点、电压和计量边界。 |

瓶数和容量用于描述箱内配置。挂牌数、页面访问量、发运次数、交易款项、支付事件和佣金均不用作服务产出计量。

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一名符合条件的独立卖方能够供应挂牌的整箱预包装洗衣液，一名经审核的加拿大企业零售商可购买该箱商品转售，且出货与收货均在加拿大境内。 |
| starting_condition_role | 从收到符合条件的订单请求起纳入交易。归集该渠道可归属的接单前卖方、零售商账户和挂牌核验，并纳入直至实际结案的订单处理以及适用的运营留档。 |
| product_classification_scope | 独立平台按佣金撮合的一笔加拿大境内数字批发订单，由独立品牌或授权批发卖方将一整箱洗衣液出售给为转售而采购的零售商 |
| recursive_input_rule | 可归属的外购数字基础设施、网络或支付处理，对每项已覆盖活动和时段，只计入经核实的供应商服务或相应实物清单。按不重叠的活动细分不同覆盖层。 |
| upstream_dataset_requirement | 资源和外购服务须匹配实际时段、场所、电力地区、技术和供应商接口。说明缺失或保密的覆盖情况及其对完整性的影响。 |
| disclosure | 声明实际所有权与销售角色、权属和佣金证据、卖方和零售商地点、外部商品和履约范围、失败和未结工作、适用的结案与留档时段、资源所在地、分配方法和未解决的活动层。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_digital_episode | 平台服务 | 纳入可归属的卖方挂牌及账户准备、批发资格核验、可归于订单渠道的搜索和转接工作、卖方接受、零售商确认及订单通信、收货核验、异常跟进、佣金对账和可归属的存档。保留被拒和重做尝试及相应实际资源用量。 | faire-brand-terms-2026; faire-retailer-terms-2026; ghg-product-standard-2011 |
| b_goods_and_trade | 商品与履约边界 | 卖方和零售商记录用于核实直接批发和整箱收货。整箱商品、洗衣液、商品与发运包装、生产、库存处理、配送及退货运输、下游转售、使用和报废均排除在服务清单之外。仅计入平台面向该订单的电子协调工作。独立货运经纪、广告、自有库存转售与独立金融服务不纳入前景。 | unsd-cpc3-notes-2025; unsd-cpc3-own-account; faire-brand-terms-2026; ghg-product-standard-2011 |
| b_physical_resources | 运营方与供应商资源 | 归集可归属的办公和工作站电力、应用计算及存储（含备份及存档）、网络和数据中心附加负荷、设备制造及退役和重要的场所或运营辅助活动。按实际范围筛查供热、冷却水、备用发电、制冷剂损耗、可归属差旅和报废交换。对适用的重要资源按实际活动与责任的证据分别记录原子交换，并明确披露重要缺失层。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| b_supplier_coverage | 外购托管、网络与支付处理 | 核对实际外包地区、服务单位、时间及工作覆盖。标明计算、存储、网络、设施电力与附加负荷、硬件及报废、以及包含的支付处理操作。将外包环节按经核实服务单位或拆分为实际交换计入一次。消除重复的分表计量、供应商已涵盖的活动层和重叠的服务收讫记录。平台收费或付款金额仅作商务证据，不提供实物数量。 | faire-brand-terms-2026; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | 纳入条件 | role | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| qualify | 核验交易角色及合格整箱商品 | required | 记录账户、转售、权属、商品和箱规核验及可归属的准备工作 | supporting | 每参考流 |
| arrange | 撮合有约束力的整箱批发订单 | required | 关联接单、卖方接受、采购确认及未成功尝试 | foreground | 每参考流 |
| close | 核验收货并对账佣金 | required | 关联收货、异常解决、最终佣金及结案 | foreground | 每参考流 |
| operate | 归集实物和外购资源 | required | 追溯直接计量与共用资源，区分供应商覆盖 | supporting | 每参考流 |

在 `qualify` 记录角色、箱规和核验的资格。在 `arrange` 留存有约束力的订单和状态关联，在 `close` 留存最终完成证据。这些信息记录用于归属资源。供应商和运营资源只在 `operate` 入账一次。下列清单卡列出相关运营方式下的独立交换。采用经核实的外购服务交换或其供应商实际实物交换，并采用实际单位。资源用量不明时，在证明不存在、有可用拆分数据或得到适当覆盖之前，视为存在完整性缺口。

### 过程：核验交易角色及合格整箱商品（`qualify`）

#### 输入

##### 产品流

账户资格、转售证据和挂牌箱规属于信息记录。用准备和核验耗时或活动标记归属运营资源。

### 过程：撮合有约束力的整箱批发订单（`arrange`）

#### 输出

##### 产品流

将订单状态和卖方接受保留为中间证据。将更新和重试关联至同一案例，将最终条款和订单状态传递至结案阶段。

### 过程：核验收货并对账佣金（`close`）

#### 输出

##### 产品流

###### 已完成的整箱批发撮合服务（`closed_case_order`）

合格订单已被接受和收货，正额卖方佣金已对账并结案，才交付最终服务。按 cp_order 将各项资格记录关联到同一最终订单键。

- 选用流：已完成的一笔境内洗衣液整箱批发平台撮合服务
- 流属性 / 单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值模式：前景记录（`foreground_record`）
- 特异性：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_order`
- 来源：`faire-brand-terms-2026`；`faire-direct-policy`
- 数量范围：每个合格且已结案订单计算一个服务单位
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`faire-brand-terms-2026`；`faire-direct-policy`

### 过程：归集实物和外购资源（`operate`）

#### 输入

##### 产品流

###### 运营方计量办公用电（`office_electricity`）

对运营方工作站及可归属的办公共用负荷按独立供电接口入账。核实地点、时段、电压和供电条件。单独计量的应用托管电量不计入办公用电计量池。

- 选用流：办公用电
- 流属性 / 单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：依 cp_office 计算每参考流可归属的办公用电，单位 MJ。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`

###### 单独核算的应用托管用电（`operated_hosting_electricity`）

适用于已实际计量或单独报告、且未由已连接的供应商整包清单覆盖的托管电力。核对信息通信技术用电与设施附加负荷，包括共用或预留容量。

- 选用流：应用托管设施用电
- 流属性 / 单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：依 cp_host 计算每参考流可归属的托管用电，单位 MJ。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_host`
- 来源：`ghg-product-standard-2011`；`gsf-sci-1-1-0`

###### 可归属的运营方笔记本电脑制造（`operator_laptop`）

适用于运营方利用笔记本电脑开展相关工作。确认设备实际配置、可用原生交换和全寿命期利用情况。核验上游数据集是否已为同一活动归集该设备。

- 选用流：笔记本电脑
- 流属性 / 单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：根据 cp_assets，以设备寿命期工作份额为依据，计算每参考流归属的实际配置笔记本电脑质量，单位 kg。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ghg-product-standard-2011`；`gsf-sci-1-1-0`

## 7. 分配与联产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_physical_drivers | 运营资源与外购服务 | 将可单独识别的数量直接归入匹配活动。对场所和时段共用资源池，采用有证据的实物分配因子，例如按计量功率加权的工作站耗时、已用和预留计算量、存储容量时间积、可归属的网络用量或供应商实际活动。核对所有受益方的闲置、附加和剩余负荷份额。估算重要分配因子时，说明不确定性和敏感性。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts_and_cohort | 订单队列及未成功工作 | 按初次接单日期选取符合条件的请求，并跟踪该队列至最终处理。将符合条件但失败、撤回或重做的活动和接单前支持归入该队列，不增加产出。平台与其他渠道共用工作按有证据的活动因子分配。未结或无法匹配的工作若对队列有重要影响，须披露覆盖缺口并跟进。 | faire-brand-terms-2026; faire-direct-policy; ghg-product-standard-2011 |
| a_commercial_evidence | 费用与箱内商品 | 佣金用于证明符合条件的服务关系。商品交易总额、税款、折扣、结算款、退款、支付处理费和洗衣液数量不作实物清单数量或分配份额。整箱商品是交易对象。平台不得计入洗衣液、转售、包装或运输的避免负荷。 | faire-brand-terms-2026; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | closed_case_order | 批发资格、订单、收货和佣金状态记录 | 不识别个人的案例键及最终版本；企业角色、转售标记及证据类型；适用条款和权属链；出货和收货国家；商品与箱规；接受、已收数量和异常状态；订单正额佣金确认、对账及结案时点 | 将订单事件与适用条款、卖方接受、匹配的收货记录以及卖方最终结算和调整记录交叉核对。审计队列保留拒绝、取消、退货、改动及未结案例。单独核实佣金和支付处理费。仅公开不含个人及支付标识的脱敏或汇总信息。 | Item(s) | 每个案例及重要状态变化 | 观察期内首次合格接单至实际结案，并含可归属的准备及存档工作 | 加拿大境内订单的卖方、零售商及订单接口 | 每参考流 | 脱敏的转售证明、箱规、有效接受、收货、最终佣金对账及状态历史 |
| cp_office | operate | office_electricity | 办公电表及归属活动记录 | 地点、供电电压和来源、时段及 kWh、计量范围、可归属设备或活动时间和共用负荷因子 | 分配前核对电表、工作标记和分表或共用负荷重叠。在同一时段和资源池观察未成功及支持活动。 | kWh | 每个计量及关联活动时段 | 匹配的工作时段，包括前期准备和结案 | 实际办公室及计量地点 | 每参考流 | 电表记录、互不重叠的供电边界和用量对账 |
| cp_host | operate | operated_hosting_electricity | 应用电力计量、托管工作负载和设施记录 | 托管或供应商地区、时段及 kWh、计算使用与预留、存储和备份、网络及设施范围、附加负荷计量 | 对齐实际工作负载与电力证据。电力证据仅覆盖信息通信技术负荷时，按同一设施和时段计入另有证据的附加负荷一次。核对电表与供应商重叠层。 | kWh | 每个计量、容量及工作负载时段 | 可归属的应用使用、预留和存档时段 | 实际计算及设施地区 | 每参考流 | 电力或供应商实物记录、覆盖矩阵及分配证据 |
| cp_assets | operate | operator_laptop | 运营方笔记本电脑配置及使用记录 | 实际配置与裸机质量、地点、使用寿命、有效使用和预留使用及对应受益方 | 根据配置记录或直接称量核实质量。按寿命期使用证据分配上游制造，另行筛查退役环节。 | kg | 每次设备变更及相关使用时段 | 实测或有依据的寿命期及可归属的工作时段 | 实际设备及运营地点 | 每参考流 | 设备记录、质量证据、分配和供应商覆盖 |
| cp_purchased | operate | 外购托管、网络及支付处理 | 供应商覆盖及已交付服务或实物清单 | 供应商角色和实际地区、原生合同及实物单位、时间、覆盖的服务工作及负载、重试、有记录的实物层及重叠 | 交叉核验供应商合同、工作收讫和实际用量。筛查已涵盖与须另计的实物交换。按经核实的单位加入各匹配服务或拆分后的原子交换。采用不含支付标识的汇总活动。 | 经核实的供应商服务或交换单位 | 每个供应商报告时段及相关案例 | 受影响的处理、计算和存档时段 | 实际供应商设施和地区 | 每参考流 | 供应商活动及覆盖记录、脱敏合同范围及重复交换对账 |
| cp_ancillary | operate | 适用的辅助运行及资产退役 | 单一实物交换的场所或活动记录 | 实际来源、活动及时段、计量单位和数量、运营方责任、核实后的重叠及相关去向 | 根据实际地点、资产及活动记录筛查是否发生。分别采集并表示适用的重要交换。记录证实的未发生项和未解决缺口。 | 经核实的交换单位 | 按活动或计量时段 | 可归属的场所运行、差旅或设备退役 | 实际活动地点 | 每参考流 | 场所、资产或活动记录及供应商范围凭证 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| pool_attribution | 共用清单 | 按可合并的交换资源池及时段先扣除直接归属量。将余量乘以该队列有证据的活动因子与所有相关使用方因子合计的比值，再计入合格的直接归属量一次。对账前保留剩余与未覆盖范围的记录。 | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary | 按交换、地点和队列归集的数量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| electrical_quantity | office_electricity; operated_hosting_electricity | 以可归属的电力 kWh 乘以 3.6 MJ/kWh。应用托管的适用计量边界如未含设施附加负荷，仅补计一次已确认的附加负荷。 | cp_office; cp_host | 分供电接口归属的 MJ，供队列归一化使用 | gsf-sci-1-1-0 |
| asset_share | operator_laptop | 以核实的设备配置质量乘以该合格队列在设备寿命期内有证据的使用份额。计入上游交换前核对共用情况及既有设备覆盖。 | cp_assets | 归属的 kg，供队列归一化使用 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| case_order_normalization | 所有清单行 | 对同一合格接单队列加总每一项交换的可归属量，包括失败、撤回和修订案例以及相应结案和存档工作。每项合计仅除一次，分母为该队列不重复的合格最终结案订单数，且须大于零。分母为空或仍有重要的结果或资源缺口时，无法形成完整清单。 | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary | 每参考流的原生交换数量 | faire-brand-terms-2026; ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order_evidence | closed_case_order | 使用同一案例的非公开核验材料验证批发转售、整箱完成、权属以及正额佣金。仅发布汇总证据和披露信息。 | cp_order |
| dq_coverage | 运营清单 | 披露实际场所、供应商边界和地区、观察队列计数及异常，并区分实测、供应商提供、模型计算、缺失和已筛除的资源层。记录其重要程度，并在证据支持时量化不确定性。 | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary |
| dq_no_default | 初始清单 | 凭可匹配的记录和有据可查的归属因子确定实物数量。公开的商品容量、订单统计、商业金额与评价可作背景，不能作为前景数量或范围证据。 | cp_order; cp_office; cp_host; cp_assets; cp_purchased; cp_ancillary |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_wholesale_scope | 案例资格 | 核验加拿大境内企业交易角色、转售证据、同质合格的一整箱商品、直接销售及平台的独立作用。排除自用、消费者、混箱和多箱、权属未核实、平台库存及免佣金案例。 | unsd-cpc3-notes-2025; unsd-cpc21-wholesale-detergents; faire-brand-terms-2026; faire-direct-policy |
| v_unique_close | 参考产出 | 按同一案例键与实际时段核对最终接受、整箱收货和最终正额平台佣金。仅有结算款或支付处理费不足以证明佣金。确认产出前解决退货和异常，并将补发与原订单匹配。 | faire-brand-terms-2026; faire-retailer-terms-2026; faire-direct-policy |
| v_physical_coverage | 前景清单 | 实测、分配和采购数量均与同一分母队列对齐。核验场所、供应商覆盖、分配因子合计、单位换算和交换边界的无重叠性。重要实物活动或队列覆盖未解决时标为不完整。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_separate_goods | 边界与使用 | 撮合数据集不含洗衣液及包装供应、实物物流、零售运营和最终使用。实物箱内数量、费用和交易相关证据在本服务中用作限定信息或记录。 | faire-brand-terms-2026; ghg-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在匹配的批发系统中使用一个符合条件的已结案订单撮合服务。商品供应、履约及任何独立服务分别建模。 |
| allowed_use | 在服务功能、箱规、队列规则、佣金标准及供应商资源边界可比时，用于对比或链接 |
| excluded_use | CPC 85517 整体基准、消费平台或金融服务代理数据、自营批发、物流或洗衣液供应清单，或商品避免排放声明 |
| required_metadata | 参考配置及证据要求、境内转售角色及条款、佣金和结案核验、箱规及队列计数、观察期、运营方和供应商地点、纳入的实物活动及匹配逻辑 |
| required_quality_disclosure | 不识别个人的证据范围、合格与未成功案例数、未解决和排除的工作、供应商重叠、实际实物数据覆盖、分配及不确定性 |
| update_trigger | 采购或所有权条款、佣金或 Direct 规则、买方转售核验、箱规、运营技术或供应商地区、队列处理方法或重要数据质量变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | 联合国统计司《CPC 第 3.0 版解释性说明》，2025 年 6 月 30 日，纸面第 450–451 页；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | 区分批发 8551/85517 与零售 8552/85527 层级，该子类说明仅列标题 |
| unsd-cpc3-detergents | official_guidance | 联合国统计司 CPC 3.0 中 3532 类、35 大类及 35322 子类层级；https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/3532 | 普通家用洗衣液归于洗涤剂化学产品系列 |
| unsd-cpc21-wholesale-detergents | official_guidance | 联合国统计司 CPC 2.1 子类 61275 及其解释说明；https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/1074/61275 | 历史解释明列 3532 类商品的按收费或合同提供批发的范围 |
| unsd-cpc3-introduction | official_guidance | 联合国统计司《中央产品分类第 3 版介绍》，PDF 第 46 页；https://unstats.un.org/UNSDWebsite/statcom/session_56/documents/BG-3o-Introduction_to_the_Central_Product_Classification_Version3-E.pdf#page=46 | 原有按收费或合同提供的交易服务类别迁入商品中介组 |
| unsd-cpc3-own-account | official_guidance | 联合国统计司 CPC 3.0 第 610 组、分类明细及解释说明；https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/610 | 区分含 6107 在内的自营批发和 8551 撮合 |
| faire-brand-terms-2026 | standard | Faire Wholesale, Inc. 美国及加拿大《品牌服务条款》，2026 年 9 月 15 日生效，第 2 至 4、8 至 11 和 19 节；https://www.faire.com/support/articles/18525420655003 | 卖方、箱规目录和代理关系、订单接受、佣金、支付处理、履约、退货及 Direct。逐订单核实适用版本。 |
| faire-brand-terms-2023 | standard | Faire Wholesale, Inc.《品牌服务条款》，2023 年 7 月 5 日生效，第 8 至 9 和 19 节；https://cdn.faire.com/Brand-TOS-July-5-2023-English-version-2.pdf | 历史美国国内短暂转移所有权例外、平台费用和合格的 Direct 条件，不据此推断任一评论对应订单的条款。 |
| faire-retailer-terms-2026 | standard | Faire Wholesale, Inc. 美国及加拿大《零售商服务条款》，2026 年 4 月 15 日更新，定义及采购范围、订单和退货条款；https://www.faire.com/support/articles/18525251461915 | 经审核的企业买方、转售与自用的区分及确认或退货条件 |
| faire-direct-policy | handbook | Faire 帮助中心《Faire Direct 佣金政策》，政策定义与佣金变更请求部分，2026 年 12 月 3 日查阅；https://www.faire.com/support/articles/360031800672 | 免佣金条件、日期适用性及追溯调整。须核实实际卖方佣金。 |
| faire-laundry-orders-2026 | handbook | Faire《如何批发采购洗衣用品：趋势、头部品牌和零售商洞察》，2026 年 10 月 19 日，买方和头部品牌部分；https://www.faire.com/hub/home-decor/household-supplies-diy/laundry/buying-guide-trends | 按零售商类别观察到的洗衣液订购活动和按实际销售得到的排名。汇总数据不能证明合格的整箱订单已经结案，也不提供实物资源数据。 |
| faire-guests-on-earth-sku | dataset | Faire 加拿大站，Guests on Earth 绿桧香型瓶装洗衣液，货号 LDR-GH-FB-W，通用商品码 628693220705，详情及 2026 年 9 月 16 日和 29 日的该商品评价；https://www.faire.com/en-ca/product/p_tch9pectbg | 确认瓶装液体商品并佐证交付给位于加拿大的商品评价者。未公开箱规、转售标记、适用条款的订单日期或佣金对账。 |
| faire-delivered-order-reviews | handbook | Faire 帮助中心《能否评价一个品牌？》中的提交评价步骤，2026 年 12 月 3 日查阅；https://www.faire.com/support/articles/360030642212 | 商品评价须在订单已交付后从订单内商品条目提交 |
| goodness-me-detergent | dataset | Goodness Me!，Guests on Earth 绿桧香型 750 毫升洗衣液的零售挂牌（通用商品码 628693220705）与安大略省门店在售情况，2026 年 12 月 3 日查阅；https://goodnessme.ca/collections/laundry/products/guests-on-earth-laundry-detergent-green-hinoki-750-ml | 独立佐证该商品在加拿大的转售市场，不证明该零售商的批发采购渠道 |
| ghg-product-standard-2011 | standard | 世界资源研究所和世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年，第 7 至 9 章；https://ghgprotocol.org/product-standard | 边界、可归属清单、证据和分配原则 |
| gsf-sci-1-1-0 | standard | 绿色软件基金会《软件碳强度规范》1.1.0 版，软件边界、能源及隐含排放部分；https://sci.greensoftware.foundation/ | 清单编制中的计算容量、实际能源、硬件归属和设施覆盖 |
