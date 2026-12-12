---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-chemical-and-pharmaceutical-products
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 原包装家用洗衣洗涤剂的在线零售撮合服务

## 1. 范围与适用性

适用于一笔已付款的平台销售订单行。法律主体独立的专业商家将一件全新原零售包装的普通家用凝胶状洗衣洗涤剂直接销售给家庭自用的消费者。商家承担商品供应责任。核实实际英国境内发货及交付、所订零售包装，以及截止日前的买家收讫与留存。平台撮合交易并记录实际取得的报酬及已清算的商家结算款，核对适用贷项及例外事项。

eBay 英国站商品 127104346660 的记录显示，注册商业卖家刊登了一款全新原包装家用凝胶状洗衣洗涤剂。商家披露的公司编号 SC586983 与英国公司注册处 SCOTVISION LTD 的记录匹配。“本商品”评价中，有已验证购买的买家确认收讫。该条目下还有平台生成的独立送达记录。公布的平台协议表明买卖合同由买家与卖家直接订立。平台收费及支付说明描述订单交易费用记录及商家销售款结算。公开记录为这一专业平台交易路径中实际发生的商品收讫提供证据。历史具体包装款式与页面版本、收货地、买家用途、实付款、最终留存、平台报酬及商家已清算结算款均须按所研究的订单行核实。采用成交时生效的商业条款。

CPC 3.0 小类 85527 涵盖化学及医药产品零售撮合。本规则所涉商品归入 3532 类的 35322 小类，即洗涤剂和洗涤制品。在线零售小类 62375 的解释性说明明确包括 3532 类商品，可用于界定该商品及在线零售范围。本规则评估的产出为平台撮合。排除药品、专用和工业产品、散装或无标识商品、不同商品组合、批发及平台直接销售或销售自有库存。平台清单排除零售商的实物库存、商品包装及内容物、履约及运输，以及消费者使用和处置商品。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-chemical-and-pharmaceutical-products |
| classification_refs | CPC 3.0 85527 化学及医药产品零售撮合，限于普通原包装家用洗涤剂的较窄路径 |
| covered_products | 一件全新原零售包装的普通家用凝胶状洗衣洗涤剂的已付款且留存平台订单行，商家为独立专业卖家，已核实在英国境内向消费者交付 |
| excluded_products | 平台自营、直接零售、其他类型商品、批发、商品包装及内容物、商品处理和使用、实体履约和退货 |
| representative_product | 专业零售商向境内家庭买家交付一件全新原零售包装的普通家用凝胶状洗衣洗涤剂，平台交易行已核对 |
| production_route | 记录商家与普通零售包装目录标识 → 将所选商品包装对应至已付款订单行 → 关联履约、收讫、报酬及已清算款 → 核对有记录的售后事项和留存情况 |
| market_state | 正确的商品包装已付款、收讫且留存，合格报酬、商家结算及相关事项均已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为专业商家向家庭买家出售一件全新原包装普通家用凝胶状洗衣洗涤剂撮合一笔已付款订单行 |
| How much | 1 项已付款且留存的家用洗涤剂平台订单行 |
| How well | 核实所选零售包装标识及页面版本、独立商家角色、英国境内履约、收讫及留存，以及平台报酬和商家结算已核对 |
| How long or cycle | 自可归属目录及交易工作起，直至在声明取证期间内确认收讫与留存并结清财务及售后事项 |
| reference_flow_link | retained_detergent_line |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一项已付款并留存的原包装家用洗涤剂订单行撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 专业商家与平台角色及适用时点条款; 家庭买家及经核实的英国境内发货和交付; 脱敏原始订单和订单行键; 历史商品分类和库存或包装标识及页面版本与下单数量; 已付款且收讫并留存的商品包装及声明的截止日; 可归属平台报酬及已清算商家结算与贷项; 售后及替换关联和结案结果及批组日期; 场址及供应商覆盖与实测工作量及分配 |

