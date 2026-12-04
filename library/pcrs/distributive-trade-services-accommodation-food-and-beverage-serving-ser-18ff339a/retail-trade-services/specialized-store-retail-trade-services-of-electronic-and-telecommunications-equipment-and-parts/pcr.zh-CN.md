---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-electronic-and-telecommunications-equipment-and-parts
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 非网管千兆桌面交换机原封包实体电子设备店零售

## 1. 范围与适用性

本候选方法覆盖全新原厂密封声明RJ45端口数的10/100/1000Mbps非网管非PoE桌面以太网交换机，含匹配地区外置电源适配器、指南及完整原包装，实体电子专门柜台最终消费者零售，适用受支持的b_scope及class_scope规则。品牌/型号、硬件版本、国家/插头/线缆及实际外壳/电路板/部件/适配器/BOM为g字段，不设TL-SG105/Nordic门槛。非网管非PoE千兆桌面架构定义本类；实际RJ45端口数为配置参数，网管/PoE/路由/机架在范围外。一完整交换机/适配器/指南/包为一服务，不按端口或重复原适配器制造。须自身实际OEM批次/BOM/说明，不默认功率质量寿命环境合规；保留电子POS银行卡收据和实际R32分体空调，不商品通电演示配置。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-electronic-and-telecommunications-equipment-and-parts |
| classification_refs | CPC 3.0 62285; narrower; Specialized store retail trade services, of electronic and telecommunications equipment and parts |
| covered_products | 全新原厂密封声明RJ45端口数的10/100/1000Mbps非网管非PoE桌面以太网交换机，含匹配地区外置电源适配器、指南及完整原包装，实体电子专门柜台最终消费者零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 网管/PoE/路由/机架或非桌面交换机；单件/计算机/AV/二手开封；批发网购配送演示配置及b_gates不兼容路线 |
| representative_product | TL-SG105，5 个 RJ45 千兆端口，地区适配器和指南；实物版本须匹配；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 实体专业店收货、储存、电子 POS 支付和电子收据、柜台交付；R32 电驱动分体空调及支持 |
| market_state | 全新原厂封装完整包；不通电演示或配置 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 提供 b_scope 的特定完整商品柜台零售服务 |
| 数量要求 | 一次最终有效验收交付 |
| 性能要求 | 匹配实际地区、硬件版本、未开封配置及双方签署验收；无未解决拒收或验收商业撤销；有效销售的临时保管另按 b_ledger 追踪 |
| 使用寿命或周期 | 从原供应商发运责任至最终有效交付，并追踪后续责任更正；不声称设备使用寿命 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一套原厂封装非网管千兆桌面交换机的柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 场址和期间; p/version; 原件及验收身份; 地区和硬件版本; 适配器及线配置; 完整包; 电子 POS 和电子收据; 所有来源 B/N/D 和门; Q; 退回或损失历史; 实际支持系统; 待解决身份及科学审查; configuration_ID; 实际RJ45端口数、非网管非PoE千兆桌面架构、硬件版本、匹配外置适配器/线缆/指南/包装; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | reference product | 物品数量 | Item(s) | 参考服务为可独立验收的一次完整事件；Q 是原始责任池的实际最终有效事件数；所有卡最终均每参考流，按 calc_normalize 只除一次 Q。不得用未定义的集合冒充计数。 |
| m_energy | electricity | 净热值, 低位热值 | MJ | 使用点实际 kWh 按 3.6 转为 MJ，仅为单位换算；保留仪表段、来源和包含关系。 |
| m_source | all inventory rows |  |  | 逐卡原生流属性和单位以卡为准，不在通用元数据中混合单位。资产 f 的暴露和寿命使用同维度，原生服务 D 与实际目标量独立；禁止把质量、小时、距离或运输功伪装成 Item(s)。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原供应商发运门；每个原件的完整配置、责任及独立 W/D |
| starting_condition_role | upstream_boundary |
| product_classification_scope | 62285 中网络通信设备的窄子集；不覆盖整个分类叶 |
| recursive_input_rule | 继续转移保留同一原件 W/I；禁止递归重复添加零售服务或商品制造 |
| upstream_dataset_requirement | 原生完整来源 B、实测 N、独立 D、门和包含阶段；缺失则不完整 |
| disclosure | 增量零售；成功商品制造及顾客使用排除；失败原件 W/I 依责任恢复；实际场址和合同待采 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：实际RJ45端口数、非网管非PoE千兆桌面架构、硬件版本、匹配外置适配器/线缆/指南/包装。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 | tplink-sg108-class |
| b_scope | retail | 用于实际专业电子设备实体店，POS银行卡支付、柜台交付电子收据，向最终消费者销售全新未开封完整原厂声明端口数的10/100/1000Mbps非网管非PoE桌面以太网交换机包。整包含交换机、匹配地区外置电源、指南及实际全部线缆包装。品牌/型号/地区/硬件版本为g字段，不设TL-SG105/Nordic唯一门槛；核验实际地区标签/BOM、电源输出输入插头说明及版本特定完整组分来源。内容/版本/地区冲突适用前解决，不从案例页推功率质量寿命环境绩效法律限值。排除网管PoE路由机架其他口数结构、零件AV计算机二手开封批发网购配送及通电演示配置。现有实际R32空调和服务来源b_gates仍强制。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | `tplink-tl-sg105-nordic` |
| class_scope | all inventory rows | 可复用类别：全新原厂密封声明RJ45端口数的10/100/1000Mbps非网管非PoE桌面以太网交换机，含匹配地区外置电源适配器、指南及完整原包装，实体电子专门柜台最终消费者零售。品牌/型号、硬件版本、国家/插头/线缆及实际外壳/电路板/部件/适配器/BOM为g字段，不设TL-SG105/Nordic门槛。非网管非PoE千兆桌面架构定义本类；实际RJ45端口数为配置参数，网管/PoE/路由/机架在范围外。一完整交换机/适配器/指南/包为一服务，不按端口或重复原适配器制造。须自身实际OEM批次/BOM/说明，不默认功率质量寿命环境合规；保留电子POS银行卡收据和实际R32分体空调，不商品通电演示配置。 采集前按实际OEM/制造场址、地区型号及硬件版本、声明RJ45端口数的10/100/1000Mbps非网管非PoE架构、外壳/电路板/部件BOM、外置适配器输入输出/插头及实际随货线缆配置、原指南包装、批次序列号和封口证据固定g。须取得实际版本特定的交换机、匹配适配器及每项随货组成的完整供应方来源并只计一次，不得把TL-SG105功率、钢外壳、无风扇结构、电源额定值、环境宣传或标称质量复制给另一型号。硬件/电源/BOM版本变化须有自身来源分层。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。各g的Q_g为独立对账的最终有效服务计数，A_r_g为其原始归属分子。同质数据集采用A_r_g/Q_g。披露构成的同类混合汇总在全部原来源和主体归属后采用sum_g A_r_g / sum_g Q_g，不得对已归一化的变体数据集作无权平均；保留每个g/来源/Q历史并只除一次。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-3-62285; tplink-tl-sg105-nordic |
| b_gates | all inventory rows | 增量零售边界从原供应商发运门及零售商接收责任开始；纳入可归属的实际入店运输、收货核验、储存、顾客服务、电子支付和收据、全部支持及失败活动、最终柜台验收，以及零售商承担责任的退回和废物历史。排除成功交付商品的制造、顾客出行及下游使用、安装或配置、通电演示、翻新、租赁、互联网或邮购履约，以及为转售或批发而进行的买方采购。同一原件仍为全新封装商品、后来符合最终消费者零售条件的转售，应保留全部历史，不因发生过退回而自动排除。原厂包装随商品交付，不假定额外购物袋。若实际使用额外购物袋、打印机、摄像设备、燃料、其他制冷剂，或发生本路线之外的活动，必须先有具体卡片和固定方法，才能判定完整；未知是否发生不等于不存在。 |  |
| b_ledger | retail | 使用同一不可变的原件 original_ID/record_ID 账本 GOODS，以及带版本的原始责任池 p；责任池与保管位置、日历月份不同。每个原件的当前状态只能属于 S（一次当前最终有效验收交付，包括有效销售的临时保管）、F（零售商承担责任、无当前有效验收的确证不可逆损失或判废）、T（继续承担责任且无当前有效验收的转移或实物退回）、O（尚未销售的持有，包括隔离）之一。真正的商业撤销使原验收失效，无论实物是否移动。销售和验收仍有效的临时保管、检查或回收，不得仅因发生实物退回就使 Q 失效；另记实际移动及目的。不撤销有效验收的财务更正不改变 Q。同一原件在撤销后再次最终有效验收，应替换已撤销验收，并保留全部先前资源。拒收、重复服务、内部转移和支付失败均不得产生 Q。Q 根据责任池 p 中独立的原件最终有效验收记录计数，不取毛销售量、销售额、收据数或投入数量。Q=0 时保留全部实际活动且不能归一化。后续决定必须替换原 p、来源、去向和 Q 的版本及所有下游结果；不得建立新队列来丢弃既有资源。 实物原件在场数 P 须独立对账，不得用 S/F/T/O 状态变化代替：P_close_pred=P_open+sum physical_0to1-sum physical_1to0。0to1 仅为首次实收，或先前不在场原件的实际退入或转入。1to0 仅为最后仍保留的份额实际经顾客交付、退供或内部转出、实物移交废物区而离开，或经独立确证最后份额丢失。各原件事件的原因有限且互斥。没有实物移动的判废、撤销、财务或状态重标不得改变 P。部分或碎片移动保留 portion_ID 和实测毛量，只有首个份额进入或最后未弃置保留份额离开才改变 P。独立盘点实际 P_close，并另行核验完整合格包配置；在场不等于验收完整。P_residual=P_close_observed-P_close_pred（正值为不明在场增量，负值为不明缺失），须调查，不得发明移动、排放或来源。完整包废物卡只适用于实际完整、未拆解配置；部分或部件去向不得冒充完整包，在明确表示前保持不完整。 |  |
| b_sources | all inventory rows | 每项来源记录均须有 source_ID、不可变 ledger_ID/record_ID、边界、实际原生规模 N、独立原生参考量 D、完整来源清单 B，以及明确的纳入和排除阶段。先恢复 V=N*B/D，再归属给目标责任主体；不得从目标交付量、Q、废物接收量或目标产出来反推 D。完整设备或有界服务只有在实际配置或合同及原生计量明确时，才能保留为整体。优先直接物理划分。在整个期间调查所有服务区域、业主和共享系统、临时系统、待机及闭店时段的公用工程和设备来源。所选支持设计包括 R32 电驱动分体空调、POS、网络和资产；必须有完整调查，才能确认无燃烧设备或其他制冷剂。来源缺失、来源为正而 D 缺失或非正、责任主体缺失、活动未知，均保持不完整。 |  |
| b_containment | support | 保洁和卫生间服务的来源清单包含各自实际耗材、水、电、人员、设备、校准、维护、运输、排放及残余物完整处理，并须有分阶段记录。门店总表中已证明包含的这些数量只扣除一次；不得扣除彼此独立、不包含于总表的计量。上述服务排除已列入资产的门店地面和建筑资本。支付来源排除本地 POS、路由器和用电；宽带来源排除本地路由器；后台支持来源排除所有现场资源及其他已命名服务。每个实际供应商 B 必须公开其具体原子清单及全部阶段，不得仅为费用或不明向量。已包含处理须按 calc_waste 的独立 Dkg/Rkg/Ukg 和实际专用部分资源方法，链接不可变原始 WASTE ledger_ID/record_ID；SERVICE 只是读取同一实物来源一次，不是重复门店交换。缺少真实包含阶段证据时，不得使用整体服务捷径。人员实际工时按同一原始 person_ID/shift_ID 时间轴划分；不使用工资到排放的因子，不纳入通勤或食物。计量、参考标准和计时资源须在对应建筑、POS 或秤的原生来源中有实际来源、能源及责任记录，不得视为零负担。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 接收及最终柜台服务 | required | 按实际活动；不存在须完整证据 | foreground | 每参考流 |
| support | 门店设施及有界支持服务 | required | 按实际活动；不存在须完整证据 | foreground | 每参考流 |
| freight | 零售商承担责任的公路运输 | required | 按实际活动；不存在须完整证据 | foreground | 每参考流 |
| residual | 实物残余物保管及实际处理 | required | 按实际活动；不存在须完整证据 | foreground | 每参考流 |

