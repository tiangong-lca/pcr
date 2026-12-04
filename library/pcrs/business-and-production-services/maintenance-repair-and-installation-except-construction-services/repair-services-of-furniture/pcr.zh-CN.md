---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-furniture
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 实木餐椅松动接头车间维修服务

## 1. 范围与适用性

本规则建模对象为室内车间收费服务，对一把有明确标识、已使用且归客户所有的单人实木餐椅或同类家用椅的实际松动结构木接头进行维修。收件时确认接头缺陷，并确认原有椅腿、座面支承框架和靠背结构可保留。服务包括检查、经授权的受影响接头重新胶合紧固、相关搬运和清理，以及同一把椅子首次通过验收且有记录的交还。实际需要且相容时可使用小型接头零件，例如替换内部木圆榫，但不更换椅腿、横档、座面支承框架或其他主要构件。椅子始终归客户所有。[来源：`unsd-cpc3-87240`、`fizz-chair-cases`、`fizz-repair-terms`、`chair-repair-shop`]

Fizz 的 Dining Chair A 与 Fanett Chair 完工案例描述了既有椅子的框架或椅腿接头再紧固，并列出参考价格和保管时间。Fizz 的独立价目表区分椅接头维修、构件制作、软包和运输，并说明预付安排。The Chair Repair Shop 对餐椅重新胶合单独定价，区分必要时更换内部木圆榫，并说明保修期内的返修。这些资料共同支持独立的商业维修服务类型。每笔建模订单的付款、持续所有权和验收须由相应交易和交还记录核实。公开案例价格仅为参考。保修安排支持将返修另行追踪，原服务产出仅计一次。车间交还检查仅支持所声明的交还时状态。[来源：`fizz-chair-cases`、`fizz-repair-terms`、`chair-repair-shop`]

CPC 3.0 的 87240 说明涵盖家具维修与修复，也包括翻新软包和表面重整等服务。此椅接头维修范围与分类叶项构成 `narrower` 关系。排除软包、外观重整、未经确认有接头松动的保养、多座长凳、户外及办公椅、软包框架重建、整根椅腿或横档复制、新框架、新家具、翻修库存转售和以其他椅子替换。利用客户材料制造新家具属于 88901 的独立制造服务。另行采购的取送运输、商品销售和交还后使用均不在车间服务内。混合订单如不能分辨合格结构维修及其资源消耗，则排除。[来源：`unsd-cpc3-87240`、`fizz-chair-cases`、`fizz-repair-terms`]

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-furniture |
| classification_refs | CPC 3.0 87240 (narrower) |
| covered_products | 对一把有标识、符合条件、归客户所有的原单人椅木接头进行重新胶合紧固，直至首次在车间合格交还的收费结构维修服务 |
| excluded_products | 软包、表面重整、单独预防性处理、多座长凳、户外和办公椅、主要构件复制、新框架或新家具、转售、换椅、独立运输和交还后的活动 |
| representative_product | 一把已使用的原实木家用餐椅，其椅腿与座面支承结构的接头确认松动并在车间维修后合格交还 |
| production_route | 标识并筛查收件 → 确认接头松动并授权收费维修 → 恢复原接头配合 → 检查并记录结果 → 交还原椅 |
| market_state | 在车间首次向所有者或授权接收方合格交还时完成的收费服务 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 在保留主要构件且客户所有权持续的条件下，恢复符合条件的原实木椅上约定维修的松动结构接头。 |
| How much | 一把有明确标识的原椅在交还时通过验收的一次车间服务。 |
| How well | 记录约定维修的接头和适用的车间检查方法。要求这些接头恢复配合，在声明的稳定性和配合检查中未观察到非预期移动，且未见新增结构损伤。以相互对应的记录证明明确验收和实际交还。 |
| How long or cycle | 从车间接收原椅到首次合格交还的一个服务周期，包含交还前所有返工。记录实际日历天数。所声明的质量对应交还时状态。 |
| reference_flow_link | accepted_joint_repair |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一把原实木餐椅通过验收的松动接头车间维修服务 |
| 参考流属性 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 车间及收件队列日期, 结案截止日, 匿名订单和椅标识, 客户持续所有权, 获授权的维修收费及结算证据, 椅子结构和保留的原构件, 受影响接头类型及数量, 初始缺陷, 重新胶合范围及有记录的小型接头零件, 验收标准及观察结果, 首次合格交还凭证, 维修尝试及最终处置, 公共资源归属和残余物证据覆盖情况 |