原生单位 Item(s) 的换算系数为 1。合格原始订单行包含一件可销售原零售包装，计一次。商品质量、容器数量、不同页面或收据副本均不增加平台产出。家庭身份和完整地址保存在受控源记录中。数据集元数据只使用限定所需事实和受保护证据索引。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| measure_lines | retained_detergent_line | 物品数量 | Item(s) | 按 cp_sale_close 核对合格原始订单行，以去重总数 N 作为参考分母。 |
| keep_numerator_basis | 清单行 | 各交换的流属性 | 各交换的单位 | 按记录口径采用实际存储 GB-month、客服时长、kWh 或外购处理事件，将可归属数量除以 N。零售商品体积、费用、贷项和包装尺寸不计量平台资源。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在线平台已运行，有合格商家及可归属的原零售包装商品分类或有版本的页面准备 |
| starting_condition_role | 开始展示和撮合合格订单行的平台工作，包括有记录的可复用目录工作份额 |
| product_classification_scope | CPC 3.0 85527，限于撮合一件全新原零售包装普通家用凝胶状洗衣洗涤剂的收费线上服务 |
| recursive_input_rule | 按相容上游边界建模已证实的能源、设备、数据服务和其他外购平台支持 |
| upstream_dataset_requirement | 匹配实际活动单位、期间、地区及合同范围，解决共用托管、设备和供应商服务的覆盖重叠 |
| disclosure | 声明角色、商品及零售包装范围、渠道、查询和核实时段、收讫与留存凭证、报酬、供应商覆盖、排除项或缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| include_marketplace_tasks | 目录及平台交付 | 纳入可归属的商品分类、页面及标识关联、结账和交易支持、核对，以及有记录的损坏、包装款式错误、未送达或退款等平台审理。将各活动对应至实际任务或订单，或对应有记录的共用工作量。 | ebay-catalogue, ebay-item-specifics, ebay-platform-terms, ebay-return-cases, ghg-product-standard |
| separate_merchant_goods | 商品、履约及使用 | 将商家采购、库存、包装及内容物、拣配及发货和实际交付、替换与退货分开。商品使用和处置在评估范围外。送达或损坏记录可证明售后事项状态，实体活动仍在平台清单外。 | unsd-cpc-3, ebay-detergent-item, ebay-platform-terms, ebay-return-cases |
| time_platform_cases | 实际工作及例外截止日 | 使用实际售后和更正记录区分平台受理、商家响应以及外购支持或支付处理步骤。仅纳入截至结清或后续有记录更正的可归属平台资源。由适用支付、退货和争议证据确定截止日。 | ebay-return-cases, ebay-payment-terms, ebay-fee-records |
| check_service_coverage | 平台供应商及场址 | 筛查数字托管、数据传输、设备制造及退役、场址公用设施、外购支持及支付、废物及直接排放的重要用量。采用已核实范围对其他重要交换建模，消除与供应商基础设施、能源或支持覆盖的重叠。 | ghg-product-standard |

## 6. 过程清单结构

采用与实际供应商或场址记录相匹配的交换卡。其他重要交换单列并采用相容证据。公开商品记录可证明商品情况及送达，场址或供应商资源数量须另行收集。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| maintain_pack_listing | 维护原包装商品的市场平台页面 | required | 合格专业商家以及有凭证的原零售包装商品页面版本 | 提供商品目录分类、标识及页面访问 | 每项留存订单行的资源 |
| reconcile_sale | 撮合结账并核对销售款 | required | 已付款订单行与商家及平台记录关联 | 记录平台交易和商家结算 | 每项留存订单行的资源 |
| verify_closeout | 结清收讫、留存及例外事项 | required | 已核实收讫、最终留存、费用及结算 | 解决售后事项并计入已接受的订单行 | 1 项留存的家用洗涤剂订单行 |

### 过程：维护原包装商品的市场平台页面（`maintain_pack_listing`）

