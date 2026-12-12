---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-household-appliances-articles-and-equipment
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 全新家用木质床架的在线零售撮合服务

## 1. 范围与适用性

适用于一笔收费的在线平台销售订单行。法律主体独立的专业商家向家庭自用的消费者出售一件全新、独立销售的普通家用木质床架。核实床架在英国本土境内发货并送达。消费者已收讫和接受床架，且在有凭证的结清截止日前仍留存该床架。交易、可归属平台报酬和商家结算款均已核对。商家负责供应床架，平台依适用协议提供交易界面及交易支持，不以自营方身份取得商品所有权。

eBay 英国站 Happy Beds 商品 204293779699 提供了实际的特定商品证据。现有页面列为不含床垫的全新木质床架，有双人和加大尺寸可选。在“本商品”评价中，一名经验证的买家报告收到床架并评价了组装，商家随后公开回复。页面上的公司注册号与英国公司注册处的 Happy Beds Limited 记录相符。公示商家条款适用于消费者订单及英国本土服务，并将 Happy Beds 列为买卖合同中的卖家。eBay 公布的平台及支付条款区分买卖双方的合同与支付机构的处理及结算职责。卖家说明将交易费用与销售款分别列示。当前页面在该笔评价所述购买后曾修订。公开记录无法核实历史成交尺寸和页面版本、准确送达地与日期、最终留存、单笔收费及到账。按所研究订单的适用协议和实际记录查验。Kingfisher 2023/24 财年披露另有第三方 B&Q 平台床架销量，涉及其他交易。

CPC 3.0 小类 85524 涵盖家用器具、用具及设备零售撮合服务。本规则涉及的商品为 381 组中的普通家用家具。小类 62241 描述该类家庭家具专业零售，可用于明确商品边界。所评估产出为所定义床架的平台撮合，商家零售服务及商品分别核算。排除床架与床垫或卧室套装的捆绑销售、二手或翻新家具、贸易转售、另售组装及平台自有存货销售。家具制造、包装、仓储及实体发货和退货物流均不属于平台清单。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-household-appliances-articles-and-equipment |
| classification_refs | CPC 3.0 85524 家用器具、用具及设备零售撮合，家用木质床架的较窄路径 |
| covered_products | 一件全新且独立销售的木质床架的平台已核对订单行，商家在英国本土履约，家庭买家已接受并留存 |
| excluded_products | 自营或直接零售、家具及相关实物或履约、含床垫组合、二手家具、贸易转售、组装及单独出售的广告 |
| representative_product | 独立专业商家通过收费平台交易已收讫并留存的一件普通双人或加大家用木质床架 |
| production_route | 登记商家并按尺寸管理商品页面版本 → 确认所选订单行 → 办理并核对交易 → 核查商家履约及买家留存 → 结清例外事项及费用凭证 |
| market_state | 合格床架已收讫并留存，适用平台报酬和商家结算款已核对，关联例外已结清 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为专业商家向家庭消费者出售一件独立销售的全新家用木质床架撮合一笔收费订单行 |
| How much | 1 项已留存且完成财务核对的平台床架订单行 |
| How well | 匹配合格的所选款式、独立零售商、境内履约、买家收讫与留存、平台已取得的可归属报酬，以及已结清的商家收款 |
| How long or cycle | 自可归属目录及商品页面工作起，经处理订单至收讫与留存核对，包含有文件记录的截止日前的平台客服和更正 |
| reference_flow_link | retained_frame_line |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成并核对的一项留存木质床架订单行撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 平台和专业商家角色及适用时点条款; 家庭买家角色及经核实的英国本土境内发货和交付; 脱敏原订单和合格订单行键; 商品页面版本与所选床架尺寸及全新和不含床垫属性; 买家收讫及有记录的留存截止日; 平台已取得服务报酬及核对的商家结算与适用贷项; 关联售后事项与替换以及未结状态和批组日期; 场址和供应商及工作量与分配覆盖 |

