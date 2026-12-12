---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-miscellaneous-consumer-goods
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 桌游线上批发撮合服务

## 1. 范围与适用性

适用于在欧盟境内，经营主体作为卖方，通过网站交易平台向一家独立零售商撮合一笔实体成品桌面棋盘游戏或卡牌游戏的批发订单，供零售商向消费者转售。仅纳入由平台自身促成的订单，且须符合委托受理及收付款管理、卖方与零售商直接订立销售合同并直接转移货物所有权、签收有据、款项结清，以及平台实际留存该笔订单的正额撮合佣金等条件。一笔订单可含多个符合范围的游戏库存品项，但每个商品行均须合格。商业账户本身不足以证明转售目的。来源 `faire-eu-brand`、`faire-eu-retailer` 和 `faire-eu-payout`。

CPC 3.0 子类 85515 隶属批发贸易撮合类 8551。2025 年 6 月 30 日的解释性注释仅在第 450 页列出子类标题，未定义具体商品。本方法仅涵盖 85515 中更窄的范围。排除家用电器、用品及设备（85514）、家庭购买及其他面向最终消费者的贸易撮合（8552 类）、卖家自行引流至网站的直接订单、混合商品订单、买方自用采购、数字游戏许可、平台取得货物所有权、仓储、实物退货、运输，以及单独提供的广告或支付服务。来源 `unsd-cpc3-games-2025`、`faire-eu-brand` 和 `faire-eu-retailer`。

Oh Happy Games SASU 是法国桌游出版商和卖方。其 Faire 批发店铺载有 2026 年 8 月 17 日来自西班牙 Xinzo de Limia 的买家评论，评论在已购商品条目下记录了及时发货、良好包装和库存周转。在实体西班牙语桌面卡牌游戏 El Embustero（SKU EMBUSTERO_ES）的商品页面，同一买家在显示日期为 2026 年 8 月 18 日的商品评论中报告了库存周转。平台将评论与具体订单关联。这些记录证明存在跨境货物订单，并支持转售用途判断。评论日期按页面显示分别记录。2026 年 4 月 15 日发布的欧盟条款说明这些市场的代理及结算路径。公开评论未披露下单日期、发票、完整商品篮子、获客渠道、实际留存佣金、对该单生效的条款、结案记录或运营数量。须依据实际个案记录核验这些字段。来源 `ohg-legal`、`faire-ohg-order`、`faire-embustero-order`、`faire-order-reviews` 和 `faire-eu-brand`。

