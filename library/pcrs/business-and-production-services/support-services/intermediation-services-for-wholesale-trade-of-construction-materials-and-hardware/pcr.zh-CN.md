---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-construction-materials-and-hardware
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 再利用架空地板接线盒批发撮合服务

## 1. 范围与适用性

本方法适用于英国线上中介撮合一名企业现场卖家与一名以转售为目的、通过核验的企业贸易伙伴。适用订单仅含一批同质的再利用 Britmac 三分隔架空地板接线盒，作为现场物料挂牌，在英国一处商业场所拆装现场提货。现场卖家发布货品，提货前保有所有权。贸易伙伴应记录转售意图并验收货品。平台安排撮合、经办付款并取得交易佣金，不取得所有权、不承担存货风险，也不转售接线盒。另行签约的库存采购、审计和现场经纪服务不纳入。数据源 `mi-marketplace-terms`、`mi-trade-partner-faq`、`mi-trade-partner-sell` 和 `mi-britmac-site-listing`。

CPC 3.0 将子类 85516 归入批发中介服务类 8551。零售中介归入 8552，其中 85526 为建筑材料及五金的零售中介。2025 年 6 月 30 日的解释性说明列出 8551 和 85516 的标题，未为该子类提供具体产品说明。本方法提出较窄的映射关系。按实际交易双方及转售目的判断批发属性，订单量和企业账户均不能代替此判断。访客或消费者交易、自营商品分销、商品交易所及衍生品交易、独立广告或销售线索发布、货运和报关代理均在范围之外。数据源 `unsd-cpc3-wholesale-intermediation-2025` 和 `mi-marketplace-terms`。美国人口普查局的行业定义用于印证佣金与所有权的区分，不据此新增分类映射。数据源 `us-census-wholesale-brokers-2022`。

现场物料挂牌 SKU-VTCDJZ45 记录该五金的设计和报价渠道，但未提供已结案交易、单位订单资源用量或买方转售意图。对真实的平台订单、费用和提货记录执行资格核验及验收。数据源 `mi-britmac-site-listing` 和 `mi-marketplace-terms`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-construction-materials-and-hardware |
| classification_refs | CPC 3.0 85516（较窄范围） |
| covered_products | 收费的线上撮合服务，由英国企业现场卖家向通过核验的企业贸易伙伴出售一批同质的再利用 Britmac 三分隔架空地板接线盒供其转售，在单一现场提货 |
| excluded_products | 库存现货结账、混合批次或多场所订单、自用采购、中介取得所有权或转售、审计和另行签约的现场经纪、拆卸、翻修、实物商品与货运、商品交易及独立广告 |
| representative_product | 已验收的再利用架空地板接线盒批发撮合订单 |
| production_route | 账户核验和卖方挂牌 → 报价、异常处理及卖方接受 → 经办付款、记录提货及验收 → 佣金对账和结案 |
| market_state | 卖方已接受并形成约束力的订单，买方已提货并确认符合约定，争议已结清且佣金有对账记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成一次撮合服务，凭一名现场卖家与一名以转售为目的的贸易伙伴之间一批合格物料的已验收订单作证，在英国同一现场提货。 |
| How much | 一份已验收的订单。将已验收批次中的实际接线盒数量作为限定信息。 |
| How well | 将核验后的双方角色、转售证明和批次规格与卖方接受的最终订单关联。将买方提货、符合性验收和实际佣金记录与同一订单匹配。存在未结争议或交易已撤销的订单不得计数。 |
| How long or cycle | 自接受符合资格的报价起跟踪同一交易，直至订单验收且有提货及结算记录。归集可归属的账户和挂牌准备、跟进、失败尝试、重试与解决问题的资源。按实际适用条款和事件时间确认结案。 |
| reference_flow_link | `accepted_order` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的再利用架空地板接线盒批发撮合订单 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 平台角色和条款版本；企业卖方和已核验贸易伙伴的角色；转售目的及平台不持有商品的证据；单一挂牌、批次和提货地点；产品型号、配置、状态和数量；订单键及验收版本；报价、接受、提货、符合性、结算和结案状态；费用范围；观察期与交易案例筛选方式；实际办公地点、ICT 地区和供应商边界；失败案例覆盖率与排除事项 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| order_count | 参考产品 | 物品数量 | item | 根据 cp_order，符合条件且最终验收的订单键各计一次。重复、被替换、被拒绝、到期、取消、退款或未结订单记录的验收产出为零。清单统一采用每参考流基准。 |
| electricity_unit | office_electricity; hosting_electricity | 净热值 | MJ | 按 1 kWh = 3.6 MJ 换算计量电量。保留地点、供电技术、电压和计量边界。 |

