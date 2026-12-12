---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-other-products
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 天然未加工粉晶标本的定价线上零售中介服务

## 1. 范围与适用性

本 PCR 适用于独立专业卖家向终端消费者销售散件、未加工、未镶嵌的天然粉晶标本时，平台为单个订单行提供的一次有偿定价零售中介服务。平台促成订单，买卖合同由卖家和买家订立。计入参考产出须有证据证明平台实际提供服务并取得适用报酬、货款已结清，且买家已接收并保留最终约定的数量。计入可归属于该服务的实际平台资源。

在 eBay 英国站商品 253090752563 上，Craftmoor Limited 以固定价格销售其描述为天然、未抛光的粉晶标本。商品页面标明该卖家是注册企业，企业编号与英国公司登记记录一致。在仅限该商品的评价中，一位经核验的买家报告订购两件，先收到一件，卖家补寄后收到第二件。同一商品上单独显示的自动送达标记是另一项履约活动证据。经核验的报告支持卖家补足短缺及买家收货，最终保留状态的截止点、确切的货款和平台收费记录以及平台是否参与了补救均须独立取证。平台公开的商业条款及发行人原始文件证明存在有偿平台服务，并说明该服务与商品买卖的关系。应取得所研究订单当时适用的条款并与交易记录核对。

CPC 3.0 子类 85529 涵盖其他产品的零售中介服务。适用商品限于第 163 组子类 16310 的未加工半宝石类别，子类 62399 的其他产品互联网零售明确涵盖第 163 组。本 PCR 仅适用于该类别中面向终端消费者零售的散件、未加工天然粉晶标本。排除加工首饰、制造完成的陈列用品、五金、企业批量采购、仅拍卖服务以及平台作为商品销售主体的交易。实物商品、商家包装及发货、承运服务、独立支付处理及其他服务与平台中介清单分别核算。