### 过程：接收及最终柜台服务（`retail`）

#### 输入

##### 产品流

###### 原供应商发运门的原厂封装非网管非PoE千兆桌面完整交换机包（`failed_goods`）

本卡记录原供应商发运门的原厂封装非网管非PoE千兆桌面完整交换机包跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_goods 固定；身份未绑定时不得宣称已核实。

按 calc_failure 和 calc_normalize 计算 N_F / Q；仅对后来确认 F 的原件恢复原供应商发运门全新完整产品 W（不是当前废物输入）；入店 I 只使用原运输卡一次。

- 选定流：原供应商发运门的原厂封装非网管非PoE千兆桌面完整交换机包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_goods`
- 来源：`tplink-tl-sg105-nordic`

###### 带封口的完整瓦楞运输纸箱（`carton`）

本卡记录带封口的完整瓦楞运输纸箱跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_goods 固定；身份未绑定时不得宣称已核实。

按 calc_carton 和 calc_normalize 计算 G_p / Q；为首次零售使用或使用前确证失败的一个完整配置原纸箱，绝不是商品原厂初级包装。

- 选定流：带封口的完整瓦楞运输纸箱
- 流属性/单位：物品数量 / Item(s)
- 数量规则：G_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_goods`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一套原厂封装非网管千兆桌面交换机的柜台零售服务（`retail_service`）

本卡记录一套原厂封装非网管千兆桌面交换机的柜台零售服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_goods 固定；身份未绑定时不得宣称已核实。

1 Item(s)，一次最终有效柜台服务；calc_reference 独立确定 Q，不将任何投入或拒收固定为 1。

- 选定流：一套原厂封装非网管千兆桌面交换机的柜台零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_goods`
- 来源：`tplink-tl-sg105-nordic`

##### 废物流

##### 基本流

### 过程：门店设施及有界支持服务（`support`）

#### 输入

##### 产品流

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`（`electricity`）

本卡记录电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_meter 固定；身份未绑定时不得宣称已核实。