#### 输入

##### 产品流

###### 外购目录记录存储（`catalogue_storage`）

单独采购时采用合格目录商品记录及其修订的实际占用存储量。按供应商计费覆盖核对共用媒体及版本留存。

- 选定流：有版本零售目录记录的托管存储服务
- 流属性/单位：数据存储容量时间积 / GB-month
- 数量规则：可归属的目录存储占用 GB-month 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_catalogue`
- 来源：`ebay-catalogue`, `ghg-product-standard`

### 过程：撮合结账并核对销售款（`reconcile_sale`）

#### 输入

##### 产品流

###### 外购商家结算处理（`merchant_payout_processing`）

有凭证时建模单独采购的商家结算转账活动。批量结算可含多项订单行或贷项。按实际记录工作量分配已核实的结算事件，并核查打包支付覆盖。

- 选定流：外购商家结算转账处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属的外购结算转账事件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_payout`
- 来源：`ebay-payment-terms`, `ebay-paid-balances`, `ghg-product-standard`

### 过程：结清收讫、留存及例外事项（`verify_closeout`）

#### 输入

##### 产品流

###### 外购平台售后支持（`purchased_case_support`）

外购服务按处理人员时长计量时，纳入平台售后事项的实际外购支持工时。区分关联合格订单行的损坏或包装不符售后与商家自行处置。

- 选定流：外购平台售后事项处理服务
- 流属性/单位：处理人员时长 / h
- 数量规则：可归属的外购售后处理小时数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`ebay-return-cases`, `ghg-product-standard`

###### 平台售后场址用电（`support_electricity`）

采用有凭证且可归属的场址或设备用电作为平台支持投入。排除已计入外购支持服务的电力，单独识别共用办公负荷。

- 选定流：平台客服供电点的外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的平台售后场址用电 kWh 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`

###### 单独采购的银行卡退款处理（`separately_purchased_refund`）

采用处理商实际覆盖的退款事件，将其关联原始已付订单行及相关贷项，排除重复事件及已包含于已建模支付采购的事件。

- 选定流：外购银行卡退款处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：可归属且单独采购的银行卡退款事件数除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_refund`
- 来源：`ebay-payment-terms`, `ebay-fee-records`, `ghg-product-standard`

#### 输出

##### 产品流

###### 留存的原包装洗涤剂订单行（`retained_detergent_line`）

依据经核实的历史原包装款式及商家、收讫与留存凭证，以及更正后已清算的买家付款、报酬和结算记录，计入一项留存订单行。

