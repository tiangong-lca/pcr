---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 专业乐器店全新Richter全音阶口琴原装包零售

## 1. 范围与适用性

本候选方法覆盖采用实际簧片/簧板、琴格/吹口和盖板材料的全新原装Richter全音阶口琴，含完整实际原配琴盒/包装，实体乐器专门柜台零售，适用受支持的scope_pack及class_scope规则。品牌/型号、调性、簧板厚度、尺寸、外观和实际盒/紧固/包装BOM为g字段，不设HOHNER/Special20/C调/0.9mm/琴盒商标门槛。保持Richter全音阶调律并声明实际物理结构，Country/半音阶/电子/其他调律在范围外。一口琴及实际原盒/包为一服务，不是孔数/簧片数；不吹奏测试/演示、拆封再售、抛光或加附件。实际地区/厂家/批次与商家尺寸冲突须原件证据，不以标称质量或图片推材料。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c |
| classification_refs | CPC 3.0 62259；第383组乐器的narrower子集 |
| covered_products | 采用实际簧片/簧板、琴格/吹口和盖板材料的全新原装Richter全音阶口琴，含完整实际原配琴盒/包装，实体乐器专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他调律、半音阶/Country/电子；二手/拆封再售/演示；电池/轮胎/其他乐器/附加服务或单售零件 |
| representative_product | HOHNER Special 20 Progressive C调Richter原装口琴+Snapcase销售包；经销商货号147061，以实际制造商/批次版本为准；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 供应方→零售商接收→干燥保管→未拆封咨询/检查→电子支付/电子收据→柜台交付；含实际辅助及终点 |
| market_state | 全新、完整原装包、从未吹奏测试或通电；失败拆封退货不得重新作为产出 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一包验收合格全新Richter全音阶口琴原装包的柜台零售服务 |
| 数量要求 | 一个最终有效唯一原装包服务 |
| 性能要求 | 实际正确声明调性Richter及完整全新未吹奏原始口琴/琴盒/包装，具有签署合格验收 |
| 使用寿命或周期 | 一个完整预先声明池至最终验收及明确晚到修正观察截止；不假定演奏寿命 |
| reference_flow_link | accepted_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一包验收合格全新Richter全音阶口琴原装包的柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 制造商/型号/调性/调律方式/版本; 完整实际原始BOM及接收状态; 场址/渠道/交接边界及不存在证明; 预先声明池及截止; 最终有效原始ID的Q; 累计实物保管及S/F/T/O; 实际源/原生D/归属图; 完整辅助/资产/热冷/运输/处理覆盖; 计量/不确定性及晚到修正版本; configuration_ID; Richter全音阶调律/调性、孔数/簧片数、簧片/簧板/琴格/吹口/盖板组成、紧固件、实际原配琴盒及包装; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | accepted_service | 物品数量 | Item(s) | Q为service_count下最终有效唯一原装包验收数；参考产出为1 Item(s)，不是一片簧片、一个琴盒或一千克。 |
| measured_mass | waste_harmonica; treat_harmonica; waste_snapcase; treat_snapcase; waste_carton; treat_carton; waste_sale_carton; treat_sale_carton; waste_pe_wrap; treat_pe_wrap; waste_insert; treat_insert | 质量 | kg | 采用实际载体毛重减实际皮重，不用名义长度/件数/BOM质量；直接净重与完整部件重建互斥。 |
| energy_conversion | counter_electricity | 能量 | MJ | 实际归属kWh * 3.6 = MJ；须证明表拓扑及热冷/供应方扣除；仅除Q一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际完整原装包位于零售商接收保管交接边界；保留供应方原始W/I证据 |
| starting_condition_role | 增量零售服务，具有条件失败商品W/I耦合 |
| product_classification_scope | 仅本声明调性Richter物理类别原装包专业店服务；窄于CPC62259 |
| recursive_input_rule | 不得递归复制同一零售服务：保留真实上游服务源/交接边界/ID及原分母，仅恢复一次并排除重复相同阶段 |
| upstream_dataset_requirement | 完整精确源/原生范围B/D或确证原始x、实际原始完整BOM、身份/单位/状态/归属层；不使用无记录替代 |
| disclosure | 披露所有纳入资本/间接/行政辅助及排除的顾客/员工出行/演奏使用；源局限、范围缺口，不声称完全符合标准 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：Richter全音阶调律/调性、孔数/簧片数、簧片/簧板/琴格/吹口/盖板组成、紧固件、实际原配琴盒及包装。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 | hohner-marine-band-class |
| scope_pack | counter | 准入一把全新原装Richter全音阶口琴，声明实际簧片/簧板、琴格/吹口、盖板及紧固件材料，含完整实际原配琴盒和原外包装/内附文件。品牌/型号/调性及簧板厚度可按实际g变化，不设HOHNER/Special20/C调/0.9mm/琴盒商标门槛。须实际供应地区/批次/版本、完整材料/结构/包装BOM及调性/调律放行，不从图片推螺钉/琴盒材料/纸盒质量。厂商/经销案例尺寸冲突依实际记录，不作清单质量/体积。排除Country/半音阶/其他调律、多件套/B级/二手/拆封再售、吹奏测试/演示、替换件、电池/轮胎和附加服务；仅未改动完整原包实体乐器专门柜台交付。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | `un-cpc-62259`; `hohner-special20`; `thomann-special20-c` |
| class_scope | all inventory rows | 可复用类别：采用实际簧片/簧板、琴格/吹口和盖板材料的全新原装Richter全音阶口琴，含完整实际原配琴盒/包装，实体乐器专门柜台零售。品牌/型号、调性、簧板厚度、尺寸、外观和实际盒/紧固/包装BOM为g字段，不设HOHNER/Special20/C调/0.9mm/琴盒商标门槛。保持Richter全音阶调律并声明实际物理结构，Country/半音阶/电子/其他调律在范围外。一口琴及实际原盒/包为一服务，不是孔数/簧片数；不吹奏测试/演示、拆封再售、抛光或加附件。实际地区/厂家/批次与商家尺寸冲突须原件证据，不以标称质量或图片推材料。 采集前按厂家/场址/地区/型号/版本/批次、实际声明调性及Richter调律表、实际簧片/簧板组成及实际簧板厚度、实际琴格/吹口及盖板制造路线、实际紧固/琴盒材料/附件/包装BOM和原封闭状态、实际尺寸/整包质量及签署未拆封人工身份/状态验收规范固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62259; hohner-special20; thomann-special20-c; thomann-walk-in; ghg-product-2011 |
| route_gates | all inventory rows | 增量有人柜台专业乐器店路线起于零售商从供应方接货并检查，包含保管、未拆封咨询/身份检查、无纸化电子支付及电子收据，止于最终合格客户柜台交付或记录的最终失败/退回/库存状态。不包含口部接触、吹奏、调音、维修、通电演示、充电、口琴清洗、店内额外袋/膜/标签、现金服务、包裹配送或顾客/员工出行。这些是须完整实际交易/区域/源证据证明的路线适用条件；目录不能证明不存在或观察到合格场址。实际额外活动须先有具体状态的双语扩展并固定原生源/归属方法，才能数据集完整，不得静默省略。 | `thomann-walk-in`; `ghg-product-2011` |
| source_extent | all inventory rows | 每个原始源s保留完整实际原生活动范围a_s、独立正原生D_s、具有类型单位的交换向量B_s，以及源/阶段/版本/归属方/实物ID、边界及已应用层级。V_s=(a_s/D_s)*B_s仅恢复一次；确证已经展开的精确归属方x是互斥模式，须有范围/归属方/阶段证明。不得把B/D当成完整原始源、为方便把D设成目标活动、相加不兼容单位或重复乘目标比例。完整实物或实际有界服务仅在具有真实完整BOM/阶段/原生单位/供应方证据时保持整体；否则按source_restore先组装互斥原始阶段源再加权。数据缺口是不完整，不能虚构合同或视作零。 | `ghg-product-2011` |
| support_partition | all inventory rows | 冻结精确的原始源→阶段→事件→环境归属方图。ORIGINAL_I归原始商品W/I；ASSET_SOURCE归完整资产V且先于寿命分配；JOB_SOURCE归原始辅助任务；TREATMENT_SOURCE仅归确证内含处理；仅未内含的收货后零售路段进入运输卡。零售电力/场所/资产与辅助供应方范围以实际表计/源/时间/实物证明互斥。母表仅在实际包含子表时扣除子表；独立互斥表不得扣除。不得把同一源同时计入完整包及其内含部件/燃料/运输/维护/处理。供应范围证明缺失则不完整。 |  |
| asset_scope | assets | premises_asset为真实完整建筑/构造及固定HVAC/锅炉/照明/卫生设备和固定装置；shelf_asset为实际独立展示家具；终端/路由器/秤/卷尺各覆盖一个实际完整设备，含实际存在的永久电池/适配器/导线。建筑BOM须排除这些单独识别实物。每个实际实物向量纳入事件维护、更换、安装/入库及终端处理；运行电力/热/冷归运行卡，清洁和卫生运行源归各自原始任务。不得以工厂部件和冒充完整设备数量。运行制冷剂损失归实际热冷源，不重复为资产/直接排放。制造商寿命或功率不成为实测寿命/用量。 完整有人柜台/工作面家具仅归counter_asset，从建筑和终端BOM排除。建筑终端范围为building_terminal下实际拆除/拆卸及材料载体处理，不是虚构整座建筑移交/称重。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| counter | 原装包身份、保管及柜台验收 | required | 所有适用池 | 前景零售/辅助 | 每参考流 |
| premises | 有效热冷交付及实际无交付资源 | conditional | 分别纳入实际交付热/冷及实际无交付资源；确证无交付不等于无资源；源未知仍不完整 | 前景零售/辅助 | 每参考流 |
| assets | 完整门店实物资产 | required | 每个实际使用的可识别实物 | 前景零售/辅助 | 每参考流 |
| support | 清洁、卫生、行政、检查、支付及数字辅助 | required | 所有实际直接辅助原始请求及资源 | 前景零售/辅助 | 每参考流 |
| transport | 未包含于其他源的收货后公路运输 | conditional | 纳入实际未内含路段；完整不存在证据可省略；覆盖未知则不完整 | 前景零售/辅助 | 每参考流 |
| residuals | 实际商品及包装废弃 | conditional | 纳入实际具名载体；确证不存在仅省略该流；状态/去向未知则不完整 | 前景零售/辅助 | 每参考流 |
| treatment | 实际载体处理 | conditional | 纳入实际载体处理及失败/部分阶段；无废物不虚构处理；终点未知则不完整 | 前景零售/辅助 | 每参考流 |

### 过程： 原装包身份、保管及柜台验收 (`counter`)

#### 输入

##### 产品流

###### 全新完整Richter全音阶口琴原装销售包 (`failed_pack_background`)

仅最终归属F责任的原始ID进入该环境耦合。完整原始口琴、实际紧固件、实际原配保护盒、外销售包装、内附文件及入库责任沿源一次传递；不得重复投入簧片/琴格/盖板材料/琴盒。 采用 `goods_background`; `source_restore`.

- 选定流: 全新完整Richter全音阶口琴原装销售包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_counter`
- 来源:

###### 非供热制冷零售电路的交流电 (`counter_electricity`)

照明、终端、路由器、秤及搬运的实际kWh，包括待机、闭店及失败期间。仅排除确证已包含于供热制冷/辅助源的区间；额定功率不等于实际用电。 采用 `electricity_method`; `support_partition`.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6 * E_counter_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_counter`
- 来源:

#### 输出

##### 产品流

###### 一包验收合格全新Richter全音阶口琴原装包的柜台零售服务 (`accepted_service`)

每个最终有效的唯一原装包验收构成一个服务；口琴与实际原配保护盒不构成两个服务。 采用 `service_count`; `stock_states`.

- 选定流: 一包验收合格全新Richter全音阶口琴原装包的柜台零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_counter`
- 来源: `hohner-special20`; `thomann-special20-c`

###### 退回供应商的未拆封完整Richter全音阶原装包 (`supplier_return`)

N_T_unopened_physical仅计实际交回且原封闭/未吹奏状态仍核实为未拆封的完整原装包。其他拆封/部分实物移交须按supplier_transfer保留状态特定保管检查视图，不进入本流，也不自动作为废物。本保管移交不生成避免产品或额外W/I信用。 采用 `stock_states`; `goods_background`; `supplier_transfer`.

- 选定流: 退回供应商的未拆封完整Richter全音阶原装包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_T_unopened_physical / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_counter`
- 来源:

### 过程： 有效热冷交付及实际无交付资源 (`premises`)

#### 输入

##### 产品流

###### 送达零售区的有效空间热量 (`useful_heat`)

按零售区交付边界热表供回流交付积分计量实际MJ，不论外购或本地生产。其交付阶段运行源含实际燃料、转换用电及各物种排放；互斥实际无交付阶段按thermal_nondelivery处理，资本仅归premises_asset。确证完整包仅在符合该规则守恒检验时采用。 采用 `thermal_method`; `source_restore`; `support_partition`; `thermal_nondelivery`.