2024 年 1 月 Toysmith 访谈汇总报道了真实批发订单和平台获客情况。2023 年 7 月 5 日的美国和加拿大品牌条款明确规定，美国卖家与美国零售商之间的订单中，所有权先转至 Faire。汇总获客比例或单有平台订单，均不足以证明具体订单的直接所有权转移、非卖家引流或实际留存佣金。来源 `faire-toysmith` 和 `faire-us-2023`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-miscellaneous-consumer-goods |
| classification_refs | CPC 3.0 85515（较窄范围） |
| covered_products | 网站平台受托撮合并收取佣金的一笔欧盟批发订单，独立零售商仅购入实体成品棋盘或卡牌游戏并向消费者转售 |
| excluded_products | 卖家引流的直接渠道、混合商品、自用订单、面向消费者的销售、可下载游戏、平台取得货物所有权或自营转售，以及单独交付的广告、支付、履约与运输服务 |
| representative_product | 一笔已完成的桌游线上批发撮合订单 |
| production_route | 核验卖方及零售商并发布商品 → 平台匹配及订单受理 → 核对签收、买方付款、卖方收款、佣金与结案 |
| market_state | 一笔合格且已签收结算的批发订单，平台实际留存撮合佣金，且所有款项调整和争议均有结案记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付撮合服务，促成卖方与零售商直接完成一笔符合条件的桌游批发订单。 |
| How much | 一笔完成且合格的订单。将最终游戏商品行和数量记录为限定信息。 |
| How well | 将委托受理、买家转售目的、货物销售主体及直接所有权转移、签收、买方付款、卖方收款、正额留存平台佣金，以及争议和款项调整最终状态关联至同一订单。 |
| How long or cycle | 跟踪从可归属的平台撮合到签收、最终结算及争议结案。按所记录采集队列及运营时段分配合格准备、失败、重试和留档工作。 |
| reference_flow_link | `completed_order` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一笔已完成的桌游线上批发撮合订单 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 脱敏的订单和参与方标识; 买卖双方国家及角色; 已核实的转售目的; 平台及订单渠道; 生效条款版本与平台权限; 货物所有权及保管; 最终游戏商品行和数量; 受理; 签收; 买方付款; 卖方收款; 实际留存佣金和异常结案; 队列及留档日期; 运营方和供应商地理位置及清单覆盖程度 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_orders | 参考产品 | 物品数量 | 件 | 按 cp_order 对每个最终结案且合格的订单键计一次。将订单与商品数量、修订、付款次数及发货次数分开。取消、全额冲销、不合格和未结案的订单均不计入合格产出。所有清单采用每参考流的相同基准。 |
| electricity_unit | office_electricity; hosting_electricity | 净热值 | MJ | 按 1 kWh = 3.6 MJ 换算计量电量。保留场址、供电技术、电压、计量边界和时段。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已核验的经营主体作为卖方出售可识别的待售实体桌游，已核验的独立零售商有资格通过平台采购用于转售的商品。 |
| starting_condition_role | 案件始于可追溯且合格的撮合活动。按实际资源池归属此前为案件提供支持的卖家入驻、零售商核验和合格商品目录维护。 |
| product_classification_scope | 受托通过网站平台撮合一笔欧盟卖方与零售商之间的批发订单，仅含供消费者转售的实体棋盘或卡牌游戏，货物所有权直接转移且平台实际留存撮合佣金。 |
| recursive_input_rule | 外购投入仅纳入一次，使用边界匹配的供应商服务或拆分后的物理清单。单列外包撮合服务，排除循环引用和供应商边界重复。 |
| upstream_dataset_requirement | 按实际资源、地理位置、技术和时段匹配供应商与运营方的用电、设备和服务记录。核实外购服务已涵盖的 ICT、场址用能、设备和支付活动。 |
| disclosure | 声明渠道、订约方及责任、买卖方市场、实际资源和供应商地理位置、订单及队列日期、案件异常、缺失层和可拆分的物流、留档或辅助活动。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_marketplace | 撮合与订单管理 | 纳入可归属的卖方、零售商及商品发布核验、搜索和匹配、订单受理和变更、签收确认、支付及异常人员沟通、佣金和卖方款项核对，以及可归属留档。将平台自身获客与卖方提供的直接链接及单独广告活动分开。 | faire-eu-brand; faire-eu-retailer; ghg-product-2011 |
| b_close | 所涉商品及异常 | 纳入缺货、争议、部分调整和冲销的订单管理。首次销售或退货中如有货物所有权转给平台，该订单不适用本路径，并将可拆分的相关工作归入其实际范围。只纳入仍符合所有条件且调整后留存佣金为正的部分调整订单。货物生产、仓储、履约、包装、运输及实物退货均在各自系统中建模。 | faire-eu-brand; faire-eu-retailer; faire-us-2023 |
| b_resources | 平台运营支持 | 纳入可归属的场址电力、托管应用的计算、搜索与索引、存储和备份、网络、办公及服务器设备生命周期投入和实质相关的支付处理。按资源筛查场址供热、冷却水、备用燃料、制冷剂泄漏、设备退役和公务出行。将各适用交换单独记录，说明缺失层与边界。 | gsf-sci-1-1-0; ghg-product-2011; faire-eu-payout |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| qualify | 核验卖方、零售商及游戏目录 | required | 将符合条件的入驻和商品发布工作分配给使用资源池的各方 | supporting | 每参考流 |
| match | 撮合并受理符合条件的批发订单 | required | 按订单键追踪平台获客、受理商品行、变更和异常 | foreground | 每参考流 |
| close | 核对签收、付款及平台留存佣金 | required | 合格产出须有最终结算、签收和结案记录 | foreground | 每参考流 |
| operate | 运行平台基础设施及供应商接口 | required | 记录实测和供应商支持的活动并核对覆盖范围 | supporting | 每参考流 |