按 calc_meter 和 calc_normalize 计算 E_MJ / Q；仅为使用点能源，覆盖未证明已另包含的本地 POS、网络、照明、空调、计量和管理活动。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：E_MJ / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_meter`

###### 完整零售建筑主体及固定装修（`building`）

本卡记录完整零售建筑主体及固定装修跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_building / Q；A_building=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整零售建筑主体及固定装修
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_building / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整安装的零售仓储货架（`rack`）

本卡记录完整安装的零售仓储货架跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_rack / Q；A_rack=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整安装的零售仓储货架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_rack / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整零售服务柜台（`counter`）

本卡记录完整零售服务柜台跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_counter / Q；A_counter=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整零售服务柜台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_counter / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整电子收据 POS 工作站（`pos`）

本卡记录完整电子收据 POS 工作站跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_pos / Q；A_pos=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整电子收据 POS 工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_pos / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整本地网络路由器（`router`）

本卡记录完整本地网络路由器跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_router / Q；A_router=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整本地网络路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_router / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整安装的 R32 分体空调系统（`hvac`）

本卡记录完整安装的 R32 分体空调系统跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_hvac / Q；A_hvac=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整安装的 R32 分体空调系统
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_hvac / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整经校准电子台秤（`scale`）

本卡记录完整经校准电子台秤跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_scale / Q；A_scale=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整经校准电子台秤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_scale / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整货物搬运手推车（`trolley`）

本卡记录完整货物搬运手推车跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_assets 固定；身份未绑定时不得宣称已核实。

按 calc_asset 和 calc_normalize 计算 A_trolley / Q；A_trolley=全部实际实例 f_a_p 之和，来源=sum f_a_p*V_a，遵守 a_assets；不存在须有完整清点证明。

- 选定流：完整货物搬运手推车
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_trolley / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### POS 软件启用工作站接入服务（`software`）

本卡记录POS 软件启用工作站接入服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_software_p / Q；按 calc_service 记录实际启用的已认证工作站小时，来源含完整供应商软件、云及电子收据，排除支付、宽带、本地设备和用电。 仅应用一次 calc_normalize。

- 选定流：POS 软件启用工作站接入服务
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：X_software_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 固定宽带接入线路服务（`broadband`）

本卡记录固定宽带接入线路服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_broadband_p / Q；实际启用线路小时按 a_services 和 calc_service 归属。 仅应用一次 calc_normalize。

- 选定流：固定宽带接入线路服务
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：X_broadband_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 已执行电子支付授权尝试服务（`payment`）

本卡记录已执行电子支付授权尝试服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_payment_p / Q；按 calc_service 计数原始完整已执行授权尝试，包括拒绝。 仅应用一次 calc_normalize。

- 选定流：已执行电子支付授权尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：X_payment_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 专用支付处理实际消耗能力服务（`payment_partial`）

本卡记录专用支付处理实际消耗能力服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_payment_partial_p / Q；按 calc_service 记录实际占用的未执行或中断专用能力小时，与已执行尝试来源互斥。 仅应用一次 calc_normalize。

- 选定流：专用支付处理实际消耗能力服务
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：X_payment_partial_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 已完成零售地面单次表面清洁服务（`cleaning`）

本卡记录已完成零售地面单次表面清洁服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_cleaning_p / Q；按 a_services 和 calc_service，逐次实测已完成净清洁 m2。 仅应用一次 calc_normalize。

- 选定流：已完成零售地面单次表面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：X_cleaning_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 专用未完成保洁实际消耗能力服务（`cleaning_partial`）

本卡记录专用未完成保洁实际消耗能力服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_cleaning_partial_p / Q；按 calc_service 记录未纳入已完成 m2 来源的专用占用阶段小时。 仅应用一次 calc_normalize。

- 选定流：专用未完成保洁实际消耗能力服务
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：X_cleaning_partial_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 已完成如厕并洗手的使用服务（`washroom`）

本卡记录已完成如厕并洗手的使用服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_washroom_p / Q；按 calc_service 计数全部使用者唯一实际完成使用事件，匹配原始人员或班次或请求。 仅应用一次 calc_normalize。

- 选定流：已完成如厕并洗手的使用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：X_washroom_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 专用未完成卫生间使用实际消耗能力服务（`washroom_partial`）

本卡记录专用未完成卫生间使用实际消耗能力服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_washroom_partial_p / Q；按 calc_service 记录实际占用而未完成使用的阶段小时，与完整使用来源互斥。 仅应用一次 calc_normalize。

- 选定流：专用未完成卫生间使用实际消耗能力服务
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：X_washroom_partial_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 零售采购及销售核算管理服务（`backoffice`）

本卡记录零售采购及销售核算管理服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_services 固定；身份未绑定时不得宣称已核实。

X_backoffice_p / Q；按 calc_service 及 a_services 的固定边界记录实际交付人时，包括未成功请求。 仅应用一次 calc_normalize。

- 选定流：零售采购及销售核算管理服务
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：X_backoffice_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_services`

###### 纯二氟甲烷 R32 制冷剂补充品（`r32_makeup`）

本卡记录纯二氟甲烷 R32 制冷剂补充品跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_refrigerant 固定；身份未绑定时不得宣称已核实。

按 calc_refrigerant 和 calc_normalize 计算 R_in_p / Q；排除已包含的初始充注及任何来源已含供应。

- 选定流：二氟甲烷制冷剂R32 `7a62f5d4-1037-46ec-b1af-52418a986c4b`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：R_in_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### 向空气释放的二氟甲烷 R32（`r32_air`）

本卡记录向空气释放的二氟甲烷 R32跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_refrigerant 固定；身份未绑定时不得宣称已核实。

按 calc_refrigerant 和 calc_normalize 计算 R_air_p / Q；必须有实际外部接收空气介质，回收不是释放。

平台原件未提供官方中文名称；此处保留原文名称。

- 选定流：HFC-32 `4d9a8790-3ddd-11dd-9ca4-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：R_air_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`

### 过程：零售商承担责任的公路运输（`freight`）

#### 输入

##### 产品流

###### 受容积约束的载货公路运输服务（`loaded_freight`）

本卡记录受容积约束的载货公路运输服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_freight 固定；身份未绑定时不得宣称已核实。

L_p / Q，按 calc_freight 和 calc_normalize；保留原始入店或退回责任及互斥原生阶段。

- 选定流：受容积约束的载货公路运输服务
- 流属性/单位：运输功（属性身份待核实） / t*km
- 数量规则：L_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

###### 公路车辆空驶调位服务（`empty_freight`）

本卡记录公路车辆空驶调位服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_freight 固定；身份未绑定时不得宣称已核实。

E_p / Q，按 calc_freight 和 calc_normalize；保留原始入店或退回责任及互斥原生阶段。

- 选定流：公路车辆空驶调位服务
- 流属性/单位：长度（属性身份待核实） / km
- 数量规则：E_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

###### 公路车辆实际怠速能力服务（`idle_freight`）

本卡记录公路车辆实际怠速能力服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_freight 固定；身份未绑定时不得宣称已核实。

H_p / Q，按 calc_freight 和 calc_normalize；保留原始入店或退回责任及互斥原生阶段。

- 选定流：公路车辆实际怠速能力服务
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：H_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实物残余物保管及实际处理（`residual`）

#### 输入

##### 产品流

###### 废弃原厂封装非网管非PoE千兆桌面完整交换机包的完整处理服务（`weee_treatment`）

本卡记录废弃原厂封装非网管非PoE千兆桌面完整交换机包的完整处理服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_waste 固定；身份未绑定时不得宣称已核实。

按 calc_waste 和 calc_normalize 计算 U_weee_p / Q；仅计已证明完整处理的唯一原始预处理份额，原生 D 为全部完整处理 U。

- 选定流：废弃原厂封装非网管非PoE千兆桌面完整交换机包的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_weee_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废弃原厂封装非网管非PoE千兆桌面完整交换机包的专用完成前处理能力（`weee_partial`）

本卡记录废弃原厂封装非网管非PoE千兆桌面完整交换机包的专用完成前处理能力跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_waste 固定；身份未绑定时不得宣称已核实。

按 calc_waste 和 calc_normalize 计算 H_weee_partial_p / Q；为实际专用占用的入场前或未完成阶段，即使 U=0 也保留。