原生 Item(s) 的换算系数为 1。每一笔合格的原始单床架订单行计一次。商品浏览、页面修订、包装箱、分批交货或替换件均不增加产出。将限定信息记录于数据集元数据或关联受保护记录，个人详情和完整地址仅留存于受控源凭证中。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_retained_lines | retained_frame_line | 物品数量 | Item(s) | 采用 cp_line_close 核实只含一件独立床架的合格原始订单行。以合格订单行总数 N 作为共用分母。 |
| preserve_units | 清单行 | 各交换的流属性 | 各交换的单位 | 各分子保留出站 GB、vCPU-hour、kWh 或外购处理事件等实际活动单位，再除以 N。床架尺寸、质量、箱数与付款金额不用于计量平台资源。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 市场平台已经运行，存在合格商家账户及可归属目录建立、商品页面发布或修订 |
| starting_condition_role | 展示及撮合合格床架订单行所需平台工作的起点，包括分配的可复用商品页面工作 |
| product_classification_scope | CPC 3.0 85524 零售撮合，限于定义的全新独立销售家用木质床架渠道 |
| recursive_input_rule | 按互不重叠的边界递归建模有凭证的能源、基础设施、硬件及签约平台支持 |
| upstream_dataset_requirement | 匹配实际供应商合同与活动、地区、期间、单位、技术及覆盖，披露重要代理数据及分配缺口。 |
| disclosure | 记录各方及权属责任、适用范围和售后窗口、页面版本及款式、排除项及独立商家工作、供应商覆盖、重叠和资源证据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| online_functions | 平台交付 | 纳入可归属的商家入驻、目录及款式维护、图像传输、搜索撮合、结账及支付支持，以及约定结清日前的平台售后受理与升级。将工作关联订单和页面版本，或关联有证据的共享池。 | ebay-uk-user-terms, ebay-frame-listing, ebay-seller-returns, ghg-product-standard |
| separate_goods | 商品及商家活动 | 将零售商采购、实物商品、库存、包装、发货、替换件、取件、退货、维修、组装及后期使用与平台活动分开。平台消息或退货标签证明售后处理。实际提供外购运输时，在独立运输环节建模，避免在售后与实体供应清单中重复计入运输。 | unsd-cpc-3, ebay-frame-listing, ebay-uk-user-terms, ebay-seller-returns |
| handle_frame_case | 尺寸及订单问题 | 使用历史商品页面及订单记录核查款式、相关通行条件下的包装尺寸及正确的商品交付。纳入可归属的损坏、缺件、尺寸不符及退货等平台受理，记录商家或平台采取的措施。商家提供的配件及实体补送计入商品环节。 | ebay-frame-listing, ebay-seller-returns, ebay-payment-disputes |
| coverage_and_cutoff | 供应商覆盖及观察期 | 核实费用、结算、退款与争议的观察窗口并声明截止日。将后续售后工作关联相应批组。筛查托管、资产、场址与可归属设备能源、运输、废物及直接排放，对重要的不同交换建模。补加所覆盖事项前，先核实支付及数字供应商覆盖是否重叠。 | ebay-payments-uk, ebay-payment-disputes, ghg-product-standard |

## 6. 过程清单结构

各卡对实际平台经营路径给出条件性资源定义。通过供应商和前景记录核实适用性。将未覆盖的重要交换单列，包括在已建模范围之外实际外购的付款结算或场外客服服务。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| present_frame | 展示商家及床架款式 | required | 专业商家提供合格的独立床架款式 | 发布并维护款式及媒体记录 | 每项留存平台订单行的资源 |
| transact_line | 办理结账并记录销售款 | required | 买家接受合格商家订单行并付款 | 记录结算及交易凭证 | 每项留存平台订单行的资源 |
| close_line | 确认留存并结清售后 | required | 已接受的订单行已核实收讫、留存及财务核对 | 结清售后事项并计入合格产出 | 1 项留存且已核对的平台订单行 |

### 过程：展示商家及床架款式（`present_frame`）

#### 输入

##### 产品流

###### 目录图像传输（`catalogue_media_transfer`）

计入为相关商品页面单独购买的目录媒体出站传输服务。依供应商日志拆分共用图像及实际传输量，避免重复计入托管应用数据集已覆盖的流量。

