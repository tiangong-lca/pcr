---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-equipm-d685d16d
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 半干式工业平缝机头原厂套件私人爱好实体专门店零售


## 1. 范围与适用性

本候选方法覆盖全新原厂标准型中厚物半干式单针平缝服装工业机头，含匹配原厂直驱控制套件、原包装附件，排除桌面机架，私人家庭爱好实体专门零售，适用受支持的b_scope及class_scope规则。品牌/型号/OEM套件SKU、地区铭牌电气及实际润滑含油状态、机头驱动控制附件完整包装BOM为g字段，不设JUKI/DDL8000AS-MS门槛。一冻结实际OEM机头原套件为一服务，不含桌架，不将原整桌机拆除冒作单机头，不重复原配控制。逐g须原厂装箱放行说明来源，网页不证明真实门店或箱内配置。私人自然人家庭爱好非经营采购为强制条件，不仅自用，排除全部企业个体收费缝纫。不开包通电加油测试试缝装配修理安装。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-equipm-d685d16d |
| classification_refs | CPC 3.0 62288；446组；44621仅为非家用缝纫机背景，不是已核实逐SKU海关归类 |
| covered_products | 全新原厂标准型中厚物半干式单针平缝服装工业机头，含匹配原厂直驱控制套件、原包装附件，排除桌面机架，私人家庭爱好实体专门零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 家用书刊/不同针型线迹润滑驱动结构；企业个体收费缝纫转售；不同供货边界/桌架装配/二手开封改装/远程批发租赁安装试用维修 |
| representative_product | JUKI DDL-8000AS-MS，标准型、中厚物用途、半干式；实际套件内含物及电气/油状态须由原始厂家准入记录确认；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 增量零售：原封套件收货、专用柜区保管、店内记录订单及托管刷卡支付、有店员自提交接验收；包含失败/闲置资源及实际退回 |
| market_state | 全新且原厂包装完整；本路线不开箱、不通电、不加注、不测试、不试缝、不装配 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 定义工业机头套件面向私人非经营最终使用者的自提零售 |
| 数量要求 | 一次最终有效且已验收服务事件 |
| 性能要求 | 满足 b_scope/dq_kit 全部门槛及相互匹配的实际保管/支付/验收证据；不声称缝纫性能 |
| 使用寿命或周期 | 声明归属池/截止内一次完整收货/保管/店内销售/自提周期，并保留后续更正历史 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件原厂封装半干式工业平缝机头套件的私人自用自提零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | kit_SKU; OEM_packing_list_version_hash; model_serial; region_electrical_nameplate; factory_oil_state; seal_contents; final_use_customer; private_non_business_purpose; personal_invoice_payment; single_kit_order; in_store_channel; acceptance_event; original_pool_cutoff; S_F_T_O; native_source_scope |


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_count | retail_service | 物品数量 | Item(s) | 一个完整有效服务为 1 Item(s)，按 b_events/cp_retail 独立计 Q；不可按机头 kg 或毛销售额替代。 |
| m_numerators | all inventory rows |  |  | 各卡规定其实际分子属性/单位；非参考行最终分母统一为 Q 且仅除一次。面积时间、实体设备小时、载货运输、空车距离和等待时间不能互换；原生 D 独立采集。 |
| m_mass | discard_head | 质量 | kg | 按 cp_residual 对实际完整同状态载体/部分称重；按 cp_logistics 另测运输实物载荷；不得采用厂家标称重量或件数换算。 |
| m_energy | site_ac | 净热值, 低位热值 | MJ | 按 c_meter 保留原 kWh；1 kWh=3.6 MJ 仅作能量单位换算，不是排放因子。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际原厂封装套件位于零售收货门；保留完整供应方/进货谱系供 F 恢复 |
| starting_condition_role | incremental_retail_service |
| product_classification_scope | CPC62288的446组背景下更窄机头套件零售服务；不声称整叶覆盖 |
| recursive_input_rule | 同一原件先前零售服务不得递归视为商品制造。保留原始 W/I、先前资源及转移责任；每次退回/再售不得清零。 |
| upstream_dataset_requirement | 实际完整来源、独立原生 B/D 及分阶段向量；供应方门及 F 进货仅恢复一次；产品网页不是 LCI |
| disclosure | 套件/来源/柜区/渠道/归属池/截止/所有者范围，全部排除及缺口，待科学/现场/身份审查 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_scope | retail_service;cp_retail | 增量实体专业门店服务准入全新原厂标准型中厚物半干式单针平缝服装工业机头，含匹配原厂直驱控制、完整原包装及事前冻结OEM装箱清单g。品牌型号地区为实际参数，不设JUKI/DDL8000AS-MS字面门槛。须完整机头匹配驱动控制附件含油润滑电气铭牌及包装BOM版本序号批次放行，桌架不属于此原参考，不能无实际OEM独立供货分拆就从整机来源去桌架。零售商柜区收货、托管终端店内接单支付保管，身份封签装箱单付款验收后有店员交接私人家庭。仅实际自然人家庭爱好非经营采购，须个人凭证支付验收和有佐证私人用途声明；企业工厂个体经营收费缝纫生产转售即使自用也排除。必须实际到店一套件零售合同，仅最终用不足。不拆包通电加注测试试缝装配安装修理，保留全部实际失败闲置逆向来源规则。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | juki-canada-model;un-cpc-retail;un-cpc-sewing |
| class_scope | all inventory rows | 可复用类别：全新原厂标准型中厚物半干式单针平缝服装工业机头，含匹配原厂直驱控制套件、原包装附件，排除桌面机架，私人家庭爱好实体专门零售。品牌/型号/OEM套件SKU、地区铭牌电气及实际润滑含油状态、机头驱动控制附件完整包装BOM为g字段，不设JUKI/DDL8000AS-MS门槛。一冻结实际OEM机头原套件为一服务，不含桌架，不将原整桌机拆除冒作单机头，不重复原配控制。逐g须原厂装箱放行说明来源，网页不证明真实门店或箱内配置。私人自然人家庭爱好非经营采购为强制条件，不仅自用，排除全部企业个体收费缝纫。不开包通电加油测试试缝装配修理安装。 采集前按制造商/制造场址/地区、实际型号/供货配置、结构及材料BOM、批次/序号、原包装/封签、说明书版本、电气或发动机铭牌、实际内含液体/附件状态、储存和验收要求固定同质配置g。实际整机与含包装毛质量分别实测；不得套用食品配方、物种、密度或保质期字段。每池仅一种g，按g/source_ID/version分开核算；比较不同池时仅汇总实归属分子并除合计正Q一次，披露服务构成，不平均机器/来源。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-retail; un-cpc-sewing; juki-canada-model |
| b_exclusions | all inventory rows | 排除家用/书刊装订缝纫机、重厚物、微量润滑、不同线迹/针型/驱动或短线头专用结构等不兼容物理配置（SH/SJ/AB名称仅是原案例中的型号标签）、旧/翻新或已开封包装、桌架套件、经销商装配、试缝、加油、固件安装、改装、租赁、维修服务销售、客户配送及为转售而采购的活动。同一仍合格原件后来面向私人非经营最终使用者的合格零售转售仍可发生，但须保留完整谱系；为转售采购本身不是本零售产出。成功/继续流转商品的制造及通常原始进货在本增量服务之外，b_origins 的原始 F 责任恢复除外。交接后客户出行及买方独立安排的运输在外；零售商负责的退回/转移运输仍纳入。排除员工私人通勤、个人食品和私人电子设备充电。有界路线不供应茶饮、纸质凭证、额外包装或通电演示；须逐实际期间证明其不存在，不得猜测。 | un-cpc-sewing |
| b_resources | cp_support;cp_logistics;cp_residual | 纳入柜区及共享场地、专用且独立采购的货架/柜台/搬运车/台秤/测距仪/计时装置、计量/校准/基准资源、人员活动归属、柜区交流电、完整暖通、支付/订单终端托管、清洁、卫生设施、零售商运输和残余物去向。这些不是费用代理。路线要求规定的独立资产及有界服务来源合同，不表示已经取得供应方。若实际存在不同资源、条件或未包含阶段，则在使用前须以具体且已审查的双语卡/来源表示，否则不完整。不得隐含声称无暖通/燃烧/制冷剂；完整暖通来源必须覆盖实际全部技术及实际释放。 |  |
| b_origins | failed_head;cp_retail | 以首个供应方放行/零售收货配对冻结原始 package_ID，并在带版本的截止时点将每个唯一原件划为 S=最终有效零售验收、F=零售商负责且最终损失/失踪/报废、T=有明确下位责任人的继续完整库存/退回/转移、O=已证明不属于零售商原始责任。四状态互斥：仅对已证从未承担原始责任者先划 O；在零售商负责原件中，S 有现存有效最终销售，F 无此销售且为不可撤销零售商损失/报废，T 为其余有具名责任持有者的继续原件。S+F+T+O 等于独立盘点原件数，而不是现金收据数。通常 S 商品 W/I 保留在分别链接的产品数据集中。F 在固定的原供应方放行门恢复 W 并加上其实际原始进货 I，仅一次，包含原包装及内含物件。供应方退货在实际责任转移得到证明前属于 T；退款不是实物退回，也不能证明 F。后续验收、退回、来源更正或去向变化，替换原始分子/Q/所有者/来源的所有版本及旧数据集，不得另开无历史队列。失踪货物不得变成排放或自动废物抵扣。 |  |
| b_events | cp_retail;cp_residual | Q 为一个明确有界归属池内独立采集的唯一最终有效自提验收事件之和，并扣除已失效的原验收。实物发出/退回、财务冲销、无移动状态更正、拒收、付款失败、重复到访/服务、损失、内部转移须作为不同事件类型，链接原事件/包装单元。只有实际保管交接并满足全部门槛的一次新的完整真实零售服务可增加一次；状态修复不得增加。仅在证明确无真实合格交接/原记录错误，或原销售/验收经独立核实已完整解除时，即使实物尚未移动，也使原验收失效；撤销该原 S/Q 并保留全部资源。以具名待处理 T/责任记录保留当下真实持有者、保管及所有权，不得虚构实退或报废。合同有效性与实物保管是不同账簿。原已验收合同仍有效的价格调整/部分退款、未解除销售的临时保管移动、重复到访或状态更正本身不得增减 Q。后续证据表明经营/远程/误分类采购时，使原范围声明失效，并将全部原资源/所有者/来源历史传播至正确责任记录，不得虚构 F 或另开新队列。实际合格交接前的付款失败不是验收事件。对待决争议验收明确保留未验证状态，直到实际所有权/保管/验收证据解决同一原事件，不得另用新事件 ID 替代。Q=0 时保留全部实际活动/来源历史，该池不可归一化。不得转移失败/闲置资源以隐藏零产出。 |  |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原始责任及验收零售 | required | 本定义路线 | foreground | 每参考流 |
| support | 零售场地及有界运营支持 | required | 本定义路线 | foreground | 每参考流 |
| logistics | 零售商负责的专用道路运输 | required | 本定义路线 | foreground | 每参考流 |
| residual | 完整废机头保管及处理 | required | 本定义路线 | foreground | 每参考流 |