服务数量不按批次内接线盒数量、质量、成交额、佣金额、报价次数或平台访问量折算。这些量仅记录在对应的商务、技术或审计字段中。

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 现场卖家在指定提货点控制可交易、可识别的一批再利用接线盒。经过核验的企业账户及挂牌信息连同符合资格的转售采购报价标识交易案例。 |
| starting_condition_role | 从接收合格报价开始记录交易。归集该案例使用的订单资格核验、挂牌维护和其他准备服务。接线盒的采购、所有权、拆卸和备货均由交易双方负责。 |
| product_classification_scope | 英国境内两家企业以转售一批同质的再利用接线盒为目的，对现场物料订单开展的按交易收佣的线上中介服务 |
| recursive_input_rule | 将可归属于撮合的外购托管、支付处理或其他合同服务各纳入一次，或由其可归属的实物清单替代。保留一致的订单及资源标识并核对与运营方清单的重叠。 |
| upstream_dataset_requirement | 每项供电接口、设备、托管工作负载和外购服务均应匹配实际地区、技术、运行时期及活动范围。记录缺失或保密的供应商层及其覆盖情况。 |
| disclosure | 声明现场与渠道、卖方买方及平台角色、失败与未结案例、验收与记录留存截止界限、批次和货运职责、运营方和供应商所在地、剩余负荷、实际到访及未计入的活动层。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_order_work | 撮合前景 | 纳入本渠道可归属的企业账户核验与卖方批次挂牌审核、报价处理、确认、电子通信、经办付款、提货协调、争议处理、结算及纳入范围的记录留存。纳入可归属的被拒绝、过期、取消、重做案例和提货失败后的协调工作。仅在引用条款适用时采用卖家 48 小时答复期限。按该订单实际适用的条款及实际时间记录结案和结算。 | mi-marketplace-terms; mi-trade-partner-faq; ghg-product-standard-2011 |
| b_goods_and_freight | 交割与提货 | 以提货记录证明所有权及风险由现场卖家直接转至贸易伙伴。计入中介针对该订单进行的排期、通信和仅为该次撮合而发生并受中介控制的现场到访。排除商品本身、交易方的拆卸检测及备货、卖家包装和搬运、第三方或买方承运及退货运输、买方翻修、下游转售安装和使用。另行签订的现场检验、审计及实物物流按独立服务筛查。 | mi-marketplace-terms; ghg-product-standard-2011 |
| b_ict_and_sites | 运营方与供应商基础设施 | 纳入实际运营场所和供应商地区的可归属办公设备及能源、计算、存储、备份、预留容量、网络和设施附加负荷。对共用身份核验和多渠道平台资源按证据归属份额。将交易挂牌与广告或审计产品分别建模。按实际地点记录可归属的场所或差旅活动，并保留供应商特有的物理边界。 | gsf-sci-1-1-0; ghg-product-standard-2011 |
| b_separate_exchanges | 适用的辅助交换 | 筛查可归属的网络服务、办公或服务器设备制造及报废、冷却用水、备用柴油、制冷剂泄漏、建筑供热和出行。各适用交换按实际活动记录和经核实的接口分别入账，或披露尚未解决的清单层。新增有重叠的交换前核查各供应商的覆盖范围。 | gsf-sci-1-1-0; ghg-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | 纳入条件 | role | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| qualify | 核验账户及现场物料批次 | required | 纳入可归属的注册、资格核验和挂牌工作 | supporting | 每参考流 |
| match | 核对报价与卖方接受 | required | 保留被拒、过期、取消和修订的尝试及其结果 | foreground | 每参考流 |
| close | 核对提货、验收及佣金 | required | 按同一键核对接受、提货、结算、争议和结案 | foreground | 每参考流 |
| support | 运行撮合所需资源 | required | 记录经计量或有其他证据支持的资源池及实际外购服务 | supporting | 每参考流 |

