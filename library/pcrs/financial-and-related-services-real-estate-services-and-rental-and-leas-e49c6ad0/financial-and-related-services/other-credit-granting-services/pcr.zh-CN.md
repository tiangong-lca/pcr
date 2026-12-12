---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-credit-granting-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 线上零售结账时的单笔购买分期融资

## 1. 范围与适用性

本规则涵盖美国一笔可识别的消费者线上零售交易的购货融资首次交付。放款机构按消费者在商户结账时同意的固定分期计划发放一笔贷款，融资渠道将已确认销售所对应的应付商户款项结清。每项服务须关联同一渠道上的一家交易商户、一笔销售和一笔原始放款。放款机构向购买方提供信贷，可以委托平台或处理机构协助放款和首次划付。此范围属于 CPC 3.0 子类 71139 的较窄部分。该子类的解释性说明包括销售融资及其他未另分类的信贷服务。［来源 `unsd-cpc3-sales-finance`、`affirm-fy2025-form10k`、`shopify-installment-payouts`］

Shopify 于 2021 年 5 月发布的 Pillow Cube 案例记录了该商户通过集成的 Shop Pay Installments 实际完成销售，并描述了由 Affirm 支持的四期付款渠道及向商户预先划付款项的安排。Affirm 2025 年披露的 Shopify 协议另行确认了该项目及参与商户的角色。美国消费者金融保护局 2025 年研究使用包括 Affirm 在内的六家机构在美国实际发放的四期贷款数据。Affirm 的 2025 财年年报说明了合作银行自行出资发放的贷款，合作方包括 Cross River Bank、Celtic Bank 和 Lead Bank。年报另述子公司直接放款、商户确认交易及后续购入应收债权等活动。公开资料在商户交易群组或平台层面证明了历史业务和运营角色。单笔 Pillow Cube 订单的原始放款方、结算记录及调整状态仍须由建模交易的关联记录核实。［来源 `shopify-pillow-cube-2021`、`affirm-shopify-2025-form8k`、`cfpb-pay-in-four-2025`、`affirm-fy2025-form10k`］