- 选定流: 送达零售区的有效空间热量
- 流属性/单位: 能量 / MJ
- 数量规则: H_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_premises`
- 来源:

###### 送达零售区的有效冷量 (`useful_cooling`)

按零售区交付边界冷量表交付积分计量实际MJ。其交付阶段源含实际制冷用电及真实制冷剂充装/回收/泄漏，互斥无交付阶段按thermal_nondelivery处理。不假定制冷剂或铭牌COP；完整包须通过该规则守恒检验。 采用 `thermal_method`; `source_restore`; `support_partition`; `thermal_nondelivery`.

- 选定流: 送达零售区的有效冷量
- 流属性/单位: 能量 / MJ
- 数量规则: C_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_premises`
- 来源:

###### 实际未交付热量的供热设备资源占用服务 (`heat_nondelivery`)

具有实测启动、启动失败、待机/关机状态泄漏或其他真实运行资源的实际无交付实物设备小时。该量不是交付MJ，不把预约小时虚构为消耗资源。即使交付MJ为零，thermal_nondelivery仍固定其自身原生h源及归属层。 采用 `thermal_nondelivery`; `source_restore`; `support_partition`.

- 选定流: 实际未交付热量的供热设备资源占用服务
- 流属性/单位: 时间 / h
- 数量规则: T_H0_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_premises`
- 来源:

###### 实际未交付冷量的制冷设备资源占用服务 (`cooling_nondelivery`)

具有实测启动、启动失败、待机/关机状态泄漏或其他真实运行资源的实际无交付实物设备小时。该量不是交付MJ，不把预约小时虚构为消耗资源。即使交付MJ为零，thermal_nondelivery仍固定其自身原生h源及归属层。 采用 `thermal_nondelivery`; `source_restore`; `support_partition`.

- 选定流: 实际未交付冷量的制冷设备资源占用服务
- 流属性/单位: 时间 / h
- 数量规则: T_C0_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_premises`
- 来源:

### 过程： 完整门店实物资产 (`assets`)

#### 输入

##### 产品流

###### 实际完整乐器店建筑及固定配套设备生命周期 (`premises_asset`)

每个a为一个可识别的完整实物，实际数量=1，具有完整BOM及互斥的制造/安装、实际事件维护及终端处理源向量。运行能源不在其中，由其他卡覆盖。 采用 `asset_lifetime`; `asset_scope`; `source_restore`; `asset_exposure`; `building_terminal`.

- 选定流: 实际完整乐器店建筑及固定配套设备生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_{a in premises_asset}(f_a_h) / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 实际完整零售展示货架生命周期 (`shelf_asset`)

每个a为一个可识别的完整实物，实际数量=1，具有完整BOM及互斥的制造/安装、实际事件维护及终端处理源向量。运行能源不在其中，由其他卡覆盖。 采用 `asset_lifetime`; `asset_scope`; `source_restore`; `asset_exposure`.

- 选定流: 实际完整零售展示货架生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_{a in shelf_asset}(f_a_h) / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 实际完整收银终端生命周期 (`terminal_asset`)

每个a为一个可识别的完整实物，实际数量=1，具有完整BOM及互斥的制造/安装、实际事件维护及终端处理源向量。运行能源不在其中，由其他卡覆盖。 采用 `asset_lifetime`; `asset_scope`; `source_restore`; `asset_exposure`.

- 选定流: 实际完整收银终端生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_{a in terminal_asset}(f_a_h) / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 实际完整零售网络路由器生命周期 (`router_asset`)

每个a为一个可识别的完整实物，实际数量=1，具有完整BOM及互斥的制造/安装、实际事件维护及终端处理源向量。运行能源不在其中，由其他卡覆盖。 采用 `asset_lifetime`; `asset_scope`; `source_restore`; `asset_exposure`.

- 选定流: 实际完整零售网络路由器生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_{a in router_asset}(f_a_h) / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 实际完整收货检查秤生命周期 (`scale_asset`)

每个a为一个可识别的完整实物，实际数量=1，具有完整BOM及互斥的制造/安装、实际事件维护及终端处理源向量。运行能源不在其中，由其他卡覆盖。 采用 `asset_lifetime`; `asset_scope`; `source_restore`; `asset_exposure`.

- 选定流: 实际完整收货检查秤生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_{a in scale_asset}(f_a_h) / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 实际完整货物尺寸测量卷尺生命周期 (`tape_asset`)

每个a为一个可识别的完整实物，实际数量=1，具有完整BOM及互斥的制造/安装、实际事件维护及终端处理源向量。运行能源不在其中，由其他卡覆盖。 采用 `asset_lifetime`; `asset_scope`; `source_restore`; `asset_exposure`.

- 选定流: 实际完整货物尺寸测量卷尺生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_{a in tape_asset}(f_a_h) / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 实际完整有人零售柜台及工作面生命周期 (`counter_asset`)

一个实际完整柜台家具实物，包含自身工作面/柜体/支腿/抽屉/紧固件，不论固定或独立放置。将其从premises_asset排除，且其BOM排除终端/路由器/秤/卷尺电子设备。几何及工作/闲置暴露按asset_exposure，不以电子收银终端替代。 采用 `asset_scope`; `asset_exposure`; `asset_lifetime`; `source_restore`.

- 选定流: 实际完整有人零售柜台及工作面生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: sum_{a in counter_asset}(f_a_h) / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

### 过程： 清洁、卫生、行政、检查、支付及数字辅助 (`support`)

#### 输入

##### 产品流

###### 乐器店预留地面清洁服务 (`cleaning_service`)

完整实际原始预留清洁面积，而非仅成功清洁面积。实际尝试、具有真实资源的未使用预留、水、配方清洁剂、设备、载体及处理均恢复原生源。 采用 `job_method`; `source_restore`; `support_partition`; `job_drivers`.

- 选定流: 乐器店预留地面清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: R_clean_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 完整原始卫生设施进出场次 (`sanitary_access`)

一次实际进入至离开的卫生设施场次，不是虚构人班次。按原始场次恢复实际如厕/洗手/干手、水、肥皂、纸、能源、资产及污水/处理的完整范围。 采用 `job_method`; `source_restore`; `support_partition`; `job_drivers`.

- 选定流: 完整原始卫生设施进出场次
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: R_san_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 原始零售行政请求 (`admin_request`)

原始库存/采购/退货行政请求起于首次申请或资源预留；重复子尝试不构成新请求。恢复实际行政源，排除已归属的终端/场所区间。 采用 `job_method`; `source_restore`; `support_partition`; `job_drivers`.

- 选定流: 原始零售行政请求
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: R_admin_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 原始带包装口琴身份检查请求 (`qa_request`)

实际标签、声明调性/Richter、完整原装包及损坏检查请求；不包括吹奏、通电演示、拆解或口琴清洗。本地秤/卷尺/场所源明确互斥。 采用 `job_method`; `source_restore`; `support_partition`; `job_drivers`.

- 选定流: 原始带包装口琴身份检查请求
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: R_qa_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 原始电子支付授权请求 (`payment_request`)

实际首次授权请求，包括真实预留/失败/撤销阶段，不把连续尝试乘为新原始请求，也不以货币营业额作为活动量。 采用 `job_method`; `source_restore`; `support_partition`; `job_drivers`.

- 选定流: 原始电子支付授权请求
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: R_pay_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 实际执行的零售云处理服务 (`cloud_execution`)

仅采用原生供应活动中观察到的实际执行处理小时；保留子阶段、时钟重叠及所有归属方的因果顺序占用。 采用 `digital_method`; `source_restore`; `support_partition`; `digital_lineage`.

- 选定流: 实际执行的零售云处理服务
- 流属性/单位: 时间 / h
- 数量规则: T_exec_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 实际消耗的非处理预留云容量 (`cloud_nonprocessing`)

具有独立匹配资源范围及原生源的互斥实际待机/非处理容量小时。仅有预约不等于消耗；零执行不能抹除真实待机资源。 采用 `digital_method`; `source_restore`; `support_partition`; `digital_lineage`.

- 选定流: 实际消耗的非处理预留云容量
- 流属性/单位: 时间 / h
- 数量规则: T_res_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 零售网络数据传输服务 (`network_transfer`)

实际供应方完整传输字节除以10^9转换一次；网络传输仅包含其有据网络生命周期，排除另计云处理/终端/存储。 采用 `digital_method`; `source_restore`; `support_partition`; `digital_lineage`.

- 选定流: 零售网络数据传输服务
- 流属性/单位: 数据量 / GB
- 数量规则: G_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 零售电子记录存储服务 (`record_storage`)

实际保留字节小时积分，包括退货历史及失败记录，恢复完整原生存储服务源。保留政策预先声明，不按环境负担选择截断。 采用 `digital_method`; `source_restore`; `support_partition`; `digital_lineage`.

- 选定流: 零售电子记录存储服务
- 流属性/单位: 数据存储 / GB*h
- 数量规则: S_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

### 过程： 未包含于其他源的收货后公路运输 (`transport`)

#### 输入

##### 产品流

###### 收货后的载货公路运输服务 (`loaded_road`)

仅计实际未包含于其他源的零售逆向/退回供应商/废物搬运公路路段。首次入库I、资产、清洁/行政/检查/支付及处理内含运输归其各自源，不进入本卡。 采用 `transport_method`; `source_restore`; `transport_layers`; `transport_weighing`.

- 选定流: 收货后的载货公路运输服务
- 流属性/单位: 质量距离 / t*km
- 数量规则: A_loaded_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_transport`
- 来源:

###### 未包含于其他源的空载公路车辆行驶服务 (`empty_road`)

仅计尚未包含于载货公路供应方的实际空载调位。载货质量为零时正行驶距离仍保留；实际未内含静止资源阶段仅归stationary_idle_road，不以本卡零距离因子代替。 采用 `transport_method`; `source_restore`; `transport_layers`; `transport_weighing`.

- 选定流: 未包含于其他源的空载公路车辆行驶服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: A_empty_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_transport`
- 来源:

###### 未内含的公路车辆静止资源占用服务 (`stationary_idle_road`)

实际静止车辆时间线小时，具有真实实测怠速/待机消耗资源且没有行驶；原生h源与t*km及vehicle*km分开。仅在证明载货/空载/其他包覆盖后纳入实际未内含阶段；确证未消耗资源不同于证据缺失。 采用 `transport_method`; `transport_layers`; `transport_weighing`; `source_restore`.

- 选定流: 未内含的公路车辆静止资源占用服务
- 流属性/单位: 时间 / h
- 数量规则: A_idle_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_transport`
- 来源:

### 过程： 实际商品及包装废弃 (`residuals`)

#### 输出

##### 废物流

###### 废弃Richter全音阶口琴本体组件 (`waste_harmonica`)

实际发出保留口琴本体组件及物理同载原始碎片，记录精确完好/损坏/不完整状态及保留琴格/簧片/盖板/紧固件BOM。缺失部分沿实际损失/其他载体后代追踪，不虚构发出质量。排除已分离实际原配保护盒/包装及清洁带出碎片；每个实际份额仅有一个接收方和一次处理。不得重复计簧片/琴格/盖板材料成分。 采用 `waste_method`; `goods_background`.

- 选定流: 废弃Richter全音阶口琴本体组件
- 流属性/单位: 质量 / kg
- 数量规则: M_harmonica_dispatch_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residuals`
- 来源:

###### 废弃实际原配保护琴盒 (`waste_snapcase`)

实际保留实际原配保护盒体/闭合结构载体，记录其完好/损坏/不完整BOM，排除口琴、其他载体缺失部分及外销售包装；琴盒材料未知时不得假定ABS。 采用 `waste_method`; `goods_background`.

- 选定流: 废弃实际原配保护琴盒
- 流属性/单位: 质量 / kg
- 数量规则: M_snapcase_dispatch_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residuals`
- 来源:

###### 废弃瓦楞纤维板运输箱 (`waste_carton`)

接收方认可的实际瓦楞载体含附着标签/胶黏剂，排除已分离塑料膜。不得默认为原销售纸盒也是瓦楞纸。 采用 `waste_method`; `goods_background`.

- 选定流: 废弃瓦楞纤维板运输箱
- 流属性/单位: 质量 / kg
- 数量规则: M_carton_dispatch_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residuals`
- 来源:

###### 废弃纸板口琴原外销售盒 (`waste_sale_carton`)

实际确认纸板销售载体含附着涂层/标签/胶黏剂；客户保留包装不变成零售商废物。使用前确认实际材料。 采用 `waste_method`; `goods_background`.

- 选定流: 废弃纸板口琴原外销售盒
- 流属性/单位: 质量 / kg
- 数量规则: M_sale_carton_dispatch_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residuals`
- 来源:

###### 废弃聚乙烯入库包装膜 (`waste_pe_wrap`)

仅计接收方认可的实际确认PE膜及其附着污染物；确认聚合物及状态，不把所有透明膜推断为PE。 采用 `waste_method`; `goods_background`.

- 选定流: 废弃聚乙烯入库包装膜
- 流属性/单位: 质量 / kg
- 数量规则: M_pe_wrap_dispatch_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residuals`
- 来源:

###### 废弃口琴原包装内附纸质文件 (`waste_insert`)

实际在店丢弃的内附纸，不采用目录名义克数，也不把客户持有说明作废物。确认涂层及接收条件。 采用 `waste_method`; `goods_background`.

- 选定流: 废弃口琴原包装内附纸质文件
- 流属性/单位: 质量 / kg
- 数量规则: M_insert_dispatch_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residuals`
- 来源:

### 过程： 实际载体处理 (`treatment`)

#### 输入

##### 产品流

###### 废弃Richter全音阶口琴本体组件的完成处理服务 (`treat_harmonica`)

以完成原始处理前接收kg为原生量，核实实际处理路线及完整认可载体/BOM。所有失败/部分阶段资源源独立恢复，不因完成接收为零而抹除。 采用 `treatment_method`; `source_restore`; `treatment_partial`.

- 选定流: 废弃Richter全音阶口琴本体组件的完成处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_harmonica_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_treatment`
- 来源:

###### 废弃实际原配保护琴盒的完成处理服务 (`treat_snapcase`)

以完成原始处理前接收kg为原生量，核实实际处理路线及完整认可载体/BOM。所有失败/部分阶段资源源独立恢复，不因完成接收为零而抹除。 采用 `treatment_method`; `source_restore`; `treatment_partial`.

- 选定流: 废弃实际原配保护琴盒的完成处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_snapcase_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_treatment`
- 来源:

###### 废弃瓦楞纤维板运输箱的完成处理服务 (`treat_carton`)

以完成原始处理前接收kg为原生量，核实实际处理路线及完整认可载体/BOM。所有失败/部分阶段资源源独立恢复，不因完成接收为零而抹除。 采用 `treatment_method`; `source_restore`; `treatment_partial`.

- 选定流: 废弃瓦楞纤维板运输箱的完成处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_carton_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_treatment`
- 来源:

###### 废弃纸板口琴原外销售盒的完成处理服务 (`treat_sale_carton`)

以完成原始处理前接收kg为原生量，核实实际处理路线及完整认可载体/BOM。所有失败/部分阶段资源源独立恢复，不因完成接收为零而抹除。 采用 `treatment_method`; `source_restore`; `treatment_partial`.

- 选定流: 废弃纸板口琴原外销售盒的完成处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_sale_carton_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_treatment`
- 来源:

###### 废弃聚乙烯入库包装膜的完成处理服务 (`treat_pe_wrap`)

以完成原始处理前接收kg为原生量，核实实际处理路线及完整认可载体/BOM。所有失败/部分阶段资源源独立恢复，不因完成接收为零而抹除。 采用 `treatment_method`; `source_restore`; `treatment_partial`.

- 选定流: 废弃聚乙烯入库包装膜的完成处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_pe_wrap_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_treatment`
- 来源:

###### 废弃口琴原包装内附纸质文件的完成处理服务 (`treat_insert`)

以完成原始处理前接收kg为原生量，核实实际处理路线及完整认可载体/BOM。所有失败/部分阶段资源源独立恢复，不因完成接收为零而抹除。 采用 `treatment_method`; `source_restore`; `treatment_partial`.