- 选定流：目录图像出站传输服务
- 流属性/单位：数据量 / GB
- 数量规则：可归属的目录图像出站数据 GB 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`ebay-frame-listing`, `ghg-product-standard`

### 过程：办理结账并记录销售款（`transact_line`）

#### 输入

##### 产品流

###### 结账处理算力（`checkout_compute`）

有相应采购时纳入实际托管结账算力。采用一致的供应商使用口径，仅在采购范围有据可分时，分别划分购物、支付及支持工作负载。

- 选定流：市场平台结账用托管虚拟算力服务
- 流属性/单位：虚拟处理器时长 / vCPU-hour
- 数量规则：可归属的托管结账 vCPU-hour 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`ghg-product-standard`

###### 银行卡扣款处理（`paid_capture`）

采购涵盖时采用供应商报告的银行卡扣款事件。记录实际支付方式、批次或共用结账范围。核实授权与扣款的覆盖重叠，避免把商家结算再计为一次扣款。

- 选定流：外购银行卡扣款服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属的外购银行卡扣款事件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_capture`
- 来源：`ebay-payments-uk`, `ghg-product-standard`

### 过程：确认留存并结清售后（`close_line`）

#### 输入

##### 产品流

###### 平台客服场址用电（`support_site_power`）

纳入平台人员处理可归属咨询或售后事项的核实用电。采用任务及设备使用记录，与商家自办客服及外购客服场址用电区分。

- 选定流：平台客服场址的外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的平台客服场址用电 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_support_power`
- 来源：`ebay-seller-returns`, `ghg-product-standard`

###### 独立的退款处理（`separate_refund`）

在供应商单独覆盖时，纳入有凭证且与可归属活动关联的外购退款处理。将部分退款和重试关联原扣款，确认已有支付服务不涵盖单独建模的事件。