一个原生单位 `Item(s)` 表示一把合格交还椅子的维修服务。实物椅子和原构件记入客户资产保管台账。必需限定信息应在数据集元数据、参考流备注、过程说明或同等证据字段中声明。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_chair_count` | 参考产品 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每把椅子每个符合条件的服务周期仅在首次有记录的合格交还时计 1 Item(s)。已结案失败服务产出计零。另一个松动接头、检查、返工、重开的工单或保修返修不形成独立单位。仅在匹配队列计数为正时发布。 |
| `incremental_mass` | 胶粘剂、木料及残余物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 新增用料用经去皮的批次供货态净质量，各独立废物流用其声明测量状态下的实测质量。g 除以 1000 换算为 kg。标准小木件可用经验证的同批次单件净质量乘以准确净领用件数。湿胶投入与干固化残余分别保持其测量基准。 |
| `electricity_basis` | workshop_electricity | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | 按时间边界匹配的表计计量可归属电网电力 kWh。kWh 乘以 3.6 换算为 MJ。 |
| `mains_water_basis` | workshop_mains_water | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | 以相关活动或表计时段的可归属体积计量单独购入的自来水。L 除以 1000 换算为 m3。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 一把有标识、归客户所有、已使用的单人家用实木椅抵达车间，现场确认结构木接头松动且主要框架构件可保留。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 对符合条件的原椅松动接头进行收费车间结构维修，直至首次在车间合格交还。 |
| recursive_input_rule | 收到的椅子及可拆卸原构件作为客户持续持有的财产追踪。仅关联可归属的新增产品投入、公共资源以及有独立证据的处理服务提供方。 |
| upstream_dataset_requirement | 实际新增胶粘剂、木件及可归属供应品的生产、进厂供货运输及本地公共资源供应各关联一次。单列运输或包装前核查上游提供方已覆盖的环节。 |
| disclosure | 披露场址、收件队列和结案截止日、适用椅结构及接头组合、同椅交还证据、维修尝试和失败、共用资源归属基准、排除的作业及残余物去向的覆盖情况。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `shop_gate` | chair_joint_repair | 纳入收件诊断及授权、必要搬运和准备、接头修复及相关等待负荷、检查、返工、可归属清理和首次车间交还。纳入符合条件但未通过验收即结案订单的负荷。原椅先前制造和使用、独立取送、可单独归属的附带作业、车间固定资本、交还后使用及椅最终报废均在此运营画像之外。 | unsd-cpc3-87240; fizz-chair-cases; fizz-repair-terms; ghgp-product-allocation |
| `title_and_handoff` | chair_joint_repair | 核验收件到车间交还期间椅身份及所有权的连续性。约定的稳定性及配合检查通过后须有放行记录，并有所有者或授权接收方在车间收件的凭证。以对应的费用结算、放行和收件记录证明已完成的服务。未取回的椅子保持未结案。 | fizz-chair-cases; fizz-repair-terms; chair-repair-shop |
| `incremental_exchanges` | chair_joint_repair | 盘查实际新增材料、可归属供应品及公共资源。将每一种实物上已识别的投入拆成一个独立交换。适用时仅按有独立证据的物质和环境介质报告直接基本流排放。旧椅和复用构件仍记入保管台账，将量化的废弃物按实际识别的残余物流记录。 | fizz-chair-cases; chair-repair-shop; ghgp-product-allocation |
| `fate_boundary` | chair_joint_repair | 区分保留的原零件、退还所有者的材料、捕集粉尘、废弃胶粘剂和其他实测残余物流。将废物追踪到有标签的库存或有记录的第一接收方。有独立证据时，按实测排放体积及实际接收路线记录清理废水，与采购自来水分别计量。仅在明确纳入且接收路线得到核实后关联后续处理。披露待确认去向和未测量排放。 | ghgp-product-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| chair_joint_repair | 松动接头车间维修及原椅交还 | required | 场址执行经授权且合格的结构维修，并将入组的各服务周期追踪至最终处置。 | foreground_production | per reference flow |

### 过程：松动接头车间维修及原椅交还（`chair_joint_repair`）

仅在车间有记录时采用相应交换。以下材料和残余物示例区分实际产品供应、客户财产保管和弃置。只有实物身份及使用或去向有证据时才另加已识别的交换。未识别及混合材料保留在场址台账中待核验，并披露数量或关联缺口。

#### 输入

##### 产品流

###### 聚醋酸乙烯酯乳液木工胶（`pva_wood_adhesive`）

仅用于有记录、经批准用于声明原椅接头且实际耗用的聚醋酸乙烯酯乳液配方。将供应身份和批次与合格维修周期及尝试相匹配。不同配方分别计量。

- 选定流：聚醋酸乙烯酯乳液木工胶
- 流属性/单位：质量 / kg
- 数量规则：按供货态计消耗净 kg，含返工耗用及产生的实测残余。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`fizz-chair-cases`; `ghgp-product-allocation`

###### 实心阔叶材内置木圆榫（`hardwood_dowel`）

仅当实际相容的内部木圆榫确认为实心阔叶材时采用。已知时记录树种，区分保留的原椅构件和新增耗用件。

- 选定流：实心阔叶材内置木圆榫
- 流属性/单位：质量 / kg
- 数量规则：木圆榫领用量扣除完整可复用退回量后的净 kg，含失败尝试的耗用。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`chair-repair-shop`; `ghgp-product-allocation`

###### 车间购入电网电力（`workshop_electricity`）

记录可归属的工作台负荷、局部抽排负荷及共用表计负荷中的可归属份额。直接负荷只计一次。

- 选定流：车间购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：以表计并按因果关系归属的电网 kWh 计量，含返工和失败周期。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 购入自来水（`workshop_mains_water`）

仅在合格车间服务实际使用时纳入单独购入的自来水。供货胶粘剂本身含的水包括在该配方质量内。

- 选定流：购入自来水
- 流属性/单位：体积 / m3
- 数量规则：表计或按活动实测可归属至合格作业的净 m3，包括边界内清理用水。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 湿态接头胶粘剂清理用单独领用擦拭布（`joint_pva_cleanup_cloth_in`）

用于单独领用、可识别且在获批准的仅限接头维修中实际擦拭湿态聚醋酸乙烯酯胶的布料。记录实际供货材质、可复用性和净干质量基准。可复用库存按实测使用归属，预浸制品按实际供货身份另列。

- 选定流：湿态聚醋酸乙烯酯接头胶清理用擦拭布
- 流属性/单位：质量 / kg
- 数量规则：合格已结案队列实测或有证据支持的归属擦拭布净干供给质量除以 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`chair_cleanup_and_outlet`
- 来源：`veritas-chair-joint-cleanup`；`ghgp-product-allocation`

#### 输出

##### 产品流

###### 一把原实木餐椅通过验收的松动接头车间维修服务（`accepted_joint_repair`）

有标识的原椅首次在车间有记录地合格交还时产生一个服务产出。返工、重复交还凭证、失败和未结案周期均不计入服务数量。原家具仍以财产保管记录追踪。

- 选定流：一把原实木餐椅通过验收的松动接头车间维修服务
- 流属性/单位：数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-87240`; `fizz-chair-cases`; `chair-repair-shop`

