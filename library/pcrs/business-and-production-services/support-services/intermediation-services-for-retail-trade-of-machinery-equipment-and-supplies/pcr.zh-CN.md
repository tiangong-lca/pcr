---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-machinery-equipment-and-supplies
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 二手乘用车线上零售中介服务

## 1. 范围与适用性

本规则适用于一次已完成的境内定价零售撮合，由独立专业经销商向消费者出售一辆普通二手乘用车。平台为促成订单收取费用，或依有记录的有偿平台安排提供该服务。经销商为卖方，平台不取得车辆的经济所有权。合格案例的经销商和消费者须位于同一国家。将平台操作与已签署的经销商对消费者销售、买方确认接收及归属于该交易的有偿中介安排相联系。通过交付及接收证据核实车辆已转交买方，例如送达和登记记录。产出单位为中介服务。

密苏里州最高法院记载了 2011 年一笔交易，消费者通过 eBay 的定价订购功能发起乘用车购买。以 Texas Direct Auto 名义经营的 Left Gate Property Holding, Inc. 是独立经销商。判决所述车辆历史支持将其视为二手乘用车。Vroom 另行向法院提交的声明记载，其于 2015 年收购 Texas Direct Auto 时，该经销商品牌已在 eBay 经营二手车销售。2011 年交易的法院记录描述了独立签署的零售合同、车辆接收及随后登记。法院裁定的是管辖权。记录可以证实历史上发生了撮合及交付。该笔交易的平台报酬及之后的实体处理结果仍需核实。eBay 2011 年 Form 10-K 及其 2010 年汽车业务卖方公告证实当时存在有偿汽车交易平台，并区分刊登收费和成功刊登收费。该笔交易适用的具体费项、付款人、收费触发条件和结算须另行取证。另一起联邦法院裁定涉及有偿刊登而销售未完成的争议，说明需要独立的交接证据。

CPC 3.0 子类 85528 涵盖机械、设备和用品零售的中介服务。622 组涵盖同类新品或二手商品的专门零售服务，62281 覆盖 491 组车辆商品族，包括 4911 类的普通乘用车。这些说明用于识别零售商品类别。依据非金融中介服务定义，平台角色与经销商作为卖方的零售供应分别分类。本规则范围较窄，排除批发中介、平台作为卖方的自营销售，以及没有形成已完成撮合的独立广告或刊登。独立承运、融资、支付服务、检验、修理、车辆制造、使用及报废均在声明的中介边界之外。