- 选定流：一项已付款并留存的原包装家用洗涤剂订单行撮合服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_sale_close`
- 来源：`ebay-detergent-item`, `ebay-platform-terms`, `ebay-fee-records`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_catalogue_work | 商品页面标识及未成交活动 | 采用实际分类及页面版本或包装键归属专用活动。按实际留存期间的占用数据划分共用目录容量，按观测任务工作量划分共用分类审查。可归属的未成交页面和放弃尝试归至相同渠道及合格产品类的有据共用池，产出为零。将合格、其他及剩余用量对照各供应商或场址总量核对。 | ebay-catalogue, ebay-item-specifics, ghg-product-standard |
| split_case_and_settlement | 共用支付批次及售后事项 | 记录与原订单行关联的平台售后受理及处理。共用客服采用实际处理工时或实测步骤。将每个结算事件用有证据的活动驱动分配到其实际服务的原始订单行及贷项。区分商家、承运商与供应商工作，并核对采购服务已含用电或其他支付功能的范围。 | ebay-payment-terms, ebay-paid-balances, ebay-return-cases, ghg-product-standard |
| reconcile_final_line | 取消、贷项、替换与留存 | 只有正确的已付款零售包装已收讫并留存，且报酬与结算已核对，原始订单行才计一次。未支付、取消、退货、全额退款、全额冲回平台报酬或未结事项不计入 N。等效替换或部分贷项有凭证，原合格订单行仍为已付款、留存、报酬及结算已核对时，仍计一项。将拒付或后续贷项追溯至原订单行，同一批组作一次对应修订。 | ebay-return-cases, ebay-fee-records, ebay-payment-terms |
| record_finance_separately | 费用与实物清单 | 用实际零售付款、平台费、返还及结算凭证证明商业结清，单独列示税费及运费。价格、费率及商品数量不得作为平台资源分配驱动。必要时采用有因果依据的实测活动，并记录重要不可分配部分。仅在 N 为正时归一化。 | ebay-fee-records, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_sale_close | verify_closeout | 留存参考订单行 | 有版本目录与订单、发货与收讫、售后及财务台账 | 脱敏各方和原始订单行键、角色及生效条款、路径、目录分类、原包装及数量与页面版本、境内发货和交付、付款及留存状态、实际收费、贷项、结算款及截止日 | 将历史订单所选零售包装与境内交付及核实的买家收讫和留存关联。将订单行与已清算付款、可归属报酬与商家结算核对，包括后续更正。报酬来源于更广协议时，核实实际付费范围，并用商业记录将所涵盖撮合关联该订单行。 | Item(s) | 每笔已接受订单行及后续更正 | 批组及声明的收讫、付款和售后截止日 | 合格境内平台渠道及实际各方 | 每参考流 | 脱敏且可追溯的逐行关联、角色、收讫、报酬及已核对付款和结算凭证 |
| cp_catalogue | maintain_pack_listing | 占用目录存储 | 供应商使用及商品页面版本日志 | 目录及包装键、版本及日期、供应商、地区、期间、占用容量及时长、字节口径与服务覆盖 | 按已识别供应商计量，将实际占用存储与贡献的包装及版本记录核对。按有凭证的容量和时长划分共用目录及媒体文件。 | GB-month | 每一相关供应商区间 | 归属批组的页面建立、维护及当前留存 | 实际目录存储地区及账户 | 每参考流 | 供应商活动导出、版本关联及共用量核对 |
| cp_payout | reconcile_sale | 外购结算转账 | 支付供应商结单及拨款台账 | 脱敏结算款键、订单行键及批次键、实际转账状态、事件和期间、范围及批量或外购覆盖 | 利用已核对商家结算验证供应转账事件。去重并按有记录的活动范围分配混合批次的适用份额。 | Item(s) | 每一结算批次 | 合格销售及有记录的后续结算工作 | 合同结算主体及匹配商家结算 | 每参考流 | 供应商事件定义、批次合计和付款结清 |
| cp_support | verify_closeout | 外购平台客服时间 | 供应商工时报表及关联售后事项 | 脱敏售后键及订单行键、平台或商家角色、分类、处理人员时长、期间、服务合同及所含功能 | 将实际外购客服工时与结清及其他可归属事项关联。核实平台工作、供应商范围与任何共用资源覆盖。 | h | 每项已完成步骤或有证据的供应商区间 | 批组及可追溯售后活动，含后续更正 | 平台实际外购客服团队 | 每参考流 | 工时及售后凭证、供应商任务边界和防重复控制 |
| cp_power | verify_closeout | 平台客服场址用电 | 场址及设备计量和任务记录 | 表计范围、地区、电压和区间、kWh、设备功率及活动时间、共用用量和服务覆盖 | 使用范围明确的表计和设备记录并结合 cp_work 分配。增加场址用电前，核查外购客服及供应商边界。 | kWh | 每一符合范围的计量区间 | 批组及截止日前可归属的后续售后工作 | 实际平台客服设施 | 每参考流 | 实测电量及与范围匹配的分配核对 |
| cp_refund | verify_closeout | 单独外购银行卡退款 | 支付处理商实际记录及关联更正 | 脱敏贷项键、退款键、原付款键及订单键、事件状态、期间、流程覆盖及供应商 | 将外购退款事件与原订单行及更正匹配。移除重复事件，核查与扣款、拒付及结算覆盖的重叠。 | Item(s) | 每次退款事件及相关重试 | 批组及适用截止日 | 实际处理商与交易主体 | 每参考流 | 支付处理服务定义、去重及实际核对 |
| cp_work | maintain_pack_listing | 目录及售后工作量驱动 | 工作量、设施、售后及任务日志 | 脱敏目录键和售后键、事件类别、时段、场址及责任方、观测分钟或其他活动驱动、实测功率及共用资源 | 区分目录与平台售后工作和商家与承运商任务。将分别归属及共用工作（包括失败尝试）按同一渠道与可归属期间核对。 | min | 每项观测任务或有依据抽样 | 商品页面以及已完成或失败交易期间，含可追溯更正 | 平台及外购平台客服报告范围 | 每参考流 | 日志或有依据观测、归属记录及资源池平衡 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_retained | retained_detergent_line | 按 reconcile_final_line 核算并独立查验证明截止日内报酬与结算后，统计不同的合格已付款且留存的单件原包装订单行。 | cp_sale_close | 合格数量 N | ebay-detergent-item, ebay-fee-records, ebay-return-cases |
| calc_catalogue | catalogue_storage | 按同一供应商口径汇总可归属占用 GB-month，除以 N。 | cp_catalogue, cp_work, N | 每项留存订单行的 GB-month | ghg-product-standard |
| calc_payout | merchant_payout_processing | 汇总可归属、无重叠的实际或已分摊结算事件数，除以 N。 | cp_payout, cp_sale_close, N | 每项留存订单行的结算活动次数 | ebay-payment-terms, ghg-product-standard |
| calc_support | purchased_case_support | 汇总核实的可归属外购平台售后处理小时，除以 N。 | cp_support, cp_work, N | 每项留存订单行的外购小时 | ghg-product-standard |
| calc_power | support_electricity | 汇总平台售后工作可归属的专用及按因果分配场址 kWh，除以 N。 | cp_power, cp_work, N | 每项留存订单行的 kWh | ghg-product-standard |
| calc_refund | separately_purchased_refund | 汇总单独覆盖、去重且可归属的退款事件，除以 N。 | cp_refund, cp_sale_close, N | 每项留存订单行的退款处理次数 | ebay-payment-terms, ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_pack | 包装及各方 | 核实原始页面版本及订单行与相应零售包装、家庭买家和独立商家条件匹配。参与方完整详情仅保留于受控记录。 | 脱敏订单行及原页面键、角色凭证、实际境内履约及收讫与留存记录 |
| quality_close | 交易结清及例外范围 | 要求相匹配的订单、付款状态、可归属平台报酬及清算结算款，并记录任何售后事项或贷项实际处置。仅凭公开买家评价不能证明财务结清。 | 已核对的交易及支付台账、适用条款及售后关联 |
| quality_resources | 平台资源代表性 | 保留各重要投入的实际活动数据、地区、范围和区间。核对已归属及剩余数量，并检查其他供应商是否覆盖同一活动。缺口待适当证据解决。 | 供应商或表计记录、分配核对、服务边界及匹配的上游清单 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_pack_line | 商品和法律角色 | 要求独立商业卖家和境内英国家庭买家、单件合格全新原包装普通凝胶状洗涤剂，并依据适用平台条款查实供应。核实实际所订款式，并排除自营零售、混合组合及专用商品。 | unsd-cpc-3, ebay-detergent-item, companies-house-scotvision, ebay-platform-terms |
| validate_paid_retention | 验收和结清 | 要求原订单行付款已清算、收讫和留存已核实、平台报酬已取得、商家结算已核对。可追溯售后事项或贷项与一个原订单行关联。未结及不合格订单行不计入 N。 | ebay-fee-records, ebay-payment-terms, ebay-paid-balances, ebay-return-cases |
| validate_resource_records | 前景覆盖 | 要求 N 大于零并将各分子与实际设施或供应商范围及单位匹配。区分平台服务、商家实物商品及运输。重要数量、分配或匹配交换未解决时，暂停定量使用。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查及核实前景采集后，在市场、商品形式、商家和平台角色、渠道及结清方式相容的研究中，按每项留存的原包装洗涤剂平台订单行使用。 |
| excluded_use | 洗涤剂生产或使用、零售或实体履约足迹、重新包装、专用商品或药品、批发及依据价格估算 |
| required_metadata | 脱敏订单行与页面标识、包装及角色证据、境内范围、留存与结算、服务日期及资源分配与覆盖 |
| required_quality_disclosure | 收讫与结清凭证完整性、实际供应活动及责任边界、估算限制、资源及标识缺口 |
| update_trigger | 商品及包装范围、平台条款或报酬、地区、客服、供应商边界、售后截止日或活动数据的重大变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 451 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451)，商品小类 35322 第 172 页、在线零售小类 62375 第 339 页 | 零售撮合、所涉商品，以及在线零售解释性说明对 3532 类的覆盖 |
| ebay-detergent-item | literature | [eBay 英国站商品 127104346660，商品规格、卖家企业信息及本商品评价中经验证购买和自动送达记录](https://www.ebay.co.uk/itm/127104346660) | 实际买家收讫及专业商家背景，历史付款及结清详情尚待核实 |
| companies-house-scotvision | official_guidance | [英国公司注册处，SCOTVISION LTD，公司编号 SC586983，公司概况](https://find-and-update.company-information.service.gov.uk/company/SC586983) | 与商家披露信息匹配的独立企业登记查询 |
| ebay-platform-terms | standard | [eBay 英国站用户协议，第 2 节关于 eBay、第 8 节费用及托管支付条文](https://www.ebay.co.uk/help/policies/member-behavior-policies/user-agreement?id=4259) | 买家与商家销售合同、平台角色及单独适用的支付条款 |
| ebay-catalogue | handbook | [eBay 英国站《使用目录详情刊登商品》，目录匹配及商品信息](https://www.ebay.co.uk/help/selling/creating-managing-listings/listings/listing-item-product-details-catalogue?id=4653) | 数字商品及零售包装标识、目录关联及可能的资源范围 |
| ebay-item-specifics | handbook | [eBay 英国站卖家中心《商品规格》，定义及优先级](https://www.ebay.co.uk/sellercentre/listings/item-specifics) | 根据商品属性按分类查询及匹配 |
| ebay-fee-records | handbook | [eBay 英国站《费用及销售成本的收取方式》，查询费用及销售成本和订单收入小节](https://www.ebay.co.uk/help/selling/fees-selling-costs-charged/fees-selling-costs-charged?id=5297) | 订单关联的交易费、贷项及收入凭证，各研究按历史条款核实 |
| ebay-payment-terms | standard | [eBay 英国站支付使用条款，支付主体及 eBay Commerce UK Ltd. 附加支付条款第 2 节](https://pages.ebay.co.uk/payment/2.0/terms.html) | 区分商家结算、支付处理、退款与拒付，历史订单不预设适用版本 |
| ebay-paid-balances | handbook | [eBay 英国站《收取商品销售款》，结算跟踪及到账时间](https://www.ebay.co.uk/help/selling/getting-paid/get-paid-managed-payments-seller?id=4814) | 区分已发送和已清算的商家结算，定位卖家侧凭证 |
| ebay-return-cases | handbook | [eBay 英国站《卖家如何处理退货申请》，商家措施及请求 eBay 介入小节](https://www.ebay.co.uk/help/selling/managing-returns-refunds/handle-return-request-seller?id=4115) | 区分商家补救、平台升级及有记录的售后处置 |
| ghg-product-standard | standard | [WRI/WBCSD《产品生命周期核算和报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 可归属过程边界、计量证据及分配 |