## 2. 产品类别标识

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-other-products |
| classification_refs | CPC 3.0 85529 其他产品的零售中介服务，适用范围较窄 |
| covered_products | 一个已保留并结清的散件未加工天然粉晶标本零售订单行的有偿定价平台中介服务 |
| excluded_products | 加工或镶嵌商品、制造陈列用品、五金、批发、仅拍卖或仅发布商品信息的服务、平台自营商品销售，以及独立提供的履约和金融服务 |
| representative_product | 一个独立的有偿平台中介订单行，最终约定、实际保留和已结清的数量均有凭证 |
| production_route | 记录平台与商品交易的各方角色，提供定价零售撮合，核对货款结清及保留数量，记录有证据的更正 |
| market_state | 平台已提供服务，商业及收货验收记录已匹配并结案 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 为一行符合条件的散件粉晶标本零售订单提供并核对独立有偿定价平台中介服务 |
| How much | 一个独立、符合条件、已结清且商品已保留的订单行，同一行内标本件数不影响订单行数量 |
| How well | 核对平台角色及实际有偿服务、同一订单行的最终约定合格件数、货款和验收后保留的商品 |
| How long or cycle | 从可归属的平台商品目录工作和订单撮合至保留数量核对完成，包括在声明截止点前平台实际完成的更正 |
| reference_flow_link | `retained_marketplace_line` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已保留且结清的散件未加工粉晶标本零售中介订单行 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识化的订单行编号和市场; 合格的未加工标本类别; 专业卖家、终端消费者及无商品经济所有权的平台角色; 定价订单撮合证据; 实际报酬及付款方角色; 最终约定、净保留和已结清件数; 声明截止时的更正及验收状态; 资源供应方边界及重大缺口 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_line` | retained_marketplace_line | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个合格且完成核对的订单行计为一。同行的多件标本、多次包裹、替换件、商品信息更正及重复财务记录均不增加产出。 |
| `measure_specimen_quantities` | retained_marketplace_line | 物品数量 | Item(s) | 原订、最终约定、净保留及结清的标本件数与服务参考数量分别记录。核实均为非负整数，最终约定、净保留与结清件数须一致且大于零。 |
| `measure_power` | marketplace_electricity, reconciliation_electricity | 能量 | kWh | 计量用电量，或将实测运行功率乘以相匹配的记录时长。物理资源、时段及供应方范围须与可归属的作业一致。 |
| `measure_hosting` | hosted_compute | 服务时间 | h | 使用与服务类别、时段和供应方范围一致的实际可归属托管计算小时。托管小时与有偿订单行或标本件数分开记录。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 散件未加工天然粉晶订单行有证据符合定价零售中介的适用范围，包括专业卖家、终端消费者及独立取得报酬的平台 |
| starting_condition_role | foreground_start |
| product_classification_scope | 可归属的平台商品目录和订单处理、验收及商业核对，以及平台实际执行的更正工作 |
| recursive_input_rule | 每个采购组成部分按可验证边界关联一次。完整的平台服务不得替代边界明确的采购输入。 |
| upstream_dataset_requirement | 使电力或采购服务的可归属场所或供应方、时段、物理单位与资源覆盖一致，并核对已由供应方涵盖的负荷。 |
| disclosure | 披露去标识化的服务路径、约定及最终订单行状态、报酬依据、实际供应方范围、分配、截止点和重大缺口。仅发布环境核算所需的信息。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | provide_mediation | 计入平台作为非商品所有权方为散件未加工粉晶终端消费订单执行的可归属定价撮合。作为零售主体的销售、企业采购、广告及仅拍卖服务单列。 | `unsd-cpc3-85529` `unsd-cpc3-intermediation` `ebay-item-253090752563` `ebay-uk-user-agreement` |
| `boundary_catalog` | provide_mediation | 计入平台开展的合格商品目录工作、订单撮合及实际采购的相关服务。商家准备商品发布内容及独立卖家或买家自有操作单列。 | `ebay-item-253090752563` `ebay-2025-10k` `ghgp-product-standard` |
| `boundary_reconciliation` | reconcile_line | 计入可归属的平台订单行核对，以及有证据由平台办理的更正、短缺或异常事项。独立商家记录及收货记录可证明实物履约。商家包装、供应替换件、承运运输及独立资金清算均在平台清单边界之外。 | `ebay-item-253090752563` `ebay-uk-user-agreement` `ghgp-product-standard` |
| `boundary_financial` | reconcile_line | 按当时适用条款使用匹配的货款和平台付款证据验证结清与报酬。按实际合同范围划分其他功能。金额、税费和收费不得用于量化物理交换或充当物理分配依据。 | `ebay-uk-business-fees` `ebay-2025-10k` `ghgp-product-standard` |

## 6. 过程清单结构

对其他重大的平台交换，分别记录实际托管、存储、数据传输、资产使用、办公设施用能或废物处理，以及匹配的物理基准和采集记录。计入直接交换前核对供应方已经涵盖的资源。平台清单不包括卖家库存、标本实物、包装或运输。服务范围、付款及结算的记录仅用作证据，计入其处理过程时须有可归属的资源凭证。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_mediation | 提供定价平台中介服务 | required | 从可归属的商品目录工作至有记录的合格平台订单撮合 | 为独立卖家与终端消费者促成零售购买 | 每 retained_marketplace_line |
| reconcile_line | 核对已付款并保留的订单行 | required | 包括实际平台核对，直至订单行最终状态有据可查 | 核实履约与结清并计量独立的结案订单行 | retained_marketplace_line |

### 过程：提供定价平台中介服务（`provide_mediation`）

#### 输入

##### 产品流

###### 平台运营用电（`marketplace_electricity`）

计入平台自营资源用于目录处理及定价撮合的可归属计量或实测用电。核对共用负荷与采购计算服务。

- 选定流：输送至平台运营场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_marketplace_power 的可归属计量电量，或实测功率乘以匹配的记录时长。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_marketplace_power`
- 来源：`ghgp-product-standard`

###### 单独供应的平台计算服务（`hosted_compute`）

在记录可证明存在实际可归属的采购虚拟计算服务，且有相同服务类别清单时，将该服务计入。核对其已包含的用电、设备及其他供应方资源。

- 选定流：平台运营采购的虚拟计算服务
- 流属性/单位：服务时间 / h
- 数量规则：使用 cp_hosted_compute 中在相匹配的供应方类别和服务范围内实际可归属的实例小时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hosted_compute`
- 来源：`ghgp-product-standard`

### 过程：核对已付款并保留的订单行（`reconcile_line`）

#### 输入

##### 产品流

###### 平台结案用电（`reconciliation_electricity`）

计入平台执行订单行结案和已核实数字更正工作所用、可单独归属的电力。平台边界外的商家沟通或活动不计入。核对与前段平台作业重合的设备、表计及供应方覆盖范围。

- 选定流：输送至平台核对场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：使用 cp_closeout_power 中以凭证支持的平台作业所对应的可归属计量电量，或使用实测功率与匹配的记录时长。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_closeout_power`
- 来源：`ebay-item-253090752563` `ghgp-product-standard`

#### 输出

##### 产品流

###### 保留且结清的平台订单行（`retained_marketplace_line`）

核对实际有偿平台中介及最终约定、净保留、已结清的标本件数一致之后，方可记录一个合格订单行。保留截止时该行有记录的最新最终状态。