排除不限定用途的个人信贷（如通用债务贷款，71133）、循环信用卡信贷（71134）、以通用卡安排的授信或结账后另办的信贷、独立支付处理、全额付款订单、无购货放款的担保、无受托放款活动的资金方撮合、商业信贷，以及已发放贷款的债权转让。用卡标识扣收已订约的分期款，本身不足以将贷款归为卡信贷。排除普通零售购买活动、商品生产和使用、零售履约，以及持续收款和应收债权管理。［来源 `unsd-cpc3-sales-finance`、`affirm-fy2025-form10k`、`cfpb-pay-in-four-2025`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-credit-granting-services |
| classification_refs | CPC 3.0 71139，较窄范围 |
| covered_products | 根据固定分期协议为一笔已识别的美国消费者线上零售交易办理放款并首次向商户结清相关款项 |
| excluded_products | 通用消费贷款、卡信贷和购买后授信、独立结算、单独的担保和撮合、商业信贷、持续贷后管理、后续债权出售及所购商品 |
| representative_product | 一笔已确认零售交易在结账时安排、已放款且商户结算已核对的分期融资 |
| production_route | 接收特定交易的结账融资请求 → 确认条款并完成授信审核及签约 → 记录商户确认、放款及请款 → 核对已结算款项和适用调整 |
| market_state | 关联销售已放款且商户款项已结清，并已核实到声明截止时点仍有符合条件的融资 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一笔购货专用的定期分期融资首次放款并完成关联商户款项结算 |
| How much | 每条声明的结账渠道中一组符合条件的销售和原始放款 |
| How well | 原始放款方的合同、放款、商户确认或请款与结清的划款明细可追溯至同一销售，且按截止时点已有证据的调整核对后仍有正的合格融资部分 |
| How long or cycle | 从特定销售的融资请求至放款、向商户结清款项和首次核对。声明不早于首次核对的结项截止时点及其时区，并对同一群组一致应用截止规则。计入该时点前有记录的关联放款与结算调整。合同分期期限用于描述服务，不计入持续贷后服务。 |
| reference_flow_link | `funded_retail_sale` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已放款并核对结算的线上零售分期融资交易 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 化名化销售和原始放款组合键; 美国结账渠道与商户主体; 原始放款方及受托方职责; 固定分期计划类别; 放款和请款状态及日期; 划款结清及核对日期; 调整状态及截止时点; 放款与保留销售部分的关联; 运营及供应商地区; 涵盖活动及排除项 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_funded_retail_sale` | funded_retail_sale | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_completion 对每个符合条件且已关联的销售和原始放款组合键计一次。重复分录、分期还款和不同划款明细均不另计产出。核查截止时点的资格，并核对纳入调整后的保留融资部分及结算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别的一笔线上商户交易及其结账时记录的购货融资请求 |
| starting_condition_role | foreground_start |
| product_classification_scope | 为一笔已确认的零售订单首次提供固定分期消费购货融资，直至商户款项结清及首次核对 |
| recursive_input_rule | 将受托进行的结账授信处理与各结算环节细分为可归属活动或匹配的外购服务输入。放款方、平台及结算处理方共同安排的同一融资只计一项服务。后续购入债权不形成前景融资输入或第二项产出。 |
| upstream_dataset_requirement | 按单位、技术、地域、时间和覆盖范围匹配实际用电、设备制造、托管、网络及其他重要交换流。链接外购服务清单前须取得活动量及边界证据。 |
| disclosure | 声明原始放款方、商户、渠道及受托方角色，观察期间、款项结清及核对日期、截止及调整规则、失败或返工的处理、供应商覆盖、排除项及不确定性。清单为止于首次交付和核对的部分服务清单。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_origination` | checkout_financing | 纳入特定销售的集成式结账活动、必要的放款审核和合同处理、商户确认或请款、原始放款以及融资所关联的商户款项结清与核对。纳入原始放款方及参与这些环节的平台、处理方和商户的增量工作。排除与该融资无关的独立销售及支付处理，以及一般获客和营销。 | `affirm-fy2025-form10k` `affirm-shopify-2025-form8k` `shopify-pillow-cube-2021` `shopify-installment-payouts` |
| `boundary_adjustments` | checkout_financing | 对声明截止时点前影响初次交付且有记录的请款失败、重试、结算更正和退货进行核对。即使曾完成划付，已全额冲销的交易仍不计产出，其实际可归属工作量保留在研究渠道的交易群组中。部分退款后，仅当保留的融资部分及调整双方均可核对，才保留一项合格计数。待定或未解决事项不计产出且须披露。单独的结清还款或提前还款不构成对初始融资销售的冲销。单列已知的截止日后状态变化，交付建模排除后续收款、逾期处理和债权转让。 | `shopify-installment-payouts` `shopify-installment-faq` `affirm-fy2025-form10k` `ghgp-product-standard` |
| `boundary_resources` | checkout_financing | 纳入各方实际可归属的设施、设备、计算和网络活动。筛查其他重要资源与废物，包括存储、设备处置、其他能源或耗材及有据可查的基本流排放。按核实的单位和供应商覆盖逐项记录。财务分录、本金、费用、净划款、返利和退款属于核对证据，不形成实物交换流量。排除消费者普通设备使用、出行和购买商品本身。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. 过程清单结构

将授信审核、签约和授权、商户确认、发放和出资，以及初次结清、调整和核对作为同一服务的不同阶段。清点原始放款方及各受托方和商户所用的可归属资源。选择场所设施和外包基础设施交换流用量前，核对地区、期间和覆盖范围，并检查重要的存储与备份服务。按实际活动和供应商清单筛查废物流和基本流。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| checkout_financing | 发放并核对单笔购买的分期融资 | required | 结账时确认融资，发放购货贷款，在截止时点核对已结清的关联商户划款和适用调整 | foreground_production | 每声明的参考流 |

### 过程：发放并核对单笔购买的分期融资（`checkout_financing`）

#### 输入

##### 产品流

###### 涵盖活动用电（`operating_electricity`）

纳入供应商清单未涵盖且能够归属至本服务的工作用电和自行运营系统的电网用电。按供电技术、地区和实际计量边界区分。

- 选定流：电网供电
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_electricity 取得可归属的实测或计算的电网用电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 笔记本电脑制造份额（`laptop_manufacture`）