### 过程：核验卖方、零售商及游戏目录（`qualify`）

记录卖方批准、零售商资格、转售证据及游戏库存目录变更，并保留可归属工作键。未成功的入驻和商品发布工作归入实际使用的资源池。物理或外购交换仅在 `operate` 下记录一次。

### 过程：撮合并受理符合条件的批发订单（`match`）

保存平台获客事件、受理的订单版本、执行主体及授权。将搜索和订单处理关联到同一案件。即使未生成订单键，也按工作键保留失败和放弃的匹配尝试。仅有点击或发票不产生参考产出。

### 过程：核对签收、付款及平台留存佣金（`close`）

#### 输出

##### 产品流

###### 一笔已完成的桌游线上批发撮合订单（`completed_order`）

在声明的订单边界内完成所需调整和争议处理，并核对签收凭证、买方付款、卖方收款及实际留存佣金后结案。

- 选定流：一笔已完成的桌游线上批发撮合订单
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_order`
- 来源：`faire-eu-brand`；`faire-eu-retailer`；`faire-ohg-order`；`faire-embustero-order`；`faire-order-reviews`

### 过程：运行平台基础设施及供应商接口（`operate`）

#### 输入

##### 产品流

###### 平台运营方办公用电（`office_electricity`）

仅纳入实际为合格活动提供支持的场址。计量边界内工作站及公共负载的可归属部分应纳入清单。绑定原生交换前应匹配供电接口。

- 选定流：办公用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按 cp_electricity 得出每参考流可归属的办公用电量，单位 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_electricity`
- 来源：`ghg-product-2011`

###### 订单平台托管用电（`hosting_electricity`）

用于经过核实、为搜索、订单、消息及留档服务的供电接口。按单独计量电量或经证实的供应商数据拆分相关工作负载。设施附属用电仅计一次，并核查外购托管清单是否重复。