## 2. 产品类别标识

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-machinery-equipment-and-supplies |
| classification_refs | CPC 3.0 85528 机械、设备和用品零售中介服务，适用范围较窄 |
| covered_products | 独立专业经销商向消费者完成一辆二手乘用车的境内零售所对应的有偿定价线上撮合 |
| excluded_products | 自营零售、批发、独立广告或刊登、融资、独立支付与交付、检验、修理及车辆生命周期 |
| representative_product | 有订单、销售及接收记录的一次已完成并核对的有偿经销商对消费者零售撮合 |
| production_route | 启动符合条件的平台委托、促成零售订单、核对独立销售及接收、在声明取证截止点结清更正 |
| market_state | 实际完成的中介服务，具有买方接收证据和经核对的有偿平台安排 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成并核对一次独立供应的有偿线上定价二手乘用车零售撮合 |
| How much | 专业经销商向境内消费者转交一辆车所对应的一次已完成且去重的中介服务 |
| How well | 将符合条件的平台委托及操作与正式销售及买方接收相联系，核实付款方角色和报酬依据，并核对已记录的更正 |
| How long or cycle | 自符合条件的中介委托开始，直至核实销售和接收，并在声明的取证截止点完成可归属的核对 |
| reference_flow_link | `completed_mediation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的有偿二手乘用车零售撮合服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识化案例标识及境内市场; 独立专业经销商、消费者及平台的角色; 普通二手乘用车类别; 平台定价订购操作; 实际报酬依据与支付方角色; 独立零售合同与买方接收凭据; 截至声明取证截止点的完成及更正状态; 直接及上游供应边界与重大清单缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_completed_case` | completed_mediation | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每笔独立的合格平台撮合销售及接收只计一次。仅有刊登、下单点击、订阅、发票或车辆运输时，不增加产出。 |
| `measure_electricity` | platform_electricity, closeout_electricity | 能量 | kWh | 使用可归属的表计电量或实测负荷乘匹配的记录运行小时数。汇总或归属共用电量前核对时段、提供方及资源范围。 |
| `measure_hosted_service` | hosted_compute | 服务时长 | h | 只在供应方清单采用相同服务单位和资源范围时，使用实际可归属的计算实例时长。外购服务小时与环境分配和产出计数分别记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有记录的平台委托，平台不取得经济所有权，并按照适用的有偿条款促成符合条件的境内定价二手乘用车销售 |
| starting_condition_role | foreground_start |
| product_classification_scope | 归属于撮合的平台订购及交易工作，以及经销商销售、接收和报酬证据的核对 |
| recursive_input_rule | 每个边界明确的供应服务组成部分只关联一次。区分平台自有工作量与外购运营，再关联兼容上游清单。外购组成服务适用其自身清单。 |
| upstream_dataset_requirement | 将直接供电及外购资源清单与实际地理范围、服务单位、期间和分配范围匹配。核对供应方包含的用电、资产及支持活动。 |
| disclosure | 在授权记录中保留角色及报酬证据。披露去标识化的业务路径、单案或案例组边界、验收产出计数、相关更正、清单地理范围和分配及重大缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | facilitate_order | 纳入符合条件的经销商对消费者直接销售中的平台工作。核实平台未取得车辆所有权，且独立经销商为卖方。区分批发、平台自营销售和独立广告。 | `unsd-cpc3-intermediation` `unsd-cpc3-85528` `mo-sc93984` |
| `boundary_order` | facilitate_order | 纳入中介委托范围内可归属的数字刊登工作、定价订单撮合以及兼容的外购托管。独立供应的刊登、广告展示及声明范围以外的平台通用活动应单列。 | `ebay-10k-2011` `ebay-motors-2010` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_mediation | 纳入平台可归属的实际销售、买方接收、报酬依据及截止点前有记录更正的核对。根据经销商和交接记录核实完成状态。经销商的车辆清单、承运、贷款或支付服务以及车辆使用处于平台供应边界之外。 | `mo-sc93984` `ebay-10k-2011` `ghgp-product-standard` |
| `boundary_data` | 全过程 | 利用经授权的原始记录证明服务。只发布去标识化的计数、归属和证据范围。公开清单不纳入买方标识、具体车辆细节及财务数值。 | `mo-sc93984` `ghgp-product-standard` |

## 6. 过程清单结构

若贡献重大，按不同的兼容交换记录有独立证据的其他托管或存储、数据传输、提供方设备制造和维护、工作场所公用资源、耗材及废物处理。归属适当的物理份额，保留生命周期和供应边界。使用提供方侧的资源记录。经销商、消费者及车辆各自独立的活动归入相应清单。价格、车辆销售金额、平台费用和贷款金额不用于确定实物交换量。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| facilitate_order | 提供定价平台撮合 | required | 存在有记录的有偿平台委托以及从启动到订单撮合可归属的合格工作 | 在不取得车辆经济所有权的条件下促成经销商对消费者的合格订单 | 每 completed_mediation |
| reconcile_mediation | 核对交易完成状态及处理结果 | required | 核实独立销售及接收，并核对直至声明截止点的证据 | 核实并计量已完成撮合，纳入有证据的更正 | completed_mediation |

### 过程：提供定价平台撮合（`facilitate_order`）

#### 输入

##### 产品流

###### 平台运营用电（`platform_electricity`）

纳入平台运营设备和场所为声明工作所用的可归属电量。增加交换之前核对共用电力及外购托管的边界。