### 过程：原始责任及验收零售（`retail`）

#### 输入

##### 产品流

###### 在原零售收货门取得责任且最终损失的原厂封装半干式工业平缝机头机组（`failed_head`）

仅计原始 F 机组；按 c_origin 恢复完整原供应方来源 W 和独立计量的原进货 I。保管移动或付款失败均不得创建第二个原件。

- 选定流：在原零售收货门取得责任且最终损失的原厂封装半干式工业平缝机头机组
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：juki-canada-model

#### 输出

##### 产品流

###### 一件原厂封装半干式工业平缝机头套件的私人自用自提零售服务（`retail_service`）

由 b_scope 和 cp_retail 定义的一次最终有效自提交接；这是零售服务，不是缝纫机制造。

- 选定流：一件原厂封装半干式工业平缝机头套件的私人自用自提零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_retail`
- 来源：un-cpc-retail


### 过程：零售场地及有界运营支持（`support`）

#### 输入

##### 产品流

###### 电力，交流电（`site_ac`）

为柜区及按固定份额归属的公共区域照明/设备、直接运行资产在使用点购入的交流电；资产/服务来源已包含的同一计量阶段按 c_meter 仅排除一次，不由流身份推断电网组合或供应方。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 * E_site_kWh / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 零售建筑（`asset_building`）

独立采购的完整资产实例；A_building=sum_a f_a，环境负担为 sum_a f_a*V_a。暴露量采用经测绘的净内部地面 m2*h，c_asset 对每一实际实例适用，不得以一个代表性质量或来源替代。

- 选定流：零售建筑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_building / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 工业缝纫机仓储货架（`asset_shelving`）

独立采购的完整资产实例；A_shelving=sum_a f_a，环境负担为 sum_a f_a*V_a。暴露量采用各层经测绘净货架承载面之和 m2*h，c_asset 对每一实际实例适用，不得以一个代表性质量或来源替代。

- 选定流：工业缝纫机仓储货架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_shelving / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 零售交接柜台（`asset_counter`）

独立采购的完整资产实例；A_counter=sum_a f_a，环境负担为 sum_a f_a*V_a。暴露量采用专用柜台实体 h，c_asset 对每一实际实例适用，不得以一个代表性质量或来源替代。

- 选定流：零售交接柜台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_counter / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 手动平板搬运车（`asset_truck`）

独立采购的完整资产实例；A_truck=sum_a f_a，环境负担为 sum_a f_a*V_a。暴露量采用专用搬运车实体 h，c_asset 对每一实际实例适用，不得以一个代表性质量或来源替代。

- 选定流：手动平板搬运车
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_truck / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 台秤（`asset_scale`）

独立采购的完整资产实例；A_scale=sum_a f_a，环境负担为 sum_a f_a*V_a。暴露量采用专用台秤实体 h，c_asset 对每一实际实例适用，不得以一个代表性质量或来源替代。

- 选定流：台秤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_scale / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 激光测距仪（`asset_survey`）

独立采购的完整资产实例；A_survey=sum_a f_a，环境负担为 sum_a f_a*V_a。暴露量采用专用测距仪实体 h，c_asset 对每一实际实例适用，不得以一个代表性质量或来源替代。

- 选定流：激光测距仪
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_survey / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 零售计时装置（`asset_clock`）

独立采购的完整资产实例；A_clock=sum_a f_a，环境负担为 sum_a f_a*V_a。暴露量采用专用计时装置实体 h，c_asset 对每一实际实例适用，不得以一个代表性质量或来源替代。

- 选定流：零售计时装置
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_clock / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 专用零售支付终端托管可用服务（`managed_pos`）

一项有界的实体终端预约小时服务，包含订单记录、包括失败在内的支付授权及结算尝试、电子凭证、本地终端及调制解调器电耗、终端资产、网关/数据/通信阶段及其维护和最终去向；不含零售场地、柜区其他设备和店员。不得另加软件许可或交易计数乘数。

- 选定流：专用零售支付终端托管可用服务
- 流属性/单位：时间 / h
- 数量规则：H_pos / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 零售区域空间调节服务（`hvac`）

每经计量的受调节区域面积小时对应一个完整实际暖通来源，包含机组、燃料/电力、制冷剂库存与按物种识别的释放、维护和末端阶段；原生范围必须展示这些阶段，未知释放表示不完整，不是零。本服务排除零售建筑和柜区照明。

- 选定流：零售区域空间调节服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：Z_hvac / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 已完成零售地面清洁服务（`clean_complete`）

一次对实测净地面面积完成的实际清洁，采用独立计量的完整供应方来源，包含其人员支持、设备、药剂、用水、电力以及本次清洁自身抹布、污水和残余物的收集/运输/处理，不得重复添加直接清洁交换。

- 选定流：已完成零售地面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：C_clean / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 专用未完成零售地面清洁执行服务（`clean_partial`）

在形成完整合格面积清洁前实际消耗的专用准备、执行和中断小时；其阶段来源保留实际材料、资产、废物和计量资源，后来完成时按 c_service 替换该来源历史。

- 选定流：专用未完成零售地面清洁执行服务
- 流属性/单位：时间 / h
- 数量规则：H_clean_partial / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 零售卫生间及洗手可用服务（`sanitary`）

实际预约厕位小时，包含占用、闲置及中断但消耗资源的容量，以及如厕/洗手用水、皂液、纸、电力、设施、清洁、污水/残余物处理及其运输。来源与人员归属由 a_sanitary 固定，这不是工资或食品。

- 选定流：零售卫生间及洗手可用服务
- 流属性/单位：时间 / h
- 数量规则：H_sanitary / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：


### 过程：零售商负责的专用道路运输（`logistics`）

#### 输入

##### 产品流

###### 载货公路运输服务（`loaded_freight`）

仅计零售商负责的实际载货路段；c_freight 采用分段载货质量与距离。failed_head 已恢复的原进货运输在本卡排除。

- 选定流：载货公路运输服务
- 流属性/单位：质量距离 / t*km
- 数量规则：T_loaded / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：

###### 空车道路调位服务（`empty_freight`）

实际关联的空车移动，采用每车公里的独立完整原生空车来源；不是 t*km。

- 选定流：空车道路调位服务
- 流属性/单位：距离 / km
- 数量规则：K_empty / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：

###### 道路车辆静止等待服务（`idle_freight`）

归属原请求的实际消耗资源静止车辆时间，包含失败与空任务。原生等待来源排除移动阶段。

- 选定流：道路车辆静止等待服务
- 流属性/单位：时间 / h
- 数量规则：H_idle / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：


### 过程：完整废机头保管及处理（`residual`）

#### 输入

##### 产品流

###### 废弃半干式工业平缝机头包装单元的已完成回收处理服务（`complete_head_treatment`）

最终实际完成门的产品服务，按唯一原始处理前 kg 计；接收方入库本身不能证明完成。本来源包含接收方准备、处理及后续最终去向，但排除 c_freight 物理运输路段。

- 选定流：废弃半干式工业平缝机头包装单元的已完成回收处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_head / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 专用未完成废机头处理服务（`partial_head_treatment`）

采用自身计量原生来源的实际专用接收准备、等待、中断或未完成处理；即使 U_head=0 也保留活动。在核实完成时替换原历史，不得将同一已执行阶段计入两次。

- 选定流：专用未完成废机头处理服务
- 流属性/单位：时间 / h
- 数量规则：H_head_partial / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

#### 输出

##### 废物流

###### 废弃完整半干式工业平缝机头包装单元（`discard_head`）

按接收方准入，以实际整机头、随附原厂物件及实际箱体构成的一个完整载体记录实发质量；不得再加计该载体内含的钢、油或电子部件。实发量独立于完成处理量 U_head。

- 选定流：废弃完整半干式工业平缝机头包装单元
- 流属性/单位：质量 / kg
- 数量规则：D_head / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：


## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_priority | all inventory rows | 优先采用专用实体细分，再考虑共享。本路线使用一个专用机头零售柜区：柜台、搬运车、台秤、测距仪和计时装置在每个有记录的配置区间内仅为本池预约，包含闭店/闲置/失败活动。销售库存机不得作为运营/展示资产。原先及后续配置均保留在完整寿命账中；并行其他用途区间须先按规定驱动量进行实体细分，否则不合格。不得以销售额/收入或最终 Q 代替上游来源分母。 |  |
| a_space | asset_building;asset_shelving;hvac;cp_support | 建筑采用经测绘的净内部地面多边形，扣除孔洞，并将整座实际建筑/租户的地面时间划分给具名所有者，包含通道、空置预约及闲置面积；柜区取得其已记录净地面，并按该区间全部已预约净陈列地面比例分得通道。货架在每个 shelf_level_ID 内合并多边形并扣除孔洞，再将各层净面积相加，即使 XY 重叠也分别保留；将实际预约承载面多边形归属原件/池，包含空预约面。暖通采用实际相同环境条件区域的地面时间；不同条件区域须直接计量，拒绝无支持的共同区域分配。全部所有者的 e 和预期总 L 使用相同对象/面积/层集合，不得重归一化缺失面积。 |  |
| a_services | managed_pos;hvac;clean_complete;clean_partial;sanitary | 每项有界服务须有实际具名 source_ID、原生单位、独立原生总 D、覆盖全部受益者的实际已交付/消耗完整原生来源活动范围 B 和完整环境向量 V_native。先恢复 V=B/D*V_native，再取目标份额 r；卡片归属分子为 B*r，环境向量为 (B/D*V_native)*r，r 仅应用一次；对不同来源求和，不得用费用代替。原生 D 独立于目标 B/Q 计量，按其规定共同单位包含失败/闲置/实际消耗的中断阶段。managed_pos 的原生 B 是完整来源范围的实际预约实体终端 h，同一来源保留尝试/失败/结算/未执行事件。暖通 B 为实际分区 m2*h；完成清洁 B 为独立实测的完成清洁遍次 m2；未完成清洁 B 为专用实际消耗 h。精确阶段登记须证明资产、电力、通信、计量、运输、维护和最终去向被包含或排除且仅一次。未核实的完整服务声明不能满足完整性。更正时替换原原生分子内所含阶段 V，并经保持不变的独立实测 D、旧所有者/Q 传播；只有独立计量更正才改变 D。 |  |
| a_service_drivers | managed_pos;hvac;clean_complete;clean_partial;sanitary | 逐来源以独立完整来源 B 及相同单位实测全部所有者数量固定目标分数 r：managed_pos r=目标预约终端 h/B_terminal_h；暖通 r=目标同条件区域受调节 m2*h/B_zone_m2h；完成清洁 r=目标完成遍次净 m2/B_pass_m2。这些 B 变量为 a_services 中实测完整交付原生活动范围，不是 Q 或目标分子。未完成清洁仅在完整实际阶段/时钟专属证据下 r=1。卫生设施 r 为 a_sanitary 的目标归属占用加闲置/消耗资源厕位 h 除以独立实测 B_cubicle_h。保留全部所有者、失败/闲置容量和来源版本；所有者分子之和等于每个独立实测 B，分母缺失/非正则不完整。卡片活动 B*r 与来源向量 (B/D*V_native)*r 是同一次分配，不是两个乘数。 |  |
| a_sanitary | sanitary;cp_support | 卫生设施原生 D 为实际整段预约实体厕位 h。已识别占用区间归属实际使用者 person_ID；员工使用须匹配该人员及原 shift_ID，顾客/访客须有自己的入场/离场在场记录。未用/消耗资源的中断厕位 h，按同一可达区域/区间全部实际合格在场 person-h 共享，保留员工、顾客和访客所有者。每个 person_h 为互不重叠实际在场区间 (exit-entry)/3600 之和；每个员工 task_h 为同一人员/班次时间线内 (task_end-task_start)/3600，全部任务/闲置须闭合一条时钟。员工目标份额来自独立计时的任务/池人员时间；非员工目标份额来自实际原到访/请求，不得借用员工班次。每个人的完整时间线仅划分一次，包含失败/闲置值守。若正服务量缺少共同 person-h 分母或分母非正，则不完整，不得转给剩余人员。个人食品及工资不是环境流。 |  |
| a_fates | discard_head;complete_head_treatment;partial_head_treatment;cp_residual | 废物载体所有权、原始 W/I 责任与处理请求所有权是不同账簿。一个整机头包装单元按实际发出状态称重，不得虚构件数到质量的换算。共享载体组件采用独立称量、同状态且有唯一 portion_ID 的部分；共同组件按这些实际 kg 仅分配一次。本有界处置路线仅接纳完整原机头包装单元发出，以及实际实退时仍未开始处理的完整机头包装单元；部分处理物留在接收方直到完整匹配去向。每次退回须独立称量，不得假设质量不变。子集/碎片退回或场内拆解超出本载体身份；在存在已审查具体载体方法/卡前不完整，不得隐含当作整包装行的一部分。D 产出仅记录保管移动；同一处理来源归 complete_head_treatment/partial_head_treatment，不得再附加到 D。不得自动给予避免制造、回收或转售抵扣。转移及后续更正后，仍保留处理计量及全部实际废物持有者/来源历史。 |  |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_retail | retail | retail_service;failed_head | versioned_original_and_acceptance_ledger | ledger_ID;record_ID;package_ID;event_ID;parent_event_ID;pool_ID;version;cutoff;g;manufacturer;manufacturing_site;original_supply_configuration;instruction_revision;drive_controls_BOM;table_stand_exclusion_evidence;kit_SKU;packing_list_hash;region;nameplate;model;serial;oil_state;seal;contents;provider;customer_final_use;private_use_declaration;personal_invoice;single_kit_order;in_person_contract;business_purchase_screen;event_type;custody_gate;time;acceptance_status;contract_ID;contract_validity;rescission_evidence;rescission_time;actual_title_holder;actual_custody_holder;original_owner;S;F;T;O;Q;N_F;W_source_ID;B_W;D_W;V_W;I_source_ID;B_I;D_I;V_I;m0_j;d_s;original_inbound_empty_km;original_inbound_idle_h;native_loaded_D;native_empty_D;native_idle_D;native_loaded_V;native_empty_V;native_idle_V | 在每次首次供应方放行/零售收货时，以实际封箱/序号链独立核对原厂 kit_SKU/装箱清单及地区铭牌。供应方原始文件须说明面板/控制盒/线缆在内或分置，以及实际随附原厂附件和出厂油状态；不得由照片或家族 USB 声明推断。冻结一种套件配置；不匹配/隔离/拒收不得计 Q。独立记录实际合同有效性/完整解除证据及生效时间，与实物交接/退回分开；完整解除销售不得等实物退回才使原验收失效。记录店内订单/支付及实际交接验收；远程网页/电话订约销售在外。准入须为实际实体缝纫机专业门店店内订约、每张零售订单一个套件，具名自然人客户、个人抬头凭证/支付/验收记录，以及有实际交易记录佐证的签署家庭/爱好私人非经营用途声明。排除全部企业/工厂/个体经营采购、代客或收费缝纫/生产用途、企业报销/采购订单或转售，即使买方会自己运行机器也排除；客户/用途/渠道未知须未验证，不得假定私人零售。排除远程订约、经营/大宗供应及仅展示的批发合同。工业机的设计不因客户私人使用就改归家用机型号。采用独立见证收货/库存/处理证据盘点原件，支付导出不得定义 Q。保留全部退回/冲销/状态/失败/重复/转移及含旧版本的更正。来源负责人取得完整原生 W/I、原进货经校准同状态毛 kg、实际载货/空车/等待记录及 c_origin 固定的独立来源 D，并证明固定原供应方/收货门的阶段包含关系；Q/N_F/S/F/T/O 是本原事件账派生带版本汇总，不是另行独立读数；现场身份/供应方及数量仍待采。 | Item(s) | 每个原件及每次事件；截止时对账 | 完整归属池及跨截止更正历史 | 供应方放行至有店员柜区交接；关联下位所有者及 F 原件 | 每参考流 | 实际原厂装箱清单/版本、真实序号/铭牌/封箱照片、独立保管/库存/验收与支付对账、全部原生 B/D 及所有者版本 |
| cp_support | support | site_ac;asset_building;asset_shelving;asset_counter;asset_truck;asset_scale;asset_survey;asset_clock;managed_pos;hvac;clean_complete;clean_partial;sanitary | linked_meter_asset_service_and_person_views | ledger_ID;record_ID;pool_ID;version;owner_ID;asset_ID;row_ID;BOM_source_ID;source_ID;stage_ID;native_unit;B;D;V_native;B_terminal_h;B_zone_m2h;B_pass_m2;B_cubicle_h;target_terminal_h;target_zone_m2h;target_pass_m2;target_cubicle_h;start_i;end_i;owned_area_i;owned_device_share_i;L_a;E_a;V_a;shelf_level_ID;polygon;hole;meter_ID;segment_ID;read_start_kWh;read_end_kWh;correction_kWh;reset_end;replacement_start;contained_stage_ID;service_ID;H_pos;Z_hvac;C_clean;H_clean_partial;H_sanitary;person_ID;shift_ID;visit_ID;accessor_ID;entry;exit;task_start;task_end;calibration_ID;uncertainty;gap;responsible_source | 零售设施负责人维护不可变原始 ledger_ID/record_ID，将每一 asset_ID 关联真实行/BOM/来源，并仅记录一次同一实体电表/时钟/人员事件。派生视图仅复用该链接原记录；不同服务/来源/校准记录保留各自依据。测绘全部地面及每层货架，记录实际多边形/孔洞和配置面积。用实际经校准计时来源记录每个资产配置及闭店/闲置期间端点，并记录预期 L 证据与完整累计所有者历史。取得完整原生资产来源，包含实际基准砝码、校准服务及其能源/资产/运输/最终去向；校准器材不得视为免费。现场计量负责人在研究边界、每个复位/换表边界及来源阶段端点读取实际同表 kWh 分段，保留适用校准/不确定性/缺口；不得用铭牌功率乘猜测小时。H_pos/Z_hvac/C_clean/H_clean_partial/H_sanitary 是 c_service 关联实际原区间/面积及 B 的派生汇总，不是新增原始观测。逐服务取得实际合同、阶段登记、独立原生 B/D 与完整 V、实际预约/调节/清洁/消耗的小时或面积、全部受益者边界及中断记录。员工任务/班次及每个实际顾客/访客入离场/使用记录识别原所有者。经理/房东/服务方提供完整覆盖期、共享区、待机和闭店小时；无支持的不存在声明或内含阶段分离均表示不完整。 | 各卡单位；原时钟 s；几何 m2；电表 kWh | 每个电表分段、测绘变化、配置、服务阶段和人员事件 | 归属池及资产完整历史的原始时钟连续覆盖；服务原生期间另记 | 实际柜区、完整建筑/货架对象、全部原生服务受益者及可达区域 | 每参考流 | 经校准秤/测距/计时/电表记录、实际仪器/来源能源状态、原生来源阶段合同及全部所有者闭合、观测缺口及有符号修订 |
| cp_logistics | logistics | loaded_freight;empty_freight;idle_freight | dedicated_original_job_and_carrier_stage_ledger | ledger_ID;record_ID;job_ID;request_ID;original_package_ID;carrier_ID;portion_ID;owner_ID;pool_ID;original_Q;version;stage_ID;gate_from;gate_to;vehicle_ID;gross_payload_kg;m_s;d_s;distance_start;distance_end;start_i;end_i;K_empty;H_idle;source_ID;native_unit;B;D;V_native;included_original_I;calibration_ID;gap | 对每条零售商负责的实际专用道路路段，运输保管负责人记录原请求/包装单元/部分及起止门，采用经校准秤/可追溯同状态称量测实际全部毛载荷，以合格车辆/GNSS 记录测实际分段距离，以合格时钟测实际静止端点。保留不同的载货、关联空车、消耗资源等待阶段，包含拒收/退回/空任务。证明本有界路线没有其他所有者载荷，记录全部实际载荷及原始关联请求所有者。供应方按原生载货移动/空车/等待单位提供完整实际来源，采用独立实测总 D 与 B 及原阶段 ID，包含来源车辆/计量资源。将同一废物实发/退回实体事件的 ledger_ID/record_ID 精确关联 cp_residual，不得重新测量成另一个事件；不同运输、接收/来源及原进货记录各保留来源依据。路线/来源未知或共享载荷使完整性不成立。 | t*km;km;h；实际原始 kg 和 s | 每个实际路段、载荷变化及静止边界 | 归属池全部任务及原历史所有者更正 | 仅零售商责任门；精确排除原始 I | 每参考流 | 称量/校准、距离/时钟不确定性及缺口、原请求及阶段来源 B/D/V、无共享载荷证明 |
| cp_residual | residual | discard_head;complete_head_treatment;partial_head_treatment | original_portion_custody_and_treatment_stage_views | ledger_ID;record_ID;carrier_ID;portion_ID;parent_portion_ID;original_package_ID;owner_ID;request_ID;original_pool;original_Q;source_version;material_state;composition;included_contents;open;generated;physical_returns;independently_measured_same_retained_portion_state_change;dispatched;confirmed_missing;observed;D_head;R_head;U_head;H_head_partial;dispatch_time;return_time;intake_time;complete_time;stage_ID;start_i;end_i;meter_ID;native_source_ID;B_U;D_U;V_U;B_H;D_H;V_H;calibration_ID;uncertainty;gap;downstream_fate | 废物保管负责人在产生、每次实发/退回及库存截止时以经校准秤独立称量实际完整包装单元/部分，记录实际状态/组成及原厂内含物；独立计量同一留存部分状态变化，不得由库存余差反推。保留全部实物毛移动。同一实体实发/退回须是 cp_logistics 查看同一不可变原始 ledger_ID/record_ID；接收方入库、实际服务完成及计量来源是不同记录。接收方须提供实际唯一部分谱系、下游最终完整去向、独立实测全部原生已完成 kg 与来源 V，以及全部直接专用准备/活跃/等待/中断阶段时钟/资源/原生 B/D/V，包含部分/零完成期间。记录每个阶段边界、所有权及计量缺口；缺区间/资源/谱系则不得声称完成，不得插值或置零。按 c_residual 核对持有库存并恢复实际完整/部分来源向量；收据不是处理证据。 | kg;h；原时钟 s | 每个部分、毛移动、来源阶段及独立观测截止 | 归属池、历史持有库存及全部后续完成/更正子记录 | 柜区持有者至实际接收方最终末端去向；链接原所有者 | 每参考流 | 称量/校准/适用状态检验、接收方实际最终去向及原生来源记录、专用时钟/能源和阶段包含关系、独立实盘库存 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | all inventory rows | 所有非参考行将卡片表达式中独立采集的归属分子除以 Q，且仅一次。产出 retail_service 的 1 Item(s) 是方法定义，不是采集总量。除法前分子采用各卡单位。有条件且已证明不存在时可为零，未知不得为零；保留所有来源/所有者/池/版本及有符号更正。 | Q;cp_retail;cp_support;cp_logistics;cp_residual | 每参考流交换数量 |  |
| c_origin | failed_head | N_F 计算唯一原始 F 包装单元，不是发货次数。W 在固定原供应方放行门采用物品数量/Item(s)：D_W 为实际原生生产来源中独立实测的全部同SKU合格完整包装单元，B_W 为逐原始F包装与该来源独立匹配的1 Item(s)；或先按同g/source_ID/version汇总唯一F数量并仅恢复该组一次，不能对每原件重复使用整组数量，W=B_W/D_W*V_W。不得将 D_W 设为目标 Q。原进货 I 为供应方门至首次零售收货的专用道路托运：对每个原件 j（含箱体/原厂内含物）冻结独立实测同状态原始收货毛 kg m0_j。每载货路段按实际 (m0_j/1000)*d_s t*km 归属原件 j；实际关联空车 km 和静止消耗资源 h 按该托运 r_j=m0_j/sum_all_originals m0_j 归属。B_I、D_I、V_I 分别指每个具名载货/空车/等待阶段的原件实际活动、独立实测原生分母及同原生单位的完整向量；I=sum_stages B_I/D_I*V_I。对原件 j 的各阶段数量除以独立实测原生载货t*km、空车km、等待h的 D，再乘对应完整原生向量并求和。不接纳共享其他所有者载荷。仅对 F 原件在原收货门于 failed_head 中恢复 W+I 一次；运输过程不得另计该 I。若 W 经证明含精确同一原始 I 阶段，保留该已证一个内含阶段并省略单独添加。保留实际原来源/托运/所有者/归属池/版本及全部 S/F/T/O 原件份额，不得以之后废物 kg 或库存余差代替 m0_j。 | N_F;Q;B_W;D_W;V_W;m0_j;d_s;B_I;D_I;V_I;cp_retail | N_F/Q 及原始 (W+I)/Q 之和 |  |
| c_meter | site_ac | 每个实际同一仪器且无复位分段采用 E_segment=read_end_kWh-read_start_kWh+correction_kWh；correction_kWh 是适用校准给出的真实值减示值之有符号更正，且仅一次。在观察到的复位/换表边界分段，采用实际旧表终点/新表起点；不得跨表相减或二次复位更正。父表仅扣除经证明内含的子表分段值，且仅一次。直接细分柜区电路；共享且未内含的公共区域照明/设备电路分段，采用 a_space 的实测全部所有者净地面时间分数，包含空置/闲置面积。剔除经精确证明为同一内含资产/服务阶段后，将这些归属分段求和为 E_site_kWh。没有完整阶段计量证明的混合电路不完整，不得按销售额分配。互相独立的表不得相减。仅一次换算 MJ=3.6*E_site_kWh。校准、覆盖或内含阶段电耗未知则不完整。 | read_end_kWh;read_start_kWh;correction_kWh;cp_support | E_site_kWh 及 site_ac 的 MJ |  |
| c_asset | asset_building;asset_shelving;asset_counter;asset_truck;asset_scale;asset_survey;asset_clock | 对每一实例 a 和互不重叠区间 i，duration_i=end_i-start_i，单位秒，h_i=duration_i/3600。建筑/货架 e_a=sum_i h_i*owned_area_i，专用设备 e_a=sum_i h_i*owned_device_share_i；有据配置期间 owned_device_share_i=1，区间外为0，且须闭合完整所有者时钟。f_a=e_a/L_a，L_a 为同一原始单位/对象范围下独立证明的预期总暴露量，L_a>=实际累计 E_a，且 sum_all_owners_periods f_a<=1。A_class=sum_a f_a；负担为各实际完整资产来源的 sum_a f_a*V_a：BOM/制造、安装、实际修理/部件（含电源包及更换电池）/校准/基准资源及其运输、仅一次的末端来源，排除已在 site_ac 或服务中的直接运行。预期寿命/来源变化替换全部原始历史及旧 Q；退役以最终实际总 E_a 替换 L_a 并守恒所有所有者。未分配余量保持不完整，不得落在最后使用者。末端来源沿用同一寿命责任一次，不得另乘一次制造分数。 | end_i;start_i;owned_area_i;owned_device_share_i;L_a;E_a;V_a;cp_support | A_class 及 sum_a f_a*V_a |  |
| c_service | managed_pos;hvac;clean_complete;clean_partial;sanitary | 逐独立实测来源应用 a_services，再取固定目标份额。H_pos=实际配置终端 h 之和；Z_hvac=实际柜区受调节 m2*h 之和；C_clean=归属柜区实测已完成清洁遍次 m2 之和；H_clean_partial=专用实际未完成阶段 h 之和；H_sanitary=按 a_sanitary 归属的实际预约厕位 h 之和。不同来源/阶段/时钟记录保留各自来源依据。完成清洁遍次时，将原事件此前所有部分阶段历史替换为包含这些已执行阶段的完整 B/D*V_native 来源；在旧所有者/池/Q 中冲回旧部分向量和数量，不得叠加。未使用的未来预约小时不是已执行小时；已消耗资源的不可用/闲置小时仍属实际活动。 | B;D;V_native;H_pos;Z_hvac;C_clean;H_clean_partial;H_sanitary;cp_support | 服务卡分子及完整归属向量 |  |
| c_freight | loaded_freight;empty_freight;idle_freight | 采用零售商负责的专用道路任务，包含实际供应方退回、转移、拒收及废物载体运输。原生来源区分载货 t*km、空车 km 及静止消耗资源 h，并按原阶段 ID 相互排除。每一载货路段 s 测量全部货物实际同状态毛载荷 kg m_s 与距离 d_s；T_loaded=sum_s (m_s/1000)*d_s，直接归属本专用任务。空车返程/调位路段保留 K_empty=实际实测 km 之和，归属原任务；H_idle=实测静止秒数/3600 之和，归属同一任务，包含失败/无载货任务。本有界方法不接纳与其他所有者共享载荷；实际共享则不完整。原进货 I 仅在 F 时归 c_origin，不归这些分子。逐完整原生来源采用独立实测 B/D*V_native 恢复，包含车辆、能源、维护、计量和末端阶段；不得仅由目标载荷推出原生 D。排除买方自聘交接后出行，但不得排除零售商负责路段。 | m_s;d_s;K_empty;H_idle;B;D;V_native;cp_logistics | T_loaded;K_empty;H_idle |  |
| c_residual | discard_head;complete_head_treatment;partial_head_treatment | 独立计量实物发出 D_head、载体实退 kg、接收方入库 R_head 及唯一原始处理前部分的最终完全处理 U_head。它们按定义并不相等；历史库存可使 D_head=0 而 U_head>0。保留每一部分 original_Q/所有者/来源版本。持有量预测期末=期初+产生+实物退回+独立计量同一留存部分的状态变化-发出-确认失踪；实盘期末独立采集；residual=实盘-预测，正值为未解释多出，负值为未解释短缺。余差不得创建排放/转移。完成服务恢复 B_U/D_U*V_U，其中 B_U 为实际唯一匹配已完成处理前 kg，D_U 为独立实测全部原生已完成 kg；不得再乘发出/入库比例。完成前采用直接专用阶段：记录每个准备/活跃/等待/中断区间端点及计量资源/来源，H_head_partial=sum 区间秒数/3600；原生部分 D 为独立实际专用阶段 h，来源完整为 B_H/D_H*V_H，即使 U_head=0 也包含实际消耗的入库前/非处理资源。不得采用质量时间积分或假定缺失区间。最后核实完整去向时，将原部分历史替换为含这些已执行阶段的完整来源，并冲回旧部分所有者/池/Q 的数量/向量。阶段登记将物理运输固定归 c_freight，将接收准备/中断/等待/最终处理/后续末端阶段精确归于一个部分/完整版本；不得重复计运输或阶段。谱系/时钟/接收方下游去向缺失则不完整。 | D_head;R_head;U_head;H_head_partial;open;generated;physical_returns;independently_measured_same_retained_portion_state_change;dispatched;confirmed_missing;observed;B_U;D_U;V_U;B_H;D_H;V_H;cp_residual | D_head;U_head;H_head_partial 及守恒去向/来源历史 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | 每个未绑定行在绑定前须取得官方直读：精确对象/状态、Product/Waste 角色、属性/单位、供应方边界，若为基本流则含接收介质。数量/属性支持不能绑定套件/服务。交流电采用官方供应方/电压未特指、使用点、1 MJ 净热值基准的 Product 身份；实际供应方/电网因子另取。不得以主体材料代替完整机头/资产/载体。 | 具状态、精确名称、类型、参考链和完整性证据的官方直读记录；实际实体规格 |
| dq_kit | retail_service;failed_head | 计 Q 前须满足 cp_retail 实际个人/私人非经营店内一个套件准入；此证据缺失或冲突须未验证，不得自动称零售。每池仅准入一种冻结的实际 OEM kit_SKU/配置及区域电气铭牌，按原厂型号匹配文件核实标准型、中厚物、半干式、单针平缝及原厂匹配直驱控制结构；AS-MS仅为案例名称，不是准入字符串。须有实际原厂装箱清单，列明机头/内置驱动、该 SKU 要求的匹配面板、控制盒及连接/附件组件（内置或分置），并列出出厂油状态、封签及完整数量。配置由原始厂家文件建立，不得依赖家族营销或零售商声明。区域错误、控制件混搭、缺件、开封或未证原厂包装不得进入 Q；保留资源并以 S/F/T/O 解决责任。厂家标称速度/功率/润滑描述不是现场实测消耗、净质量、油量或验收限值。 | 实际原厂装箱清单/版本/hash、批次/序号/铭牌/封箱及收货核对表 |
| dq_sources | cp_support;cp_logistics;cp_residual | 服务或资产只有具实际有界、分阶段原生来源、独立实测原生 D 和完整来源环境向量才可使用，包含全部适用能源、资产、维护、仪器/校准/基准材料、释放和最终去向。固定校准/基准/计时的实际来源能源状态及所有者；经证明属于父来源的资源仅计一次，不得视为免费。物种不明、仪器不完整或服务边界不匹配须保持不完整；不得虚构合格合同/供应方、数值容差、采样频率或法律限值。 | 实际原始来源记录、范围/阶段审核、仪器/来源校准及不确定性；供应方与核验人责任 |
| dq_measure | cp_support;cp_logistics;cp_residual | 每台实际仪器须有 ID、适用校准/溯源、量程/分辨率、不确定性和时间/状态覆盖；缺口在实际解决前使相关数量无效。在自身单位/状态基准上仅更正示值一次。实际完整载体 kg 须测量，不得由型号/件数或库存余差推断。本方法不得以温湿度记录仪推断连续验收或合规。若需要实际状态检验，须适合该数量/状态并在数据使用前确定；身份/状态未解决则该行不完整。 | 实际校准证书及原始观测、缺口、适用检验/状态证据 |
| dq_absence | all inventory rows | 对每个排除实际活动及条件行，记录整个相关期间、实体区域、房东/共享/临时/待机/闭店范围的发生/不存在证据。不发生记录须与缺失数据区分。来源内含流即使不另计直接行，也须在阶段登记可见。不得删除实际失败/空任务/闲置活动，或将未知供应方、接收方、制冷剂、电耗或去向视为零。 | 具独立支持记录且有责任人签认的经理/房东/供应方活动及阶段登记 |
| dq_bilingual | all inventory rows | 科学使用前比较完整英中文范围、逐卡精确身份/单位/方向/类型、限定信息的同时满足条件、公式和分母、原始字段以及规则义务/否定。生成 structured 的源/解析数组须保留每个协议和规范规则。aligned 翻译及 atomic/localized 标记报告本内容自审，不代表科学批准、现场验证或发布。 | 双语源/解析内容比较及待解决条件披露 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_accept | retail_service;cp_retail | 若缺实际 OEM 套件身份/内含物/电气/油状态/封签门槛、实际专业门店店内私人非经营自然人渠道及有佐证用途证据、独立实际合同有效性/完整解除记录、唯一最终有效 Q 或完整原件 S/F/T/O 责任闭合，拒绝声称数据集完整。不得把家族页面当库存/交易/装箱证据。Q 须为正方可归一化。 |  |
| v_quantities | all inventory rows | 逐卡核对方向/类型/属性/单位/原生分母及仅一次归一化；来源向量须有独立 B/D、原阶段互斥、完整所有者历史及有符号更正。多实例资产须有 sum_a f_a 与 sum_a f_a*V_a、同单位 e/L、全部所有者分数及最终历史替换。任何缺失分母、正或负未解释库存余差、缺暴露历史均未解决；schema 通过不能豁免。 |  |
| v_fates | discard_head;complete_head_treatment;partial_head_treatment | 独立核对实物 D、退回、R、U 及部分阶段，并关联原部分/状态/保管/来源历史与最终去向。U 服务与 D Waste 是不同对象；本期无 D 的历史 U 仍纳入。仅收据、缺下游完成证据或遗漏部分/非处理资源均不能满足完整性。所有完整/部分/运输阶段向量及更正冲回须使精确原来源仅计一次并守恒。 |  |
| v_completion | all inventory rows | 未绑定身份保留为明确候选缺口，绑定前须逐行完成。声称结果完整或获批准前，须取得并核对实际门店/供应方、完整原生来源/D、OEM 套件文件、全部数量、计量、分配、下游去向和独立科学审查。本 PCR 或有限检查不构成法律、性能、现场或科学批准。 |  |
| occurrence_proof | all inventory rows | 每个条件活动/不发生结论须保留责任人、原始完整覆盖期/场地/共享房东范围、开闭端点、设备/采购/活动台账和独立观察；以完整事件集合及两端库存/仪表/状态证据对账，不能把无发票、无记录或未知当零。实际正来源且原生D缺失/非正、身份/阶段不全或Q=0时保留全部活动并标不完整。逐g/source版本保留完整W/I与原件状态责任，不得以案例数据覆盖新型号。 | |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 经实际审查后，采用完整独立来源并披露不确定性的精确准入套件/路线/归属池 |
| excluded_use | 整叶覆盖、制造或缝纫性能比较、安装/远程/批发/试缝路线、现场/科学/法律批准 |
| required_metadata | 全部参考限定信息；原始 ID、来源/原生单位/B/D/向量/阶段登记；柜区/仪器/资产/供应方/所有者/归属池/截止/版本及更正历史 |
| required_quality_disclosure | 全部未绑定行身份、尚未取得的实际来源和数量、计量及责任缺口、范围限制及待科学/现场审查；不得置零替代 |
| update_trigger | 任何套件/地区/状态/渠道/来源/D/阶段/寿命/数量/截止/验收/退回/去向或身份修订；将原始历史传播至全部受影响旧 Q |


## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-retail | official_guidance | UNSD, CPC Version 3.0, subclass 62288. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62288 | 仅用于列举的446组背景；更窄服务范围，不代表整叶身份 |
| un-cpc-sewing | official_guidance | UNSD, CPC Version 3.0, subclass 44621. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44621 | 非家用/非书刊装订缝纫机分类背景；不作逐SKU海关结论 |
| juki-canada-model | handbook | JUKI Canada, DDL-8000A Series, manufacturer product/model table. https://juki.ca/ddl-8000a-series | 仅用于 AS-MS 标准型/中厚物/半干式型号区分；不证明机头套件BOM、地区等价、门店库存、质量或LCI |