- 选定流: 废弃口琴原包装内附纸质文件的完成处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_insert_h / Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_treatment`
- 来源:

## 7. 分配与共产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| service_count | accepted_service | 结果前冻结同配置多批次池h及观察/修正截止。Q为该池中恰有一次最终有效合格验收的不同原装包ID数。合格须有正确实际声明调性Richter、完整原装包、全新未吹奏状态、实际交付及有效验收证据。按最终有效集合计数，不再从销售事件累计数重复扣撤销。即使无实物退回，撤销验收也移除服务；未撤销验收的退款/折扣不移除。未拆封退回再售沿同一原始ID，不构成第二产出。晚到退货按真实日期及源版本修正原分子、Q及最终W/I去向，不重复分配给新批次。保留失败/零销售批次；Q=0时池不可归一化，不可删除。 |  |
| stock_states | counter; residuals | 实物交付/退回累计事件独立于Q：对完整原装包保管，期初+从供应方接收+完整客户实物退回+内部接收=期末+完整客户交付累计+完整实物退回供应商+内部完整发出+实际拆包父源数+经核整包损失。每个拆包父源仅退出该完整包账一次，进入实际口琴/琴盒/包装各子账；客户部分退回仅进入其实际子账。每个子账以期初+实际接收/父源拆包+实际部件退回=期末+实际部件交付/转移+实际发出/损失闭合并保持父源血缘。不得把部件件数或kg相加作完整包等价量。分别记录拒收/返工/重复/损坏/丢失/拆封/外部持有状态。外部持有失败口琴不是零售商废物。全部实际退回供应商保管记录独立于背景T，单纯责任转移不生成第二投入/产出。不得仅为闭合保管账而把售出商品生产放入增量服务。 supplier_transfer将未拆封产出子集与全部拆封/部分实物退回供应商分开，保留部件状态保管且不新增产品信用。 |  |
| goods_background | counter; residuals | 每个原始数量1的包i按匹配的实物数量制造商B_i/D_i恢复W_i，具有完整口琴+实际原配保护盒+销售包装BOM；每个独立首次入库/搬运I阶段采用自己的实际原生货运/搬运活动及D或确证原始x。I亦包含W尚未含的实际首次运输纸箱/膜制造及搬运阶段，各自以原始原生活动/D恢复后才做归属。共享实际原始载体源先完整恢复，再按独立实测发车前预留占用体积比例分给全部原始包ID且和为1；保留原始几何/容量、实际未用/失败预留归属及全包图，不用名义口琴长度或废物质量。周转载体须先按asset_lifetime获取实际完整载体寿命源，再做剩余原始包归属，不重复乘源使用比例。W内含I与独立I互斥。每个原始包一次固定互斥的S（最终有效售出商品下游）、F（零售失败/丢失/销毁或失败外部持有）、T（签署继续承担责任的供应商/系统）、O（未决库存）；S+F+T+O=1。零售仅通过failed_pack_background加sum_F(W_i+I_i)/Q；向下游商品组装暴露sum_S(W_i+I_i)/Q但不再加入服务。T须有真实接收方连续责任；O携带原始源历史至后续去向。原始/BOM/责任/接收方缺失是不完整。实物废物后代仅接收一次处理，不重新接收原始W/I。 |  |
| causal_allocation | all inventory rows | 优先实际互斥细分/直接计量。对跨所有实际受益方k的共享实测余量X，采用X_h=direct_h+X_shared*d_h/sum_k(d_k)，分母须独立完整、全受益方且为正的因果驱动量；以事前容量目的记录保留待机、闭店、失败及零驱动预留。纯直接源采用实际direct_h，不计算不存在的共享0/0比例。确证不存在仅省略不存在活动；受益方/驱动/范围未知则不完整。共同非热照明/热冷采用固定区域时间m2*h，共同终端/工具采用实际顺序设备时间，辅助采用原始预留任务/场次活动；不得用成功销售或营业额替换。sum_h(X_h)须与完整实测源对账，不仅是本SKU。 | `ghg-product-2011` |
| asset_lifetime | assets; failed_pack_background | 每张资产卡仅采用其自身互斥实际实物ID集合，且每个实物按自身V_a展开，不用统一平均或全卡资产总量。每个实物a实际数量1，固定设备小时暴露单位（UTC秒仅除3600一次），具有独立有据且同为h的预期总寿命L_a；e_a_h由该实物唯一互斥实际时间线按事前预留/实际顺序占用分给所有受益方。建筑和货架以每个实物小时的实际区域面积比例分配；并发比例和<=1，不把并发请求加成设备小时。f_a_h=e_a_h/L_a；原始资产向量A_h=sum_a(f_a_h*V_a)，V_a为每个实际同实物制造/安装/维护/终端阶段各自原生a_s*B_s/D_s之和，不含运行。保持完整持久历史，累计比例<=1且L_a>=已观察暴露。中期修正保留完整旧/新实物/阶段/L/e/Q/版本，按delta_h=f_new*V_new-f_old*V_old替换每个旧h分子，不新增制造也不用最终E。仅实际最终退役才以E_a=sum_all_h(e_a_h)闭合；采用修正V_a及e_a_h/E_a替换全部历史分配。无法解释的暴露/源余量为不完整，不分给退役受益方。实测终端完整载体净重与BOM重建互斥，实际拆除件仅追踪一次；终端载体仅乘f一次，不再乘制造比例。 asset_exposure固定建筑净水平楼面、实际层板及柜台工作面几何、设备忙闲驱动及完整实物时间闭合。一般终端整物称重分支仅适用于实际可移动实物，不适用于建筑；building_terminal固定拆除事件/载体源。不得删除当前闲置/闭店区间。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | counter | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_counter | counter | 验收、保管、背景及电力 | 原装包/事件及表计账 | pool_id; original_pack_ids; configuration_g; article; manufacturer_model; key; tuning; actual_tuning_chart_source; supplier_key_tuning_release; actual_reed_plate_thickness_mm; reed_comb_cover_fastener_BOM; case_material_construction_BOM; actual_outer_pack_insert_BOM; signed_unopened_acceptance_spec; actual_dimensions; measured_whole_pack_kg; mass_dimension_calibration; lot_revision; actual_BOM; photos; gross_handovers; physical_returns; final_valid_acceptance; acceptance_revocations; financial_adjustments; opening_stock; supplier_receipts; internal_receipts; closing_stock; supplier_returns; internal_dispatch; unpacked_parent_count; whole_pack_loss; child_instrument_case_packaging_ledger; actual_partial_customer_returns; loss; recipient_state; S_F_T_O; N_F; N_T_physical; manufacturer_B; manufacturer_D; actual_I_native_activity; actual_I_B_D; contained_I_proof; original_transit_carrier_sources; actual_transit_carrier_native_a_B_D; predispatched_reserved_occupied_volume; actual_carrier_geometry_capacity; all_original_pack_owner_map; reusable_carrier_lifetime_proof; meter_ids; interval_start; interval_end; kWh_start; kWh_end; multiplier; meter_topology; overlap_proof; thermal_submeters; provider_submeters; direct_h; shared_pool; all_beneficiary_drivers; E_counter_h; Q; supplier_handoff_event_ids; distinct_original_pack_ID_set_per_handoff_event; verified_unopened_closure; verified_unplayed_state; unopened_complete_set; opened_full_BOM_set; partial_component_set; retained_object_part_ids; native_part_count_mass; UTC_handoff; receiver_signature; N_T_unopened_physical; signed_background_continuity; missing_portion_responsibility; original_child_ledger; actual_return_transport_owner; a_s; D_s; B_s; x_s; source_ids; stage_ids; object_ids; owner_ids; applied_layers; Q_s; z_s; original_pool; original_version; exchange_unit_map | 每次零售商接收时，凭供应批次/型号/调性/Richter调律表放行、材料/结构/簧板厚度及实际盒/紧固/包装原件冻结configuration_g，按签署未拆封身份/状态验收规范比较且不得口部接触。用校准长度/秤工具实测外部尺寸及完整接收包质量，保留精确包装边界，不从案例推琴盒材料或质量。拍摄标签/版本和未拆封状态；用可追溯供应记录检查实际完整原始BOM，不为吹奏测试而拆库存。独立维护唯一事件ID/UTC、签署验收/接收方及实物保管；导出完整最终有效集合。每个完整区间读取经校准柜台表寄存器，保留实际拓扑；E_counter_h为electricity_method下推导归属kWh，保留原表数/来源/驱动链，不是第二次实测交换。追溯修正保留旧/新分子/Q/去向/版本。 每次实际未拆封/拆封/部分退回供应商按supplier_transfer处理，保留全部状态特定实物检查视图且不生信用。 对每个实际背景源或外部归一化模块，按source_restore保留完整原始源/阶段/实物/归属身份、实际原生a_s/B_s/D_s及交换单位图，或确证已展开x_s，及原归一化Q_s/z_s/池/版本和所有已应用层。这些字段仅适用于实际源；本地实物保管/验收视图不生成虚构背景数据集。 汇总义务：采用service_count、stock_states、goods_background及electricity_method；最终仅除Q一次 | Item(s); kWh; kg | 每次接收、实物移动及验收变更；每个表计区间 | 完整预先声明池，含期初/期末、失败及晚到修正历史 | 零售保管及实际实测电路边界 | 每参考流 | 实际批次/BOM/接收方签署、校准、源B/D及全受益方闭合；未知则不完整 |
| cp_premises | premises | 有效热冷原生源 | 实测热冷区间及实际设备账 | H; C; flow_meter_ids; actual_medium; composition; T; P; enthalpy_supply; enthalpy_return; mass_flow; UTC_intervals; calibration; direct_h; shared_pool; all_beneficiary_drivers; local_stage_native_activities; heat_source_ids; H_native_a; H_native_B; H_native_D; cooling_source_ids; C_native_a; C_native_B; C_native_D; shared_thermal_source_partition_proof; electricity_meter_partition; refrigerant_identity; opening; additions; inbound; closing; recovery; transfers; net_or_gross_mode; outside_flux; storage; capture; carriers; absence_proof; Q; physical_plant_ID; original_source_ID; disjoint_source_stage_UTC; actual_delivery_state; source_meter_resource_partition; actual_refrigerant_owner_proof; actual_nondelivery_seconds_t_s; actual_consumed_resource_proof; independent_nondelivery_native_a_h; independent_positive_D_s_h; B_s_h; exact_raw_x; pre_use_enabled_plant_capacity_reservations; actual_horizontal_reserved_served_m2; actual_window_seconds; purpose_zone_owner_capacity_time_cells; complete_all_owner_m2s_denominator; remaining_layer_proof; actual_no_resource_proof; complete_package_stage_inclusion_proof; outside_flux_carrier_ledger; a_s; D_s; B_s; x_s; source_ids; stage_ids; object_ids; owner_ids; applied_layers; Q_s; z_s; original_pool; original_version; exchange_unit_map | 按合格响应/频次读取实际安装热/冷表、实际介质组成及独立校准；保留完整区间/缺口及不确定性证据。追踪供应方或本地生产原生源阶段、实际燃料/制冷剂/物种、回收及全受益方边界。核对负荷及待机，不以COP/铭牌替代。完整期间设备/区域/源记录证明不存在；无记录是未知。 对实际互斥交付/无交付资源源阶段执行thermal_nondelivery；实际H/C=0不是启动/待机/泄漏资源不存在。独立测量实际实物设备源秒/原生h的B/D及使用前启用服务面积容量时间图。 对每个实际背景源或外部归一化模块，按source_restore保留完整原始源/阶段/实物/归属身份、实际原生a_s/B_s/D_s及交换单位图，或确证已展开x_s，及原归一化Q_s/z_s/池/版本和所有已应用层。这些字段仅适用于实际源；本地实物保管/验收视图不生成虚构背景数据集。 汇总义务：采用thermal_method及causal_allocation；运行源恢复一次、Q一次 | MJ; h; kg; s; K; Pa; m2; m2*s | 每个完整热冷区间及每次制冷剂/源事件 | 完整池运行、闭店及待机期间 | 区域热冷交付交接边界及源生产阶段 | 每参考流 | 经校准积分表/时钟、实际介质及源计量、回收单、表重叠及完整存在/不存在证明 |
| cp_assets | assets | 完整可识别实物资产 | 每实物持久完整历史源/暴露账 | object_ids; actual_count_1; model; serial; complete_BOM; source_ids; stage_ids; native_a_s; native_B_s; native_D_s; already_expanded_x; applied_layers; install_inbound; actual_maintenance_events; terminal_carrier_net; removed_components; net_or_BOM_mode; operational_exclusions; expected_L_hours; observed_exposure_hours; UTC_seconds; actual_zone_fractions; sequential_occupancy; all_beneficiary_reservations; e_a_h; f_a_h; actual_final_E; old_new_vectors; old_new_L_e_Q_version; residual_investigation; Q; physical_object_ID; full_BOM; UTC_physical_timeline_cells; active_idle_closed_state; calibrated_clock; dt_c_seconds; building_floor_ID; floor_polygon_vertices_m; measured_wall_shaft_void_polygons; A_net; shelf_panel_level_ID; actual_panel_vertices_m; holes_unusable_edges; counter_worktop_object_ID; worktop_vertices_m; cutouts; exclusive_reserved_area_A_h_c; common_area_A_common_c; original_standing_reservation_map; all_owner_z_h_c_m2; actual_capacity_holder_ID; original_capacity_purpose; active_sequential_device_use_start_end; original_request_owner_ID; pre_period_device_reserved_use_seconds_v_a_h; router_owned_actual_bytes; router_pre_enabled_reserved_bits_per_second_c_a_h; all_owner_area_time_closure; e_a_h_hours; L_a_hours; E_a_hours; direct_absence_unknown_proof; building_object_ID; actual_demolition_dismantling_event_ID; actual_event_UTC; contractor_equipment_manual_source_ID; structural_installed_plant_scope; unique_owner; event_native_activity; event_B; event_D; exact_raw_x_proof; demolition_material_portion_ID; actual_carrier_BOM_state; gross_kg; included_tare_kg; actual_dispatched_net_kg; receiver_signature; treatment_native_a_B_D; contained_demolition_transport_scope; removed_other_asset_IDs; prior_replacement_material_IDs; direct_net_or_actual_BOM_mode; remaining_lifetime_f; old_new_source_history; a_s; D_s; B_s; x_s; owner_ids; Q_s; z_s; original_pool; original_version; exchange_unit_map | 用照片/型号/BOM/源发票及实际安装/维护/退役事件清查每个实际完整实物及固定范围。独立计量实际时间线并事前冻结完整全受益方预留/区域比例；秒仅转h一次。寿命估计须有工程/维护依据，并随实际已观察暴露更新。保留全部版本及最终退役证据；无名义寿命默认，也不把余量归终端方。 按经校准实测顶点测量建筑净水平楼面及每个实际层板/柜台工作面多边形；按asset_exposure保留原始全归属方预留及每个工作/闲置/闭店设备秒。按building_terminal采集实际拆除/拆卸事件及材料载体源，不称终端整座建筑。 对每个实际背景源或外部归一化模块，按source_restore保留完整原始源/阶段/实物/归属身份、实际原生a_s/B_s/D_s及交换单位图，或确证已展开x_s，及原归一化Q_s/z_s/池/版本和所有已应用层。这些字段仅适用于实际源；本地实物保管/验收视图不生成虚构背景数据集。 汇总义务：对完整原始实物向量采用asset_scope、source_restore及asset_lifetime；Q一次 | Item(s); h; kg; m; m2; s; bit/s | 每个实物/源/寿命/归属事件及互斥实物区间 | 整个原始实物寿命、每个受益方及历史修正 | 实际建筑、货架、有人柜台/工作面及每个终端/路由器/秤/卷尺边界 | 每参考流 | 实际完整BOM、原生阶段B/D、经校准时钟/几何/称重、寿命理由及全历史对账 |
| cp_support | support | 原始辅助活动及实际数字源 | 原始任务/资源及供应方计量账 | request_ids; first_application_time; first_resource_reservation; task_purpose; actual_native_unit; D_j; all_owner_original_count_map; original_count_proof; direct_original_h; unassigned_original_activity; all_beneficiary_drivers; R_j_h; actual_stage_ids; actual_resource_extents; V_all_j; V_unassigned_j; x_j_k; exact_owner_proof; native_source_activities; stage_B; stage_D; applied_layers; original_sanitary_person_event; ingress; egress; complete_all_purpose_timestamp_map; original_clean_reserved_m2; unused_failed_resources; water; supply_V; supply_rho; actual_T_P; formulation; actual_net_issued; actual_unused_returns; formulation_stock; asset_scope; full_effluent_carrier; direct_effluent_net_kg; discharge_V; effluent_rho_complete_mixture; effluent_composition; effluent_exclusive_mode; source_portion_exports; evaporation_storage_check; treatment; absence_proof; executed_UTC_seconds; actual_nonprocessing_seconds; actual_capacity_consumption_proof; sequential_occupancy; actual_subdivision; actual_provider_bytes; retention_UTC_intervals; retained_bytes; provider_scope_map; native_a; native_D; native_B; source_request_owner_r_map; local_device_partition; Q; service_type; original_request_ids; original_count_native_D; all_owner_original_request_map; cleaning_reserved_floor_polygon_vertices_m; measured_horizontal_net_m2; A_j_h; A_j_common; d_clean_j_h; complete_cleaning_window; sanitary_person_event_id; ingress_UTC; egress_UTC; pre_frozen_all_purpose_timestamp_cells; tau_j_h; full_occasion_seconds; admin_task_owner_ids; admin_pre_resource_reservation_start_end; d_admin_j_h_seconds; QA_original_reserved_unit_IDs; d_qa_j_h_count; original_authorization_ID; original_request_basket_unit_IDs; d_pay_j_h_count; all_beneficiary_same_request_driver_map; direct_shared_absence_proof; source_stage_partition; original_digital_request_ID; original_business_request_ID; original_goods_ID; original_pool_h; purpose; owner; revision; already_applied_layers; provider_byte_basis; packet_record_ID; measured_complete_provider_bytes; pre_encryption_payload_byte_ranges_by_owner; shared_header_metadata_bytes; all_owner_payload_bytes; control_source_flag; pre_enabled_channel_reserved_bits_per_second_by_owner; source_window; storage_object_ID; stored_byte_ranges; creation_change_deletion_UTC; all_owner_live_payload_bytes; shared_storage_metadata_bytes; pre_enabled_reserved_storage_bytes_by_owner; processing_channel_ID; native_executed_channel_seconds; sequential_request_owner_channel_seconds; parallel_subdivision_proof; actual_nonprocessing_channel_seconds; resource_consumption_proof; prior_reserved_channel_capacity_fraction_by_owner; consumed_window_seconds; actual_native_a_B_D; exact_owner_raw_x; applied_layer_proof; a_s; D_s; B_s; x_s; source_ids; stage_ids; object_ids; owner_ids; Q_s; z_s; original_pool; original_version; exchange_unit_map; source_pool_s_ID; exact_original_request_membership; source_service_native_unit; independently_complete_D_job_s; R_s_h; V_all_s; V_unassigned_s; exact_owner_x_s_k; source_stage_physical_extent; original_membership_deduplication_proof | 结果前采集原始请求/预留、独立全归属方原生数/面积及源阶段资源证据。测量清洁预留几何、卫生进出个人/事件及事前冻结完整全用途时间分区。保留实际消耗的未用/失败阶段，区分不存在活动与证明缺失。读取供应执行、真实非处理资源、字节及字节小时记录，保留经校准时钟/计数器/覆盖/缺口。每个源对账为未归属加全部精确归属。对照原生源记录核查所有实际投入/废物/污水/资产/运输范围，不用费用或假定包。 记录原始服务特定字段并对每个原始服务执行job_drivers；digital_lineage固定实际请求/数据包/对象字节归属及每个剩余容量时间驱动。不选择一般驱动。 对每个实际背景源或外部归一化模块，按source_restore保留完整原始源/阶段/实物/归属身份、实际原生a_s/B_s/D_s及交换单位图，或确证已展开x_s，及原归一化Q_s/z_s/池/版本和所有已应用层。这些字段仅适用于实际源；本地实物保管/验收视图不生成虚构背景数据集。 汇总义务：对匹配原生活动采用job_method或digital_method；完整源展开互斥；Q一次 | m; m2; Item(s); s; h; byte; bit/s; GB; GB*h | 每个原始请求/阶段及完整数字计量区间 | 完整预留/失败/待机/保留及退货修正历史 | 实际原始辅助设施及有界外部数字范围；保留本地源分区 | 每参考流 | 原始原生D证明、合同或实际完整源组装、时间戳/计量及全归属方闭合；不存在签署，未知不完整 |
| cp_transport | transport | 未内含实际公路源活动 | 原始源/路段/货运批/归属方账 | source_stage_owner_map; source_ids; stage_ids; route_legs; actual_gross_kg; actual_vehicle_container_tare_kg; actual_km; load_state; actual_allowable_payload; actual_tare; actual_net_cargo_geometry; original_predeparture_reservations; all_beneficiary_mass_volume; governing_basis; direct_or_full_source_mode; applied_layer_proof; source_consignment_event_owner_map; empty_provider_coverage; actual_idle_hours; idle_reservations; native_a_l; native_D_l; native_B_l; Q; weighing_boundary_mode; original_scale_records; weighed_object_IDs; whole_vehicle_loaded_gross_kg; matched_operating_vehicle_trailer_tare_kg; vehicle_configuration_fuel_crew_time_basis; consignment_gross_kg; actually_included_external_holder_tare_kg; provider_native_payload_definition; included_object_IDs; excluded_object_IDs; actual_removable_object_mass_kg; already_excluded_tare_proof; actual_reference_payload_kg; actual_geometry_and_unit; original_source_owner_map; calibration; source_stage_ID; fixed_native_mode; independent_complete_native_a_s; actual_native_B_s; independent_positive_native_D_s; actual_source_subdivision_proof; actual_leg_km; actual_empty_vehicle_km; actual_stationary_vehicle_seconds; consumed_idle_resource_proof; actual_allowable_payload_P_kg; measured_net_cargo_bay_V_m3; original_all_beneficiary_reservation_ID; consignment_ID; event_ID; owner_ID; r_mass_sgeh; r_vol_sgeh; actual_external_reserved_geometry; actual_capacity_constraint_proof; u_mass; u_vol; fixed_governing_mode; original_empty_route_cause; d_sgeh; d_sge; d_sg; d_s; w_sg; w_sge; w_sgeh; direct_full_or_assigned_mode; actual_assigned_native_quantity; complete_all_owner_reconciliation; contained_empty_idle_stage_proof; a_s; D_s; B_s; x_s; object_ids; owner_ids; applied_layers; Q_s; z_s; original_pool; original_version; exchange_unit_map | 发车前保留完整原始全受益方预留及实际技术载荷/货舱/皮重证据。以经校准设备测量实际货物毛重/皮重、尺寸、里程/GPS路线及载荷/待机状态。源原生完整活动与实际已分配量模式须有明确互斥已应用层级证明。读取供应方空载/待机/资产/燃料阶段完整范围。首次I、任务、资产及处理内含移动仅作为其归属方检查视图，不新增路段。 transport_weighing固定互斥整车/货运批秤实物集合和皮重。transport_layers以原始实测容量/预留/路线/静止记录固定每个原生t*km/vehicle*km/h源及同单位源→货运批→事件→归属方权重。 对每个实际背景源或外部归一化模块，按source_restore保留完整原始源/阶段/实物/归属身份、实际原生a_s/B_s/D_s及交换单位图，或确证已展开x_s，及原归一化Q_s/z_s/池/版本和所有已应用层。这些字段仅适用于实际源；本地实物保管/验收视图不生成虚构背景数据集。 汇总义务：采用transport_method；在Q前保留原生活动及源层守恒 | kg; m; m3; km; t*km; vehicle*km; h; s; kg*km; m3*km; kg*s; m3*s | 每个原始预留、载货/空载/待机区间及源修正 | 所有实际路段，含失败/退回/零载荷期间 | 实际收货后公路源边界；不推断行程 | 每参考流 | 承运方签署范围、源原生D、经校准重量/尺寸/路线、载荷基准及全归属方对账 |
| cp_residuals | residuals | 实际分离商品/包装载体 | 签署载体发出及父源库存账 | carrier_ids; original_parent_ids; carrier_BOM; actual_state; receiver_acceptance; gross_kg; tare_kg; direct_net_or_BOM_mode; actual_retained_components; dispatch_dates; receiver_signed_net_kg; generation; opening_stock; closing_stock; customer_retention; supplier_returns; all_owner_map; calibration; Q; a_s; D_s; B_s; x_s; source_ids; stage_ids; object_ids; owner_ids; applied_layers; Q_s; z_s; original_pool; original_version; exchange_unit_map | 识别完整实际口琴、琴盒及每种包装材料/状态；以经校准秤称每次实际发出货运批毛重/皮重，保留接收条件/完整载体组成。实际直接净重与部件重建互斥。实物退回/分离/库存持续保留父ID；原始源背景不是第二废物量。通过完整实际BOM/库存/发出证据确认不存在材料；载体材料/去向未知不完整。 对每个实际背景源或外部归一化模块，按source_restore保留完整原始源/阶段/实物/归属身份、实际原生a_s/B_s/D_s及交换单位图，或确证已展开x_s，及原归一化Q_s/z_s/池/版本和所有已应用层。这些字段仅适用于实际源；本地实物保管/验收视图不生成虚构背景数据集。 汇总义务：采用waste_method；发出kg/Q一次，产生库存作独立检查 | kg; Item(s) | 每次实物源拆分及载体发出/接收 | 完整池及结转实物库存和晚到退货 | 零售保管至实际接收方交接边界 | 每参考流 | 经校准毛重/皮重、材料/BOM及接收状态证明、父源守恒 |
| cp_treatment | treatment | 实际完成及失败载体处理源 | 唯一原始接收及实际阶段资源账 | carrier_r; original_intake_ids; independently_measured_U_j; actual_U_j_h; original_pretreatment_state; receiver_BOM; completed_source_a_j; completed_source_B_j; completed_source_D_j; full_or_exact_raw_mode; exact_raw_x; applied_layers; source_consignment_event_owner_proof; failed_partial_stage_ids; actual_partial_native_a; partial_B; partial_D; J_pgeh_kg_s; contained_transport_proof; Q; partial_source_stage_ID; actual_resource_window_start_end; actual_native_a_p; partial_B_p; independent_positive_partial_D_p; exact_owner_raw_x; physical_residence_or_reserved_capacity_branch; original_carrier_portion_ID; consignment_ID; stage_event_ID; owner_ID; actual_portion_location; actual_entry_exit_UTC; interval_start_end_UTC; gross_start_end_kg; included_external_holder_tare_start_end_kg; actual_net_start_end_kg; same_portion_event_free_proof; actual_add_remove_split_owner_events; scale_clock_calibration_ID; qualified_response_and_configured_cadence; exact_gap_start_end_coverage; uncertainty; reserved_carrier_independent_actual_mass_kg; original_prior_all_owner_capacity_reservations; actual_consumed_reserved_window_seconds; reservation_purpose; J_pge; J_pg; J_p; actual_source_subdivision; complete_package_partial_stage_inclusion; applied_layer_proof; a_s; D_s; B_s; x_s; source_ids; stage_ids; object_ids; owner_ids; Q_s; z_s; original_pool; original_version; exchange_unit_map | 取得签署实际接收方路线/状态/完整载体条件及独立唯一处理前接收重量，具有经校准毛重/皮重。在剩余分配前观察完整实际完成及部分阶段资源范围/占用和全归属方身份。保留各阶段原生B/D及源版本。匹配处理内含运输范围；不假定回收信用或失败资源为零。 按treatment_partial采用完整独立实测逐份额实际净质量/UTC区间及合格频次/缺口，或其明确实际消耗接收前预留容量分支，后者须有独立原始载体称重及事前归属预留。kg*s归属前采各源原生B/D；完成接收为零不删除实际部分/非处理源。 对每个实际背景源或外部归一化模块，按source_restore保留完整原始源/阶段/实物/归属身份、实际原生a_s/B_s/D_s及交换单位图，或确证已展开x_s，及原归一化Q_s/z_s/池/版本和所有已应用层。这些字段仅适用于实际源；本地实物保管/验收视图不生成虚构背景数据集。 汇总义务：采用treatment_method及source_restore；仅兼容原始向量后Q一次 | kg; h; s; kg*s | 每次原始接收、完成/部分阶段及实际资源事件 | 所有实际终点阶段，含库存、拒收、失败及晚到修正 | 实际接收处理源及唯一归属层 | 每参考流 | 签署接收/状态/路线/BOM、独立原生D及全阶段/全归属方闭合；终点未知不完整 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| source_restore | all inventory rows | 每个源阶段以实际匹配原生活动、独立D_s>0及具有类型的交换单位恢复V_s=(a_s/D_s)*B_s；互斥精确归属原始模式V_s=x_s须有原始范围/归属方/已应用层级证明。阶段组装须先各自恢复，再仅加互斥同实物/同任务源。外部归一化z_s用其精确原分母/池/版本及单位图恢复B_s=z_s*Q_s后才做新归属加权。按精确源ID去重，只合并兼容交换/属性/单位分子，最后仅除Q一次。源守恒及未知范围控制完整性。 | a_s; D_s; B_s; x_s; source_ids; stage_ids; object_ids; owner_ids; applied_layers; Q_s; z_s; original_pool; original_version; exchange_unit_map; Q; cp_counter; cp_premises; cp_assets; cp_support; cp_transport; cp_residuals; cp_treatment | V_s; 具有类型的原始分子账; 归一化交换向量 |  |
| electricity_method | counter_electricity | E_counter_h为通过causal_allocation对完整表计区间归属的实际非热电力kWh。母表内含热冷/供应方子表扣减模式与互斥表模式二选一，采用签署源时间重叠证明。q=3.6*E_counter_h/Q，单位每参考流MJ；采用匹配能量B/D前不得另乘供应方因子。完整源及子表总量须对账；功率标签不得代替积分。 | meter_ids; interval_start; interval_end; kWh_start; kWh_end; multiplier; meter_topology; overlap_proof; thermal_submeters; provider_submeters; direct_h; shared_pool; all_beneficiary_drivers; E_counter_h; Q; cp_counter | MJ/参考流 |  |
| thermal_method | useful_heat; useful_cooling | H与C为独立交付产品，分别具有heat_source_ids/H_native_a/H_native_B/H_native_D及cooling_source_ids/C_native_a/C_native_B/C_native_D；每个D均为自身正的实际完整交付MJ参考及交接边界。不得净抵H-C或切换一张卡的身份。实际共同供热制冷设备源须先按实际互斥资源表或独立有据因果阶段/占用分配细分成守恒热源与冷源向量，不得把完整共同B同时接给两卡。采用经校准的区域交接边界热/冷积分表，以实际介质质量流量及配对供回焓、记录的组成/T/P，对每个互斥UTC区间积分为MJ得到H和C。按causal_allocation分配完整源。本地生产按互斥运行原生阶段恢复实际燃料/各物种排放、电力及制冷剂期初+补充+转入减期末/回收/转出；已得到净值/已作净差的测量与毛量重建互斥。送出回收量不重复扣除。室内泄漏不自动成为外环境空气基本流；须闭合实际外部通量/存量/捕集/载体。匹配有效热/冷原生D及实际负荷/待机源范围；不用名义COP、功率或目录能耗。无供热/制冷时以完整实际设备/期间证据省略不存在的卡；源/表未知则不完整。 thermal_nondelivery固定H/C=0但真实有资源时的互斥实际阶段细分及原生h分支；有效交付MJ不得缩掉这些资源。 | H; C; flow_meter_ids; actual_medium; composition; T; P; enthalpy_supply; enthalpy_return; mass_flow; UTC_intervals; calibration; direct_h; shared_pool; all_beneficiary_drivers; local_stage_native_activities; heat_source_ids; H_native_a; H_native_B; H_native_D; cooling_source_ids; C_native_a; C_native_B; C_native_D; shared_thermal_source_partition_proof; electricity_meter_partition; refrigerant_identity; opening; additions; inbound; closing; recovery; transfers; net_or_gross_mode; outside_flux; storage; capture; carriers; absence_proof; Q; cp_premises; thermal_nondelivery; disjoint_source_stage_UTC; actual_consumed_resource_proof; independent_nondelivery_native_a_h; independent_positive_D_s_h; B_s_h; purpose_zone_owner_capacity_time_cells | H_h/Q; C_h/Q; 热冷源原始向量 |  |
| job_method | cleaning_service; sanitary_access; admin_request; qa_request; payment_request | 每个真实原始请求j于首次实际申请或资源预留较早时冻结，并按job_drivers固定原生服务身份。源池s由完整原始请求成员及精确源/阶段/实物范围定义；即使有多个供应阶段支持，每个原始请求也仅贡献一次原生服务活动。R_s_h为h匹配原始请求贡献之和，D_job_s则为同一s中跨所有直接及共享请求归属方独立计量的完整原始原生活动：预留清洁m2、卫生原始场次数或行政/检查/支付原始请求数。逐请求源仅采用该原始请求范围/D；多请求原始源采用其独立完整多请求D，不能用逐请求向量除完整源分母。每个实际供应阶段先按source_restore用自身实际原生a*B/D恢复，再组装互斥V_all_s。按原始源/阶段/实物范围分成V_unassigned_s及确证已经FINAL_OWNER归属的原始x_s_k；V_all_s=V_unassigned_s+sum_all_k(x_s_k)须与独立记录完整源对账。B_s_h=(R_s_h/D_job_s)*V_unassigned_s+x_s_h。精确归属x保留源/范围/归属/池/版本/单位/已应用层证明，不重复原生D/驱动/寿命/归属比例。仅JOB未归属余量接收冻结服务份额；未知归属不得改标未归属。纯直接实际源采用真实向量，不计算不存在共享比例；计算的原生D仍独立为正。R_s_h=0仍可有真实精确归属x_s_h，须保留。实际无请求/资源可确证不存在；原始成员/范围/阶段/归属未知不完整。原生活动R_h仅在不重复源成员间求和。卡R_h/Q为原生服务活动视图，sum_s(B_s_h)/Q为其完整兼容资源展开；匹配源展开二选一，不把原生活动加成第二环境向量，也不把精确原始x乘零R。保留实际取消、重复子尝试、失败及未用预留资源。清洁含实际水、配方材料、设备及完整载体/处理；卫生含实际如厕/洗手/干手、肥皂、纸、能源、资产及污水/处理，并按support_partition排除本地/供应方重复。水输入以经校准实际供水V*rho及实际T/P计，不再扣内部循环水。配方投入采用实际领用净重减实际未用退回并对账库存，不按活性成分质量。整体污水采用实际发出完整载体直接净kg，或互斥经校准排放V*rho_actual_complete_mixture并有实际T/P/组成，不得由仅水平衡重建整体污水。供水/蒸发/存量检查独立。实际水/配方/布带出按原始源份额对账，不重复整体溶液、化学成分或布载体。 | request_ids; first_application_time; first_resource_reservation; task_purpose; actual_native_unit; D_j; all_owner_original_count_map; original_count_proof; direct_original_h; unassigned_original_activity; all_beneficiary_drivers; R_j_h; actual_stage_ids; actual_resource_extents; V_all_j; V_unassigned_j; x_j_k; exact_owner_proof; native_source_activities; stage_B; stage_D; applied_layers; original_sanitary_person_event; ingress; egress; complete_all_purpose_timestamp_map; original_clean_reserved_m2; unused_failed_resources; water; supply_V; supply_rho; actual_T_P; formulation; actual_net_issued; actual_unused_returns; formulation_stock; asset_scope; full_effluent_carrier; direct_effluent_net_kg; discharge_V; effluent_rho_complete_mixture; effluent_composition; effluent_exclusive_mode; source_portion_exports; evaporation_storage_check; treatment; absence_proof; Q; cp_support; job_drivers; service_type; original_count_native_D; all_owner_original_request_map; A_j_h; A_j_common; d_clean_j_h; tau_j_h; d_admin_j_h_seconds; d_qa_j_h_count; d_pay_j_h_count; source_pool_s_ID; exact_original_request_membership; source_service_native_unit; independently_complete_D_job_s; R_s_h; V_all_s; V_unassigned_s; exact_owner_x_s_k; source_stage_physical_extent; original_membership_deduplication_proof | R_clean_h/Q; R_san_h/Q; R_admin_h/Q; R_qa_h/Q; R_pay_h/Q; 完整源守恒任务分子 |  |
| digital_method | cloud_execution; cloud_nonprocessing; network_transfer; record_storage | 所有归属/请求/字节/原生容量决策均按digital_lineage固定；其源→请求→归属方同单位比例为唯一允许归属权重图。T_exec=实际执行UTC秒/3600；T_res=实际消耗且互斥的非处理容量秒/3600，具有独立原生资源源及匹配正D。预约不等于消耗容量。共享执行按独立观察的顺序因果占用或合格实际细分分配，不加并发请求时长。G=实际供应方完整字节/10^9；S=实际保留字节*dUTC小时积分/10^9。完整原生供应方B/D源在其实测范围内包含实际失败/待机阶段，且执行/非处理/传输/存储、本地终端电力/资产或行政之间不重叠。原生a和D独立；仅在Q前应用尚未应用的因果归属权重。供应范围未知则不完整。 | executed_UTC_seconds; actual_nonprocessing_seconds; actual_capacity_consumption_proof; sequential_occupancy; actual_subdivision; actual_provider_bytes; retention_UTC_intervals; retained_bytes; provider_scope_map; native_a; native_D; native_B; source_request_owner_r_map; applied_layers; local_device_partition; Q; cp_support; digital_lineage; original_digital_request_ID; original_business_request_ID; original_goods_ID; original_pool_h; measured_complete_provider_bytes; pre_encryption_payload_byte_ranges_by_owner; pre_enabled_channel_reserved_bits_per_second_by_owner; pre_enabled_reserved_storage_bytes_by_owner | T_exec_h/Q; T_res_h/Q; G_h/Q; S_h/Q; 数字原始向量 |  |
| transport_method | loaded_road; empty_road; stationary_idle_road | 按transport_weighing固定实际实物质量边界，按transport_layers固定每个原始源/原生模式、控制容量、源→货运批→事件→归属方公式及空载/静止覆盖。展开前按support_partition冻结唯一环境归属方。首次ORIGINAL_I、ASSET_SOURCE、JOB_SOURCE及确证TREATMENT_SOURCE运输仍在各自精确原始向量内；其实际记录在此仅作检查视图，不重复为独立行程。仅未内含收货后零售/逆向/退回/废物路段进入这些卡。每个载货t*km、空载vehicle*km及静止h源以各自实际a_s*B_s/D_s恢复一次，或采用互斥确证已归属原始/原生数量模式，再仅应用剩余同单位比例及最终Q一次。完整覆盖须对账实际资源及所有受益方，包括失败、待机及零载荷期间；源覆盖未知则不完整。 | transport_weighing; transport_layers; source_stage_owner_map; source_stage_ID; independent_complete_native_a_s; fixed_native_mode; actual_native_B_s; independent_positive_native_D_s; direct_full_or_assigned_mode; applied_layer_proof; w_sg; w_sge; w_sgeh; d_s; d_sg; d_sge; d_sgeh; contained_empty_idle_stage_proof; complete_all_owner_reconciliation; Q; cp_transport | A_loaded_h/Q; A_empty_h/Q; A_idle_h/Q; 互斥具有类型的运输原始向量 |  |
| waste_method | residuals | 每个具名实际载体r的M_r_dispatch_h为实际从零售商保管发出的、经校准且接收方签署的货运净质量之和，按父源血缘唯一归属h。直接净重已排除皮重及已拆件；互斥BOM重建须有实际完整保留部件，不用目录默认。产生+期初-期末为独立库存检查，不再次修正发出量。分开口琴、琴盒、纸板销售盒、瓦楞运输箱、PE膜及内附纸；完整载体/附着物须匹配接收条件及源身份。混合载体合同须明确核验整BOM原生处理，不能同时计分离部件。对账客户保留、退回供应商、自有库存及废弃；不存在和未知不同。 | carrier_ids; original_parent_ids; carrier_BOM; actual_state; receiver_acceptance; gross_kg; tare_kg; direct_net_or_BOM_mode; actual_retained_components; dispatch_dates; receiver_signed_net_kg; generation; opening_stock; closing_stock; customer_retention; supplier_returns; all_owner_map; calibration; Q; cp_residuals | M_r_dispatch_h/Q; 源守恒载体平衡 |  |
| treatment_method | treatment | 每个实际r处理原始接收j的U_j为独立计量的唯一完成原始处理前接收kg；U_j_h为实际h归属完成接收份额。先用各自原生a_j*B_j/D_j恢复每个实际完成源V_j，再仅应用剩余U_j_h/U_j归属层。完整源模式与确证精确归属已展开原始x模式互斥。每个剩余层均采用相同唯一原始处理前接收量，不用处理后产出或成功销售；保留源/货运批/事件/归属方层证明。失败/部分阶段采用互斥实际阶段向量，以实际原生活动及该真实资源范围内剩余因果占用恢复，即使U_completed=0；不除不存在的U。只加完整兼容原始处理向量，最后除Q一次。处理仅包含确证设备资源/运输；实际未内含路段归transport。不作替代信用、内含部件重复处理或基本成分重复。 每个实际部分/非处理权重均按treatment_partial：在每个剩余层采用固定实测物理质量停留kg*s或其明确独立实际接收前消耗容量预留kg*s分支。不得将这些实际部分原始向量乘完成U=0或完成kg服务量；卡U/Q为完成原生活动视图，部分资源展开独立强制。 | carrier_r; original_intake_ids; independently_measured_U_j; actual_U_j_h; original_pretreatment_state; receiver_BOM; completed_source_a_j; completed_source_B_j; completed_source_D_j; full_or_exact_raw_mode; exact_raw_x; applied_layers; source_consignment_event_owner_proof; failed_partial_stage_ids; actual_partial_native_a; partial_B; partial_D; J_pgeh_kg_s; contained_transport_proof; Q; cp_treatment; treatment_partial; physical_residence_or_reserved_capacity_branch; J_pge; J_pg; J_p; actual_consumed_reserved_window_seconds; interval_start_end_UTC; gross_start_end_kg; actual_net_start_end_kg; scale_clock_calibration_ID | U_r_h/Q; 完整完成及部分处理原始向量 |  |
| supplier_transfer | supplier_return; counter | 每个实际移交事件e的U_e为实际交给供应商接收方且独立核实未拆封闭合/未吹奏状态的不同原装包ID集合，保留UTC和接收方签署；N_T_unopened_physical=sum_e(count(U_e))。每个事件/原始ID组合计一次；多包货运批不是一包，真实后续重复实物移交仍为独立保管事件，不是新验收服务或新W/I。全部实物退回供应商记录须对账为互斥的未拆封完整、拆封全BOM及部分/部件状态集合。后两者以实际保留实物/部件ID、状态、原生件数/质量、接收方和移动日期保留实际保管检查视图；它们不是本未拆封产出，不把已拆父源恢复成新完整产品，也不自动作为Waste。每个实际份额仅沿部件账一次传递。背景T独立于实物转移：须有签署继续承担完整原始W/I责任且覆盖实际状态及任何缺失部分；否则按goods_background判定实际F/O责任。移交不产生避免产品、替代、额外W/I产出或负信用；实际退回运输保留唯一归属。 | supplier_handoff_event_ids; distinct_original_pack_ID_set_per_handoff_event; original_pack_ids; verified_unopened_closure; verified_unplayed_state; unopened_complete_set; opened_full_BOM_set; partial_component_set; retained_object_part_ids; actual_state; native_part_count_mass; UTC_handoff; receiver_signature; N_T_unopened_physical; signed_background_continuity; missing_portion_responsibility; original_child_ledger; actual_return_transport_owner; Q; cp_counter | N_T_unopened_physical/Q; 互斥实物退回供应商检查状态; 无信用 |  |
| job_drivers | cleaning_service; sanitary_access; admin_request; qa_request; payment_request | 结果前冻结原始服务类型及请求ID。清洁：以水平净m2独立测量原始预留楼面多边形；A_j_h为目标独占原始预留m2，A_j_common为实际共享原始预留m2，d_clean_j_h为该精确原始清洁窗口内事前预订的受益方净独占楼面m2。R_clean_j_h=A_j_h+A_j_common*d_clean_j_h/sum_all_k(d_clean_j_k)。D_clean仍为跨所有直接归属方及共享空间独立完整原始预留m2，不是成功清洁面积。卫生：每次实际进入至离开场次j原生数量1；预先冻结的完整全用途互斥时间单元给出tau_j_h秒，sum_all_k(tau_j_k)=实际整场秒数>0；R_san_j_h=tau_j_h/sum_all_k(tau_j_k)。不得把整场次/完整人时复制给每个SKU。行政：原始共享请求驱动d_admin_j_h为对具名h实际有记录的资源使用前预留操作员任务秒数；资源使用前记录原始任务/归属方/预留起止，保留取消/未用预留受益方，源阶段实际执行/待机仍独立实测。检查：d_qa_j_h为原始结果前身份检查预留清单中h的不同原始实物单位数，不是成功检查或重复次数；保留每个真实原始单位ID及全部其他受益方。支付：d_pay_j_h为原始授权购物篮中h的不同原始实物销售单位数，取首次申请不可变请求商品ID；不以金额、最终付款/验收数或重复授权尝试为驱动。行政/检查/支付的原生D_j为完整源内所有原始请求的独立件数，含纯直接及共享请求；每个共享原始请求贡献R_j_h=1*d_j_h/sum_all_k(d_j_k)，每个目标直接原始请求贡献1，不计算不存在的共享比例。各服务分别汇总为各自R_h。所有共享分母须为同请求跨所有受益方完整已知有限正驱动。确证直接/不存在分支仅跳过不存在比例；预留/商品血缘/窗口未知则不完整。job_method独立于这些原始服务数量，将实际源阶段分为未归属及精确FINAL_OWNER资源。 每个精确原始源s内，将请求j贡献汇总为R_s_h，并在应用job_method前独立计其完整同原生单位原始成员D_job_s；供应阶段向量与源原生分母必须指同一原始范围。 | service_type; original_request_ids; original_count_native_D; all_owner_original_request_map; cleaning_reserved_floor_polygon_vertices_m; measured_horizontal_net_m2; A_j_h; A_j_common; d_clean_j_h; complete_cleaning_window; sanitary_person_event_id; ingress_UTC; egress_UTC; pre_frozen_all_purpose_timestamp_cells; tau_j_h; full_occasion_seconds; admin_task_owner_ids; admin_pre_resource_reservation_start_end; d_admin_j_h_seconds; QA_original_reserved_unit_IDs; d_qa_j_h_count; original_authorization_ID; original_request_basket_unit_IDs; d_pay_j_h_count; all_beneficiary_same_request_driver_map; direct_shared_absence_proof; source_stage_partition; Q; cp_support | 固定服务特定原生R_j_h及独立D_j; R_clean_h; R_san_h; R_admin_h; R_qa_h; R_pay_h |  |
| digital_lineage | cloud_execution; cloud_nonprocessing; network_transfer; record_storage | 每个原始数字请求/对象/数据包/保留记录区间须在重试、退款、退货及后续修正中保留原始业务请求和商品ID、原池h、目的、归属方、版本、实际字节范围及已应用层；新子尝试不把责任转给新池。传输G：对实际供应方计费/实测数据包或记录p采用精确供应方原生完整字节b_p（记录实际应用/线上/报头/重传基准）；实际目标归属载荷字节区间b_payload_p_h在加密前追踪并与供应方记录对账。共享报头/元数据字节仅按b_payload_p_h/sum_all_k(b_payload_p_k)>0分配一次。真实零载荷控制/心跳源采用原始网络配置中实际预先启用逻辑通道预留bit/s的c_p_h及同窗完整全归属方正和，不用销售或任意均分。G_h为实际直接字节加分配共同供应方字节之和，仅除10^9一次；不再乘请求比例。存储S：采用实际存活存储字节区间及互斥创建/修改/删除UTC区间；直接字节归属沿同一不可变原始请求/池图。每区间实际共享索引/元数据字节按实际保留原始载荷字节b_live_h/sum_all_k(b_live_k)>0分配；真实零载荷系统容量采用原始分配记录中实际预先启用预留存储字节c_store_h/sum_all_k(c_store_k)>0。S_h=sum归属字节*实际区间秒/(10^9*3600)。云执行：定义一个有据实际处理通道源，固定原生h=实际执行通道秒/3600；剩余共享归属权重采用按原始请求/归属方独立观察的互斥顺序执行通道秒，和等于实际完整通道时间线。并行请求须先合格实际实物资源细分为互斥通道源，不得累加并发请求时长。非处理：原生h为实际消耗非处理通道时间线秒/3600，具有实测资源消耗证明。每个实际非处理源窗口w采用r_w_h=实际事前预留实物通道容量比例*实际消耗窗口秒；每个剩余源→请求→归属方比例均为子r/同窗完整全受益方父r。因此所有r同为通道*秒，每个实物通道比例和<=1，资源原生a/B/D独立。任何实际消耗未预留容量单元均在完整全受益方图中保留其独立识别的原始容量持有方/供应方目的；无法解释的实物容量/时间余量是不完整，不静默压入其他请求份额。即使执行=0，实际取消前/失败/待机源资源仍保留。确证已精确归属原始x仅跳过有记录已应用层。纯直接源跳过不存在共享比例。字节/记录/请求血缘、容量、全归属分母或供应范围缺失则不完整，不作零或建模者选择all_owner_drivers。 | original_digital_request_ID; original_business_request_ID; original_goods_ID; original_pool_h; purpose; owner; revision; already_applied_layers; provider_byte_basis; packet_record_ID; measured_complete_provider_bytes; pre_encryption_payload_byte_ranges_by_owner; shared_header_metadata_bytes; all_owner_payload_bytes; control_source_flag; pre_enabled_channel_reserved_bits_per_second_by_owner; source_window; storage_object_ID; stored_byte_ranges; creation_change_deletion_UTC; all_owner_live_payload_bytes; shared_storage_metadata_bytes; pre_enabled_reserved_storage_bytes_by_owner; processing_channel_ID; native_executed_channel_seconds; sequential_request_owner_channel_seconds; parallel_subdivision_proof; actual_nonprocessing_channel_seconds; resource_consumption_proof; prior_reserved_channel_capacity_fraction_by_owner; consumed_window_seconds; source_request_owner_r_map; actual_native_a_B_D; exact_owner_raw_x; applied_layer_proof; Q; cp_support | G_h; S_h; T_exec_h; T_res_h; 固定字节血缘及通道容量源权重 |  |
| transport_weighing | loaded_road; empty_road; stationary_idle_road | 按原始秤/实物集合记录确定实际称重边界，不按结果追选。整车模式：实际运输参考载荷kg=实测载货整车毛重减同配置/燃料/人员/时间基准匹配的实际运行车辆/挂车皮重。仅扣实际位于该毛重内且供应方原生载荷定义排除的实物。货运批模式：实际运输参考载荷kg=实测货运批毛重减仅实际包含在该毛重内的外部称重托具皮重；不得从货运批称重再扣车辆皮重。供应方原生kg基准包含的实际运输原始产品包装及可拆运输载体仍为载荷。如果该基准明确排除某个实际包含的可拆实物，只扣其独立实测实际质量一次，并保留身份/原生质量范围证明；不得重复扣已排除皮重或名义纸箱/托盘质量。记录称重实物ID及精确供应方原生纳入/排除实物，使实物载荷与背景参考一致。不论供应方载荷kg是否包含它们，其制造/搬运/寿命源仍归正确ORIGINAL_I/ASSET/JOB归属方。实际匹配kg仅除1000转t，实际实测几何仅转m一次。空载行驶及静止资源源量独立测量为vehicle*km及h，不能从零载荷kg推导。 | weighing_boundary_mode; original_scale_records; weighed_object_IDs; whole_vehicle_loaded_gross_kg; matched_operating_vehicle_trailer_tare_kg; vehicle_configuration_fuel_crew_time_basis; consignment_gross_kg; actually_included_external_holder_tare_kg; provider_native_payload_definition; included_object_IDs; excluded_object_IDs; actual_removable_object_mass_kg; already_excluded_tare_proof; actual_reference_payload_kg; actual_geometry_and_unit; original_source_owner_map; calibration; Q; cp_transport | 实际匹配原生载荷kg及互斥皮重范围; 实测vehicle*km及h |  |
| transport_layers | loaded_road; empty_road; stationary_idle_road | 每个独立有界实际源阶段s在归属前固定一个原生模式及完整原始a_s/B_s/D_s：载货a_s=sum_l(实际供应方匹配载荷_kg_l/1000*实际_km_l)，单位t*km；空载a_s=sum实际空载vehicle*km；静止a_s=sum实际静止实物车辆秒/3600，单位h，具有实测消耗资源证明。独立D_s>0匹配该精确模式、源范围及原供应方状态。不相加原生模式。控制容量或模式改变的源须先实际细分为有据互斥源阶段；不得在一个分母内混合kg驱动与m3驱动单元，也不把原始完整B复制给每阶段。每个载货/空载/静止阶段采用原始发车前/预留前全受益方车辆容量账：实际允许载荷P_kg及实际实测可用货舱V_m3，以及每个货运批/事件/归属方叶节点原始预留载荷质量r_mass和实际外部占用预留几何r_vol。确认控制运行约束；两者均适用时计算u_mass=sum_all(r_mass)/P_kg及u_vol=sum_all(r_vol)/V_m3，u_mass>=u_vol采用质量，否则体积，保留实际技术/调度证明。控制约束冲突/未知则不完整。载货固定质量模式叶d_sgeh=r_mass_sgeh*实际路段_km；体积模式d_sgeh=r_vol_sgeh*实际路段_km。空载调位采用实际原始路线/预留原因及同一固定控制容量叶r*实际空载_km，即使携带质量为零；无原因/预留证明则不完整。实际静止消耗资源采用同一预留容量叶r*实际静止秒（kg*s或m3*s），不用距离0或未来成功货物。真正直接专属阶段采用实际已归属原生活动且具有原始范围证明，跳过不存在共享比例。每个共享源定义d_sge=sum_all_h(d_sgeh)、d_sg=sum_all_e(d_sge)、d_s=sum_all_g(d_sg)；源→货运批w_sg=d_sg/d_s，货运批→事件w_sge=d_sge/d_sg，事件→归属方w_sgeh=d_sgeh/d_sge。每个计算的同单位父分母须独立完整、已知、有限且为正，跨所有实际受益方，包含保留取消/未用容量预留及其他客户。完整源A_mode_h=sum_s(a_s*sum_g,e(w_sg*w_sge*w_sgeh))；对应原始资源向量采用V_s=a_s*B_s/D_s且同一剩余比例恰乘一次。因此A_loaded_h为因果分配原生货运活动，共享体积模式下不自动等于目标商品质量*距离。确证已归属原生/原始模式保留原始源/范围/货运批/事件/归属方/已应用层证明，仅应用剩余比例；目标命名本身不是证据。跨所有归属方独立对账完整a_s及资源向量。实际包含已观察静止/空载阶段的载货/空载合同在该完整源中仅保留一次，附实际原始h/km检查记录及明确源阶段证明；仅真正未内含阶段采用独立静止/空载卡。零执行、距离或交付不能抹除真实源资源；覆盖未知则不完整。 | source_stage_ID; fixed_native_mode; independent_complete_native_a_s; actual_native_B_s; independent_positive_native_D_s; actual_source_subdivision_proof; actual_reference_payload_kg; actual_leg_km; actual_empty_vehicle_km; actual_stationary_vehicle_seconds; consumed_idle_resource_proof; actual_allowable_payload_P_kg; measured_net_cargo_bay_V_m3; original_all_beneficiary_reservation_ID; consignment_ID; event_ID; owner_ID; r_mass_sgeh; r_vol_sgeh; actual_external_reserved_geometry; actual_capacity_constraint_proof; u_mass; u_vol; fixed_governing_mode; original_empty_route_cause; d_sgeh; d_sge; d_sg; d_s; w_sg; w_sge; w_sgeh; direct_full_or_assigned_mode; actual_assigned_native_quantity; applied_layer_proof; complete_all_owner_reconciliation; contained_empty_idle_stage_proof; Q; cp_transport | A_loaded_h/Q; A_empty_h/Q; A_idle_h/Q; 守恒同模式剩余层原始向量 |  |
| asset_exposure | assets | 每个实物a只有一条实际UTC秒时间线，分为互不重叠的工作、闲置和闭店单元；sum_all_k(e_a_k)=已观察实物小时，不累加并发请求时长。建筑几何为各层实际内部净水平楼面：经校准顶点/长度测量后以m2扣墙体、竖井及空洞，每层/多边形仅计一次；不采用宣传毛面积或垂直立面。冻结所有商品/其他受益方完整原始常设楼面预留，含失败/零销售池，以及真正未分配空间的已识别实际设施容量持有方。每单元c采用实际独占预留面积A_h_c，共同水平楼面A_common_c按同单元事前冻结独占预留m2的z_h_c/sum_all_k(z_k_c)>0分配；确证无共享面积时不计算共享比例。A_alloc_h_c=A_h_c+A_common_c*z_h_c/sum_all_k(z_k_c)；sum_all_h(A_alloc_h_c)=实测A_net。e_building_h=sum_c((dt_c_seconds/3600)*A_alloc_h_c/A_net)。闲置/闭店单元保留实际常设预留图；不用销售驱动或期末余量分配。货架几何为各实际层板可用水平多边形之和，扣孔洞/不可用边缘；记录每层板/层ID及实测顶点，不采用产品目录占地或垂直展示面。柜台几何为实际可用水平工作面多边形面积，排除开孔；完整家具仅归counter_asset。货架/柜台工作单元采用按原始归属方实际互斥占用/预留层板/工作面m2；闲置/闭店保留原始常设面积预留。对每个实物货架/柜台采用同一A_alloc/A_net及dt/3600方程，保持完整面积时间闭合，不累加并发单位小时。终端/秤/卷尺工作单元采用与原始请求/归属方关联且独立计时的实际独占顺序设备使用秒；同时使用须先实际源细分。其闲置/闭店实物秒按原始期间前有记录的设备容量预留使用秒v_a_h/sum_all_k(v_a_k)>0跨所有受益方分配，不用实际成功数或当前工作秒。路由器有流量单元按digital_lineage中h归属实际完整供应方匹配数据包字节/全归属实际字节分配每个实物dt；不把端口秒加成设备小时。路由器闲置/闭店单元按实际预先启用同窗逻辑通道预留bit/s的c_a_h/sum_all_k(c_a_k)>0分配dt。每个纯直接实物/时间线采用实际归属方并跳过不存在比例。实际未分配容量须有独立识别的期间前容量持有方及源目的；预留/几何/归属未知或无法解释的时间/面积余量是不完整，不作零或自动归本SKU。每个计算的总A_net均须独立实测、已知、有限且为正，并有互斥多边形/预留单元及完整全归属方面积闭合；实际有资产资源但总量为零/未知则不完整。每个e及预期L/最终E均保持实物小时；asset_lifetime处理完整旧/新修正。 | physical_object_ID; full_BOM; UTC_physical_timeline_cells; active_idle_closed_state; calibrated_clock; dt_c_seconds; building_floor_ID; floor_polygon_vertices_m; measured_wall_shaft_void_polygons; A_net; shelf_panel_level_ID; actual_panel_vertices_m; holes_unusable_edges; counter_worktop_object_ID; worktop_vertices_m; cutouts; exclusive_reserved_area_A_h_c; common_area_A_common_c; original_standing_reservation_map; all_owner_z_h_c_m2; actual_capacity_holder_ID; original_capacity_purpose; active_sequential_device_use_start_end; original_request_owner_ID; pre_period_device_reserved_use_seconds_v_a_h; router_owned_actual_bytes; router_pre_enabled_reserved_bits_per_second_c_a_h; all_owner_area_time_closure; e_a_h_hours; L_a_hours; E_a_hours; direct_absence_unknown_proof; Q; cp_assets | 每实物e_a_h实物小时; 完整面积/设备时间闭合; 固定工作/闲置/闭店驱动 |  |
| building_terminal | premises_asset | 建筑不作为一个可移动终端整物接收或称重。实际拆除/拆卸时记录真实有日期的承包商/设备/人工事件，以及实际结构/固定设备实物ID和唯一环境归属方。每个事件先按自身实际原生活动*自身B/D（或确证实际原始x）恢复，再加入V_building。以完整材料/状态/BOM、毛重/实际内含皮重、发出净kg、实际接收方及处理原生源，追踪实际拆出材料份额和称重实物载体；仅实际认可载体接受处理。按确证内含包与互斥事件源将实际拆除能源、设备、运输及处理恰计一次。分开已计拆出货架/柜台/电子设备及以前更换材料；不称虚构完整建筑，也不把材料载体质量加成建筑件数。拆除载体直接净重与实际保留部件/BOM重建互斥。完整原始建筑V仅纳入这些真实事件/载体源一次；仅应用其定义的剩余寿命f，不再乘制造或终端受益方比例。拆除/接收方/原生源未知是不完整，不作零或归退役方余量。 | building_object_ID; actual_demolition_dismantling_event_ID; actual_event_UTC; contractor_equipment_manual_source_ID; structural_installed_plant_scope; unique_owner; event_native_activity; event_B; event_D; exact_raw_x_proof; demolition_material_portion_ID; actual_carrier_BOM_state; gross_kg; included_tare_kg; actual_dispatched_net_kg; receiver_signature; treatment_native_a_B_D; contained_demolition_transport_scope; removed_other_asset_IDs; prior_replacement_material_IDs; direct_net_or_actual_BOM_mode; remaining_lifetime_f; old_new_source_history; Q; cp_assets | V_building中实际拆除/事件及材料载体原始源一次 |  |
| thermal_nondelivery | useful_heat; useful_cooling; heat_nondelivery; cooling_nondelivery | 展开前将唯一实际实物设备时间线及实测运行源资源范围分为交付热、交付冷、无交付供热目的及无交付制冷目的阶段集合，具有原始源/UTC/表计/制冷剂/归属证明。H与C交付源仅含各自实际合格交付阶段资源，且具有MJ单位独立正H_native_D/C_native_D。H=0或C=0仅省略该实际交付活动，不移除启动、启动失败、待机、实际关机状态泄漏或其他真实资源。每个无交付源s保留实际实物秒t_s及独立实测消耗资源向量；原生a_s=t_s/3600 h，且自身独立正D_s_h匹配完整实际源状态/窗口和B_s_h。以V_s=a_s*B_s_h/D_s_h恢复，或采用互斥确证实际已展开原始x。仅有预约而无实际资源不生成此源。源→目的→区域/归属方剩余分配采用原始使用前启用设备容量预留，表达为实际水平预留服务m2乘实际源窗口秒；驱动d_s_h同为m2*s，父分母为该同源窗口所有实际服务/预留受益方完整和。实际共享供热制冷目的设备资源先按这些原始目的/区域容量时间单元细分，不复制给两者。实际同时联合交付时，在唯一实物UTC单元内划分实测资源范围/容量份额，完整比例和为1；两只产出表不生成两个实物源小时。保持完整实测资源及时间线闭合；直接目的/归属源跳过不存在共享比例。T_H0_h/T_C0_h为实际源实物h仅乘剩余同窗目的/区域/归属比例，不乘H/C产出比例。原生源a/D及源阶段资源量独立于这些因果驱动。每个剩余源→目的→区域→归属方层均将同一原始m2*s叶单元求和为完整父量；子/父仅乘一次，并将其乘积与直接叶/完整源比例对账。即使无交付MJ仍按thermal_method保留实际制冷剂平衡/实际外部通量/载体责任，不把实际泄漏乘零有效产出。证明实际完整外购/本地源包包含这些精确阶段时，与独立无交付卡展开互斥；保留实际h/源检查视图，不重复a/D或比例。仅当完整包的独立恢复实际源量及剩余归属层即使目标H/C=0仍保留实际无交付原始资源份额时，才适用完整包模式。仅按目标零MJ缩放的包不通过检验，必须采用独立原生h/原始分支。完整不存在资源/设备证明仅允许省略不存在源；证据缺失或实际有资源却共享驱动为零/缺失则不完整。 | physical_plant_ID; original_source_ID; disjoint_source_stage_UTC; actual_delivery_state; source_meter_resource_partition; actual_refrigerant_owner_proof; H; C; H_native_D; C_native_D; actual_nondelivery_seconds_t_s; actual_consumed_resource_proof; independent_nondelivery_native_a_h; independent_positive_D_s_h; B_s_h; exact_raw_x; pre_use_enabled_plant_capacity_reservations; actual_horizontal_reserved_served_m2; actual_window_seconds; purpose_zone_owner_capacity_time_cells; complete_all_owner_m2s_denominator; remaining_layer_proof; actual_no_resource_proof; complete_package_stage_inclusion_proof; outside_flux_carrier_ledger; Q; cp_premises | T_H0_h/Q; T_C0_h/Q; 即使H/C=0仍独立无交付源原始向量 |  |
| treatment_partial | treatment | 每个实际未内含失败/部分/非处理阶段p与完成接收分配分开。以自身实际原生a_p*B_p/D_p（或确证已精确归属原始x）恢复其实测完整资源V_p，独立于完成U及下列驱动。资源窗口内实际载体份额物理存在的处理/保管阶段，固定驱动J_pgeh为实际保留份额净质量停留kg*s之和。对每个原始份额及互斥无事件区间记录实际进入/退出UTC、经校准毛重/皮重/净重起终kg、同份额证明、实际外部称重托具皮重、时钟/秤ID及合格响应/配置采样频次。每次实际添加/移除/分离/归属/状态事件处细分；原始产品/包装不能成为称重托具皮重。仅在独立合格分段线性计量覆盖内采用J=sum_intervals((m_start+m_end)/2*(t_end-t_start_seconds))；保留精确缺口起终/覆盖/不确定性，不跨不合格缺口插值、不由闭合倒推质量，也不外推接收质量。设备实物接收前实际消耗非处理资源的驱动，固定为实际原始独立称重预留载体kg乘其实际消耗源窗口预留容量秒；保留实际载体位置/份额质量/UTC/预留目的证明及完整事前全归属方预留。这是预留kg*s，不声称载体物理存在于设备或把预约作资源量。实际纯直接资源源跳过不存在比例。每个剩余源→货运批→阶段事件→归属方层采用子J/同窗完整父J，同源阶段保持同一kg*s分支：J_pge=sum_all_h(J_pgeh)、J_pg=sum_all_e(J_pge)、J_p=sum_all_g(J_pg)；每个计算分母均独立完整、已知、有限且为正。不得未经互斥源细分混合实际停留J与预留J。实际完成U为零不能删除V_p；完成与部分阶段原生数量独立。确证完整原始处理包包含这些精确阶段时，在其完整源中仅保留一次，不再接收第二次部分展开。实际有资源而质量/时间/缺口/预留/归属或全归属驱动未知则不完整，不作零。记录完整阶段/份额/货运批/归属/已应用层守恒，仅合并兼容原始资源分子后Q一次。 | partial_source_stage_ID; actual_resource_window_start_end; actual_native_a_p; partial_B_p; independent_positive_partial_D_p; exact_owner_raw_x; physical_residence_or_reserved_capacity_branch; original_carrier_portion_ID; consignment_ID; stage_event_ID; owner_ID; actual_portion_location; actual_entry_exit_UTC; interval_start_end_UTC; gross_start_end_kg; included_external_holder_tare_start_end_kg; actual_net_start_end_kg; same_portion_event_free_proof; actual_add_remove_split_owner_events; scale_clock_calibration_ID; qualified_response_and_configured_cadence; exact_gap_start_end_coverage; uncertainty; reserved_carrier_independent_actual_mass_kg; original_prior_all_owner_capacity_reservations; actual_consumed_reserved_window_seconds; reservation_purpose; J_pgeh_kg_s; J_pge; J_pg; J_p; actual_source_subdivision; complete_package_partial_stage_inclusion; applied_layer_proof; Q; cp_treatment | 固定kg*s部分/非处理权重; 完整V_p独立于完成U保留 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | 所有flow UUID均未绑定，须待官方原始直读/receipt/hash证明精确身份、状态、类型、属性/单位及适用介质；匹配实际配置/原生服务/载体。计数支持UUID仅证明计数，不证明零售/商品身份。在宣称完整数据集前完成所有实际供应方/接收方/BOM/原生源/数量交接边界及范围证据；不虚构因子或区间。 | 完整实际原始资料、原生计量/归属记录及签署源闭合 |
| metrology_complete | all inventory rows | 实际经校准秤/皮重及完整源质量/尺寸优先于目录长度、件数或名义部件数据。每个表计/时间积分须有合格仪器响应/频次/时钟及完整互斥覆盖/缺口不确定性。不跨不合格缺口插值、不缺失作零、不截负为零或把未解释余额作信用。调查不确定性并保留真实资源。 | 完整实际原始资料、原生计量/归属记录及签署源闭合 |

## 9. 校验规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| check_scope | all inventory rows | 核实实际声明调性Richter全新原装包、完整源BOM及适用无演示/无纸化/无附加包装路线、预先声明池、交接边界及不存在证据。拒绝替代已冻结实际配置的调性、Country调律方式、B级品、拆封再售及未知全场址/辅助源范围。已核制造商目录不等于前景观察。 | `hohner-special20`; `thomann-special20-c`; `thomann-walk-in` |
| check_conservation | all inventory rows | 核查Q最终有效唯一ID集合、独立累计实物库存、S/F/T/O原始W/I责任、源恰恢复一次及Q一次；保留零产出池及修正。对账所有受益方、所有原生D及精确归属原始阶段、完整资产旧/新预期L与最终E历史、载货/空载/待机覆盖及真实载体/终点状态。任何证明缺失仍不完整；软件有限/schema/fingerprint检查不构成科学批准。 |  |
| check_projection | all inventory rows | 数据集完整前每个实际交换须具有具体原子或已核完整实物/服务身份、匹配单位/过程/协议/源/分母，且生成投影包含完整双语强制规则。任何不兼容实际额外源纳入前先增加具体受支持状态扩展；正常同步投影，不能手改。候选翻译对齐及清单marker仅为作者检查，不是审核或发布状态。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 本精确原装包的一个增量柜台零售服务；下游仅附加S原始W/I一次 |
| allowed_use | 仅实际完整采集/身份/归属及独立方法审核后用于匹配场址/配置/交接边界 |
| excluded_use | 凭本候选声称发布/批准；不匹配配置的调性/不兼容调律方式/乐器、演示/维修/充电、消费者吹奏、零Q归一化或全店通用因子 |
| required_metadata | 全部必需限定信息、实际源/原生D及已应用层图、唯一Q及实物保管、完整资产/辅助/热冷/运输/终点及所有版本 |
| required_quality_disclosure | 实际未核身份、缺失原生源/BOM/数量、源长度冲突、计量/缺口/不确定性、区间及科学审核待完成 |
| update_trigger | 任何原装包/路线/源/供应方/寿命/资产/退货/Q或终点修正；保留完整旧/新源历史 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62259 | official_guidance | UNSD, CPC Version 3.0, subclass 62259 explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62259 | 仅限第361、383、464组商品的贸易；第383组支持本乐器子集，不支持一般杂项商品兜底。 |
| hohner-special20 | literature | HOHNER, Special 20, Progressive Series, official product technical page. https://hohner.de/en/instruments/harmonicas/diatonic/progressive/special-20 (retrieved 2026-11-03) | 历史厂家案例身份及该案例随附塑料Snapcase盒；黄铜簧片/簧板、ABS琴格/吹口及不锈钢盖板。页面含多个调性及Richter/Country调律，只有实际供应原件证明属于本物理类别的Richter规格才准入。C调、0.9mm及Snapcase商标均为案例信息，不是默认值；页面不提供完整批次BOM、质量或门店实测。 |
| thomann-special20-c | literature | Musikhaus Thomann, Hohner Special 20 C, article 147061. https://www.thomann.de/de/hohner_special_20_classic_cdur_mundharmonika.htm (retrieved 2026-11-03) | 实际专业乐器零售商目录及C调单件销售单位。经销商长度10.3cm与制造商10.2cm不一致；二者均非清单数量、包装体积或实测质量。评论及B级退货商品不作规格证据。 |
| thomann-walk-in | literature | Musikhaus Thomann, Directions / Visit Europe’s Largest Store For Musicians. https://www.thomann.co.uk/compinfo_route.html (retrieved 2026-11-03) | Treppendorf实际实体专业店及销售咨询渠道。宣传面积、营业时间及接驳时间不作本研究实测分母。本路线设计不声称已观察该店销售、无纸化实施、设备或供应合同。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–7 and 9, PDF pages 30–38 and 65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持功能单位、边界披露及细分/因果分配原则。下列方程、损失责任、辅助范围及分母为本PCR明确设计，不是来源规定因子，也不构成完全符合标准声明。 |
| hohner-marine-band-class | handbook | HOHNER, Marine Band 1896; https://hohner.de/en/instruments/harmonicas/diatonic/marine-band/marine-band-1896; accessed 2026-12-01 | 不同Richter全音阶结构的木琴格案例；支持将部件材料作为配置字段，不证明物料清单相同、实际零售现场或LCI。 |