- 选定流：已保留且结清的散件未加工粉晶标本零售中介订单行
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_line`
- 来源：`unsd-cpc3-intermediation` `ebay-item-253090752563` `ebay-uk-business-fees`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_exclusive` | 平台直接及采购资源 | 按供应方及实际服务细分。独占资源直接归属，每项采购组成或供应方负荷仅核算一次。促销、商家履约及其他服务单列。 | `ebay-2025-10k` `ghgp-product-standard` |
| `allocate_shared` | 共用的目录、计算和核对作业 | 对不可细分的实测资源总量，使用有记录的因果分配因子，例如同类作业中相匹配的计算用量。对所有实际用途确定正值分母，核对已分配量及剩余总量。价格或收费份额不得用于计算物理量。 | `ghgp-product-standard` |
| `allocate_corrections` | 短缺、取消及已结案订单组 | 将平台实际更正归于原订单行，仅计入有记录的平台工作。在已结案订单组中保留适用范围内未成功或取消订单行的实际工作并记录零产出。分别供应的实物替换、退货或发货在平台边界之外。 | `ebay-item-253090752563` `ebay-2025-10k` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

保留原订件数，记录影响最终件数的获准数量变更、部分交付、替换、取消或退货。对于正式核对后数量减少的订单，买家保留并支付获确认的修订件数且货款已结清时，该行可以计入。存在缺件或件数无法匹配时，该行状态未解决。仅价格更正可以不改变最终实物件数。经核实完整取消或完全撤销的订单行计零。净保留件数应对替换件去重，实际平台工作在适用时仍计入清单。