- 选定流：平台运营场址接收的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_platform_power 记录可归属的表计用电或实测功率乘匹配的记录小时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_platform_power`
- 来源：`ghgp-product-standard`

###### 外购虚拟计算（`hosted_compute`）

纳入具有实际记录、与平台撮合工作相关的外购虚拟计算实例时长。关联匹配的供应方清单，并对供应边界外的重大服务单独核算。

- 选定流：外购虚拟计算服务
- 流属性/单位：服务时长 / h
- 数量规则：按 cp_hosted_compute 计量与关联清单同一容量和服务基准下可归属的供应方实例小时数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hosted_compute`
- 来源：`ghgp-product-standard`

### 过程：核对交易完成状态及处理结果（`reconcile_mediation`）

#### 输入

##### 产品流

###### 结项用电（`closeout_electricity`）

计入用于核实完成、报酬凭据及更正且可独立归属的平台用电。与已归属于平台撮合工作的电量核对。

- 选定流：平台核对场址接收的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_closeout_power 记录可归属的表计用电或实测功率乘匹配的记录小时数。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_closeout_power`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已完成的有偿中介服务（`completed_mediation`）

实际角色和报酬有证据、独立零售销售及接收已经核对，且取证截止点的最终状态符合条件时，计入独立供应的撮合。保留同一案例最近核实的处理状态。

- 选定流：已完成的有偿二手乘用车零售撮合服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completion`
- 来源：`unsd-cpc3-intermediation` `mo-sc93984` `ebay-10k-2011`