##### 废物流

###### 废弃原实心阔叶材木圆榫（`discarded_original_hardwood_dowel`）

取下的原内部木圆榫仅在确认为实心阔叶材且转入废物路线时列入本行。退还所有者的零件记入保管台账。

- 选定流：废弃原实心阔叶材木圆榫
- 流属性/单位：质量 / kg
- 数量规则：按声明的测量状态及保管记录计量单独收集的废弃原木圆榫净 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`chair-repair-shop`; `ghgp-product-allocation`

###### 废弃新增实心阔叶材木圆榫（`discarded_new_hardwood_dowel`）

区分因损坏或不合格而废弃的新领用阔叶材木圆榫、取下的原零件及可复用退回件。

- 选定流：废弃新增实心阔叶材木圆榫
- 流属性/单位：质量 / kg
- 数量规则：单独实测并有保管记录的新增废弃木圆榫净 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`chair-repair-shop`; `ghgp-product-allocation`

###### 捕集的阔叶木粉尘（`captured_hardwood_dust`）

实际作业产生且捕集后能单独识别为阔叶木粉尘时记录。混合捕集物或成分不明物料保留在场址台账中待核验。

- 选定流：捕集的阔叶木粉尘
- 流属性/单位：质量 / kg
- 数量规则：有捕集时段记录、已登记库存或接收方的阔叶木粉尘净 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 废弃未固化聚醋酸乙烯酯乳液胶粘剂（`discarded_wet_pva_adhesive`）