在 `qualify` 中记录账户、批次和报价资格核验，在 `match` 中记录报价版本和通信。中间记录保留工作标识用于归集资源。资源仅在 `support` 中入账一次。交易付款及交接文件保留在 `close` 中用作审计凭证。

### 过程：核验账户及现场物料批次（`qualify`）

#### 输入

##### 产品流

经核验的卖方和贸易伙伴账户、现场挂牌及批次证据作为信息输入。记录为核验提供支持的人员及平台活动，包括未成功案例。

### 过程：核对报价与卖方接受（`match`）

#### 输出

##### 产品流

将带版本的报价、回复及取消或过期记录作为中间证据保留。移交结案前，按同一案例键核对买方最终报价与卖方接受记录。

### 过程：核对提货、验收及佣金（`close`）

#### 输出

##### 产品流

###### 已验收的再利用架空地板接线盒批发撮合订单（`accepted_order`）

已验收并履行完毕的撮合案例产生一个服务单位。保留签署或经系统验证的订单接受、提货及符合性验收记录和佣金对账之间的关联。

- 选用流：已验收的再利用架空地板接线盒批发撮合订单
- 流属性 / 单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值模式：前景记录（`foreground_record`）
- 特异性：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_order`
- 来源：`mi-marketplace-terms`；`mi-britmac-site-listing`
- 数量范围：每份已完成合格订单的规定参考计数
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`mi-marketplace-terms`

### 过程：运行撮合所需资源（`support`）

#### 输入

##### 产品流

###### 运营方办公用电（`office_electricity`）

每种匹配的供电接口单列一行。计入工作站计量及相同计量边界内可归属的办公共用负荷。选用清单流之前核实办公室所在国家、当地电网或其他单独供电方式和电压。

- 选用流：办公用电
- 流属性 / 单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：根据 cp_office 得到每参考流可归属的计量办公用电，单位 MJ。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_office`
- 来源：`ghg-product-standard-2011`

###### 运营方管理的托管用电（`hosting_electricity`）

用于分别计量或可拆分的托管用电，须匹配实际托管供电接口。核对 ICT 负荷和设施附加负荷，区分工作日志与计量证据。已由经核验的外购服务清单覆盖此层时，采用外购服务方式建模。