在纳入的工作中直接或共同使用笔记本电脑且供应商清单未涵盖制造时计入。其他设备类型分别列入相应交换流。设备运行用电通过其实际电力供应计一次。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按 cp_laptop 得到可归属的仅涵盖制造的清单份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_laptop`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 托管计算实例服务（`hosted_compute`）

实际使用外部托管计算且有按所记录实例类型和托管地区的实例小时建模的匹配清单时使用。按实际分别匹配其他供应商单位和单独计量的组成部分。自行运营的系统按其实际实物交换流计入。

- 选定流：托管虚拟计算实例服务
- 流属性/单位：实例服务时间 / instance-hour
- 数量规则：按 cp_compute 取得可归属的实例服务时间。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_compute`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 网络数据传输服务（`network_service`）

当托管供应以外的服务方数据传输可归属且存在按有记录的数据量建模的匹配清单时使用。明确实测边界和端点，剔除重复计量的传输。供应商清单使用其他参考单位时，单独使用经核实的交换流。

- 选定流：网络数据传输服务
- 流属性/单位：传输数据量 / GB
- 数量规则：按 cp_network 取得可归属的传输数据量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_network`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已放款并核对结算的零售购货融资（`funded_retail_sale`）

要求原始放款方的放款记录与商户已结清划款可关联至同一销售和原始放款组合键。确认融资适用一份固定分期协议，并核查截至截止时点的状态。

- 选定流：已放款并核对结算的线上零售分期融资交易
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completion`
- 来源：`shopify-pillow-cube-2021` `affirm-fy2025-form10k` `shopify-installment-payouts`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `exclusive_service_inventory` | checkout_financing | 按交易和阶段直接归属活动。将分期放款、划款及初始调整与卡结算、零售履约、另售服务和持续贷后管理分开。核对含嵌套电表及供应商覆盖范围的共同记录，确保同一受托活动仅计一次。代收代付、放款本金或平台费用不另形成交换流或联产品。 | `ghgp-product-standard` `itu-ict-lca-2024` `affirm-fy2025-form10k` |
| `shared_service_inventory` | checkout_financing | 对各项共享实物资源，使用能代表同一范围和期间实际资源消耗的实测驱动量，例如分实例类型的机器时间或已涵盖链路的实测网络流量。使用前验证驱动量。将渠道内可归属的失败、撤销及冲销活动保留在适用群组的清单内，分母仅取已完成的合格产出。实物资源的分配不得使用融资金额、商品价值、手续费或分期次数。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | checkout_financing | funded_retail_sale | 受限的商户、放款方和处理方记录 | 化名化关联键、声明的渠道和角色、固定分期计划类别、协议及原始放款状态与日期、已请款的订单版本、已结清划款明细及币种、已核对扣减项、关联冲销或调整、核对和截止时间 | 将协议、放款及商户确认销售与划款明细和已结清入账或清算确认关联。分别核对融资与其他支付部分、总额至净额的差异及批次扣减。匹配截止时点前商户记录和合同记录中的调整。 | Item(s) | 每笔销售、放款、划款和关联调整 | 请求直至确认已结清和首次核对，另声明调整截止时点 | 原始放款方、结账处理方、商户和受托划款方 | 每声明的参考流 | 受限访问的账簿关联、协议版本、结清凭据及核对状态 |
| cp_electricity | checkout_financing | operating_electricity | 电表、作业日志及供应商覆盖记录 | 供电来源、地区、场所或端点、期间、实测电量或按状态实测功率与用时、活动量及共享总量、重叠的供应商边界 | 按场所和阶段匹配测量。核对分表及设施总表，对未被覆盖的共享用电应用有记录的活动份额。 | kWh | 每个计量和活动期间 | 截止时点前所涵盖的活动 | 服务方和商户增量活动场所及自营系统 | 每声明的参考流 | 电表凭据、时间匹配及覆盖核对 |
| cp_laptop | checkout_financing | laptop_manufacture | 资产登记、使用日志和制造清单 | 实际型号、可归属及总使用量、寿命期使用量估算及依据、使用场所和制造覆盖 | 将纳入活动与实际设备匹配，说明寿命期使用量分母的依据。将不重复的份额应用于仅涵盖制造的清单。 | Item(s) | 每项资产及使用期间 | 截止时点前所涵盖的实际设备使用 | 参与方所纳入的场所 | 每声明的参考流 | 设备使用记录、寿命期资料及匹配的制造清单 |
| cp_compute | checkout_financing | hosted_compute | 供应商遥测数据和清单 | 托管地区、实例类型、涵盖的实例小时、匹配活动及总使用量、期间，以及电力、设备、存储或网络的覆盖 | 将纳入阶段相关的工作负载与供应商日志及用量匹配，去除重叠租户记录，并核对链接清单覆盖的组成部分。 | instance-hour | 每项工作负载和供应商统计期间 | 截止时点前所涵盖的用量 | 外部托管系统及地区 | 每声明的参考流 | 单位匹配、供应商边界和实测用量 |
| cp_network | checkout_financing | network_service | 实测数据流量和供应商清单 | 链路和计量端点、地区、期间、涵盖用量及总量、单位换算约定、渠道工作负载和托管覆盖重叠 | 按供应商声明的字节换算方式归属实测 GB。核对同一链路的收发端日志，禁止将两端相加。要求供应商清单覆盖该链路及单位。 | GB | 每个流量与供应商统计期间 | 截止时点前所涵盖的用量 | 托管边界外的参与方链路 | 每声明的参考流 | 链路测量记录、单位约定和覆盖交叉核对 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_output` | funded_retail_sale | 经核实款项已结清，且关联销售和原始放款组合键在截止时点合格时计一项。按记录币种和划款批次核对初始融资部分、其他支付方式、费用及其他划款扣减、更正和冲销。确认部分退货后合同与结算记录均显示同一销售仍有正的融资部分。 | cp_completion | 合格计数，单位 Item(s) | `affirm-fy2025-form10k` `shopify-installment-payouts` `shopify-installment-faq` |
| `attribute_resources` | operating_electricity, laptop_manufacture, hosted_compute, network_service | 将直接归属量与共享份额相加。各组成部分和期间的共享份额等于无重叠的共享量乘以覆盖范围内的驱动量再除以正的总驱动量。制造分配按有记录的笔记本电脑寿命期使用份额。纳入范围内实际失败及返工活动计一次。 | cp_electricity、cp_laptop、cp_compute、cp_network、涵盖及总驱动量 | 各交换流的可归属用量 | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_resources` | 所有清单行 | 单笔合格销售使用其归属量。声明的同质群组保留覆盖各阶段及渠道内失败工作，将各无重叠交换流总量除以合格且去重的销售正计数。渠道级失败和已全额冲销的工作服务于多笔销售时，只在渠道内合格产出间分配一次。 | cp_completion、可归属及共享用量、群组计数 | 每声明的参考流的用量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_join` | funded_retail_sale | 要求可关联的原始协议、放款、请款、关联结算、结清及调整凭据。保留受保护的核验索引，仅发布脱敏关联和状态、渠道及覆盖元数据。单列截止时点例外及已知后续变化。 | cp_completion 及可独立核验的受限证据索引 |
| `quality_inventory` | 所有清单行 | 使活动记录和上游清单匹配渠道、参与角色、地区、单位、时间及覆盖范围。区分经核实未发生、经论证省略和未知的资源数量或活动量。未解决的重要用量、供应商覆盖重叠或未分配的活动均使清单结果不完整。 | 采集记录、供应商清单、覆盖登记和分配证据 |
| `quality_comparison` | checkout_financing | 仅比较渠道、放款、划付、失败和退款处理、共享工作分配、地区、截止时点及上游覆盖相近的服务。声明分期计划和工作流程的组成。金额不得用于替代足迹数据。 | 披露的数据集范围、群组和阶段记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | checkout_financing | 要求一笔可识别的美国消费者线上零售交易，明确原始放款方，并有结账时签订的购货专用固定分期协议。拒绝通用信贷、循环或购买后授信，以及无法拆分的销售或支付组合。 | `unsd-cpc3-sales-finance` `shopify-pillow-cube-2021` `affirm-fy2025-form10k` |
| `validate_completion` | funded_retail_sale | 验收参考行须为 1 Item(s)。要求已核实的原始放款和匹配的已结清商户划款，并解决截至截止时点的放款和结算更正。授信批准、授权、未请款订单、未结清划款、重大状态未知、全额冲销或重复键均不能作为产出。计入一笔部分退款的销售前，确认保留融资部分和相关调整。 | `affirm-fy2025-form10k` `shopify-installment-payouts` `shopify-installment-faq` |
| `validate_inventory` | 所有清单行 | 核实各参与方和供应商的归属依据。拒绝重复计入环节、嵌套电表、重叠的供应商覆盖，以及基于金额的实物数量。要求正确的分子单位、正的群组分母，并披露缺口、分配及纳入的失败工作。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 线上零售单笔购买分期融资初始服务清单 |
| downstream_use | background_dataset |
| allowed_use | 建模范围、截止时点和上游覆盖可比的美国线上零售分期放款及匹配的商户划款服务 |
| excluded_use | 贷款全周期管理、组合或投融资排放、所购商品、独立支付清算、卡信贷、盈利能力、授信审核和消费者选择评估 |
| required_metadata | 参考流限定信息、渠道、日期、原始放款方、参与方角色、结清及调整截止时点、结果构成、不确定性及实物供应商范围 |
| required_quality_disclosure | 缺失的实物或覆盖证据、失败及冲销交易处理方式、共享分配及比较限制和截止后重大变化 |
| update_trigger | 结账和放款渠道、初始结算和调整责任或时间、共享实物基础设施或供应商覆盖变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-sales-finance | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 382–383 页，子类 71133、71134 和 71139。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383 | 销售融资的分类依据及相邻信贷类别。 |
| shopify-pillow-cube-2021 | literature | Shopify，Pillow Cube 案例，2021 年 5 月 24 日，关于销售、预先向商户划付和集成式结账的段落。 https://www.shopify.com/blog/shop-pay-installments-pillow-cube | 指定商户实际使用 Affirm 支持的结账渠道，载有分期销售及商户预先收款方式。未公开单笔结算证据或环境量值。 |
| affirm-shopify-2025-form8k | literature | Affirm Holdings，2025 年 2 月 14 日 Form 8-K，第 1.01 项和附件 99.1。 https://www.sec.gov/Archives/edgar/data/1820953/000182095325000017/afrm-20250214.htm | 识别参与公司和面向商户的分期项目。附件报告了该项目在美国的既往使用。 |
| affirm-fy2025-form10k | literature | Affirm Holdings，2025 财年 Form 10-K，第 7 项第 62–63 页和附注 3 第 102–103 页。 https://www.sec.gov/Archives/edgar/data/1820953/000182095325000080/afrm-20250630.htm | 合作方出资放款、自行放款、后续债权购买、商户确认交易的费用和独立的卡网络活动。每笔交易的实际角色与条款须经核实。 |
| cfpb-pay-in-four-2025 | literature | 美国消费者金融保护局，《消费者使用先买后付及其他无担保债务》，2025 年 1 月，第 8–9 页及表 1，第 17–18 页关于商户合作及其他信贷的内容。 https://files.consumerfinance.gov/f/documents/cfpb_BNPL_Report_2025_01.pdf | 包含 Affirm 在内的六家机构在美国实际发生的四期付款申请和放款。不提供单笔订单的渠道或原始放款方身份。 |
| shopify-installment-payouts | handbook | Shopify 帮助中心，《接收使用 Shop Pay Installments 的订单付款》，关于划款、划款交易明细和退款的段落。 https://help.shopify.com/en/manual/payments/shop-pay-installments/getting-paid | 说明请款、商户划款、批次记录及退款核对。现行说明仅用于识别相关记录种类，历史条款与时序须通过实际记录核实。 |
| shopify-installment-faq | handbook | Shopify 帮助中心，Shop Pay Installments 常见问题，收款和退货段落。 https://help.shopify.com/en/manual/payments/shop-pay-installments/faq | 对商户结算和退货可能影响相关融资的说明。使用研究交易有证据支持的实际调整方式。 |
| ghgp-product-standard | standard | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算及报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 边界、原始数据，以及通过细分和实测实物关系进行分配。未给出销售融资专用环境因子。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410（2024 年 11 月），第一部分第 7 节及附录 E。 https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 设备和设施运行、信息通信技术服务清单及分配。未给出服务方专用量值或因子。 |