仅用于车间从已计量配方中分开收集并确认废弃的未固化湿胶。与固化残余及沾胶清洁材料分别记录。

- 选定流：废弃未固化聚醋酸乙烯酯乳液胶粘剂
- 流属性/单位：质量 / kg
- 数量规则：按弃置状态独立实测的湿胶残余净 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 废弃已固化聚醋酸乙烯酯胶粘剂（`discarded_cured_pva_adhesive`）

仅用于单独识别的已固化聚醋酸乙烯酯残余。取下而成分未知的旧胶保留在有实测数据的场址台账中。

- 选定流：废弃已固化聚醋酸乙烯酯胶粘剂
- 流属性/单位：质量 / kg
- 数量规则：按弃置状态独立实测的固化胶残余净 kg。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每一参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-allocation`

###### 单独弃置的沾有聚醋酸乙烯酯的接头清理擦拭布（`discarded_pva_joint_cleanup_cloth`）

仅用于有接收凭证、单独称量并作为废物转出的实际用后擦拭布。按移交状态报告净质量。留用、送洗或已包含在称量混合废物批次中的擦拭布按实际去向记录。滞留在布内的胶粘剂及液体随实测废物及其组分台账记录。

- 选定流：弃置的沾有聚醋酸乙烯酯的椅接头清理擦拭布
- 流属性/单位：质量 / kg
- 数量规则：实际移交时独立实测的可归属废物净质量除以 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`chair_cleanup_and_outlet`
- 来源：`veritas-chair-joint-cleanup`；`ghgp-product-allocation`

###### 转交处理的聚醋酸乙烯酯接头清理废水（`pva_joint_cleanup_wastewater_to_treatment`）

仅用于合格湿清理后实际流出车间、实测且有核实处理路径的废水。识别实际组成、排水或收集点、管网或单独转出及首个处理接收方。单列滞留于擦拭布的水、内部回用及有直接凭证的环境排放。仅有湿布使用不能证明有液体排出。

- 选定流：送处理的聚醋酸乙烯酯椅接头清理废水
- 流属性/单位：体积 / m3
- 数量规则：实际移交处理且独立实测或核对归属的 m3 除以 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`chair_cleanup_and_outlet`
- 来源：`veritas-chair-joint-cleanup`；`ghgp-product-allocation`

##### 基本流

###### 经核实的接头木料准备排至室外的可过滤 PM10（`joint_prep_filterable_pm10_air`）

仅用于可归属到实际许可的未涂装硬木接头或圆榫准备、并在最终室外排口实测的可过滤 PM10。将作业与采样组分匹配至声明维修工单及相应通风和捕集状态。源项记录中单列有独立证据的含胶粉尘。捕集粉尘、室内样品及木料平衡差额不能计量本排放。

- 选定流：硬木椅接头准备排至空气的可过滤 PM10
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的最终室外可过滤 PM10 质量除以 A。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`chair_cleanup_and_outlet`
- 来源：`osha-wood-dust-supplement`；`epa-method-201a`

仅在本作业已核实具名挥发物或直接水体排放的物质身份、可归属排放量及实际受纳环境时记录。胶粘剂产品资料可用于识别物质，不能计量其排放。仅捕集、无液体及未实测情形均按各自现场证据记录。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | chair_joint_repair | 在分配前划分独立的软包、表面重整、运输或其他服务。直接实测资源归入对应周期和作业。共用电力应采用与负荷相适应的实测物理基准，例如支路表计读数，或实测用电功率乘以可归属作业时数。仅对直接归属后的剩余负荷进行分配，并纳入同一资源池及同一时段的全部竞争用途。共用水采用独立取证的物理驱动因子，如实测清洗体积。 | fizz-repair-terms; ghgp-product-allocation |
| `comparable_job_grouping` | chair_joint_repair | 按椅子结构、接头类别及数量区间、干预程度和是否使用新接头零件分层。共用准备和等待负荷按证实的物理驱动因子分配。归一化前纳入合格已结案收件队列中的返工和失败负荷。如重要共用负荷无法建立可辩护的物理基准，披露未归属负荷并报告覆盖不完整。 | chair-repair-shop; ghgp-product-allocation |
| `single_service_no_credit` | accepted_joint_repair | 报告一个服务产出。保留或退还椅材按客户保管记录追踪，实际废弃物按经核实的废物途径处理。保管事项不形成共产品，前景维修边界不计避免家具生产或回收抵扣。 | unsd-cpc3-87240; fizz-chair-cases; ghgp-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chair_job_ledger | chair_joint_repair | 保管、验收和队列证据 | 工单、检查及领回记录 | 匿名周期及椅标识、所有权、收件日期、结构、原构件状态、受影响接头及缺陷、获批准维修、费用及付款证据、尝试编号、检查方法及观察、验收及领回日期、授权接收方、最终处置及后续关联 | 将收件标识、照片或标签与维修授权及实际交还记录匹配。失败订单结案时登记原因，保留未结案状态。 | Item(s)、天、时间戳 | 每次收件、维修尝试、放行和交还 | 声明收件队列并跟踪至结案截止日 | 同一车间及合格椅分层 | 首次成功交还时按符合条件的唯一服务周期计数，区分失败结案及未结案订单 | 对应记录编号、标注日期的照片或标签、分项收费与付款证据、签署或数字化验收和收件凭证 |
| chair_supply_ledger | chair_joint_repair | 新增材料证据 | 领用、退回和净重称量记录 | 周期、维修尝试、材料身份及配方或已知树种、批号、容器皮重、毛重、领用及可复用退回、测量状态 | 称量供货领用净重和未用退回量，或通过同范围去皮容器读数测量可归属库存减少。使用木件数时核实数量及同批净质量。 | kg、件 | 每批物料、每次领用、退回或周期复称 | 覆盖所有纳入的已结案队列维修尝试的供货事件 | 声明车间内的合格作业 | 按批次和交换流独立汇总净用量。排除完整退回，已从库存消耗并弃置的物料计入耗用。 | 采购身份、配方或规格、入库记录、秤核验及平衡记录 |
| chair_utility_ledger | chair_joint_repair | 实测或归属的电力和供水 | 表计、活动及车间占用记录 | 表计编号、时段、前后读数或负荷记录、订单作业分钟数、返工尝试、同期非队列活动、共用负荷依据及计量覆盖 | 分别实测直接归属的电力及水量。采用实际读数，并记录资源池全部竞争用途。记录实测替代量的尺度与不确定性。 | kWh、m3、小时 | 每个可归属事件或共用表计区间 | 覆盖所纳入周期结案前的适用作业，并对齐共用资源池时段 | 界定的工作台及共用回路或供水 | 直接负荷仅归属一次，其余有依据资源池按实际使用方分配。与表计总量核对并标记缺口。 | 表计边界和覆盖、标定读数、作业时长及核对记录 |
| chair_residual_ledger | chair_joint_repair | 废物、退还所有者及有证据的排放 | 分流、称量及保管记录 | 周期或时段、来源、组成、测量状态、皮重及质量、保留或退还状态、标签、接收方及收据或期末库存、任何物质和环境介质证据 | 分别称量已识别残余物流并关联保管或去向凭证。捕集物与排放单独记录。未知或混合物流登记为待识别，不推定组成或去向。 | kg | 每次废物转移或库存变动及相关测量时段 | 对同一已结案队列的活动追踪后续库存或第一接收方并核对 | 车间分流点和有记录的第一接收点 | 独立汇总实物流并核对库存和转移。依据现有证据分别汇总旧料和新增供料。 | 秤及分辨率、带日期的接收收据或库存标签、退还所有者记录及适用的直接排放证据 |
| chair_cleanup_and_outlet | chair_joint_repair | 湿态胶清理耗材、实际废物及独立实测粉尘排放 | 领料、清理、移交、捕集与排口记录 | 周期、接头及尝试、批准产品与批次、擦拭布状态及供货净干质量、复用及去向、实际清理用水与实测排出量、物流身份、皮重或密度依据、首个处理接收方或环境排口、捕集回流与运行状态、采样组分及浓度或质量、排气体积、时段和检出限 | 将实际耗用及实测接收去向与同一合格准备或清理作业对应。区分擦拭布及废液去向，室外采样与捕集或室内粉尘单列。保留共用及不确定覆盖记录。 | kg、L 或 m3、mg/m3 与相容的 m3 | 每次独立发放或使用、移交及监测区间 | 同一合格已结案周期及对应清理、废物与排放时段 | 声明车间、有凭证的处理接收或室外排放点 | 每参考流 | 核实供给及胶粘剂记录、实测量、接收方或排口凭证、时段与来源对账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_outputs | accepted_joint_repair | 在声明收件队列及截止日前，令 A 为有相匹配的收费维修订单和结算记录且放行检查通过、首次车间交还有记录的合格原椅唯一服务周期数。按周期和椅标识归集维修尝试。失败结案或未结案均无产出，要求 A 大于零。 | chair_job_ledger, 匹配的费用, 缺陷, 验收及交还 | A Item(s) | fizz-repair-terms; chair-repair-shop |
| calc_net_material | chair_joint_repair | 各料号采用领用净 kg 减可复用退回净 kg，或同等的实测净减少量。胶粘剂按实际供货态计量，领用计入不合格的新料，已测弃置质量不得重复计为采购量。原构件及新增供料分别追踪。 | chair_supply_ledger, chair_residual_ledger, 净领用和退回记录 | 归一化前按供货流计量的耗用 kg | chair-repair-shop; ghgp-product-allocation |
| calc_attributed_utilities | chair_joint_repair | 直接读数先归属，扣除共用资源池中已归属份额。各时段增计剩余量乘以有证据的周期驱动量，再除以该时段所有使用方驱动量总和。电力和水独立计算。适用驱动量总和必须为正，电和水各保留其单位。 | chair_utility_ledger, 计量值, 场址分配证据 | 归一化前各周期所分配的 kWh 和 m3，以及披露的未归属量 | ghgp-product-allocation |
| calc_joint_cleanup_fates | 独立擦拭布供给及弃置、聚醋酸乙烯酯清理废水及实际室外 PM10 | 擦拭布领用及可用退料按净干状态核对。复用制品的归属投入按有凭证的使用次数只分配一次。各独立废物转移采用实测净质量或实测毛重减匹配皮重。送处理废水汇总实际排出体积，或采用匹配净质量除以核实密度后一次换算为 m3。按一致水分基准核对供水、胶粘剂带入水、回用、布内留存或带走水量及已记录损失，排放量不得直接等同进水量。PM10 采用独立实测室外排放质量，或以相容浓度乘实际排气量并将 mg 换算为 kg。捕集质量单列，无依据的差额、组成和时段保持待查。将各独立队列数量仅用 A 归一化一次。 | chair_cleanup_and_outlet, chair_supply_ledger, chair_utility_ledger, chair_residual_ledger | 归一化前分别核实的 kg、m3 数量及待查去向 | veritas-chair-joint-cleanup; osha-wood-dust-supplement; epa-method-201a; ghgp-product-allocation |
| calc_cohort_inventory | chair_joint_repair | 各交换流按同一收件队列及截止日期内全部合格已结案周期负荷之和除以 A，含失败订单及交还前返工。未结案周期及截至截止日的负荷单独核算，其数量不进入此计算。结案后重算或披露覆盖不完整。缺少记录不得视为零。 | A, chair_job_ledger, chair_supply_ledger, chair_utility_ledger, chair_residual_ledger, calc_joint_cleanup_fates | 每 Item(s) 的适用资源或残余物数量及队列覆盖 | ghgp-product-allocation |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity_and_scope | accepted_joint_repair | 保存实际所有权、获授权收费和结算、已核实缺陷及保留原框架的凭证。每项服务匹配有日期的检查和交还记录，维修尝试归于同一服务周期。 | 工单、财产保管标识、车间检查方法和结果、收费凭证及收件凭证 |
| dq_site_coverage | chair_joint_repair | 声明订单总体、日期、截止日、范围分层、失败和未结案数量，以及缺失的记录或数量。保存实际覆盖、秤和表计的分辨率及测量条件，以及重要共用负荷分配的敏感性依据。 | chair_job_ledger、chair_supply_ledger、chair_utility_ledger、标定和归属记录 |
| dq_fate_and_no_default | chair_joint_repair | 披露流身份、供应方和接收方的未解决事项、测量覆盖及去向不明物料。公开服务案例支持作业范围，但不提供材料、电力、水、废物、排放或返工的代表性数量。分别报告实测未产生、数量不可得和无证据的表征。 | chair_residual_ledger、供应方和接收方证据、排放测量或适用性记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_original_chair_release` | accepted_joint_repair | 要求符合条件且所有权持续的同一把椅、已核实的松动接头、可保留原构件、实际收费维修范围、维修接头的检查合格观察以及首次车间交还记录。1 Item(s) 表示一个服务周期。标记替换椅、主要构件复制、服务不可分辨和验收缺失。 | unsd-cpc3-87240; fizz-chair-cases; fizz-repair-terms; chair-repair-shop |
| `validate_matched_cohort` | chair_joint_repair | 核对所有入组收件记录对应已验收、失败结案和未结案状态。要求验收数量作为分母且大于零，返工和失败结案负荷各计一次。核对日期边界、重开工单或保修返修以及未结案周期的独立核算。 | chair-repair-shop; ghgp-product-allocation |
| `validate_resources_and_fates` | chair_joint_repair | 核验净领退用、计量单位、公共资源总量及物理分配，并核实建模范围内产品和废物流的关联证据。检查残余物分流、库存或接收方核对、独立记录的直接排放，以及供货和废物阶段未重复计算。重要覆盖或身份缺乏证据时标记数据不完整。 | ghgp-product-allocation |
| `validate_use_limit` | chair_joint_repair | 核对可比范围，披露交还时条件、方法约束及不可获得的数值。排除隐含的设计合规、普适的耐久性、量化延寿和避免生产声明。 | unsd-cpc3-87240; fizz-chair-cases; chair-repair-shop; ghgp-product-allocation |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 适用于符合条件的原实木餐椅松动结构接头维修的车间特定前景单元过程 |
| downstream_use | 用作另有证据支持的维修情景的服务投入，要求椅子可比且有实际接头缺陷、维修范围和相同交还标准。独立取得服务频率、后续性能和运输证据。 |
| allowed_use | 同一有记录队列和分层中，每首次合格交还一把椅子的范围相匹配且已披露的车间运营清单 |
| excluded_use | 通用家具维修、椅子制造或转售、材料转移、软包及表面重整、强度或安全认证、耐久性或避免生产声明 |
| required_metadata | 必需参考限定信息、有证据的材料身份和供应方、资源、维修尝试、失败及未结案记录，以及实际接收方或期末库存 |
| required_quality_disclosure | 记录边界和适用资格、清单和去向覆盖、测量状态及不确定性、归属敏感性以及产品流和废物流身份的完整性 |
| update_trigger | 结构或相关接头类型、干预程度、验收节点、材料、场址、队列组合、归属方案或接收路线发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87240 | official_guidance | 联合国统计司，《产品总分类 3.0 版说明》，2025 年 6 月 30 日，PDF 第 470、473 和 485 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 87240 的家具维修与修复范围，并与 88901 和第 88 部门的新家具制造区分 |
| fizz-chair-cases | handbook | Fizz Repair Works 完工案例，Dining Chair A 和 Fanett Chair。https://www.fizz-r.com/example/#article-2419-6-0-1 和 https://www.fizz-r.com/example/#article-2419-1-0-151 | 既有椅框架或椅腿接头松动、列明的维修作业、参考费用及保管时间 |
| fizz-repair-terms | handbook | Fizz Repair Works 价目表，维修修复及运输区域。https://www.fizz-r.com/price-list/ | 椅接头再紧固、构件制作、软包及运输的独立价格和服务方付款安排 |
| chair-repair-shop | handbook | The Chair Repair Shop 维修说明，椅子重新胶合和餐椅条目。https://peacefultimes.org/repairs | 独立收费的餐椅重新胶合、必要时更换内部木圆榫和返修政策 |
| veritas-chair-joint-cleanup | handbook | [Veritas 椅接头用胶，材料规格及清理说明](https://www.veritastools.ca/en-ca/shop/tools/supplies/adhesives/glue/30261-chair-doctor-glue) | 原厂松动椅接头用聚醋酸乙烯酯胶实例，说明湿布除去余胶及用水清理施胶工具。实际产品及去向由现场核实。 |
| osha-wood-dust-supplement | official_guidance | [美国 OSHA 木材粉尘工程控制](https://www.osha.gov/etools/woodworking/production/wood-dust) | 说明木加工作业粉尘产生与局部捕集的区别，不提供椅维修环境排放质量。 |
| epa-method-201a | official_guidance | [美国环保署 Method 201A](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | 第 1–3 节说明实际排放源按空气动力学粒径测定可过滤 PM10 的计量基准，不提供本路线排放率。 |
| ghgp-product-allocation | standard | 世界资源研究所和世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年，第 8、9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 场址数据质量、过程拆分、透明的因果分配和一致的系统边界 |