- 选定流：废弃原厂封装非网管非PoE千兆桌面完整交换机包的专用完成前处理能力
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：H_weee_partial_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 带封口的废弃瓦楞运输纸箱的完整处理服务（`cardboard_treatment`）

本卡记录带封口的废弃瓦楞运输纸箱的完整处理服务跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_waste 固定；身份未绑定时不得宣称已核实。

按 calc_waste 和 calc_normalize 计算 U_cardboard_p / Q；仅计已证明完整处理的唯一原始预处理份额，原生 D 为全部完整处理 U。

- 选定流：带封口的废弃瓦楞运输纸箱的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_cardboard_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 带封口的废弃瓦楞运输纸箱的专用完成前处理能力（`cardboard_partial`）

本卡记录带封口的废弃瓦楞运输纸箱的专用完成前处理能力跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_waste 固定；身份未绑定时不得宣称已核实。

按 calc_waste 和 calc_normalize 计算 H_cardboard_partial_p / Q；为实际专用占用的入场前或未完成阶段，即使 U=0 也保留。

- 选定流：带封口的废弃瓦楞运输纸箱的专用完成前处理能力
- 流属性/单位：时间（属性身份待核实） / h
- 数量规则：H_cardboard_partial_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废弃原厂封装非网管非PoE千兆桌面完整交换机包（`weee`）

本卡记录废弃原厂封装非网管非PoE千兆桌面完整交换机包跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_waste 固定；身份未绑定时不得宣称已核实。

按 calc_waste 和 calc_normalize 计算 D_weee_p / Q；为实际发运毛载体质量，不是供应商 W 或完整处理 U。

- 选定流：废弃原厂封装非网管非PoE千兆桌面完整交换机包
- 流属性/单位：质量 / kg
- 数量规则：D_weee_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 带封口的废弃瓦楞运输纸箱（`cardboard`）

本卡记录带封口的废弃瓦楞运输纸箱跨越本过程边界的具体交换。对象及来源范围按其数量规则和 cp_waste 固定；身份未绑定时不得宣称已核实。

按 calc_waste 和 calc_normalize 计算 D_cardboard_p / Q；为实际发运毛载体质量，不是供应商 W 或完整处理 U。