- 选定流：外购银行卡退款处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：单独覆盖且可归属的银行卡退款事件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_refund`
- 来源：`ebay-payments-uk`, `ebay-payment-disputes`, `ghg-product-standard`

#### 输出

##### 产品流

###### 床架留存订单行撮合（`retained_frame_line`）

依据匹配的历史商品页面、买方收讫与留存、争议处理结果、已取得撮合报酬及商家已清算结算款，计入一笔合格的单床架订单行。

- 选定流：已完成并核对的一项留存木质床架订单行撮合服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_line_close`
- 来源：`ebay-frame-listing`, `ebay-uk-user-terms`, `ebay-fee-ledger`, `ebay-payments-uk`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| attribute_variants | 共享目录及失败尝试 | 按有版本的商品页面、款式或结账任务直接归属专用清单。共享图像、点击和页面维护用可归属字节量或实测工作量拆分。依据证据将相关未成功发布及结账工作分配到相同服务、渠道和期间，其合格产出为零。将合格、其他及未归属用量同各供应商或设施合计核对。 | ebay-frame-listing, ghg-product-standard |
| assign_case_work | 商家、平台及打包支付处理 | 采用记录的售后工时和设备运行分配平台实际受理与协调。将商家处置和实体履约分开，有证据的共享平台服务明确在范围内时才计入其相关部分。多笔订单行共用采购活动时，识别实际供应商活动并按可比工作量或实测步骤对每个处理事件分配一次。分开建模各自单独覆盖的扣款、结算、退款及争议步骤。 | ebay-payments-uk, ebay-seller-returns, ebay-payment-disputes, ghg-product-standard |
| retain_once | 更正、索赔与接受 | 将订单行归属至原始已接受并留存的床架销售，计一次。拒收、退货、取消、全额退款、平台报酬全额冲回或仍未解决的订单行产出为零。替换或部分调整后，有凭证表明仍为合格留存订单行且取得可归属报酬和相应结算的，原订单行仍计一次。退货、退款和更正关联至该订单行，后续售后事项向原批组记录一次。 | ebay-seller-returns, ebay-payment-disputes, ebay-fee-ledger |
| separate_remuneration | 核对与实物量 | 使用适用平台费用、贷项、补偿和交易记录验证报酬及结算。以有因果依据的计量或活动驱动归属环境影响。价格、佣金比例、床架质量、尺寸及税费均不作为资源分配依据。重要资源池缺少有证据的因果拆分时，报告缺口并暂停定量使用。要求 N 大于零。 | ebay-fee-ledger, ebay-business-fees, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_line_close | close_line | 合格参考产出 | 有版本的商品页面及订单、承运商及买家确认、费用及结算记录 | 脱敏各方及原订单行键、专业商家及家庭买家角色、适用条款、境内范围、页面版本及所选尺寸、木质与新旧及组合属性、发货和收讫、留存及截止日、金额和报酬依据、商家结算、关联例外与替换 | 将历史所选款式、订单行及买家收讫与已核对费用和已清算商家结算关联。核实结清时买家留存及约定更正。将合格费用、贷项及销售款项与购物及结算台账核对。若通过覆盖更广的双边协议取得报酬，须用实际商业记录确定付费撮合服务，并将其关联至该订单行。仅有账户费用不足以判定合格。 | Item(s) | 每合格订单行及关联更正 | 报告批组及声明的观察截止日 | 合格英国本土渠道及结算主体 | 每参考流 | 脱敏关联键、带日期的收讫及结清凭证，实际平台报酬及专业商家为交易卖方的证据 |
| cp_media | present_frame | 目录数据传输 | CDN 用量和平台版本及媒体日志 | 供应商地区、出站字节及 GB 口径、款式及商品页面版本、资产键、期间、计费范围及覆盖 | 将实际出站目录图像传输与商品页面版本及渠道核对。以同一供应商单位，按请求及传输日志分配共用资产。 | GB | 每一供应商用量区间 | 商品页面工作及商家订单批组 | 实际端点、供应商场址及合格平台渠道 | 每参考流 | 服务商用量导出、版本追溯及共用流量核对 |
| cp_compute | transact_line | 托管结账算力 | 供应商计量、结账日志及作业属性 | 项目键、地区、实例或服务类型、vCPU-hour 口径、期间、合格过程及资源池元数据 | 在同一口径下，将供应商计量或预配置虚拟处理器用量追溯至已观测结账工作负载。将渠道及工作负载分配同供应商资源池核对。 | vCPU-hour | 每次计量或计费时段 | 合格订单批组及可归属失败或更正工作负载 | 结账运营方及供应商地区 | 每参考流 | 供应商及工作负载导出、归属及覆盖核对 |
| cp_capture | transact_line | 外购银行卡扣款 | 支付处理商事件记录与平台订单行关联 | 脱敏事件键、结账键及订单行键、付款方式、结果、时间、重试或重复记录、打包范围 | 将实际银行卡扣款事件同结账与合格订单行匹配。用有证据的工作量或事件范围在订单行间分摊共用活动。核实采购定义及其他已打包步骤。 | Item(s) | 每次银行卡扣款 | 批组及适用结算观察期 | 实际签约主体及支付服务 | 每参考流 | 处理商事件定义、去重及批次核对 |
| cp_support_power | close_line | 平台客服消耗 | 场址计量、外购电力及活动记录 | 场址电表及地区、供电电压、kWh 区间、设备功率与使用、售后工时及范围 | 核对实际设备或场址负荷，结合 cp_work 归属。平台团队消耗应与商家人员及已覆盖同一物理用电的采购分开。 | kWh | 每场址合格计量区间 | 报告期及截止日前可归属的后续更正 | 实际平台客服场址 | 每参考流 | 实测负荷及按因果关系与表计总量核对 |
| cp_refund | close_line | 外购退款处理 | 支付处理日志及更正台账 | 脱敏退款键、扣款键和订单行键、事件状态及日期、服务范围及重复、关联索赔或退货 | 将外购退款处理同原订单行及更正匹配。识别与其他已建模支付过程的覆盖重叠，以及实际发生的处理重试。 | Item(s) | 每次适用退款与更正 | 批组及声明的售后结清期 | 实际处理商覆盖及平台主体 | 每参考流 | 已识别事件的核对、最终状态及采购边界 |
| cp_work | close_line | 商品页面及例外工作量 | 任务及售后历史、设备及共用供应商资源池 | 脱敏商品页面键、订单行键及售后键、款式、供应商及行动方、角色、任务状态及时长、观察到的工作量或实测功率 | 识别并区分平台受理、商家履约工作、共用页面维护及无法归属的任务。将有因果证据的工作量归至相同服务、渠道和批组，另行记录零产出事项。 | min | 每个记录任务或有凭证的代表性抽样 | 原订单期间及可归属的后续工作 | 平台及其采购的平台侧支持 | 每参考流 | 实际活动或有依据的抽样、已归属及剩余资源池合计 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_lines | retained_frame_line | 按 retain_once 并核对截至截止日的交付、留存、实际报酬及结算后，计数不同的合格原始单床架订单行。 | cp_line_close | 合格数量 N | ebay-frame-listing, ebay-fee-ledger, ebay-seller-returns |
| calc_media | catalogue_media_transfer | 按核实的同一供应商口径汇总直接及分配的目录出站 GB，除以 N。 | cp_media, cp_work, N | 每项留存床架订单行的 GB | ghg-product-standard |
| calc_compute | checkout_compute | 按经核实的一致口径汇总可归属结账 vCPU-hour，除以 N。 | cp_compute, cp_work, N | 每项留存床架订单行的 vCPU-hour | ghg-product-standard |
| calc_capture | paid_capture | 汇总去重且可归属的扣款事件，确保混合结账范围已拆分，除以 N。 | cp_capture, cp_line_close, N | 每项留存床架订单行的扣款次数 | ebay-payments-uk, ghg-product-standard |
| calc_support | support_site_power | 汇总实测或按因果关系分摊的平台客服用电，除以 N。 | cp_support_power, cp_work, N | 每项留存床架订单行的 kWh | ghg-product-standard |
| calc_refund | separate_refund | 汇总单独覆盖、去重及可归属的实际退款处理事件，除以 N。 | cp_refund, cp_line_close, N | 每项留存床架订单行的退款次数 | ebay-payment-disputes, ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_variant | 境内交易及收讫 | 核查实际下单时商品页面、尺寸、仅床架不含组合的状态、家庭买家与商业卖家，并确认境内收讫和留存。个人识别信息及完整地址保留在受保护文件。 | 关联和脱敏的页面及订单行记录、履约证明及买家确认或等效核实凭证 |
| quality_finance | 报酬及售后状态 | 核实适用协议、费用范围、结算总额及净额、商家已清算余额，以及退货、替换及售后处理结果。公开评价无法提供这些凭证。 | 与订单关联的报酬及结算记录、日期及更正台账 |
| quality_resources | 分配和覆盖 | 所有纳入的重要资源均需表计或供应商活动。核对覆盖、期间、代表性和共享工作量与供应商或场址总量。将未解决数量或标识作为缺口保留。 | 供应商计量、设施及任务日志、有记录的排除项与清单匹配 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_merchant_frame | 路径及资格 | 确认专业商家根据直接买卖条款向家庭买家销售。查验所订全新木质床架款式，区分家具和任何床垫或组装，并核实境内履约和留存状态。 | unsd-cpc-3, ebay-frame-listing, companies-house-happy-beds, ebay-uk-user-terms |
| validate_retention | 订单行计数及交易结清 | 将原订单行关联至买家实际收讫、留存、平台已取得的报酬、商家已结清款项和已处理更正。每合格原始订单行产出一项。被拒、冲销或未结清订单行产出为零，有凭证的可归属工作仍应保留。 | ebay-fee-ledger, ebay-payments-uk, ebay-seller-returns, ebay-payment-disputes |
| validate_inventory | 前景及供应商范围 | 要求 N 为正、活动单位与记录匹配、重要资源分配完整可追溯。核查平台、商家、承运商及支付处理商的边界拆分。重要数量或交换标识缺失或覆盖重叠未解决时，暂停定量使用。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查及前景核验后，在平台与商家角色、数字渠道、服务范围及结算口径匹配且可比的境内企业对消费者交易中，按每项留存平台床架订单行建模。 |
| excluded_use | 家具生命周期足迹、商家零售、运输、安装或组装、其他商品或销售渠道，以及以价格推算影响 |
| required_metadata | 角色及适用条款、脱敏订单和商品页面键及款式、收讫与留存、报酬与结算状态、批组与观察截止日、资源覆盖及分配 |
| required_quality_disclosure | 售后结清与收讫凭证覆盖、未归属或缺失资源、排除项及上游覆盖无重叠、数据可靠性与代理限制 |
| update_trigger | 角色、商品范围或尺寸处理、平台渠道、付款及结算条款、供应商覆盖或售后程序变更，或者订单或资源记录的重大更正 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 451 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451)，另见第 187–188 页 381 组及第 325 页 62241 小类 | 零售撮合及家用家具商品边界 |
| ebay-frame-listing | literature | [eBay 英国站商品 204293779699，商品规格、卖家企业信息、公示卖家条款第 2–3、6 及 11 节，以及本商品已验证评价及回复](https://www.ebay.co.uk/itm/204293779699) | 公示床架规格及商家条款、特定商品买家实际收讫记录及商家回复。公开页面修订及评价不能证明历史成交尺寸、结算或结清。 |
| companies-house-happy-beds | official_guidance | [英国公司注册处，Happy Beds Limited，公司编号 10884409，公司概况](https://find-and-update.company-information.service.gov.uk/company/10884409) | 专业商家注册记录与卖家披露匹配 |
| ebay-uk-user-terms | standard | [eBay 英国站用户协议，第 2 节关于 eBay、第 8 节费用，及托管支付和直接买卖合同条款](https://www.ebay.co.uk/help/policies/member-behavior-policies/user-agreement?id=4259) | 平台、专业商家及消费者的不同角色和收费依据 |
| ebay-business-fees | handbook | [eBay 英国站《商业卖家费用》，费用类型及成交费用小节](https://www.ebay.co.uk/help/selling/selling-fees/store-fees?id=4809) | 公布的商业挂牌及交易收费类别，未假定历史费率 |
| ebay-fee-ledger | handbook | [eBay 英国站《费用及销售成本的收取方式》，查询费用及销售成本和订单收入小节](https://www.ebay.co.uk/help/selling/fees-selling-costs-charged/fees-selling-costs-charged?id=5297) | 单笔订单费用分项及商家销售款核对 |
| ebay-payments-uk | standard | [eBay 英国站支付使用条款，支付主体及 eBay Commerce UK Ltd. 附加支付条款第 2 节](https://pages.ebay.co.uk/payment/2.0/terms.html) | 有关支付主体为收款方收单与结算，区分退款、拒付及拨款。历史订单按成交时生效条款核实。 |
| ebay-seller-returns | handbook | [eBay 英国站《卖家如何处理退货申请》，卖家解决和请求 eBay 介入小节](https://www.ebay.co.uk/help/selling/managing-returns-refunds/handle-return-request-seller?id=4115) | 区分商家补救、平台售后工作及退货或更正处理 |
| ebay-payment-disputes | handbook | [eBay 英国站《处理支付争议》，损坏或缺件证据及处理结果小节](https://www.ebay.co.uk/help/selling/getting-paid/handling-payment-disputes?id=4799) | 平台争议记录范围、商家解决凭证、款项冻结及冲销 |
| kingfisher-marketplace | literature | [Kingfisher 2023/24 财年期末业绩第一部分第 22 页，平台加强自营业务段落](https://www.kingfisher.com/content/dam/kingfisher/Corporate/Documents/Other/2024/20240325-2023_24-Full-year-results_RNS_PART-1.pdf#page=22) | 所报告英国第三方平台床架销售，与 eBay 个案相互独立 |
| ghg-product-standard | standard | [WRI/WBCSD《产品生命周期核算和报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属过程边界、实物证据采集、过程细分及因果分配 |