- 选用流：托管设施用电
- 流属性 / 单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：根据 cp_host 得到每参考流可归属托管用电，单位 MJ。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_host`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 外购订单应用托管（`purchased_hosting`）

适用于匹配的供应商以单独的合同服务单位提供撮合应用托管的情况。确认供应商单位、边界、已含资源和归属份额。供应商使用其他单位时，记录经核实的交换及其计量基准，或凭证据拆分可归属的物理资源。

- 选用流：撮合应用管理托管服务
- 流属性 / 单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：根据 cp_supplier 得到每参考流可归属的已交付托管服务单位。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

###### 外购订单支付处理（`payment_processing`）

适用于合同供应商为订单提供可按次数识别的支付处理服务。记录涵盖的处理、重试、退款及清算活动、供应商服务单位和地区。区分第三方服务活动和托管资金余额、交易所得、费用及税款。实际供应商采用其他单位时，使用已核验的交换及基准，或有证据地逐项记录其组成活动。

- 选用流：电子订单支付处理服务
- 流属性 / 单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：根据 cp_supplier 得到每参考流可归属的已交付支付处理单位。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`mi-marketplace-terms`；`ghg-product-standard-2011`

###### 运营方笔记本电脑的制造（`laptop_manufacture`）

适用于可归属于合格撮合工作且由运营方持有的笔记本电脑。选用实际的设备配置并纳入可归属的制造负荷。供应商持有的设备在其制造已被匹配的服务清单涵盖时，随该服务建模。

- 选用流：便携式笔记本电脑
- 流属性 / 单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：根据 cp_asset 得到每参考流可归属的实配设备净质量，单位 kg。
- 数值模式：计算值（`calculated_value`）
- 特异性：场地特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`
- 来源：`gsf-sci-1-1-0`；`ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct_and_shared | 撮合资源 | 可分离的计量资源直接归属。对共用资源池采用适用同一场所、时期及技术的因果物理分配依据，如按实测功率加权的办公设备使用时长、用于计算的实际用量及预留资源份额、用于存储的容量与时间乘积。资源池总量包括其他受益方，并核对有记录的空闲、预留及剩余负荷。披露未解决的分配问题及对其他分配依据的显著敏感性。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_failed_work | 未完成案例 | 将可归属的修订、重复报价、重试、争议和结案活动归到原订单案例。在同一合格渠道、服务实施方式及观察队列中纳入已结案但失败的案例，产出计零。保留未结案例的工作，并跟踪至最后处置后方可声称队列完整。记录未能匹配或归属的工作及其造成的完整性缺口。 | mi-marketplace-terms; ghg-product-standard-2011 |
| a_distinct_services | 排除项及重叠 | 仅将共享平台和现场活动中可归属的撮合份额计入声明的服务。分开核算广告、审计、货运、自营商品分销及无关渠道。一个已验收订单及其结算合计为一次服务。金额及实物批次仅作商务记录，不形成撮合清单数量、分配比例或材料替代抵扣。 | mi-marketplace-terms; ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | accepted_order | 订单、挂牌、注册、提货及结算台账 | 去标识的案例与买卖双方标识；企业身份及转售证明；合同版本与所有权和风险转移链；地点、批次、型号、状态、数量及验收版本；报价及状态时间；提货结果、买方验收和争议结果；交易商及平台在付款中的职责、佣金和实际结算时间 | 将资格角色和订单事件日志与卖方接受、买方提货及符合性证据、佣金对账交叉核验。保留取消、过期、拒绝、退款、未结及被替换的记录和活动关联。在受控访问下核查记录。 | item | 每案例及事件 | 在观察期内首次收到符合资格报价并跟踪至最后处置 | 平台、每案例一个英国提货地点、企业买卖双方验收接口 | 每参考流 | 带日期的条款、企业与转售记录、已接受订单、买方提货及符合性确认、佣金对账及异常履历 |
| cp_office | support | office_electricity | 电表及活动记录 | 办公场所和供电接口；计量期与 kWh；分表及共用边界记录；工作标识与共享资源分配依据 | 将直接计量负荷与计量资源池中剩余负荷的分配对账一次。保留失败及修订案例对应的活动用量。 | kWh | 每计量期和相关工作时间段 | 对应的服务案例队列及可归属的实际准备和结案活动 | 实际办公场所和计量供电接口 | 每参考流 | 读数及校准记录、工作标识、共用资源池对账 |
| cp_host | support | hosting_electricity | 托管与资源用量日志 | 实际场所及供电接口、计量 kWh 和时期；预留及使用的计算资源；存储与备份；网络资源；单独有证据的设施附加负荷及其职责 | 对互不重叠的计量与实际资源使用对账。仅在电表只计 ICT 且未另计附加负荷时，采用同一场所、同一时期实测的设施能耗与 ICT 能耗之比。核对存储和留存边界，不以工作负载数量推断电表读数。 | kWh | 每匹配的计量和资源统计期 | 预留份额及实际活动至结案和可归属的记录留存结束 | 实际托管地区与自营或有证据可拆分的托管边界 | 每参考流 | 能源及用量记录、地区和附加负荷边界、空闲及共享资源池对账 |
| cp_supplier | support | purchased_hosting; payment_processing | 供应商服务及活动记录 | 供应商、地区、按资源或操作区分的已交付单位及数量、时期、关联的订单或工作负载、包含的物理层、排除项和不确定性 | 以供应商清单核对合同服务单位和实际活动记录，在适用的供应商范围内保留尝试与撤销。识别并消除与自营层或另行供应层的重叠。必要时对其他经验证的服务或物理交换逐项建立独立行。 | item | 每个已交付单位或报告期 | 所选案例服务的实际交付与处理时期 | 各供应商及其实际运营地区 | 每参考流 | 合同、用量证据、供应商清单和边界对账 |
| cp_asset | support | laptop_manufacture | 资产配置及使用台账 | 场所、设备配置、实测净质量 kg、有证据的使用寿命、实际工作用量、预留及其他使用、合格工作标识 | 按设备记录或无包装称量核验实际质量。根据相关设备的使用份额及有依据的寿命归集制造负荷。核对设备所有受益方并记录不确定性。 | kg | 每次硬件变更及使用统计期 | 实际或有依据的预计设备寿命及匹配的工作时段 | 运营方的实际场所及设备 | 每参考流 | 资产及质量记录、工作负载和硬件寿命对账 |
| cp_visit | support | 中介控制的到访 | 活动和出行记录 | 出行目的及案例键、日期、始发地和目的地、交通方式及距离、适用情况下的乘员、运营方及付款方、另行核算的货运及审计范围 | 将预约和行程证据与订单案例对账，另列审计或货运移动。按适用交通方式分别选用匹配的交换及其原始活动单位。声明是否发生实际中介到访，并披露未核验的覆盖范围。 | 匹配交换单位 | 每次出行 | 可归属于所选订单队列的工作 | 实际出行地区 | 每参考流 | 去标识化的到访记录、行程及发票证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| shared_quantity | 共享清单 | 对每一计量资源池和对应时段，以直接归属后的剩余总量乘以合格队列有证据的物理驱动量占所有受益方驱动量的比例。直接归属量仅加一次，并分别跟踪空闲及缺乏归属证据的剩余负荷。按供给接口、地区和单位分别保留交换量。 | cp_order; cp_office; cp_host; cp_supplier; cp_asset; cp_visit | 按交换和队列归属的原始单位量 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| energy_conversion | office_electricity; hosting_electricity | 按 3.6 MJ/kWh 转换可归属的电量。符合 cp_host 时，在转换前对 ICT 用电仅应用一次同一场所、同一时期实测的设施能耗与 ICT 能耗之比。 | cp_office; cp_host | 按订单归一化后每参考流的 MJ | gsf-sci-1-1-0 |
| asset_manufacture | laptop_manufacture | 将实配设备质量乘以该设备终身分配池中实测或有记录的合格设备使用份额。按实际或预计寿命核对份额总和，避免与已关联的供应商清单中的设备制造份额重复。 | cp_asset | 按订单归一化后每参考流归属的 kg | gsf-sci-1-1-0 |
| accepted_order_normalization | 所有清单行 | 按观察期内首次符合资格的报价选取案例队列，将该队列中每个合格案例跟踪至最终处置。汇总可归属到这些案例的交换量，含失败案例、重试和结案工作。将各交换量总和除以该队列内去重后已验收订单键的正数计数。分母为空或队列存在实质性未结案例时，不能生成完整数据集。 | cp_order; cp_office; cp_host; cp_supplier; cp_asset; cp_visit | 按原始单位表示的每参考流交换量 | mi-marketplace-terms; ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligible_order | accepted_order | 独立于账户注册核验企业身份和转售用途。对账最终批次及验收链，数据集中不公开个人信息、合同或财务记录。 | cp_order |
| dq_cohort | 可比订单 | 披露已验收及失败案例数、未结案例及其处理、批次大小和状态分布、现场及 ICT 边界和已知选择效应。报告实质性活动遗漏与不确定性。 | cp_order; cp_office; cp_host; cp_supplier; cp_asset; cp_visit |
| dq_shared_resources | 辅助交换 | 分别声明实测层、供应商证据支持层和估计层。凭场地与技术证据对账每个资源池，披露不匹配的硬件、地区、分配依据或覆盖范围所致不确定性。 | cp_office; cp_host; cp_supplier; cp_asset; cp_visit |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_wholesale | 范围 | 确认一名英国企业现场卖家、一名以转售为目的且已核验的企业贸易伙伴、一个合格现场批次及卖买双方直接订立的买卖。核实平台费用及服务角色，且平台无商品所有权或转售行为。排除自用、混合批次、零售、自营买卖以及独立交付的营销或运输案例。 | unsd-cpc3-wholesale-intermediation-2025; mi-marketplace-terms; mi-trade-partner-faq; mi-britmac-site-listing |
| v_order_close | 产出 | 按同一订单键核查卖方接受的最终订单、买方提货及符合性验收、佣金对账和争议结案。拒绝未完成和已撤销的产出。对替换及改版订单去重，失败工作保留在分子中。 | mi-marketplace-terms; ghg-product-standard-2011 |
| v_inventory | 清单 | 将分母及计量量、供应商数量和分配量与同一个观察队列核对。检查各辅助交换的单位、范围及地区，防止托管或支付相关层重复计算。实质性数量或地区缺失须有直接证据补足，否则须明确不完整。 | ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_no_goods_credit | 下游数据集 | 确认清单代表撮合，实物五金系统及运输在其边界之外。撮合服务数据集不计材料替代或避免废弃物处置的抵扣。 | mi-marketplace-terms; ghg-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 用于与声明路径匹配的一次已验收批发撮合服务输入。将实际商品、物流及其他服务独立关联。 |
| allowed_use | 订单验收、建筑五金范围、企业角色、渠道、观察队列及 ICT 和办公地理边界等效时，用于比较或上游过程。 |
| excluded_use | 五金制造或再利用数据集、避免碳排放主张、物流或持有库存的批发商代理数据、一般零售或广告代理数据，或整个批发中介子类的平均数据 |
| required_metadata | 功能单位及合格角色和范围、计数、纳入条件、真实批次及服务范围、队列日期、地点和供应商地理信息、验收和结算证据、观察期及留存期、职责及清单边界 |
| required_quality_disclosure | 队列数量与排除项、重要未解决活动、资源覆盖、不确定性、分配依据、截断及比较限制 |
| update_trigger | 条款、佣金或所有权链变化，订单与结算方式、批次或渠道范围、云服务及其他供应商地区、实体服务边界，或工作负载与数据采集覆盖有实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-wholesale-intermediation-2025 | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 450–451 页；https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | CPC 类和子类的身份及批发与零售层级 |
| mi-marketplace-terms | standard | Material Index 市场条款与条件，第 1、3–6、9–13、17–18 节，2026-12-02 查阅；https://material-index.co.uk/terms-and-conditions | 资格、平台不持有商品、卖方接受及合同、资金托管与费用、现场直接提货与所有权转移、争议及修改的一手合同。按实际订单证实当时适用的条款。 |
| mi-trade-partner-faq | handbook | Material Index 市场常见问题，现场与库存物料、订货和贸易伙伴注册，2026-12-02 查阅；https://material-index.co.uk/faq | 企业账户核验、现场物料访问和报价、与访客购买库存现货的区别 |
| mi-trade-partner-sell | handbook | Material Index，再利用和库存过剩建材的出售，2026-12-02 查阅；https://material-index.co.uk/sell | 贸易伙伴转售角色、拆装现场采购、订货时收费以及独立挂牌活动 |
| mi-britmac-site-listing | dataset | Material Index，Britmac Floor Box - 3 Compartment，现场物料挂牌，2026-12-02 查阅；https://material-index.co.uk/products/britmac-floor-box-3-4puhgi0p | 明确的再利用建筑五金及报价渠道。单笔已完成订单或经验数值范围需另有一手记录。 |
| us-census-wholesale-brokers-2022 | official_guidance | 美国人口普查局，NAICS 2022，425120 批发贸易代理和经纪人；https://www.census.gov/naics/?details=425120&input=425120&year=2022 | 印证按佣金收费、不持有货品的中介与自营商品销售之间的区别 |
| gsf-sci-1-1-0 | standard | Green Software Foundation，软件碳强度规范 v1.1.0；https://sci.greensoftware.foundation/ | ICT 软件边界、实际资源分配、地区、设施能源和设备筛查 |
| ghg-product-standard-2011 | standard | WRI 和 WBCSD，产品生命周期核算与报告标准，第 7–9 章；https://ghgprotocol.org/product-standard | 系统边界、数据采集和分配原则 |