- 选定流：带封口的废弃瓦楞运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：D_cardboard_p / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集数据计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_space | support | 每项来源的区间 i 只计算一次 end_i-start_i。建筑和按地面服务的空调或照明剩余量，按全部受益方实测占用或保留的净地面 m2*h 分配，包括失败、空置、闲置和闭店时段的保留份额。货架暴露按每个 shelf_level_ID 的实际净承托面积计算：在同层内合并多边形并扣孔，再汇总所有不同层，即使各层 XY 重叠也相加。柜台按实测净工作表面 m2*h。POS、路由器、空调机组、秤和手推车来源按实际物理设备小时乘同区间完整的责任保留份额分配；空调设备份额采用其服务地面的保留份额。净空间份额和设备保留份额必须覆盖所有受益方，不得剔除未知部分后重新归一。专用计量仍直接归属，但须保留全责任主体闭合。 |  |
| a_assets | building;rack;counter;pos;router;hvac;scale;trolley | 每个真实资产 a 的 cp_assets 固定其唯一卡片、完整物料清单和来源 V_a=N_a*B_a/D_a（实际原生规模 N_a 和独立原生 D_a），以及互不重叠的制造、安装、实际维修或配件或校准或运输、终末阶段。排除运行资源，以及已直接记录的 R32 供应和释放。暴露量 e_a_p 与独立有证据的预计总寿命 L_a 必须使用完全相同的维度、几何和物理时间轴，f_a_p=e_a_p/L_a。A_row=sum_a f_a_p*1 Item(s)；来源向量=sum_a f_a_p*V_a，不得让不同实物共用任意代表性 V。跨全部责任主体和期间的份额和须 <=1，L_a >= 已观察的总暴露。保留完整原始时间轴、闲置责任和有符号更正。每次独立证据支持的L_a或V_a/来源阶段修正均立即以带符号更正替换全部原责任主体/p/版本/Q历史，不只改变未来份额。报废时用最终实际总暴露 E 替换预计 L，并替换全部历史份额及 Q 结果；不得将无责任主体的余量分给报废时受益方。终末来源和载体须按与 calc_waste 相同的方法具备独立实物 D/R/U 及实际专用部分资源阶段；仅按该寿命责任纳入 V_a 一次，不再次乘制造份额；缺失的实际或预测阶段须披露，不得作为已核实的零。 |  |
| a_services | support | POS 软件接入按实际启用的已认证工作站小时，固定为完整供应商软件、云、备份、更新和电子收据来源，独立 D 为全部启用工作站小时；排除支付处理、宽带和本地硬件或用电。宽带的原生单位为一条已启用固定接入线路的一小时，运营商网络来源 B/D 的独立分母为线路小时；按全部已连接责任主体实测保留带宽份额划分同一原始线路时间轴，包括闲置保留，停用时段另记。支付将每次原始已执行授权尝试计数一次，无论批准或拒绝；完整原生 D 为全部已执行尝试。失败或未执行但实际消耗的处理器保留能力使用单独 h 卡；未来预约不是消耗。保洁按实测已完成的净表面单次清洁面积 m2，D 为全部已完成 m2；中断作业按专用、实际占用的处理线或人员能力 h 及其独立来源记录。卫生间以完成一次如厕并洗手的使用事件为单位，D 覆盖所有使用者；中断使用以单独实际消耗 h 记录。每个实际使用者必须匹配：员工 person_ID 对应原始 shift_ID 和班次人时责任，访客或顾客对应原始 request_ID，包括未购买请求；访客不得借用员工班次。后台仅按采购、销售核算和排班管理的实际交付人时；同一时间轴的所有受益方，包括未成功工作，均保留于 D。其余服务责任在此固定：POS 软件采用与 POS 资产相同的实际工作站保留时间轴；每次支付尝试归属原始请求及 p，实际未执行能力也归属同一原请求保留，不得只向成功授权分配。保洁完成面积及专用部分小时采用 a_space 中同次清洁的实测地面保留面积份额。卫生间事件或部分小时按上述真实使用者归属，员工份额采用实际原始班次人时划分。后台小时按同一人员实际原始任务、请求或保留时间轴直接归属全部责任主体，包括闲置保留任务。每个专用阶段明确一个实际 capacity_instance_ID 或 staff_ID 及其独立计量时间轴和来源；多个实例各自数量和向量相加。完整与部分执行来源须对应互斥的实际阶段。 |  |
| a_freight | loaded_freight;empty_freight;idle_freight | 固定采用受容积约束的公路承运：测量每个原始托运件包含实际载体的保留外接长方体体积，以及每段承载能力。每段载货行程 volume_share_p=sum_p 互不重叠的实测保留体积/all_slot_volume；all_slot_volume 为实测物理槽位能力，必须完整划分为全部托运件及具名空置或保留槽位。保留重叠或能力缺失时拒绝完整性。空驶或怠速致因请求按同一路线致因保留窗口计算 request_volume_time=reserved_volume*(request_reservation_end-request_reservation_start)/3600，caused_request_volume_time_share_p=sum_p request_volume_time/sum_all_caused_requests request_volume_time；保留原始路线致因记录及全部请求责任主体。目标载货数量为该比例乘实测全车承载吨数再乘实际道路 km，不得再乘一次目标吨数。空驶调位使用实测车辆 km；怠速使用实际发动机开停 h，并匹配相应原生承运来源。空驶和怠速按造成该路线的全部原始发运请求的实测保留容积时间归属，包括失败或空置保留，不得仅分配给成功交付。每个 t*km、km、h 原生阶段的来源 N 和 D 均须独立实测。入店 I 对原件 S/F/T/O 均按原始责任记录一次；供应商 W 在同一个入店运输门之前结束。资产或服务已包含的运输段凭确切阶段证据排除。退回保留原运输历史，不再次产生制造。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_goods | retail | retail_service;failed_goods;carton | 原始事件及来源账本 | GOODS ledger_ID/record_ID; original_ID; p/version; region; hardware_version; configuration_g; actual OEM/site/full switch-adapter-components BOM/source version; original guide/packing and seal evidence; label/BOM; adapter/plug/lead; supplier/source_ID; receiving/dispatch times; original acceptance_ID/status; physical_return_ID; financial_reversal_ID; S/F/T/O; actual_custody_gate/event/purpose; commercial_cancellation; portion_ID; physical_0to1/cause; physical_1to0/cause; P_open; P_close_observed; qualifying_complete_configuration; N_F_o; B_W_o; D_W_o; N_W_o; carton_ID/configuration; carton_dispatch_gate; G_event_kind; pre_use_failure_evidence; source_stage_keys; B_bundle; B_goods_inner; B_outer; B_postdispatch_freight; G; N_carton; B_carton; D_carton; reserved_volume | 由门店库存保管人负责。在每个实际门和时间采集原件收货、移动及决定；以独立 POS 最终验收、实物盘点、退回和确认损失证据对账。保留原生发运来源 B_W/D_W 及同一入店运输定位。首次使用时确认实际完整纸箱及封口配置，按实测保留外接体积记录全部责任主体。不得从厂家网页推断质量或交易。 汇总执行：按 calc_reference、calc_failure、calc_carton 得 Q、N_F、G_p；保留所有 p，包括 Q=0 | Item(s) | 每次事件；期初或期末及每次更正 | 原始接收至最终去向及全部替换 | 所选门店及原始供应商 | 每参考流 | 签署原始库存、POS 验收、标签批次物料清单照片和完整来源账本 |
| cp_assets | support | building;rack;counter;pos;router;hvac;scale;trolley | 资产暴露及原生来源 | ASSET ledger_ID/record_ID; asset_ID; row_id; BOM; source_ID; N_a; B_a; D_a; V_a; stage_ID; calibration_resource_ID/energy_state; original_clock_start/end; start_i; end_i; same_i_geometry_or_1; shelf_level_ID/polygons/holes; same_i_owner_share; p/version; L_a/evidence; actual_total_E; signed_correction | 由设施工程师和门店保管人负责。测绘净地面、货架各层及柜台表面；逐个清点实际设备，固定配置、独立来源、寿命证据和连续安装或保留时间轴。用已映射并校准的计时资源测量事件边界；每个区间覆盖所有责任及闲置份额。建筑来源包括主体或固定装修、灯具和固定公用工程仪表，排除另列可移动资产及空调；POS 为用于电子收据的完整平板和扫码工作站，排除网络路由器；秤包含实际参考或校准服务。采集制造、安装、维修、运输和终末的完整来源阶段及其原生 N/D；任何记录仪或时间标准须映射至真实父来源，并记录实际能源状态。 汇总执行：calc_asset 得 A_row 及 sum f_a*V_a，再经 calc_normalize 每参考流归一化；不得丢弃闲置 | Item(s) | 每个资产或区间边界；每次维修及寿命修订 | 跨所有责任主体、场址和期间的完整资产寿命 | 同一真实资产及同一层或几何集合 | 每参考流 | 测绘或时间轴闭合、原始物料清单及来源、独立寿命证据、校准和全责任历史 |
| cp_meter | support | electricity | 原始寄存器单位及换算 kWh 的电表分段账本 | METER ledger_ID/record_ID; meter_ID; circuit/serving_area; start_same_meter; end_same_meter; raw_register_unit; reset/replacement_endpoints; signed_true_minus_indicated_correction_kWh; register_multiplier_kWh_per_unit; contained_service_kWh; included_submeter_proof; same_i_owner_share; floor_m2h; supplier/mix/voltage/geography; N_electricity; B_electricity; D_electricity; calibration; coverage/gap | 由设施电工负责。每次责任主体或物理回路变化，以及观测到复位或更换时，记录同一仪表实际分段端点，保留运行、待机及闭店时段。映射回路、保洁或卫生间已包含计量及所有独立仪表。记录实际校准和不确定性，不得用额定功率乘假定小时。实际供电过程须与交流电流身份分开采集。 汇总执行：先 calc_meter 后 calc_normalize；服务视图复用同一不可变 METER 记录，不重复采集 | kWh | 每段或责任变化及期间端点 | 包含闭店时段的完整来源时间轴 | 全部服务回路及已包含的供应商阶段 | 每参考流 | 可追溯读数或端点、仪表拓扑、校准、供电凭证及全责任闭合 |
| cp_services | support | software;broadband;payment;payment_partial;cleaning;cleaning_partial;washroom;washroom_partial;backoffice | 供应商原生阶段账本 | SERVICE ledger_ID/record_ID; contract_ID/version/scope; source_ID; native_unit; stage_ID; request_ID; capacity_instance_ID/staff_ID; attempt_ID/executed; access_ID/person_ID/shift_ID; line_ID/enabled_clock/reserved_bandwidth; completed_surface_visit_m2; completed_access; delivered_person_h; start/end; dedicated_occupied_h; N_s; B_s; D_s; owner_share_s; included_METER_record_ID; utility/asset/consumable/calibration/transport/fate_records; gaps/error | 由实际供应商和门店合同负责人共同负责。取得真实固定合同、完整原生阶段清单及独立 D；仅发票或费用不足。记录每次执行、失败或未执行资源阶段及实际占用能力时间轴，覆盖全部原生受益方，完整或部分阶段互斥。保洁逐次测量实测净表面的已完成清洁面积；卫生间逐个匹配真实使用者及原始员工班次或顾客请求。仪表链接引用同一物理事件完全相同的不可变 METER ledger_ID/record_ID；供应方交付与门店接收的不同记录仍保留独立来源。中断阶段须有专用划分及完整谱系、时间轴和误差，否则不完整，禁止缺失=0。 汇总执行：calc_service；逐卡原生单位由 a_services 和卡固定，此处 h 仅为协议采集时间轴；每个原生 X_s_p 只归一一次 | h | 每次请求或使用或尝试或线路或阶段边界 | 完整原始合同阶段及全部更正 | 实际服务供应商和现场接口 | 每参考流 | 实际合同边界、原始 B/N/D、公用工程包含证明、全责任时间轴或事件闭合及独立处理证据 |
| cp_refrigerant | support | r32_makeup;r32_air | 具体 R32 事件账本 | REFRIG ledger_ID/record_ID; HVAC_asset_ID; label/pure_R32_identity; cylinder_ID; weighed_addition; recovery/internal_transfer; control_volume_ID; target_circuit_inside_boundary_evidence; boundary_port_role; technosphere_transfer_ID; stream_ID; stream_direction; stream_active_start/end; same_stream_dry_basis; common_clock_ID; t_i; t_next; q_out_j_i; c_out_j_i; q_in_k_i; c_in_k_i; u_q_out_j_i; u_c_out_j_i; u_q_in_k_i; u_c_in_k_i; u_dyn_i; J_i; u_capture_i; u_spatial_i; u_lag_i; qualification_test_ID/geometry/range; true_indicated_dynamic_series; external_path_evidence; enclosure_capture_mixing_bypass_qualification; event_start/end/tails; analyser_response/cadence/gaps; time/gate; receiving_air_compartment; served_floor_share; instrument/calibration/uncertainty; supply_source_ID; N_R32; B_R32; D_R32; repair_stage_source | 由有能力的空调服务供应商负责。确认实际 R32 标签和钢瓶纯度，使用经校准秤逐次称量补充量，回收和转移单独保留。采用 calc_refrigerant 唯一的干空气和 R32 直接质量通量及显式不确定性方法，须有实际捕集和空间混合、完整控制体入口和出口登记、每个实际入口和出口的独立总干气流量及同一流 R32 质量分数、同步流量及分析采样、完整事件及尾段时间轴的资格证据；不在以后另选工程因子。计量负责人和空调供应商共同签署实际动态资格证据及全部原始读数。仅物料平衡不符应保持未解决。链接资产来源排除项及全部服务地面责任历史。 汇总执行：先 calc_refrigerant 后 calc_normalize；不得重复初始充注或维修来源 | kg | 每次维修或释放事件 | 完整实际服务期间及后续更正 | 同一实际 R32 回路和空气接收环境 | 每参考流 | 标签、原始称重或证明、事件释放报告、校准及介质证据 |
| cp_freight | freight | loaded_freight;empty_freight;idle_freight | 运输段和请求原生来源账本 | FREIGHT ledger_ID/record_ID; carrier/vehicle_ID; original_ID; consignment_ID; request_ID; request_reservation_start; request_reservation_end; route_cause_record; leg_ID/gates; actual cuboid/reserved_volume; all_slot_volume; volume_share_p; total_carried_tonnes; road_km; caused_request_volume_time_share_p; vehicle_km; idle_h; native_N; native_B; native_D; included_stage_ID; instruments/calibration | 由实际承运人及零售物流负责人负责。实测载荷，测量实际占用或保留的外接长方体及全部槽位能力，用经校准仪器记录实际道路里程表或 GPS 距离及发动机时间。每个请求链接原始 GOODS 和责任 p，包括失败、退回、空驶、怠速。取得单独原生阶段来源，具备实际全责任 D，以及确切 W/I、资产和服务排除项。不得从产品营销假定运输因子或质量。 汇总执行：calc_freight；km 和 h 保持单独具名卡；t*km 仅为载货协议输出 | t*km | 每段或装载或保留或怠速边界 | 全部有责任的原始运输段，包括空驶及失败退回 | 零售商承担责任的公路承运人 | 每参考流 | 原始称重或距离或时间日志、能力测绘、门及阶段来源闭合 |
| cp_waste | residual | weee;cardboard;weee_treatment;weee_partial;cardboard_treatment;cardboard_partial | 实物载体及处理来源账本 | WASTE ledger_ID/record_ID; stream/state/composition; carrier_ID; original_portion_ID; original_owner/p/version; request_ID; measured_owner_portions; Dkg; physical_returns/matched_state_portions; Rkg; Ukg; held_open; generated; independently_measured_same_retained_portion_state_change; dispatched; confirmed_missing; observed_close; N_U; B_U; D_U; occupied_h; N_h; B_h; D_h; stage_start/end; split_merge_lineage; calibration/error; actual receiver/final_completion_proof | 由门店废物保管人、承运人和实际接收方负责。在声明的同一状态下，独立称量每次发运毛量、匹配退回、入场接收、完成处理的原始预处理份额，以及独立期初或期末实物库存。记录完整封装失败商品或明确的瓦楞纸载体，不另重复包含的金属或塑料。共享实物载体按单独称量的同状态原始份额归属，容器组件只计一次。实际子集或退回必须有匹配的已称量份额身份，不得假定份额不变。取得完整处理证明及原生全部完整处理 U 来源；另计专用部分处理或入场前实际能力阶段，覆盖完整时间轴和谱系。服务已包含的废水或残余物复用 SERVICE 中同一真实来源记录，不再形成第二个门店输出。 汇总执行：calc_waste；专用部分 h 单独记录，不换算成 kg；只归一一次 | kg | 每次移动或完成或阶段边界；独立期间盘点 | 原始产生至所有实际最终处理或退回及更正 | 门店及实际承运人或接收方 | 每参考流 | 秤校准及不确定性、签署移动或接收或完整处理记录、B/N/D 和独立库存闭合 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | retail_service | Q=责任池 p 内当前最终有效原件验收记录的去重计数；参考输出=1 Item(s)。 | GOODS; cp_goods | Q |  |
| calc_normalize | all inventory rows | 每个非参考卡 r 的 amount_r=X_r_p/Q；X_r_p 为其具名计算和协议所定义的原始或归属后分子。归属完成后只除一次 Q；Q=0 不能归一化。 | X_r_p; Q; cp_goods | amount_r |  |
| calc_failure | failed_goods | N_F=归属于 p 的当前 F 原件去重数量。独立测量每个原供应商来源的全部发运数量 N_W_o 和原生参考量 D_W_o。先恢复 V_W_o=N_W_o*B_W_o/D_W_o，再 W_F=sum_o V_W_o*(N_F_o/N_W_o)；全部来源责任主体 S/F/T/O 在该发运门闭合。S/T/O 的制造负担仅排除于本增量结果，不得从来源责任中删去；不得同时向 S、继续负责的 T 或 O 再计 W。重分类撤销并替换旧 F 来源及 Q 结果；去向未知应保持未闭合，不得假定为 F 或零。 | GOODS; N_F_o; N_W_o; B_W_o; D_W_o; cp_goods | N_F; W_F |  |
| calc_asset | building;rack;counter;pos;router;hvac;scale;trolley | duration_i=end_i-start_i；device_h_i=duration_i/3600。e_a_p=sum_i same_i_geometry_or_1*device_h_i*same_i_owner_share；f_a_p=e_a_p/L_a；A_row=sum_actual_a f_a_p；V_row=sum_actual_a f_a_p*V_a。A_<row_id> 为逐卡 A_row 的别名，不是独立采集的原始字段。按 a_space 和 a_assets 约束同一资产总时间轴及完整寿命历史。 | cp_assets; end_i; start_i; same_i_geometry_or_1; same_i_owner_share; L_a; V_a | A_row; V_row |  |
| calc_meter | electricity | 原始 start_same_meter 和 end_same_meter 为同一仪表的寄存器读数，须声明寄存器单位；register_multiplier_kWh_per_unit 为实际核实的倍率。E_segment_kWh=(end_same_meter-start_same_meter)*register_multiplier_kWh_per_unit+signed_true_minus_indicated_correction_kWh。更正为该段真值减示值的 kWh 能量，只应用一次；倍率校准和更正不得重复表示同一误差。汇总无复位段，复位或更换采用独立观测端点；只扣除已证明包含的服务分表量一次。专用回路按设备保留小时，服务地面剩余量按全部责任主体实测 m2*h。K_p 为归属后 kWh；E_MJ=3.6*K_p。完整供电来源实际规模 N_electricity 和原生参考量 D_electricity 独立记录；先恢复 V_E=N_electricity*B_electricity/D_electricity，再按实际匹配计量责任份额归属；交流电 UUID 不提供该清单。不得跨不同仪表相减，或再加一次复位更正。 | cp_meter; end_same_meter; start_same_meter; signed_true_minus_indicated_correction_kWh; register_multiplier_kWh_per_unit; contained_service_kWh; same_i_owner_share; N_electricity; B_electricity; D_electricity | E_MJ |  |
| calc_service | software;broadband;payment;payment_partial;cleaning;cleaning_partial;washroom;washroom_partial;backoffice | 每个独立计量的原生服务阶段 s 恢复 V_s=N_s*B_s/D_s。完整阶段 N 按 a_services 固定为启用工作站小时、已执行尝试、启用线路小时、已完成 m2、已完成使用事件或交付人时。部分阶段 N 按有起止及误差记录的实际专用能力占用小时，其来源排除完整完成阶段。对具名 row_id 卡，X_<row_id>_p=sum_s N_s*owner_share_s（仅该卡实际匹配阶段），source_p=sum_s V_s*owner_share_s；全部责任主体闭合，包括失败、未购买及闲置部分。保留原 attempt_ID/request_ID/stage_ID；以后完成时替换旧部分或完整阶段责任，不建立新资源历史。仅未来预约且未消耗的能力凭证据 N=0，不得把未知当零。 | cp_services; N_s; B_s; D_s; owner_share_s; Q | X_s_p; source_p |  |
| calc_carton | carton | 每个完整运输纸箱 original_ID 固定实际配置，以及独立实测的供应商原生 D_carton 和 B_carton。G 为唯一原纸箱首次零售使用或使用前确证损失或判废，两者互斥且每原件只计一次；持有纸箱保留 O 及来源历史，不得清零。使用前失败归原责任 p，首次使用按固定份额归所装托运件。仅在该首事件计 G=1 个完整原纸箱；按实际所装原始托运件的保留容积份额固定全部责任主体，包括 F/T/O。独立保留供应商实际原生规模 N_carton 和 D_carton，先恢复 V_carton=N_carton*B_carton/D_carton，再分配给唯一匹配的首次使用原件及全部责任主体保留容积份额；不得用 G 代替 D_carton。W_goods 保留商品原厂初级包装并在原商品供应商发运门结束；W_carton 只覆盖该独立外箱及封口的制造、组装和更早采购运输，止于 carton_ID 对应的实际原运输单元发运门。发运后至门店的移动属于同一原始承运 I，不得再包含于 W_carton。单独采购纸箱须有其自身原始发运及托运 ID，使用同一运输账本，不另加通用入店因子。采用唯一来源阶段键（source_ID、original_material_or_activity_ID、start_gate、end_gate）。任何打包来源在分配目标份额前，必须有独立实测、互斥的阶段清单 B_bundle=B_goods_inner+B_outer+B_postdispatch_freight，并满足全部责任守恒；原生 D 独立且保持不变，除非量测更正。不能精确分解阶段或证明包含关系时，该来源不完整；不得自动相减、再次制造包装或重复 I。完整纸箱来源中的实际胶带或标签组件只计一次。继续重复使用保留同一原始来源责任，不得再产生 G。 | cp_goods; G; N_carton; B_carton; D_carton; reserved_volume | G_p |  |
| calc_refrigerant | r32_makeup;r32_air | 制冷剂补充来源先按供应商实际原生规模和独立 D_R32 恢复 V_R32=N_R32*B_R32/D_R32，再以完整原始来源责任归属已匹配称量补充量。R_in_p=实际独立称量的纯 R32 补充量按空调服务地面 m2*h 归属后的汇总；R32 空气释放仅采用实际既有外排通道的直接质量通量计量：经资格确认的围护或风管边界须覆盖真实空调泄漏或排出路径，独立验证捕集和混合且无未测旁路；仅观测既有释放，不得为测量或资格试验主动放空制冷剂。固定一个包含被监测空调制冷剂回路及其完整泄漏或排出收集路径的 control_volume_ID，保留完整不可变边界端口账本。空气通量求和包括全部实际从外界空气进入的气体入口 k 和排向外界空气的气体出口 j，包括每个实际背景、采样和吹扫通道；每个端口均有 stream_ID、方向及实际启停时间。回路至围护内的泄漏是该控制体内部转移，不是环境背景入口。充注、回收及封闭采样收集单独记录为技术系统转移，不是外部空气项；每个边界端口必须明确分类并对账，不得遗漏或称作零。在实际同步采样时刻 t_i（s）分别独立测量每个入口和每个出口。q_out_j_i 和 q_in_k_i 分别为各流总干气质量流量，单位 kg/s，包含 R32 的质量并排除水蒸气质量；c_out_j_i 和 c_in_k_i 为物种特异校准分析仪测得的每 kg 同一流总干气所含 R32 的 kg 数。每对 q 和 c 必须具有相同 stream_ID、实际采样时刻、干基及控制体边界门。各干气质量流量独立实测，不假定进出相等，不假定入口 R32 背景或浓度为零或稀释状态。对全部实际边界流计算 z_i=sum_j q_out_j_i*c_out_j_i-sum_k q_in_k_i*c_in_k_i，单位 kg R32/s。每次真实流启停或拓扑变化均切分区间；不活动流为零必须有实际封闭或无流量证据，不得用缺失读数代替。通道未知、旁路未测、流未配对或不同步时，不得判定完整。dt_i=t_next-t_i；z_next 和 u_z_next 表示下一个同步采样点。R_event=sum_i dt_i*(z_i+z_next)/2。每个实际出口 j 的 u_q_out_j_i 是该采样点流量绝对误差界（kg/s），u_c_out_j_i 是同一采样点质量分数绝对误差界（kg/kg）；入口 k 使用完全相同基准的 u_q_in_k_i 和 u_c_in_k_i。各采样点采用保守乘积及差值误差界 u_z_i=sum_j (abs(c_out_j_i)*u_q_out_j_i+abs(q_out_j_i)*u_c_out_j_i+u_q_out_j_i*u_c_out_j_i)+sum_k (abs(c_in_k_i)*u_q_in_k_i+abs(q_in_k_i)*u_c_in_k_i+u_q_in_k_i*u_c_in_k_i)。所有入口和出口误差界相加，不假定误差独立或彼此抵消。U_event=sum_i dt_i*((u_z_i+u_z_next)/2+u_dyn_i)。各流的 u_q 和 u_c 均为实际校准及测量绝对误差界；固定 u_dyn_i=J_i*dt_i/2+u_capture_i+u_spatial_i+u_lag_i，单位 kg/s：J_i 是整个区间全部入口和出口净通量 z 的绝对变化率独立验证上界（kg/s2），其他项为实际捕集、空间混合和滞后的资格误差界（kg/s）。根据保留的动态参考试验、截面巡测和捕集试验确定，试验须覆盖实际几何、每个实际入口和出口的 q 及其配对 c，两者的数值和两者的变化率、湿度、温度，以及仪器响应和采样间隔。记录试验范围、原始真值或示值序列、实际校准来源、误差界推导和覆盖范围；超出资格范围的数值不完整。因此同一固定梯形重建具有有限的完整区间误差界，不是由后续建模选择插值或默认容差。不得假定默认采样间隔、容差、浓度密度换算或填补未观测缺口。纳入实际基线、事件起止尾段及全部来源区间。R_event 为负或 R_event<=U_event、有效误差界缺失、旁路、路径未知、仪器未确认或时间轴缺口，均保持未解决，不得为零。R_air_p=sum 合格 R_event*同一实际服务地面责任份额，保留 U_event 和原始记录。空调供应商及计量专家共同负责资格确认、原始记录、不确定性和更正；仪器、校准、参考气体、采样泵和能源须有实际父来源及责任，不是免费资源。空调原生来源已包含的初始充注量排除于补充量。只有实际量化越过环境边界至外部大气的量才是基本流；室内技术系统内含或通风去向未知须保留为单独未解决去向，不得假定为空气排放或零。回收或内部密闭转移不是排放；充注减回收的残差只用于核查，不得产生释放流。 | cp_refrigerant; weighed_addition; control_volume_ID; target_circuit_inside_boundary_evidence; boundary_port_role; technosphere_transfer_ID; stream_ID; stream_direction; stream_active_start/end; same_stream_dry_basis; common_clock_ID; t_i; t_next; q_out_j_i; c_out_j_i; q_in_k_i; c_in_k_i; u_q_out_j_i; u_c_out_j_i; u_q_in_k_i; u_c_in_k_i; J_i; u_capture_i; u_spatial_i; u_lag_i; served_floor_share; N_R32; B_R32; D_R32 | R_in_p; R_air_p |  |
| calc_freight | loaded_freight;empty_freight;idle_freight | L_p=sum_leg volume_share_p*total_carried_tonnes*road_km；E_p=sum_empty caused_request_volume_time_share_p*vehicle_km；H_p=sum_idle caused_request_volume_time_share_p*idle_h。每个匹配原生阶段独立保留 N=native_N、B=native_B、D=native_D；分别恢复 V=N*B/D，按相同全责任容积或致因请求份额只分配一次，再只归一化一次。I_F 只定位至同一原始运输来源卡，不是由 calc_failure 再加入的第二个向量。 | cp_freight; volume_share_p; total_carried_tonnes; road_km; caused_request_volume_time_share_p; vehicle_km; idle_h; native_N; native_B; native_D | L_p; E_p; H_p |  |
| calc_waste | weee;cardboard;weee_treatment;weee_partial;cardboard_treatment;cardboard_partial | 以下归属后派生总量逐流使用别名 D_<stream>_p、U_<stream>_p 和 H_<stream>_partial_p。每种流和 carrier_ID 分别独立测量发运毛量 Dkg、退回的匹配份额、接收方入场 Rkg，以及唯一原始预处理份额最终完整处理的 Ukg。废物输出 X 为发运毛量 Dkg，按独立称量、同一状态的原始责任份额归属；实物退回另记，不产生新的判废、来源或抵扣。预计 held_close=held_open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing；实际期末量独立称量；residual=observed-predicted（正值为不明增量，负值为不明损失），不得用其产生排放或转移。完整处理 X=匹配的唯一 Ukg，来源 V=N_U*B_U/D_U，原生分母 D_U 和实际全部完整处理规模 N_U 均独立实测；source_p=V*(U_p/N_U)，U_p 独立匹配且全责任闭合；仅接收 Rkg 不证明 Ukg。未完成及入场前实际专用阶段单独使用 X=occupied_h 和独立 B_h/D_h；先按另行实测的该阶段全部实际占用小时 N_h 恢复 V_h=N_h*B_h/D_h，再按匹配专用时间轴划分 source_h_p=V_h*(H_p/N_h)，即使 U=0 也保留来源。专用阶段日志覆盖处理线实际起止、材料谱系、拆分或合并、误差及中断，不留时间轴缺口；不得使用共享部分处理线捷径。以后完成时替换历史阶段，不重复既有部分来源。库存、载体保管、请求分配、原始 W/I 责任为不同账本。不自动给予回收抵扣。 | cp_waste; Dkg; physical_returns; Rkg; Ukg; held_open; generated; independently_measured_same_retained_portion_state_change; dispatched; confirmed_missing; observed_close; N_U; B_U; D_U; occupied_h; N_h; B_h; D_h | D_p; U_p; H_partial_p; residual |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_source | all inventory rows | 逐卡身份、原生量及来源完整才可绑定；SERVICE 的单位按卡固定为次数、小时或面积，协议 h 是实际共同采集时间轴，不能替代各自原生 D。来源修订必须替换原分子及历史结果；仅向量更正不改变独立 D，D 只凭独立实测更正改变。 | B/N/D；原始时间轴；原生合同及来源阶段证据 |
| dq_completeness | all inventory rows | 实际不存在可记为零，但须以期间、服务区、共享和临时或闭店系统完整调查证明。缺少任何来源、分母、责任、介质或量值则保留不完整，禁止估计合规阈值来消除提示。方法和公式为本 PCR 的固定前景采集要求，不是现场实测或已获科学批准。 | 完整调查；独立原始记录；不确定性及缺口记录 |
| dq_projection | all inventory rows | 双语逐卡、逐规则比较对象、方向、类型、条件、否定、单位、公式和分母；全部强制义务须在实际 structured 的支持字段可读，正常同步两次并核对原始解析全文。 | 源文件和实际解析规则或卡片序列；指纹；明确语义审查 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_acceptance | all inventory rows | 声称数据包完整前，必须具备实际符合范围的场址、期间和标签配置、独立 Q 及全部 S/F/T/O 对账、完整资源及不存在性调查、每项正数量和原生 B/N/D 或来源阶段、所有责任主体分母、现场仪器校准及不确定性、全部当前历史更正。候选方法不证明已经取得门店或合格供应商合同。缺失数量或身份、未归属余量、Q=0 池，均不得默认为零。 |  |
| v_identity | all inventory rows | 最终绑定前，逐个未解决卡片确认真实天工产品流、废物流或基本流身份、状态、流属性或单位、正式名称及排放介质。保留的交流电 UUID 仅表示使用点、1 MJ 基准的交流电，供应方和电压未特指；发电组合、地区和电压须另匹配实际供应过程，不得由身份推造。数量属性或单位支持记录不是服务或设备的流 UUID。参考流选定名称必须精确一致，禁止虚构 UUID。必须完整比较双语规则、卡片、限定、否定、例外和公式；本地化或原子卡标记只是观察，不代表科学批准或发布批准。 |  |
| v_measurement | support | 厂家宣传的功率、效率、质量、寿命或储存范围，均不得替代零售活动实测量或独立有依据的验收限值。任何环境记录仪仅提供背景：记录实际采样间隔、滞后、位置、校准、不确定性及缺口，不得推断未观测时段持续合规。不得用虚构容差、采样间隔或插值批准缺口。R32 释放须有实际已知物种、事件、接收空气介质及独立有依据的释放量化，不得仅凭库存残差。其他化学品、燃烧或释放须先有各自具体来源和流方法，才能判定完整。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专业店零售服务前景数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅在 b_scope 及所有来源和完整性门满足后用于所述服务 |
| excluded_use | 整叶平均、设备制造或使用、科学或方法批准、不同地区配置或路线等价声明 |
| required_metadata | 场址期间、配置、责任池历史 Q、全部原生来源及门、实际资源和接收方、校准及不确定性 |
| required_quality_disclosure | 候选身份待绑定、实际场址或供应商待采、科学与现场审查未完成；禁止宣称已批准 |
| update_trigger | 地区或版本或包装或路线变化、实际退回或损失、来源或寿命或分母更正、处理最终完成 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-3-62285 | official_guidance | United Nations Statistics Division, CPC 3.0, 62285, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62285 | 仅支持分类范围：471、4722、475、479；不证明实体店或本方法获得批准。 |
| tplink-tl-sg105-nordic | handbook | TP-Link Nordic, TL-SG105 product specifications and package content, https://www.tp-link.com/nordic/business-networking/unmanaged-switch/tl-sg105/ | 支持五口非网管交换机、配套适配器及指南的具体包内容；实际地区或版本须核对；功率、温湿度及节能宣传不是本方法的实测量、因子或验收限值。 |
| tplink-sg108-class | handbook | TP-Link, TL-SG108 8-Port 10/100/1000Mbps Desktop Switch; https://www.tp-link.com/us/home-networking/8-port-switch/tl-sg108/; accessed 2026-12-01 | 非网管千兆桌面类别的八口案例；端口数随配置变化，不增加零售服务计数。不提供默认功率、质量或BOM。 |