## 7. 分配与联产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | 提供方及上游供应 | 按供应方、平台范围和实际工作细分。直接归属专用资源并核对供应方已涵盖的资源。独立广告、自营销售、承运及相关服务分别建模。 | `unsd-cpc3-intermediation` `mo-sc93984` `ebay-10k-2011` `ghgp-product-standard` |
| `allocate_shared` | 共用计算、电力及支持 | 按有记录的因果物理驱动量分配实测共用资源，如相匹配的计算实例使用量或可归属且可比的资源使用时长。使用实测资源全部用途的驱动量正总值，核对已归属和未归属部分，并披露重大共有资源的不确定性。销售金额及收费不作为物理分配因子。 | `ghgp-product-standard` |
| `allocate_cohort` | 已结项的合格案例组及更正 | 将同一范围内案例组中未完成或已撤销尝试的可归属工作纳入清单，其产出计零。将各次更正或重新刊登归至可核实的原始尝试，在同一案例组中只计一次。独立供应的退回物流和修理单列，核实不适用的案例置于组范围之外。 | `ebay-10k-2011` `usndca-doc70-2014` `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

在委托时界定符合条件的业务路径。使用截至所声明取证截止点有记录的最新处理状态。已取消或有证据表明原本符合条件的交付已被撤销的案例，在该核对后的案例组内合格产出计零。仅有投诉、费用更正或争议无法证实交易被撤销。仍在进行或无法核实的案例维持待定。声明案例组时，将符合条件的全部发起案例核对至已完成、确认未完成或待定状态。使用完整的已结项案例组作代表性归一化，披露业务路径及供应范围的重大差异。费用证据应保密。若无单笔成功收费，只有实际条款及其适用范围有证据，才能用可归属的有偿合同证明撮合范围。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_platform_power | facilitate_order | platform_electricity | 平台表计及工作量记录 | 表计及工作量索引、实测用电或实测负荷及相匹配的时长、提供方及供应方边界、共用负荷 | 将平台运营与实际符合条件的工作核对，各项专用及共用电量只归属一次 | kWh | 各资源报告期 | 实际可归属的平台运营期间 | 平台供电区域 | 每声明的参考流 | 表计或实测负荷记录，以及有记录的工作量或其他物理驱动量 |
| cp_hosted_compute | facilitate_order | hosted_compute | 供应方工作量及资源边界记录 | 供应方和工作量标识、同类别可归属的运行实例小时数、资源覆盖、分配及重叠 | 根据实际服务类别的供应方数据核对用量，仅汇总单位及资源覆盖匹配的数据 | h | 各相关供应期 | 案例或案例组所含实际托管期间 | 供应方区域及服务范围 | 每声明的参考流 | 实际使用记录及采用同一基准的上游关联清单 |
| cp_closeout_power | reconcile_mediation | closeout_electricity | 结项工作及表计记录 | 去标识化的案例或组标识、电量或实测负荷及时长、结项工作范围及重叠 | 归属有证据的结项用电，和平台运营及供应方资源边界交叉核对 | kWh | 各相关结项报告期 | 直至声明取证截止点的实际结项工作 | 平台供电区域 | 每声明的参考流 | 表计或实测负荷及归属记录 |
| cp_completion | reconcile_mediation | completed_mediation | 相互关联的平台、经销商、交接及报酬记录 | 去标识化案例标识、合格角色和二手车类别证据、订购操作证据、独立销售及交接、付款方角色与适用收费或有偿协议、更正状态和取证截止点 | 将可独立追溯的平台操作、独立销售及买方接收与有偿安排和最近合格状态核对。对操作和更正去重。 | Item(s) | 每次结项或有证据的更正 | 从委托至声明的核对截止点 | 境内市场及相关提供方角色 | 每声明的参考流 | 相匹配的委托、经销商、交接及有偿服务记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_completed_mediation` | completed_mediation | 每个取证截止点前独立且符合条件的已完成案例计 1。已知未完成及确认撤销的产出计零。未决案例保持未知，在原始案例组内核对之后有证据的变更。 | cp_completion 及有偿范围、订购、销售及买方接收证据 | 符合条件的不同已完成产出数，单位 Item(s) | `mo-sc93984` `ebay-10k-2011` `usndca-doc70-2014` |
| `calculate_electricity` | platform_electricity, closeout_electricity | 汇总相容且不重叠的可归属表计电量，或以实测 kW 乘匹配的记录时长。将无重复的共用用电量乘有证据的因果驱动量份额。 | cp_platform_power、cp_closeout_power 及物理分配记录 | 各交换及供电来源可归属的 kWh | `ghgp-product-standard` |
| `normalize_inventory` | 所有清单行 | 按各不同流及供应范围汇总有证据的数量。各项总量除以同一案例或已结项案例组中不同已完成撮合的正计数，只归一化一次。 | 已核实的实物清单总量、分配记录及 cp_completion | 每声明的参考流的各交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_transaction` | completed_mediation | 核实平台和经销商的独立角色、适用性，以及订单、合同、接收和处理结果关联到同一案例。仅有销售刊登或平台闭单标记不足以证实完成。 | cp_completion 及经独立匹配的平台、经销商和交接记录 |
| `quality_remuneration` | completed_mediation | 记录实际适用费用或有偿协议及有证据的付款方角色。核对费用减免和抵扣，需要时核实适用合同仍涵盖该业务。 | 适用期间的费用、发票或有偿协议及案例归属 |
| `quality_inventory` | 所有清单行 | 核实计量时段、地理范围、物理基准和供应重叠。区分实测值、允许的估计、已确认未发生及未决数量。披露清单的重大缺口。 | 实物记录、兼容供应清单及分配核对 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | facilitate_order | 要求普通二手乘用车境内定价零售撮合，独立专业经销商向消费者销售。核实平台独立有偿供应、平台参与订购以及经销商作为卖方的身份。 | `unsd-cpc3-85528` `unsd-cpc3-intermediation` `mo-sc93984` `ebay-motors-2010` |
| `validate_completed_count` | completed_mediation | 每次符合条件且已核对的撮合要求 1 Item(s)，关联实际签署销售合同、最终交接、报酬依据和更正状态。未决案例不得计入。披露未结项的合格尝试，并使用核对后的正分母。 | `mo-sc93984` `ebay-10k-2011` `usndca-doc70-2014` |
| `validate_inventory` | 所有清单行 | 核实独立资源覆盖、兼容单位以及共用资源的物理分配驱动量记录。标记供应方负荷重复、财务值替代实物量和未解决的重大数量。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一次已完成的有偿定价二手乘用车零售撮合的环境清单 |
| downstream_use | background_dataset |
| allowed_use | 对具有匹配平台路径、结项证据、供应条件及地理范围的可比第三方经销商对消费者乘用车撮合建模 |
| excluded_use | 车辆或经销商生命周期、批发或自营销售、独立刊登、融资、运输、车况主张及消费者标识归属 |
| required_metadata | 去标识化的参考流限定信息、适用性及报酬依据、结果及更正汇总、实际资源范围及供应方边界 |
| required_quality_disclosure | 实物数据缺口、流标识、分配、取舍和供应重叠，以及结果代表的是单个案例还是可比的已结项案例组 |
| update_trigger | 有偿条款、平台或经销商角色、结项凭据、供应方资源覆盖或分配驱动量发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85528 | 官方指南（`official_guidance`） | 联合国统计司，《CPC 3.0 解释说明》，2025 年 6 月 30 日版，第 271、322、329、332 和 451 页，4911、6228、8552 类及 49113、62281、85528 子类。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | 乘用车类别、二手商品专门零售商品范围及独立的商品中介服务 |
| unsd-cpc3-intermediation | 官方指南（`official_guidance`） | 联合国统计司，《CPC 3.0 导言》，第 33 及 96 段，PDF 第 19 和 40 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf#page=40 | 有偿促成交易及独立的中介经济角色 |
| mo-sc93984 | 文献（`literature`） | 密苏里州最高法院，SC93984，2015 年 2 月 24 日，事实与程序背景，第 2 至 4 页，Justia 收录的法院原始判决。https://law.justia.com/cases/missouri/supreme-court/2015/sc93984.html | 历史定价订购、独立经销商销售、接收及登记 |
| ebay-10k-2011 | 文献（`literature`） | eBay Inc.，2011 财年 Form 10-K，第一部分第 1 项平台业务及第二部分第 7 项净收入。https://www.sec.gov/Archives/edgar/data/1065088/000106508812000006/ebay2011q4_10k.htm | 历史交易平台、汽车品类、收费类别以及成功闭单与完成交易的区别 |
| ebay-motors-2010 | 文献（`literature`） | eBay，2010 年春季卖方公告，汽车刊登收费更新的要点及常见问题，2010 年 3 月 30 日生效。https://pages.ebay.com/sellerinformation/news/VehiclesFeeUpdate2010.html | 历史独立汽车交易平台、刊登费和成功刊登费的区别 |
| usndca-doc70-2014 | 文献（`literature`） | 美国加利福尼亚北区联邦地区法院，5:12-cv-04005-EJD 号案，第 70 号文件，2014 年 6 月 30 日，第 2 至 3 页，Justia 收录的否决被告撤诉动议的原始裁定。https://law.justia.com/cases/federal/district-courts/california/candce/5%3A2012cv04005/257606/70/ | 另一件有偿刊登纠纷的程序记录，所述平台操作没有伴随销售完成 |
| vroom-declaration-2024 | 文献（`literature`） | Vroom 首席重组官向美国得克萨斯南区破产法院提交的声明，24-90571 号案，第 10 号文件，2024 年 11 月 13 日，第 8 页第 14 段。https://bankruptcy-proxy-api.dowjones.ai/cases/Texas_Southern_Bankruptcy_Court/9--24-bk-90571/Vroom_Inc/docs/10.pdf#page=8 | 单独佐证 2015 年被收购时 Texas Direct Auto 已在 eBay 经营二手车销售，具体案例的报酬和所有权仍需独立取证 |
| ghgp-product-standard | 标准（`standard`） | 世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 7 至 9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 资源覆盖、数据采集、物理分配和披露 |