为获得有代表性的归一化结果，声明并结清由可比合格订单构成的订单组，披露标本件数或平台支持的重大差异。未解决的订单行不计入合格产出，在其状态查清前不进行代表性归一化。使用适用记录核实实际平台报酬及货款结清。单独的平台汇总数据、自动状态或评价均不足以证实一个已结清并保留的订单行。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_marketplace_power | provide_mediation | marketplace_electricity | 电表及工作量凭证 | 资源范围、计量电量或实测功率及匹配时长、工作量及重合的供应方范围 | 将记录的用电与可归属的目录及订单作业核对并记录共用资源的归属依据 | kWh | 每个相关资源时段 | 实际可归属的平台作业 | 平台用电供应区域 | 每参考流 | 电表或实测负荷记录及匹配的工作量凭证 |
| cp_hosted_compute | provide_mediation | hosted_compute | 供应方资源及覆盖记录 | 供应方范围、服务类别、实际可归属计算时数、覆盖范围及重合部分 | 按所记录的供应方范围和同一物理基准匹配供应方活动与上游清单 | h | 每个适用供应时段 | 实际采购计算服务时段 | 供应方区域及资源边界 | 每参考流 | 活动凭证及与之匹配的供应方清单 |
| cp_closeout_power | reconcile_line | reconciliation_electricity | 平台电表及订单处理凭证 | 去标识化的个案或订单组编号、计量电量或实测功率及时间、有凭证的平台结案或更正及重复部分 | 归属有凭证的平台资源作业，核对共用负荷、前序阶段及供应方电力 | kWh | 每个适用的结案时段 | 至声明截止点实际发生的作业 | 平台用电供应区域 | 每参考流 | 电表或匹配的实测负荷以及平台作业记录 |
| cp_line | reconcile_line | retained_marketplace_line | 匹配的平台、商品及报酬记录 | 去标识化订单行编号、商品及参与方角色、交易当时适用的有偿条款及付款方、订单及更改、验收和保留结清件数、结案及截止点 | 按同一合格订单行核对平台实际履行、验收件数、货款结清及报酬。按行去重并记录有证据的变更。 | Item(s) | 每次结案或有证据的更正 | 从开始服务至核对完成的截止点 | 合格零售市场与供应方指定范围 | 每参考流 | 匹配的订单行和供应方记录、当时适用的付款覆盖凭证、收货保留及更正证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_line_count` | retained_marketplace_line | 比较同一订单行在声明截止点的最终约定件数 Qf、净保留件数 Qr 和已结清件数 Qc。当 Qf = Qr = Qc > 0 且有平台报酬和撮合凭证时，计 1 Item(s)。未解决个案与已确认零产出分开记录。 | cp_line 及匹配标本件数、报酬和供应方记录 | 合格且去重的已结案平台订单行数量 | `ebay-item-253090752563` `ebay-uk-business-fees` `ebay-2025-10k` |
| `calculate_power` | marketplace_electricity, reconciliation_electricity | 加总可归属的计量 kWh，或计算实测 kW 乘以匹配的记录时长。按有证据的因果分配比例归属已去重的共用电力。 | cp_marketplace_power、cp_closeout_power 和物理分配凭证 | 按交换和供应划分的可归属 kWh | `ghgp-product-standard` |
| `normalize_inventory` | 全部清单行 | 对同一个案或已结案订单组，将每一类已核对物理交换总量除以对应的正值去重保留且结清订单行数，仅归一化一次。分别核对不同供应范围。 | 核实的物理量及 cp_line 合格订单行数 | 每个声明参考流的环境清单 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_item_role` | provide_mediation | 核实天然未加工标本、专业卖家零售给终端消费者的路径、定价平台实际执行的行为及无商品所有权的独立供应方取得实际报酬。 | 同一订单行的范围及供应记录和当时适用条款 |
| `quality_line_status` | retained_marketplace_line | 将收货、保留、货款结清与最终约定数量匹配。一致处理同一行的部分收货、更正、价格变更及重复记录。公开清单不含各方私人信息及金额。 | cp_line 以及收货方、商家和平台的经核实版本记录 |
| `quality_resources` | 全部清单行 | 核实物理单位、数据时段和供应方重合范围。分别记录有证据未发生的资源消耗与未解决用量，并区分平台实际工作及其他参与方实施的更正。 | 场所、供应方及已确认的平台作业记录与分配依据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | provide_mediation | 要求散件未加工天然粉晶定价零售中介、独立的专业卖家及消费者角色、平台无商品经济所有权及可归属有偿服务。 | `unsd-cpc3-85529` `unsd-cpc3-intermediation` `ebay-item-253090752563` `craftmoor-register` |
| `validate_line` | retained_marketplace_line | 仅对去重且已核实最终保留并结清的订单行计 1 Item(s)，核实正值标本件数匹配、报酬及订单行最终状态。汇总数据和未经证实的结案不足以证明资格。 | `ebay-item-253090752563` `ebay-uk-business-fees` `ebay-2025-10k` |
| `validate_inventory` | 全部清单行 | 核实计量基准、实际平台及供应方覆盖、物理分配和正值合格订单行分母。标出无依据的市场代理量、重复资源以及重大未知量。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 一行散件未加工粉晶定价零售已保留且结清的中介服务环境清单 |
| downstream_use | background_dataset |
| allowed_use | 对商品条件、订单范围、履约状态和供应方边界可比的有偿零售中介服务进行环境核算 |
| excluded_use | 标本实物生产或使用、来源或功效主张、批发、金融评估、平台自营销售、拍卖及商家履约足迹 |
| required_metadata | 去标识化参考流限定信息、商业服务范围、最终件数核对、平台资源覆盖及供应方重合范围 |
| required_quality_disclosure | 重大数量及身份缺口、共用资源分配依据、已结案订单组或单一案例、更正及供应覆盖说明 |
| update_trigger | 市场路径、商品资格、保留或结清证据、平台实际工作范围或资源归属出现变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85529 | `official_guidance` | 联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，第 61、342、451 页，子类 16310、62399 和 85529。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | 未加工半宝石类别、对应的互联网零售商品以及其他产品零售中介 |
| unsd-cpc3-intermediation | `official_guidance` | 联合国统计司《CPC 3.0 导言》，第 33、96 段，PDF 第 19 和 40 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf#page=40 | 有偿撮合和经济所有权边界 |
| ebay-item-253090752563 | `literature` | eBay 英国站商品 253090752563，购买选项、商品详情、卖家企业信息及评价中的仅限该商品标签，已核验买家报告商家更正及另列自动标记，访问于 2026 年 12 月 3 日。https://www.ebay.co.uk/itm/253090752563 | 商品发布、专业卖家及经商家更正后的实际收货件数 |
| craftmoor-register | `dataset` | 英国公司注册处，Craftmoor Limited，企业编号 10160805，企业概览及业务性质。https://find-and-update.company-information.service.gov.uk/company/10160805 | 注册卖家及其互联网零售业务角色 |
| ebay-uk-user-agreement | `literature` | eBay 英国用户协议，第 2 节 About eBay，访问于 2026 年 12 月 3 日。https://www.ebay.co.uk/help/policies/member-behaviour-policies/user-agreement?id=4259 | 当前平台服务及独立买卖合同的边界 |
| ebay-uk-business-fees | `literature` | eBay 英国企业卖家费用说明，商品发布及交易收费章节，访问于 2026 年 12 月 3 日。https://www.ebay.co.uk/help/selling/selling-fees/store-fees?id=4809 | 当前卖家收费类型，及商品发布与交易收费的区分 |
| ebay-2025-10k | `literature` | eBay Inc. 2025 年度 Form 10-K，第一部分第 1 项 Business、第二部分第 7 项 Net Revenues。https://www.sec.gov/Archives/edgar/data/1065088/000106508826000027/ebay-20251231.htm | 实际有偿平台业务及与广告的区分，已付款交易汇总金额不核对个案退货或取消 |
| ghgp-product-standard | `standard` | WRI 和 WBCSD《产品生命周期核算和报告标准》，2011 年，第 7–9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理边界、证据、分配及报告 |