- 选定流：托管设施用电
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按 cp_electricity 得出每参考流可归属的托管用电量，单位 MJ。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_electricity`
- 来源：`gsf-sci-1-1-0`；`ghg-product-2011`

###### 外购平台应用托管服务（`hosting_service`）

仅用于合同供应商按定义明确的计数单位交付受管托管服务的情形。核对交付单位及物理边界，包括计算、存储和网络覆盖范围。单位不同则记录实际交换及单位，或采用经证实的物理拆分。

- 选定流：受管平台应用托管服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按 cp_supplier 得出每参考流可归属的托管服务交付单位数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`gsf-sci-1-1-0`；`ghg-product-2011`

###### 外购电子支付处理服务（`payment_service`）

用于可识别的供应商按计数单位向平台提供支付处理和结算服务的情形。记录交付数量前核对供应商的操作定义、重试及退款。使用不同单位时采用经核实的交换及单位，或依据物理资料拆分。

- 选定流：订单电子支付处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：按 cp_supplier 得出每参考流可归属的支付处理交付单位数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`faire-eu-payout`；`ghg-product-2011`

###### 运营方笔记本电脑制造（`laptop_manufacture`）

适用于运营方自有笔记本电脑为合格活动提供支持的情形。识别实际配置并记录其制造负荷的全寿命分配份额。供应商服务清单已包含可归属设备时仅采用该清单一次。

- 选定流：笔记本电脑
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按 cp_asset 得出每参考流可归属的实际配置设备净质量，单位 kg。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`gsf-sci-1-1-0`；`ghg-product-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct_then_share | 数字及场址资源 | 优先直接归属实测或已识别的数量。按同一资源池同一时段全体使用方的实测或按功率加权的终端使用时长、计算容量时间、存储容量时间或处理服务单位等因果驱动量，分配剩余负荷。计入空闲和预留容量并披露无法解释的余额。计算平台份额前拆分单独广告、直接订单和物流业务。 | ghg-product-2011; gsf-sci-1-1-0 |
| a_failures | 订单队列 | 已完成和失败的市场撮合案件采用相同的初始资格和观察期。将符合初始条件的重试、取消和冲销工作保留在分子。根据活动记录将最终确认不合格的渠道或所有权情形另计。跟踪待处理案件至最终结案，否则标记队列不完整。单笔订单最多产生一个产出。 | faire-eu-brand; ghg-product-2011 |
| a_no_monetary_flow | 贸易资金及货物所有权 | 商品价款、佣金、返利、税金、运费报销、授信及付款仅作会计与资格记录。资源归属依据物理证据。完成撮合订单不产生游戏商品、运输、授信或避免运输的共产品。 | faire-eu-brand; faire-eu-retailer; ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | completed_order | 订单及关联参与方、签收和结算记录 | 案件和参与方键、失败尝试工作键、国家、资格批准和转售证据、生效条款、采购和货物所有权链、获客渠道及事件时间、最终订单和游戏商品行、签收、买方付款和向卖方拨款记录、佣金调整及结案状态 | 按订单键联结平台获客、受理版本、零售商签收和财务记录。核对同一订单调整后的最终佣金、买方付款和卖方收款。即使台账合并入账，也要从处理费和拨款费中分辨市场撮合佣金。保存失败及被替代事件和对应工作键。保留访问受限的原始记录及脱敏审核摘录。 | 件 | 每订单事件 | 按可追溯的首次合格撮合或订单发起时间划定队列并跟踪至最终结案 | 欧盟市场平台、合格参与方和财务接口 | 每参考流 | 订单适用协议、状态轨迹、签收、台账和汇款证据 |
| cp_electricity | operate | office_electricity; hosting_electricity | 电表和运营负载记录 | 电表标识、kWh、日期、实际场址及供电、运营工作标记、租赁和共享负荷边界、带标记的托管任务、预留容量、存储和设施附属用电 | 按同一时段用量核对场址及托管电表或有证据的供应商用电拆分。计量重复和供应商覆盖仅计一次。仅当 ICT 单独计量且未含设施附属用电时，应用实测的设施用电与 ICT 用电比值。保留绝对负荷和归属比例。 | kWh | 每次计量和对应的工作时段 | 服务于队列的所有工作时段，含备份和可归属留档 | 实际办公和托管区域及供电接口 | 每参考流 | 校准后的仪表或匹配的供应商记录、负载轨迹和剩余量核算 |
| cp_supplier | operate | hosting_service; payment_service | 供应商服务记录 | 合同单位和区域、按动作划分的交付数量和时段、案件或负载键、重试、退款或付款操作、供应商覆盖范围及排除项 | 按供应商核对交付记录和实测活动与其清单覆盖范围。依供应商单位区分电子授权、扣款、退款和拨款，并保留原始定义。分别核对零售商付款和卖方收款的关联。 | 件 | 每交付服务事件或时段 | 同一队列的供应商服务时段，含重试和结案 | 合同供应商运营边界及地点 | 每参考流 | 服务协议、用量导出及物理边界核对 |
| cp_asset | operate | laptop_manufacture | 设备及使用率记录 | 资产类型、净质量 kg、实际或有依据的使用寿命、负载记录、受益方使用及预留份额 | 按设备记录或称量核实硬件及实际配置净质量。从终端使用和可用时段记录追溯全寿命份额。筛查自有或外购服务器和网络资产，有实质影响时单设交换行。 | kg | 每设备或使用变更 | 有记录的使用寿命和相关队列负载时段 | 实际运营方场址及设备 | 每参考流 | 设备记录、核实净质量及寿命与份额核对 |
| cp_ancillary | operate | 单独筛查的实质相关交换 | 场址、设施、设备退役、承运和连接服务记录 | 交换及单位、日期、场址、供应商、资源用量、路线和工作键、覆盖及出行目的 | 筛查每项实际活动，区分供给或废物类型。依据场址或供应商资料核实实质相关数量，逐一补录未覆盖且适用的原子交换。记录已确认不存在的活动并披露尚未核实的缺失。 | 匹配的交换单位 | 每计量时段或事件 | 为同一队列服务的实际运营及归属留档份额 | 实际来源地、目的地或设施 | 每参考流 | 活动、发票及覆盖范围核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pool_share | 共享支持交换 | 直接归属后，将各可比剩余资源池乘以合格活动驱动量与对应驱动总量之比。计入有据的空闲或预留用量分配，将总额与原资源池核对，再一次性加回直接归属量。显列尚未解决的实质相关余额。 | cp_order; cp_electricity; cp_supplier; cp_asset; cp_ancillary | 按交换及队列划分的数量 | ghg-product-2011; gsf-sci-1-1-0 |
| calc_energy | office_electricity; hosting_electricity | 归属电量 kWh 乘以 3.6 MJ/kWh。运营方 ICT 电量未含设施附属用电时，在换算前仅一次计入已核实的同场址、同时段附属用电。缺失电表地理位置、计量边界或实质相关负载时不得形成完整结果。 | cp_electricity | 按订单归一后的 MJ | gsf-sci-1-1-0 |
| calc_asset | laptop_manufacture | 将实际配置笔记本电脑的净质量乘以队列在实际或有记录的预计寿命分配池中有据的份额。制造分配份额仅计一次。 | cp_asset | 按订单归一后的 kg | gsf-sci-1-1-0 |
| calc_order_normalization | 所有清单行 | 对所选队列的各资源分别求和，纳入符合初始条件的失败尝试。分别除以同队列不同已完成合格订单键的正数计数。分母为空、实质资源缺失或订单总体未能核对时，不能形成完整数据集。 | cp_order; cp_electricity; cp_supplier; cp_asset; cp_ancillary | 每参考流对应的原生交换量 | faire-eu-brand; ghg-product-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | completed_order | 确认实际买方为转售而采购、商品篮子仅含合格游戏、平台有代理权限且订单由平台引流。依据生效协议确认实际结算的正额佣金。 | cp_order |
| dq_cohort | 观察队列 | 报告纳入日期、平台获客与卖方引流划分、完成和失败数、未解决案例及截尾活动、结算和签收边界、游戏数量分布。 | cp_order |
| dq_resources | 供应商和运营方清单 | 报告场址和供应商地理位置、实测和估算层、分配及不确定性、供应商清单重叠情况以及逐一识别的实质缺口。不得用零或默认范围代替缺失的电量、设备、网络、支付或工作记录。 | cp_electricity; cp_supplier; cp_asset; cp_ancillary |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 资格 | 须为网站平台获得的欧盟企业间转售订单、仅含合格桌游、卖方与零售商直接交易并转移所有权，平台权限与佣金可追溯。排除自用、自营、平台取得所有权、卖方引流和混合商品订单。核对下单时生效条款。 | unsd-cpc3-games-2025; faire-eu-brand; faire-eu-retailer; faire-us-2023 |
| v_closure | 产出与队列 | 将一笔最终订单、签收、完成的买方付款和卖方收款、正额实际留存佣金和异常结案匹配到同一键。排除未完成、已冲销和重复产出。不得以评论、平台费率或渠道汇总数据代替结算证据。按队列记录核对合格范围的未成功工作。 | faire-ohg-order; faire-embustero-order; faire-order-reviews; faire-eu-brand; faire-eu-payout; faire-toysmith |
| v_inventory | 资源投入 | 逐项校验场址、单位、期间及分配份额是否对应。核对直接、共享、余额和供应商数量，防止重复。披露实质相关活动缺失，并在核实前暂缓出具完整结果。 | ghg-product-2011; gsf-sci-1-1-0 |
| v_separate | 下游使用 | 确认货物、物理分销、面向消费者的销售和资金流未计入撮合清单。不得计入避免物流或商品生产的抵扣。 | faire-eu-brand; ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 将单独验证的一笔合格批发撮合订单作为服务投入。适用时分别关联货物和物流清单。 |
| allowed_use | 仅含合格桌游的平台路径，角色、辖区、获客渠道、签收结算定义和资源边界相当。 |
| excluded_use | CPC 85515 整体均值、通用网络广告或支付处理、面向消费者的零售、游戏生产或配送、避免运输或自营批发。 |
| required_metadata | 参考服务和单位、角色、生效条款和所有权证据、合格商品篮子、平台渠道、完成状态和观察日期、服务及资源区域和供应商边界。 |
| required_quality_disclosure | 队列合格、失败及待处理数量、未核实资源、取舍、活动及供应商覆盖范围、不确定性和分配敏感性。 |
| update_trigger | 合同或所有权规则、获客归属或佣金政策、支付或异常处理方式、游戏商品篮子范围、托管与供应商位置、运营技术或实质负载证据变更。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-games-2025 | official_guidance | 联合国统计司《CPC 3.0 解释性注释》，2025 年 6 月 30 日，印刷页 450–451，8551、85514、85515 和 8552 标题；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | 区分批发和零售撮合层级，并明确标题证据不足以界定商品细目。 |
| ohg-legal | official_guidance | Oh Happy Games《法律声明》，网站发布方身份；https://ohhappygames.com/policies/legal-notice | 核实 Oh Happy Games SASU、其法国注册地及桌游业务。 |
| faire-ohg-order | dataset | Faire 的 Oh Happy Games - Jeux de société 店铺「Évaluations et avis」，2026 年 8 月 17 日西班牙 Xinzo de Limia 评论及「Produit acheté」条目；https://www.faire.com/fr/brand/b_qnk8vnhvuk | 真实订单买家报告的发货、包装和库存周转。未列全商品篮子、渠道或结算。 |
| faire-embustero-order | dataset | Faire 的 El Embustero（SKU EMBUSTERO_ES）商品页「Detalles」和「Valoraciones y opiniones」，2026 年 8 月 18 日西班牙 Xinzo de Limia 评论；https://www.faire.com/es/product/p_ps8p4dq73h | 明确一条实体桌面卡牌游戏商品行，并记录同一买家报告的库存周转。评论日期为页面显示日期，不能证明下单、付款或结案。 |
| faire-order-reviews | handbook | Faire《Can I leave a review for a brand?》，品牌评论操作步骤；https://www.faire.com/support/articles/360030642212 | 买方从具体订单发布评价。评价记载买家体验，不提供结算和佣金记录。 |
| faire-eu-brand | standard | Faire Wholesale B.V.《品牌服务条款》，2026 年 4 月 15 日更新，第 2–4、8–10 和 21 节；https://www.faire.com/support/articles/18525516887963 | 资格、卖家商品发布、委托受理及直接销售、单列的退货所有权、付款及费用、符合条件的零佣金 Faire Direct 渠道。核对该单实际生效条款。 |
| faire-eu-retailer | standard | Faire Wholesale B.V.《零售商服务条款》，2026 年 4 月 15 日更新，第 2–5、8 和 17–18 节；https://www.faire.com/support/articles/18524831904667 | 零售商资格、各方权限、购买和支付义务及退货条件。仅凭零售商定义不能证明转售。 |
| faire-eu-payout | handbook | Faire《How do I set up payouts to a European bank account?》，拨款供应商及分项说明；https://www.faire.com/support/articles/1260807391309 | 平台确认欧盟拨款经由 Adyen。未公开具体订单的处理记录、选用的付款条款、留存佣金或实物负载。 |
| faire-toysmith | dataset | Faire《Inside Toysmith’s Eight-Figure Journey With Faire》，2024 年 1 月 16 日，开篇及平台获客说明；https://www.faire.com/news/2024-01-16-inside-toysmiths-eight-figure-journey-with-faire | 仅有该类真实批发订单的汇总证据。 |
| faire-us-2023 | standard | Faire Wholesale Inc.《美国和加拿大品牌服务条款》，2023 年 7 月 5 日，第 8(a)–(c) 节、印刷页 5、第 9 和 21 节；https://cdn.faire.com/Brand-TOS-July-5-2023-English-version-2.pdf#page=5 | 美国国内历史案例中的转移货物所有权路径，及单列退货所有权和直接渠道条款。 |
| gsf-sci-1-1-0 | standard | Green Software Foundation《软件碳强度规范》v1.1.0，软件边界、用能和硬件隐含排放章节；https://sci.greensoftware.foundation/ | 实际 ICT 负载、电力和设备边界、共享资源筛查。 |
| ghg-product-2011 | standard | WRI 和 WBCSD《产品生命周期核算和报告标准》，第 7–9 章；https://ghgprotocol.org/product-standard | 边界、数据采集及共享过程分配。 |
