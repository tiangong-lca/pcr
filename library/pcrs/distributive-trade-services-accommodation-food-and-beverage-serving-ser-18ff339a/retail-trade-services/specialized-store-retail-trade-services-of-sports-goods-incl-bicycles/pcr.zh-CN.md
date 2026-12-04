---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sports-goods-incl-bicycles
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 网球专门实体店完整全新未穿线石墨复合球拍柜台零售

## 1. 范围与适用性

本候选方法覆盖含原厂握把、护框/线孔及实际原附件/包装的完整全新原装未穿线石墨复合网球拍，实体网球专门柜台零售，适用受支持的scope_gate及class_scope规则。品牌/型号/代际、颜色、握把体系/尺码、尺寸及实际纤维/树脂/其他组分BOM为g字段，不用101552/蓝色/2号握把/300g默认值。石墨不是均质纯碳，亚麻/嵌件及已装组件须实际供应批次原件。原装未穿线完整拍为一项服务，不等同已穿线/改装/试打/展示再售，不推定拍套或拍线；现有原厂与托运包装来源守恒仍强制。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sports-goods-incl-bicycles |
| classification_refs | CPC3.0 62255; narrower |
| covered_products | 含原厂握把、护框/线孔及实际原附件/包装的完整全新原装未穿线石墨复合网球拍，实体网球专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 已穿线/改装/试打/演示再售及不兼容球拍材料/结构；运动鞋/自行车/船；网购/非专门/批发/顾客配送 |
| representative_product | 原装未穿线101552，原件身份及供应批次BOM待核实；标称质量不替代实际称量；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 供应方发运→零售方接货→原装储存/展示→人工身份/状态检查→实体选购与无纸结账→消费者店内验收；逐原件追踪退回/失败/去向 |
| market_state | 全新原装未穿线；接收时完整原厂配置；非经试打/已穿线/示范重售品 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 同一固定配置原装球拍的实体专营店零售服务 |
| 数量要求 | 1 Item(s) |
| 性能要求 | 消费者店内最终有效验收，完整身份/状态可追溯；不保证上场使用条件 |
| 使用寿命或周期 | 一个事先冻结同配置池h的完整接货、验收及后续退回观察周期，含零销售批次 |
| reference_flow_link | accepted_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件完整原装未穿线石墨复合网球拍的专营店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 制造商型号及区域版本; 颜色及握把号; 原装未穿线状态; 实际原厂完整BOM及附件; 原厂与托运包装来源; 实际专营店柜台及消费者证据; 池及观察截止; 最终有效验收与Q; 逐原件保管/责任及晚事件; 无纸/无添加物证明; 全期不存在服务于本核算边界的供热/制冷/固定燃烧/制冷剂设备及购入冷热证明; 支持/资产原生来源及阶段去重; 未绑定身份及科学审查状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_reference | accepted_service | 物品数量 | Item(s) | 参考量为1 Item(s)服务；Q是独立最终有效验收原件计数；不把货物质量或标称300g换算成服务计数。 |
| electric_unit | electricity | 净热值, 低位热值 | MJ | 使用点电量按power_owner，kWh转MJ乘3.6一次，不把标称功率当用电。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售方从供应方实际接收同一原装未穿线球拍 |
| starting_condition_role | retail_service |
| product_classification_scope | 62255中384运动用品的实际较窄子集；不扩展到船艇/自行车/运动鞋 |
| recursive_input_rule | 不递归输入同类零售服务；S货物背景排除，F完整制造及独立入场必须具名计入；仅明确保管辅助流不特征化 |
| upstream_dataset_requirement | 真实同状态完整对象/BOM及独立原生B/D来源；候选未绑定不授予背景完整性 |
| disclosure | 增量RETAIL范围、GOODS分离、实际准入证明、未决身份/源/数据、全历史修正及方法学审查待定 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | all inventory rows | 准入实体网球专门店有人柜台购买、顾客现场领取完整全新原装未穿线石墨复合网球拍。实际型号、颜色和握把/尺码按g变化，须供应材料/纤维/树脂/嵌件、完整框/握把/底盖/护框/线孔/标签/保护/附件及原包装BOM、匹配说明/批次。不设Babolat101552/Gen11/蓝色/4.25英寸握把门槛；案例645cm2/685mm/300g标称值只作识别，不作实测质量/BOM/活动/分配。核实实际门店品类/库存/实体选购/私人零售交易，目录/地址不证明实际运行或库存。不得由网页推定拍套/拍线/更换/缺席；保留原厂及托运包装分别实际来源/阶段。排除已穿线/改装/试打/演示再售及其他结构、鞋/自行车/船、网购/非专门/批发/配送。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62255; babolat-101552; tw-catalog; tw-store |
| class_scope | all inventory rows | 可复用类别：含原厂握把、护框/线孔及实际原附件/包装的完整全新原装未穿线石墨复合网球拍，实体网球专门柜台零售。品牌/型号/代际、颜色、握把体系/尺码、尺寸及实际纤维/树脂/其他组分BOM为g字段，不用101552/蓝色/2号握把/300g默认值。石墨不是均质纯碳，亚麻/嵌件及已装组件须实际供应批次原件。原装未穿线完整拍为一项服务，不等同已穿线/改装/试打/展示再售，不推定拍套或拍线；现有原厂与托运包装来源守恒仍强制。 采集前按厂家/场址/地区、型号/版本、石墨纤维/树脂/实际亚麻或其他嵌件组成、拍框及已装组件制造路线、供应批次、握把体系/尺码、实际尺寸、实测整原件质量、原附件/包装BOM及签署供应说明/验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62255; babolat-101552; tw-catalog; tw-store; ghg-product-2011 |
| route_gate | all inventory rows | 始于零售方实际从供应方接货，止于有效店内交付及全部对应撤销/去向。不含穿线、重穿线、定制、充气、组装、击球试用、临时演示/示范使用、永久示范品出售、配送到客或添加耗材；不含现场货物清洁/维修。未改变原装状态的普通库存静态陈列仍属本路线，不等于演示/试打。消费者自助出行、饮食及个人卫生活动属于本有人值守零售服务之外的个人系统；实际零售员工卫生支持仍纳入，设施来源分母保留全部实际其他使用受益方。转作示范品的原件将同一W/I移交单独具名资产T，不记F或二次采购；不得再回到本全新原件路线。无纸电子收据且不添加提袋/收据卷/印刷宣传物或单独次级隔垫须有全期实际证明；实际缺席可省略缺席交换，实际发生则须先编写具名双语原子扩展，否则路线不适用。运动鞋294、自行车49921及船艇494均不在本较窄范围，虽该分类叶包含后两者。 |  |
| plant_gate | electricity; building; light; fan; cleaning; sanitary | 本准入场址在任何直接/共享/房东/租赁/临时/备用服务区域或营业/闭店/闲置/维护时段均不存在服务于本核算边界的供热/制冷或冷藏设备、购入冷热、固定燃烧及制冷剂设备。全池检查完整资产/服务图、租约公用事业、设备清单及分时运行证据；标题、电费单或网页未提及均不足。实际有设备或缺席未知时本路线不适用/不完整；不得仅用电量代表通用HVAC。具名实际IT/安防及完整支持服务上游设备仍纳入其供应方，不受本场址排除限制。不对干燥球拍推断生物呼吸模型或外界化学组分排放。 |  |
| goods_scope | failed_original; supplier_return; unaccepted_handover; racket_waste; carton_waste | RETAIL排除成功货物S制造及原始入场，但通过failed_original及goods_owner下实际独立入场向量纳入失败原件F。单独具名GOODS系统可加S的W/I一次；RETAIL完整性绝不要求添加S。仅保管辅助流supplier_return及unaccepted_handover不作特征化；该排除绝不移除failed_original。T转移须有具名后续背景责任方；O仍未解决，不得声称完整可归一化。非原厂次级包装须先有实际来源阶段/BOM分离；不得给已含纸箱的W再次加纸箱向量。 |  |
| bounded_source | building; rack; counter; light; fan; checkout; terminal; router; camera; recorder; network; payment; administration; capture; retention; cleaning; sanitary; qa; partial_treatment; partial_standby | 完整物理对象或原始作业来源是明确的实测来源组装，不是假定已有供应方套餐。记录实际来源/对象/型号/状态/完整BOM，每个制造、安装、维护/更换、运输、公用事业、废物及终端阶段，原生活动n_s、独立匹配供应方B_s及D_s>0，或已证实展开的x_s。还原V_stage=n_s*B_s/D_s，不得混用原生分母。精确最终责任阶段保留实际x_exact及责任方/池/版本/范围/已应用层证据。作业来源分割B_all=B_unassigned+sum_allh B_exact_h，V_job_h=(q_job_h/D_job)*B_unassigned+B_exact_h；仅未分配剩余接收后续份额。资本按asset_owner、运输按transport_owner、处理按waste_owner后进入所属完整来源。除精确本地对象/事件/阶段另已覆盖外，远程供应方资本/能量仍保留。同单位向量守恒，按来源/事件/阶段/时间ID去重；包完整性未知阻断完成。不得任意把无关对象或不同服务聚为一流。 |  |
| conditional_gate | all inventory rows | 必需及实际条件来源现在即由本记录具名固定方法完成；实际型号、供应方、数量和身份待采集。实际发生则纳入，只有完整证实缺席才省略且不计算缺席0/未定义比例；未知为不完整，绝非零。供应方D、资产L/E、被计算的全受益方驱动量及最终Q仍须有限正数。任何未被这些精确来源阶段覆盖的额外物理交换，须在数据完成前具名原子卡/协议/双语同步。专门前瞻增量LCA研究仪器仅在事先声明独立用途/活动证据下可排除于零售；常规质量检查工具属于qa，不自动成为研究。后续常规/混合使用进入实际固定来源方法，不重置制造。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| goods | 原始球拍责任及保管 | required | 实际发生纳入；仅完整证实缺席可省略；未知不完整 | 原始球拍责任及保管 | 原始来源量后按同一Q得到每参考流 |
| retail | 专营店验收及运行 | required | 实际发生纳入；仅完整证实缺席可省略；未知不完整 | 专营店验收及运行 | 原始来源量后按同一Q得到每参考流 |
| assets | 物理资本生命周期 | required | 实际发生纳入；仅完整证实缺席可省略；未知不完整 | 物理资本生命周期 | 原始来源量后按同一Q得到每参考流 |
| digital | 网络、支付、管理及安防 | required | 实际发生纳入；仅完整证实缺席可省略；未知不完整 | 网络、支付、管理及安防 | 原始来源量后按同一Q得到每参考流 |
| support | 清洁、卫生设施使用及常规质量检查 | required | 实际发生纳入；仅完整证实缺席可省略；未知不完整 | 清洁、卫生设施使用及常规质量检查 | 原始来源量后按同一Q得到每参考流 |
| transport | 未含于来源包内的接货后公路运输 | conditional | 实际发生纳入；仅完整证实缺席可省略；未知不完整 | 未含于来源包内的接货后公路运输 | 原始来源量后按同一Q得到每参考流 |
| residual | 实际弃置载体及处理 | required | 实际发生纳入；仅完整证实缺席可省略；未知不完整 | 实际弃置载体及处理 | 原始来源量后按同一Q得到每参考流 |

### 过程：原始球拍责任及保管 (`goods`)

#### 输入

##### 产品流

###### 经核实带原厂包装的完整原装未穿线石墨复合网球拍，零售失败责任 (`failed_original`)

当前单一责任为F的一件独立原装球拍。完整来源包含拍框、拍柄、原厂握把、底盖、线孔/护框组件、原始标签/保护物和实际原厂附件；不得用纯石墨或标称质量替代。执行goods_owner；供应方发运门的制造与独立入场过程分开。

- 选定流: 经核实带原厂包装的完整原装未穿线石墨复合网球拍，零售失败责任
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

###### 失败原件入场载货公路运输服务 (`inbound_loaded`)

原始供应方发运至零售方接货的独立载货（loaded）模式阶段。按transport_owner保留来源→托运→事件→原件i的同模式实际原生活动及已用层；A_inbound_loaded_stage_i为每独立来源阶段归属原始I_i的实际标量，单位t*km。A_inbound_loaded_i=sum_stage A_inbound_loaded_stage_i，A_inbound_loaded_F=sum_i F_i*A_inbound_loaded_i；本卡只用A_inbound_loaded_F/Q。环境向量I_loaded_i逐阶段用各自A_stage_i*inbound_stage_B/inbound_stage_D或确证实际展开inbound_stage_x_i恢复，再按当前F_i选择一次；I_loaded_F仅为环境交换向量，绝非t*km活动。总活动不得乘平均背景，不得由环境向量倒算活动；已展开raw仍须独立实物标量范围证据。W已包含的同阶段在本独立标量及向量中互斥省略一次，实物流量仅作核查保留。

- 选定流: 失败原件入场载货公路运输服务
- 流属性/单位: 货运质量*距离 / t*km
- 数量规则: A_inbound_loaded_F/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

###### 失败原件入场因果空载公路移动服务 (`inbound_empty`)

原始供应方发运至零售方接货的独立空载（empty）模式阶段。按transport_owner保留来源→托运→事件→原件i的同模式实际原生活动及已用层；A_inbound_empty_stage_i为每独立来源阶段归属原始I_i的实际标量，单位vehicle*km。A_inbound_empty_i=sum_stage A_inbound_empty_stage_i，A_inbound_empty_F=sum_i F_i*A_inbound_empty_i；本卡只用A_inbound_empty_F/Q。环境向量I_empty_i逐阶段用各自A_stage_i*inbound_stage_B/inbound_stage_D或确证实际展开inbound_stage_x_i恢复，再按当前F_i选择一次；I_empty_F仅为环境交换向量，绝非vehicle*km活动。总活动不得乘平均背景，不得由环境向量倒算活动；已展开raw仍须独立实物标量范围证据。W已包含的同阶段在本独立标量及向量中互斥省略一次，实物流量仅作核查保留。

- 选定流: 失败原件入场因果空载公路移动服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: A_inbound_empty_F/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

###### 失败原件入场车辆动力开启静止服务 (`inbound_idle`)

原始供应方发运至零售方接货的独立动力静止（idle）模式阶段。按transport_owner保留来源→托运→事件→原件i的同模式实际原生活动及已用层；A_inbound_idle_stage_i为每独立来源阶段归属原始I_i的实际标量，单位vehicle*h。A_inbound_idle_i=sum_stage A_inbound_idle_stage_i，A_inbound_idle_F=sum_i F_i*A_inbound_idle_i；本卡只用A_inbound_idle_F/Q。环境向量I_idle_i逐阶段用各自A_stage_i*inbound_stage_B/inbound_stage_D或确证实际展开inbound_stage_x_i恢复，再按当前F_i选择一次；I_idle_F仅为环境交换向量，绝非vehicle*h活动。总活动不得乘平均背景，不得由环境向量倒算活动；已展开raw仍须独立实物标量范围证据。W已包含的同阶段在本独立标量及向量中互斥省略一次，实物流量仅作核查保留。

- 选定流: 失败原件入场车辆动力开启静止服务
- 流属性/单位: 车辆时间 / vehicle*h
- 数量规则: A_inbound_idle_F/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

###### 失败原件实际入场人工搬运服务 (`inbound_handling`)

供应方发运至零售方接货的实际原始人工搬运来源，含真实同址转移，不编造公路行程。原生人员时间数量同时保留互斥的实际执行人秒H_exec_i及实际消耗非执行预留/待机人秒H_res_i，均来自同一物理人员时间轴；预订本身不是资源消耗。执行阶段H_exec_i=direct_exec_person_seconds_i+shared_exec_person_seconds*exec_person_seconds_i/all_exec_person_seconds；非执行阶段H_res_i=direct_consumed_reserved_person_seconds_i+shared_consumed_reserved_person_seconds*reserved_person_seconds_i/all_reserved_person_seconds。优先直接细分；仅正共享实际来源计算其独立完整同阶段正分母，纯直接或证实缺席省略对应比例。H_handling_F=sum_i F_i*(H_exec_i+H_res_i)/3600为本卡person*h；每阶段环境向量分别为(H_stage_i/3600)*handling_stage_B/handling_stage_D，或已证实际展开handling_stage_x_i，仅跳已用层，不重复B/D。D_stage独立匹配本阶段原生person*h；执行0不得擦除实际已消耗待机来源。全部阶段先归入原始I_i再由当前F_i选择一次；不套一般jobcount、不移至接货后QA，也不重复W/I已有阶段。

- 选定流: 失败原件实际入场人工搬运服务
- 流属性/单位: 人员时间 / person*h
- 数量规则: H_handling_F/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

###### 完整原始瓦楞托运纸箱制造来源，失败原件责任 (`carton_source`)

仅对实际原始托运纸箱及附带胶带/标签的完整制造来源；原厂W_i已经包含的同来源阶段在本卡省略，不再采购。执行carton_owner；完整实物纸箱不等于纯纸板。

- 选定流: 完整原始瓦楞托运纸箱制造来源，失败原件责任
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: C_carton_F/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

#### 输出

##### 产品流

###### 实际退回供应方的原装未穿线石墨复合网球拍 (`supplier_return`)

准入原装状态下实际独立(original_ID,event_ID)出场保管移交事件。仅为保管转移辅助流：T/O后续责任独立记录；退回不构成废物或抵扣。损坏或改变状态须先建立匹配扩展后才可完整使用。

- 选定流: 实际退回供应方的原装未穿线石墨复合网球拍
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_supplier/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

###### 移交消费者但无最终有效验收的原装未穿线石墨复合网球拍 (`unaccepted_handover`)

有原装状态及接收方证据的实际累计物理交付；它是保管辅助流，不是额外服务。后续状态编辑不得新增移动。纯财务调整不撤销验收。有效S的消费者回收属于本全新原件RETAIL池之外的独立消费后用途，保留具名接收方及其自身实际事件资源；不擦除实物流转/W/I，也不双计。

- 选定流: 移交消费者但无最终有效验收的原装未穿线石墨复合网球拍
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H_unaccepted/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_goods`
- 来源:

### 过程：专营店验收及运行 (`retail`)

#### 输入

##### 产品流

###### 电力，交流电 (`electricity`)

用于实际接货后照明、通风扇、结账、路由器、采集/录像和互斥实际检查负载的使用点电量；供应方/电压由现场确定。执行power_owner。凭精确来源阶段证据排除远程供应方电量及支持过程已包含的电量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_MJ_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_retail`
- 来源:

#### 输出

##### 产品流

###### 一件完整原装未穿线石墨复合网球拍的专营店零售服务 (`accepted_service`)

服务止于消费者在店内对同一原装未穿线配置的有效验收；它不是球拍制造流，也不证明已经具备上场使用条件。执行service_count。

- 选定流: 一件完整原装未穿线石墨复合网球拍的专营店零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_retail`
- 来源: babolat-101552; tw-catalog; tw-store

### 过程：物理资本生命周期 (`assets`)

#### 输入

##### 产品流

###### 完整零售建筑及装修生命周期 (`building`)

一座独立物理建筑，包含结构、设备管道、室内饰面、门和固定安全设施。排除另列货架、柜台、照明、风扇和数字设备；不准入供热/制冷设备。拆除载体按实际接收拆除材料，不作为整栋建筑。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整零售建筑及装修生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_building_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整球拍展示/储存架生命周期 (`rack`)

一件实际同型号货架，包含紧固件、挂钩和饰面；e与L采用水平投影预留占地m2*h，不用正面展示面积或多层层板面积之和。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整球拍展示/储存架生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_rack_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整结账柜台生命周期 (`counter`)

一件实际完整柜台，含台面、柜体、饰面和配件；e与L采用水平投影预留工作台面m2*h。排除数字设备及建筑。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整结账柜台生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_counter_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整电照明灯具生命周期 (`light`)

一件实际完整灯具，含光源、驱动器及安装件；按实测服务地面各受益方面积*时间分配同一设备小时h。运行电量另列。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整电照明灯具生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_light_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整通风风扇生命周期 (`fan`)

一件实际完整不供热、不制冷的风扇，含电机、护罩和安装件；按实测服务地面受益方面积*时间划分物理设备h。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整通风风扇生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_fan_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整结账计算机生命周期 (`checkout`)

一台实际完整结账计算机，含显示器、输入设备、电源及在核实BOM中实际包含的条码扫描器。本无纸路线不准入收据打印机。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整结账计算机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_checkout_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整电子支付终端生命周期 (`terminal`)

一台实际完整终端，含电源、底座和通信硬件；排除供应方远程支付资本及另列结账计算机。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整电子支付终端生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_terminal_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整现场路由器生命周期 (`router`)

一台实际完整路由器，含电源适配器和核实对象BOM内实际网线；远程网络设备属于网络服务。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整现场路由器生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_router_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整安防摄像机生命周期 (`camera`)

一台实际完整摄像机，含镜头、安装件及电源；多个同时视图不得倍增同一物理设备时间。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整安防摄像机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_camera_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

###### 完整本地安防录像机生命周期 (`recorder`)

一台实际完整录像机，含已装存储盘、电源及机箱；采集和保存服务排除这些精确本地对象阶段。 执行asset_owner；每一独立物理对象的原始数量=1，不得汇总异质资产计数。

- 选定流: 完整本地安防录像机生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: F_recorder_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`
- 来源:

### 过程：网络、支付、管理及安防 (`digital`)

#### 输入

##### 产品流

###### 远程固定网络连接服务 (`network`)

实际独立连接h，仅排除本地CPE对象及本地实测电量的精确阶段；远程供应方运行和资本仍纳入。执行digital_owner。

- 选定流: 远程固定网络连接服务
- 流属性/单位: 时间 / h
- 数量规则: N_network_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_digital`
- 来源:

###### 原始电子支付授权请求服务 (`payment`)

自首次原始授权请求或其实际资源预留起计一次原始request，即使该请求拒绝、超时或取消。重试/重复attempt是该request的子资源阶段，不新增原始请求；只有真实独立新请求证据才另计。保留全部子attempt实际已执行及已消耗预留资源，按job_owner的一次原始request计数和同阶段实际驱动展开。多SKU购物篮保留完整预留/处理归属；本地终端阶段另列。

- 选定流: 原始电子支付授权请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_payment_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_digital`
- 来源:

###### 原始零售库存/验收管理任务服务 (`administration`)

具有库存、退回或验收任务身份的实际原始管理请求/预留；即使没有成功结果，子执行阶段及实际消耗的预留资源仍保留在其来源中。执行job_owner。

- 选定流: 原始零售库存/验收管理任务服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_administration_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_digital`
- 来源:

###### 原始安防视频帧采集服务 (`capture`)

Item(s)是一帧实际独立frame_ID，不是小时或一台摄像机。逐帧匹配原生参考/单位的原始来源基准及冻结视野受益方图决定一次采集生产归属。执行digital_owner。

- 选定流: 原始安防视频帧采集服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_capture_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_digital`
- 来源:

###### 安防视频字节保存服务 (`retention`)

实际存储字节的GB*h；十进制GB=10^9字节，经过秒数/3600；保存沿用原采集受益方图。本地录像机对象/电量阶段不重复。执行digital_owner。

- 选定流: 安防视频字节保存服务
- 流属性/单位: 数据存储*时间 / GB*h
- 数量规则: N_retention_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_digital`
- 来源:

### 过程：清洁、卫生设施使用及常规质量检查 (`support`)

#### 输入

##### 产品流

###### 原始预留表面零售清洁作业服务 (`cleaning`)

原生活动是原始正数预订水平表面m2，不是实际已作业worked_m2或验收完成completed_m2。同一原始作业来源包含所有实际往返/准备、手工工具、抹布、配方制品、水、废液、容器及处理阶段；失败/中止/未使用阶段实际资源仍保留。工具/抹布的真实非执行占用及投用前整对象毁损按cleaning_owner的互斥实物来源方法归属，不把未用库存当消耗。执行cleaning_owner及bounded_source。

- 选定流: 原始预留表面零售清洁作业服务
- 流属性/单位: 面积 / m2
- 数量规则: N_cleaning_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 原始员工卫生设施进出使用次服务 (`sanitary`)

采集前固定为一名员工一次独立进入至离开卫生设施的使用；实际水、洗手制品、纸巾、废液、设施及服务阶段构成其完整来源。采用同一员工完整班次用途/预留图，不按销售收入。执行sanitary_owner及bounded_source。

- 选定流: 原始员工卫生设施进出使用次服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_sanitary_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

###### 原始未穿线球拍身份/状态质量检查任务服务 (`qa`)

始于实际首次质量检查请求或预留，以较早者为准。必需的人工标签、握把、完整拍框/拍柄/线孔/保护物及无拍线检查覆盖完整接收配置。纳入实际现场常规工具、失败检查、独立牺牲样品及其运输/去向；不得编造检验限值。执行qa_owner及bounded_source。

- 选定流: 原始未穿线球拍身份/状态质量检查任务服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_qa_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`
- 来源:

### 过程：未含于来源包内的接货后公路运输 (`transport`)

#### 输入

##### 产品流

###### 接货后载货公路运输服务 (`transport_loaded`)

仅含实际未包含于来源包内的逆向、拒收、废物或接货后内部运输；原始入场、资产、包装或支持作业阶段归入其所属来源。执行transport_owner，在来源/托运/事件/责任方每层均保持本模式。

- 选定流: 接货后载货公路运输服务
- 流属性/单位: 货运质量*距离 / t*km
- 数量规则: A_loaded_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_transport`
- 来源:

###### 接货后因果空载公路移动服务 (`transport_empty`)

仅含实际未包含于来源包内的逆向、拒收、废物或接货后内部运输；原始入场、资产、包装或支持作业阶段归入其所属来源。执行transport_owner，在来源/托运/事件/责任方每层均保持本模式。

- 选定流: 接货后因果空载公路移动服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: A_empty_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_transport`
- 来源:

###### 接货后车辆动力开启静止服务 (`transport_idle`)

仅含实际未包含于来源包内的逆向、拒收、废物或接货后内部运输；原始入场、资产、包装或支持作业阶段归入其所属来源。执行transport_owner，在来源/托运/事件/责任方每层均保持本模式。

- 选定流: 接货后车辆动力开启静止服务
- 流属性/单位: 车辆时间 / vehicle*h
- 数量规则: A_idle_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_transport`
- 来源:

### 过程：实际弃置载体及处理 (`residual`)

#### 输入

##### 产品流

###### 实际部分废物搬运/处理服务 (`partial_treatment`)

针对拒收、未完成或部分处理载体的实际执行处理原生h。只有真实逐载体顺序占用或实际独立细分证据才用顺序小时驱动；实际并发未细分来源按waste_owner的匹配kg*s积分归属，保留独立原生h活动及各来源自身B/D，不把分配驱动kg*s改写为本卡单位。实际已消耗非处理预留由partial_standby互斥计入，不虚构执行或对仅接收套完整处理因子。

- 选定流: 实际部分废物搬运/处理服务
- 流属性/单位: 时间 / h
- 数量规则: N_partial_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`
- 来源:

###### 部分废物处理实际消耗的非处理工位容量服务 (`partial_standby`)

仅对实际消耗且可独立识别的非处理预留工位容量小时，原生station*h；不是预订小时，也不是已执行处理h。按waste_owner保持来源、载体和责任层相同实测预留工位容量*实际秒驱动；独立来源B/D只含其实际待机资源，阶段与已执行处理互斥；实际缺席省略，未知不完整。

- 选定流: 部分废物处理实际消耗的非处理工位容量服务
- 流属性/单位: 工位容量*时间 / station*h
- 数量规则: N_partial_standby_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`
- 来源:

#### 输出

##### 废物流

###### 废弃完整原装未穿线球拍载体 (`racket_waste`)

发运门实测同状态完整载体净kg；接收方须接受完整拍框/拍柄/握把/线孔/包装组成。须实际弃置：拆开退货不自动成为废物。执行waste_owner；不得使用纯石墨身份、任意回收抵扣或重复包含物。

- 选定流: 废弃完整原装未穿线球拍载体
- 流属性/单位: 质量 / kg
- 数量规则: D_racket_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`
- 来源:

###### 附带胶带/标签的使用后瓦楞运输纸箱载体 (`carton_waste`)

仅适用于供应方及收货检查核实的实际瓦楞入场托运箱；留存/重复使用箱不是发运废物。只有签署匹配接收条件时才采用完整复合载体。制造按carton_owner追溯实际原始箱源：原件W_i已核实包含同箱同阶段则在carton_source互斥省略；否则通过carton_source的完整箱体/胶带/标签原生B/D独立恢复，并按实际原始F份额计一次。任一路径均须原始来源/阶段守恒证明；未知包含关系不完整，不可双计或自动省略独立箱源。

- 选定流: 附带胶带/标签的使用后瓦楞运输纸箱载体
- 流属性/单位: 质量 / kg
- 数量规则: D_carton_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`
- 来源:

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| service_count | accepted_service; failed_original; supplier_return; unaccepted_handover | 数据采集前冻结同配置前瞻池h及观察截止点，保留全部失败/零销售批次。Q为截止时最终有效消费者验收的独立original_ID数，不是累计交付、支付授权或财务净收入；退回/重售跨期每原件最多一次。实际验收撤销即使无实物退回也移除有效服务；验收仍有效的纯财务退款不移除。晚到事件按实际日期/版本替换原Q及全部分子/去向记录，不再分配给新池。Q=0保留原始池且不可归一化。仅货物物理库存为C_end=C_start+received+internal_in+customer_return-customer_handover-supplier_out-internal_out-condemned-confirmed_missing。每移动计独立(original_ID,event_ID)，内部转移ID汇总抵消。customer_handover包含全部消费者实物出场，不再次减无验收出场。判废包含整原件质量检查牺牲一次，是货物向留存/样品内部转移，不是外部发运；后续样品退出仅入载体台账。带符号未解释残差R_count=observed_C_end-predicted_C_end须调查，不强行闭合。 |  |
| goods_owner | failed_original; supplier_return; unaccepted_handover; racket_waste; carton_waste; inbound_loaded; inbound_empty; inbound_idle | 每一不变完整原件i维护当前互斥S_i/F_i/T_i/O_i且和为1：S最终有效验收；F经审查的零售失败背景，含实际判废/牺牲/确认丢失原件；T具名后续责任方（供应退回或独立示范资产）；O待决。隔离/拆开退货本身不改变有效S或创建F。W_i=(1/D_Wi)*B_Wi按实际原件计数D_Wi>0还原供应方发运门完整制造。I_i=sum_s n_is*B_is/D_is以每阶段自身原生单位还原独立实际入场运输/搬运，含人工转移；核实W包含I与独立I互斥。N_F=sum_i F_i；本卡N_F/Q只展开匹配sum_i F_i*W_i一次，不用N_F乘已选向量。证实N_F=0时省略W_F/N_F；未知不作零。RETAIL失败背景原始量=sum_i F_i*(W_i+I_i)。历史服务/逆向事件责任按事件目的固定，不因后来的S/F/T/O重写。组件责任不同时，须实际供应方组件向量/来源守恒及明确状态专用卡后使用，不以质量拆分环境向量。 |  |
| asset_owner | building; rack; counter; light; fan; checkout; terminal; router; camera; recorder | 每个资产a是一件实际物理对象，数量1。完整V_a=sum_stage n_as*B_as/D_as，对制造1、实际安装、运输、真实维护/更换及终端载体/处理分别采用独立同原生基准；采用已证完整同对象生命周期来源或本互斥组装，不同时采用。V_a排除运行电量，由power_owner计一次。建筑e/L单位为实测扣除空洞水平投影服务地面m2*h，采用多边形并集及含共享通道、闭店/闲置的互斥受益方预留；货架为水平投影货架占地m2*h；柜台为水平投影预留工作面m2*h。全部设备以实际秒/3600一次获得物理设备h；每一同时整设备区间按完整实际实测预留划分受益方（灯/风扇按服务地面面积*时间，结账/终端按预留终端秒，路由器按预留端点连接秒，摄像机/录像机对其互斥实测阶段按冻结采集视野图及实际保存字节*时间）。不相加并发小时，不重复通道。F_a_h=e_a_h/L_a以完全相同单位及对象几何的预期总寿命L_a计算。L_a不得短于已观察累计暴露。中途修正以更正预期L及原Q替换每个历史原始f_old_h*V_old为f_new_h*V_new；delta=f_new_h*V_new-f_old_h*V_old；仍运行时不得把份额闭合至1。仅实际最终退役才用E_a=sum_all_history e_actual_a_h>0及f_final_h=e_actual_a_h/E_a替换每次先前分配/向量版本。终端载体责任乘f一次，绝不再乘制造份额。调查未解释残差，不把退休剩余倾倒当期，也不重启制造。 | ghg-product-2011 |
| power_owner | electricity | 优先直接电表细分。取得互斥实际执行、闲置及固定kWh来源池，并与实际母表对账。记录初末读数/复位/更换及时间戳；另一模式仅对实测mean_W*delta_seconds/3600000积分一次得kWh。只有子回路确在母表内才扣子表，不得对独立互斥表扣减。E_MJ_h=3.6*sum_j(E_direct_jh+E_shared_j*d_jh/sum_allh d_jh)。实际结账/路由/录像阶段分别用实测设备处理/连接/采集/保存预留作因果驱动；闲置/固定设备阶段用完整预留设备时间；实体照明/风扇池用净服务地面m2*时间。不得相加不同维度驱动。保留空置/失败/闭店预留；纯直接来源省略缺席共享比例。正共享分母未知阻断完整性。远程/清洁/卫生/质量检查包含电量凭精确互斥阶段排除，不按供应方标签整项扣减。 | ghg-product-2011 |
| job_owner | payment; administration | 每个原始请求/预留任务j以请求ID实测全部直接责任方及共享任务的独立整来源计数D_j，不用目标计数或成功产出。重复尝试/阶段保留原父ID，除非确为独立新请求。实际来源阶段分为已执行处理与实际消耗的非处理预留资源，配套各自原生B/D，优先实测直接细分。未分配共享执行来源采用每原始任务实际顺序处理秒p_jh，非处理阶段用互斥实测预留秒r_jh；绝不把p+r混作一驱动。只有证明完整供应方阶段来源及独立匹配原请求D时，原始请求单位q_jh才可加权全来源同一原生任务基准。多SKU任务目标份额用同阶段全用途实测互斥处理/预留时间，保留失败/未用预留且份额和为1。原生原始任务活动w_request_jh在已证独占请求时为1，否则为原始冻结target_line_reserved_seconds/request_all_reserved_line_seconds，采用含失败/未用时隙的单一互斥完整原始请求行时间轴及独立正分母。N_row_h=sum_original_request_j w_request_jh仅计一次，不按子阶段重复计数。实际执行及消耗的非处理来源分别按固定匹配阶段实际驱动分配至最终责任x_stage_h，并保留完整全责任来源守恒及已用层证明；这些精确x进入B_exact_h且绝不再乘w_request。只有证实确为请求计数原生且未分配最终责任方的剩余来源范围才进入B_unassigned并乘q_job_h/D_job。不得用单一平均请求向量代替异质实际阶段展开。精确责任x阶段直接展开，仅剩余未分配范围按bounded_source的q_jh/D_j计算；零q不得擦除精确已消耗来源。每正共享驱动有限已知；纯直接或证实缺席来源省略未定义比例。 |  |
| digital_owner | network; capture; retention | 网络原生原始连接h为独立互斥连接区间秒/3600；优先直接来源归属，否则按含失败/闲置的全受益方实测预留端点连接秒分配实际h。供应方D独立证明为连接h。采集原生活动计实际独立frame_ID；D_capture计匹配实际帧，不用标称fps或摄像机小时。每原始帧冻结投影于实际服务区域的实测互斥视野受益方多边形及实际采集时间，含空预留；仅有独占证明才给直接帧份额1。N_capture_h=sum_frame share_frame_h。保存N_retention_h=sum_capture measured_bytes_capture*actual_retained_seconds/10^9/3600*original_capture_share_h；采集生产与存储供应方来源ID/原生单位/D分开。供应方实际汇总存储采用完整实测字节*时间分母；已归属存储数量只跳过已用层。本地摄像机/录像机/CPE资本及电量排除须精确事件/对象/时间/阶段证据；远程资本/能量仍保留。采集覆盖未知、缺口或存储模式未核实即不完整；后续重售或保存变化不得重分配采集生产。 |  |
| cleaning_owner | cleaning | 执行前以独立实测全部责任方原始正预订水平表面m2固定原生D_cleaning；q_job_h为目标直接预订面积，加原始共享预订面积乘预订时目标预留地面面积*时间/全受益方地面面积*时间。即使worked_m2=0仍保留预订/往返/准备/中止/未用阶段来源。分别记录实际已作业面积worked_m2及按实际合同验收条件确认的完成面积completed_m2，二者不同且不以成功判定改写真实资源。各实际阶段按bounded_source还原原生向量，保留精确责任阶段；工具/抹布每一独立完整物理对象固定使用实际占用/已消耗预留的物理工具h作为e/L单位，tool_e_h=tool_actual_occupied_seconds/3600，覆盖实际执行及确已消耗的非执行预留，互斥物理区间只计一次；未动用、未占用、仅库存或仅预订不构成消耗。tool_expected_L_h与tool_e_h同单位，源向量tool_raw_V按该完整原对象count1及各实际阶段自身原生n/B/D或确证raw恢复，含真实维护/终端，不以耗材质量替代整工具。按asset_owner的预期L中途修正、仅实际最终退役才用tool_final_E_h和全部历史替换机制处理，不把worked_m2=0当成工具源0。仅在完整历史证明此前无任何实际占用/idle/待机/预留暴露且无先前生命周期分配时，实际首次投入/占用前整对象被确认丢失或判废才采用与正常生命周期互斥的原始对象损失分支；仅未实际清过地不足以准入。有任何既存idle/预留/其他暴露或分配时，必须走正常生命周期及全部既存历史替换，绝不在既有e/L上追加count1；历史未知不完整。无先前分配的整对象损失分支为：f_pre_h=tool_preuse_direct_reserved_count_h+tool_preuse_shared_reserved_count*tool_preuse_target_frozen_reserved_count/tool_preuse_all_frozen_reserved_count，直接原始对象计数份额及共享剩余对象计数之和严格为同一整对象count1，而非把多次预订任务数当成多件对象；份额完整跨全部原始预期受益方和为1，正共享分母由实际事件前冻结预留工具计数图证明；纯直接省略缺席共享比例，实际未预留且归属未知则不完整。该分支只把同一完整对象及其实际终端向量按f_pre_h归属一次，不再加e/L或新采购；原物理对象仍保留ID和源守恒。投用前损坏但保留/修复的同对象，保留真实维护阶段及完整新旧V/预期寿命修正历史，不虚构整对象判废；去向未知不完整。配方/水/废液来源分别保留实测首次使用原始来源份额及实际全湿载体数量，不臆定干分数或重复水。供水按实际入口表，不再扣回用；直接废液V*rho用实际温度/固体条件的校准已知体积重力密度。原始作业来源必须完整覆盖实际混合物/组件/容器、工具、来源输入及全部留存/发运去向；组成/覆盖未知不得完成。N_cleaning_h=sum_job q_job_h；固定预订面积规则不授权再次按m2分配运输/处理/资产。 |  |
| sanitary_owner | sanitary | 原始使用o为员工实际进入至离开卫生设施，保留独立worker_ID/occasion_ID/时间戳；失败/中止阶段实际耗资源时仍计1。采集前冻结该员工完整班次全用途互斥时间单元，含实际直接任务、待机和失败预留。share_oh=此完整班次预留图中的目标用途秒/同班次全用途秒；有纯直接证明才为1，正共享分母须完整已知。N_sanitary_h=sum_o share_oh。来源原生D独立计全部实际使用次，不用目标加权计数。还原每原始实际卫生阶段n*B/D或x，保留精确责任阶段及完整水/洗手制品/纸巾/设施/废液/废物范围；不得把整班次复制至每SKU，不暗称地面清洁已覆盖。用途班次分配现已固定；实际供应方待采集。 |  |
| qa_owner | qa | D_qa自首次申请/预留独立计全部直接责任方及共享集合的所有原始质量检查任务。父任务始于样品移交/执行/结果之前；失败/取消请求保留实际资源，重复尝试属于子阶段，除非为新原始请求。整包目视检查不同于仅拍框检查。常规检查来源包含实际普通现场检查工具/测量设备的精确对象/BOM/数量/原生D及asset_owner生命周期、实际运输/耗材及留存样品去向。顺序已执行阶段秒仅分配匹配因果人员/设备资源；实际消耗的非处理预留用互斥同阶段预留容量秒及其自身来源向量。目标直接阶段保留实际x_exact；其余共享来源按完整实测同阶段全用途份额及bounded_source，不套成功结果因子。原生原始任务活动w_request_jh在已证独占请求时为1，否则为原始冻结target_line_reserved_seconds/request_all_reserved_line_seconds，采用含失败/未用时隙的单一互斥完整原始请求行时间轴及独立正分母。N_row_h=sum_original_request_j w_request_jh仅计一次，不按子阶段重复计数。实际执行及消耗的非处理来源分别按固定匹配阶段实际驱动分配至最终责任x_stage_h，并保留完整全责任来源守恒及已用层证明；这些精确x进入B_exact_h且绝不再乘w_request。只有证实确为请求计数原生且未分配最终责任方的剩余来源范围才进入B_unassigned并乘q_job_h/D_job。不得用单一平均请求向量代替异质实际阶段展开。独立牺牲原件只成为F一次，只从货物移至留存/样品状态一次，并保留实际样品/接收方/状态；客户不得拆封不排除独立牺牲质量检查。专门增量研究仅按conditional_gate排除；实际零售混合使用仍纳入。 |  |
| transport_owner | transport_loaded; transport_empty; transport_idle; failed_original; cleaning; sanitary; qa; racket_waste; carton_waste; inbound_loaded; inbound_empty; inbound_idle | 展开前固定环境归属：ORIGINAL_I进原始W/I责任，ASSET_SOURCE进V_a后再寿命，JOB_SOURCE进实际原始作业，PACKING_SOURCE进实际原包装，SANITARY_SOURCE进卫生使用次，包含TREATMENT_SOURCE进处理；仅未含的接货后事件用独立运输卡。仅公路模式。模式活动公式为A_child=A_start*product_remaining_layers(d_child_mode/sum_all_siblings d_mode)；A_start只取实际source_mode_activity或已证明实际已分配的同原生活动；I_mode_i=sum_original_stages A_assigned_mode_i*B_stage/D_stage，不把环境向量当活动。已展开实际x_scope则仅对其未用责任层分配，不再乘B/D。还原全来源实际原生范围n_s*B_s/D_s或已证明实际已分配x_scope；记录SOURCE/CONSIGNMENT/EVENT/FINAL_OWNER范围、实际已分配数量及每个已用层。载货原生t*km用校准实测货物净kg/1000乘实际路段km。空载原生vehicle*km用实际空载路段km及出发前冻结因果预留约束货容*空载km；动力静止原生vehicle*h用实际动力静止秒/3600及预留约束货容*静止h。每个后续来源→托运→事件→责任方层均用同模式物理分子/全部子项有限正分母，不得下层用当前质量0/0或把载货份额用于空载。约束货容用实际主导kg或m3，须有允许载荷/皮重或校准净货舱几何及全受益方预留证据；约束未知/多个未解决则路线不适用。实测直接细分优先；实际已分配x仅跳过证实层，不能跳后续原始F/寿命/作业责任。保留失败/未用预留、不移动状态更正，按载货/空载/静止来源阶段去重。完整供应方含已观察空载/静止阶段时仅凭精确证明排除重复卡；零tkm不擦除实际空载/静止活动。 货物称量模式须互斥：直接货运批/包件称量的cargo_gross_kg含实际原厂/托运包装及该供应方载荷边界内的托盘，cargo_tare_kg仅扣独立实测且位于所声明货物边界外的称重支承/容器皮重weigh_support_tare_kg，绝不自动扣原厂/托运包装，也不得再扣车辆皮重。只有独立整车称重模式才以同车辆同配置loaded_vehicle_gross_kg-matched_empty_vehicle_tare_kg得到货载；不得与直接货物称重再次叠加。两模式均须匹配provider_payload_basis；若包装/托盘状态或载荷范围不同，只用独立实际分项称重/几何及证据换算一次，未知不完整，绝不用标称300g。 |  |
| waste_owner | racket_waste; carton_waste; partial_treatment; partial_standby | D_carrier为现状态实测校准发运毛重-皮重kg；R_carrier为独立接收门毛重-皮重kg；U_carrier为实际完整处理的独立原始处理前入口份额。保留发运/退回尝试/托运/份额ID；全部D移动及实物退回用于库存核查，不移动状态变化替换记录。完整处理原始向量=sum_source n_native*B/D，每个后续层只按已完成份额中匹配独立完整处理前U分配，绝不用全部接收R或发运D。废物卡D/Q记录载体出场，匹配完整处理须实际U/来源覆盖，不自动对D套因子。失败/部分/搬运资源先用确证真实独立细分；只有逐载体真实顺序占用且同阶段来源因果匹配得到证实时才用sequential_processing_h=actual_processing_seconds/3600。实际并发且未独立细分来源必须采用经因果验证匹配的kg*s原始份额质量-停留积分interval_mass_time_kg_seconds，并在每个剩余载体/责任层采用同一完整匹配kg*s分母；不能把并发时间复制为每载体完整顺序h。采样、原始进入/退出、事件端点、频次/缺口/连续互斥覆盖及校准按cp_residual。缺乏顺序/独立细分证明且kg*s因果或覆盖不明时不完整，不让后续建模任选。每个实际来源仍按自身正原生D独立恢复，实际已分配x只跳已用层。实际非处理预留容量资源以partial_standby独立原生station*h具名计入；各层按同一实际预留工位容量*消耗秒分配且完整全子项分母已知为正，属于互斥自身来源阶段，不是虚构执行小时。完整处理与部分资源阶段范围不得重叠；留存/拒收/未完处理在状态及资源来源解决前明确不完整，不套成功因子/完整处理假设。直接发运kg不再扣回用/库存。留存废物末量=初量+实际判废kg+实物废物退回-发运kg-样品退出kg+独立实测同份额状态变化-确认丢失kg；状态变化用无事件同份额校准端点毛重/皮重/时间，不从闭合求。R_kg=实测末量-预测末量保留带符号未决，不推断排放/失水或默认抵扣。判废货物计数与留存载体kg为以原件/事件ID关联的独立台账。 |  |
| once_q | all inventory rows | 所有显示数量使用reference_flow及一次共同最终Q。原始中间量不预除Q。先按匹配交换/属性/单位及精确来源范围展开实际行/供应方；用独立原始D_m还原归一化外部模块z_m_x（raw=z_m_x*D_m），保留原始核心F、交流电及精确责任阶段，只加同单位互斥来源分子后除Q一次。不得kg加MJ、归一化加原始、丢F或双加F。不作避免产品/负残差抵扣；披露S背景排除及未决身份/不确定性。每个候选未绑定行须在发布数据使用前核实实际公开身份/类型/状态/属性/单位/名称/介质、实测原生数量、供应方来源及范围。候选编写不构成科学或方法学批准。 |  |
| carton_owner | carton_source; carton_waste | 每个实际原始托运纸箱c按完整箱体/胶带/标签BOM及独立制造原生计数D_c>0还原V_c=1*B_c/D_c，含箱本身供应到原始货物发运门之前的真实上游来源；原货物W_i包含同箱同阶段时互斥省略本来源。首次实际装箱前冻结全部原件的实测预留包装包络体积v_ci（按实际互斥箱内预留装载单元长*宽*高实测，并以实测纸箱内部几何验证互不重叠布置，含已归属空隙预留；非标称产品体积），sum_all_i v_ci>0；直接独占整箱证据可为1；C_carton_F=sum_c sum_i F_i*v_ci/sum_all_i v_ci，原始各S/F/T/O箱源份额守恒，向量sum_c f_cF*V_c只选择一次。原厂W与本卡源阶段互斥，不把组件质量分数当环境向量。首次使用后留存、重复使用、退回不重复制造；本准入托运箱在供应方发运时已首次使用；尚未使用的上游箱库存或供应方投用前损失仍留在其实际上游供应来源，不虚构零售原箱或自动F_i。供应方发运至门店的后续箱体运输已进入实际原件I整货载，绝不再加箱入场。物理使用/留存/出场箱kg独立，箱废物处理不重复制造；晚原件责任改变替换全部历史箱源F份额，不改实际运输事件责任。 |  |
| support_source_conservation | cleaning; sanitary; qa | 每个完整支持来源的原始配方/纸巾/洗手制品内容物来源s（容器及卷芯排除，凭实际供应方独立组件环境向量及整包源守恒证明，不以质量拆环境向量；无法分离则不完整）保留实际原始量m0_s及同状态独立供应方n_s/B_s/D_s；先还原V_s=n_s*B_s/D_s，不令D_s=m0_s。首次实际投用到作业/使用次的原始来源质量g_direct_sj优先实测，剩余真实共享投用g_shared_se仅按同次实际清洁通过水平m2（清洁）或各卫生使用次独立实测实际物理释出/取用的原始来源净kg，或已验证因果顺序实际质量检查阶段秒；source_driver_d_j严格采用对应固定带类型驱动，完整all_source_driver采用相同单位，g_sj=g_direct_sj+g_shared_se*d_j/sum_allbeneficiary d，纯直接省略缺席共享项。执行前实际消耗的预留资源使用先冻结预留表面m2（清洁）或同使用次/任务的预留同阶段秒；与实际执行源互斥，不混驱动。G_sj累计首次投用g_sj及互斥投用前丢失/损坏，向量责任G_sj/m0_s乘V_s一次；后续用后/冲洗/抹布/表面膜/留存/发运/容器残留是替换状态，不再加首次投用G。每原始来源有独立互斥原始来源质量目的地闭合：累计最终出场来源份额+当前未用/已开/溶液/膜/工具/容器残留/留存份额，对实测可用原始量；observed_accounted-available为带符号残差，不把残差加回强闭合。湿载体kg、水量及原配方来源kg不同，不乘来源组成第二次；实际各原始容器完整BOM/数量独立，首次开启或首次开启前整容器丢失/损坏互斥按原生容器计数和冻结同作业预留容器数量分配，重复使用容器固定采用同一物理容器实际占用h（秒/3600一次）作为e/L单位，每物理区间按完整全受益方实测预留容器数量*时间分配；按asset_owner预期L/最终实际E及全历史替换，不按配方kg拆分。任何m0/来源BOM/向量基准更正须替换全部历史G/m0*V、物理来源份额/分母/责任和原Q，不把基准更正伪作处置/退回。入口供水使用校准入口表，实际共享水/整废液先直接细分，再分别按同次实际通过清洁m2、同卫生设施实测运行秒或已验证同质量检查阶段实际顺序秒及完整同单位全事件分母分配；已归属完整作业后不再乘目标比例。真实原始工具/抹布和额外普通采集设备的完整来源、e/L及终端覆盖必须逐对象存在。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | goods | failed_original; supplier_return; unaccepted_handover; carton_source; inbound_loaded; inbound_empty; inbound_idle; inbound_handling | 原始货物及保管台账 | pool_ID; original_ID; event_ID; source_ID; stage_ID; owner_ID; recipient_ID; version; actual_state; actual_native_n; native_unit; provider_B; provider_D; provider_unit; source_extent; actual_assigned_x; applied_layers; all_owner_map; direct_shared_mode; presence_evidence; absence_evidence; calibration_ID; uncertainty; gap_start; gap_end; exact_overlap_ID; configuration_g; SKU; manufacturer_model; region_revision; grip; actual_fibre_resin_insert_BOM; fitted_component_construction_route; supplier_lot; instruction_acceptance_source; signed_acceptance_checklist; measured_whole_original_kg; actual_dimensions; actual_original_accessory_pack_BOM; factory_BOM; factory_packing_BOM; consignment_packing_BOM; carton_ID; carton_BOM; carton_B; carton_D; carton_stage_ID; W_contains_carton_stage; first_packing_event; reserved_packed_envelope_dimensions; carton_internal_geometry; disjoint_packing_cell_layout; v_ci; all_original_reserved_volume; first_use_state; C_carton_F; stock_start; stock_end; received; internal_in; customer_return; customer_handover; supplier_out; internal_out; condemned; confirmed_missing; acceptance_status; acceptance_date; revocation_date; financial_only_change; S_i; F_i; T_i; O_i; N_F; D_Wi; B_Wi; W_contains_I; I_stage_n; I_stage_B; I_stage_D; I_stage_unit; cargo_net_kg; segment_km; empty_km; powered_idle_seconds; reserved_binding_capacity; all_child_mode_driver; technical_payload; actual_vehicle_tare; cargo_geometry; H_supplier; H_unaccepted; handling_stage_ID; handling_stage_kind; worker_ID; physical_person_interval_start; physical_person_interval_end; direct_exec_person_seconds_i; shared_exec_person_seconds; exec_person_seconds_i; all_exec_person_seconds; direct_consumed_reserved_person_seconds_i; shared_consumed_reserved_person_seconds; reserved_person_seconds_i; all_reserved_person_seconds; actual_consumed_reservation_evidence; handling_stage_B; handling_stage_D; handling_stage_native_unit; handling_stage_x_i; handling_applied_layers; H_exec_i; H_res_i; H_handling_F; cargo_weighing_mode; cargo_gross_kg; cargo_tare_kg; weigh_support_tare_kg; loaded_vehicle_gross_kg; matched_empty_vehicle_tare_kg; provider_payload_basis; actual_factory_packing_kg; actual_consignment_packing_kg; actual_pallet_cargo_scope; payload_basis_conversion_evidence; inbound_mode; inbound_source_stage_ID; inbound_original_I_owner_ID; inbound_stage_native_unit; inbound_stage_B; inbound_stage_D; inbound_stage_x_i; inbound_stage_attribution_scope; inbound_stage_applied_layers; inbound_stage_W_containment_proof; A_inbound_loaded_stage_i; A_inbound_empty_stage_i; A_inbound_idle_stage_i; A_inbound_loaded_i; A_inbound_empty_i; A_inbound_idle_i; A_inbound_loaded_F; A_inbound_empty_F; A_inbound_idle_F; I_loaded_i; I_empty_i; I_idle_i; I_loaded_F; I_empty_F; I_idle_F | 在实际供应方发运及零售方接货门，凭供应说明、签署验收清单及批次组成/制造原件冻结configuration_g，明确核实实际亚麻/嵌件及原附件，不推定拍套或拍线。用校准秤/长度工具独立实测整原件质量及尺寸；标称质量不得成为来源或换算值。识别每原件拍框/拍柄/握把/保护物/附件，检查供应批次/BOM/包装文件及带标签日期照片。在收货、货架、交付、退回逐实际原件/事件计数；独立期末盘点及验收记录。S/F/T/O与实际保管分开。校准货物净重、实际路线/行程时钟及出发前预留关联原始入场；称实际货物毛重/皮重，不用标称300g。人h为实际观察顺序人秒/3600。按goods_owner/transport_owner还原每原生来源；不得仅凭发票估活动。 初始人工搬运分别计实际执行及真实消耗非执行预留的同一人员物理区间，恢复各阶段原生n/B/D或确证raw并先归原始I；不靠预订推资源。货物gross/tare按transport_owner互斥称量模式，支承皮重、原包装和车辆皮重边界严格分开。 逐独立来源阶段保留三模式原始实物活动标量、原件I归属及当前F选择，匹配各自原生单位和阶段B/D或确证已展开raw；不得以环境向量补造活动，也不把总活动乘平均来源。独立A标量及I环境向量分列记录，W已含阶段仅保留物理核查且不重复展开。 | 原件/事件/纸箱计数；person*s；kg；km；s；m；实际预留m3；约束kg或m3；模式原生供应方单位；向量交换单位; 实际执行/消耗预留person*s，独立阶段person*h | 每次物理/状态/验收事件；独立期初/末盘点及每次来源更正 | 供应发运至全部晚退回及最终责任的完整原件历史 | 供应发运、入场路线、收货、门店、消费者及供应方保管门 | 每参考流 | 签署接货/验收/撤销、完整供应BOM及整来源、独立移动ID、运输/时钟校准、独立计数残差 |
| cp_retail | retail | accepted_service; electricity | 验收及实测来源区间 | pool_ID; original_ID; event_ID; source_ID; stage_ID; owner_ID; recipient_ID; version; actual_state; actual_native_n; native_unit; provider_B; provider_D; provider_unit; source_extent; actual_assigned_x; applied_layers; all_owner_map; direct_shared_mode; presence_evidence; absence_evidence; calibration_ID; uncertainty; gap_start; gap_end; exact_overlap_ID; Q; original_Q; close_date; valid_original_set; late_event_ID; meter_ID; circuit_ID; parent_contains_submeter; register_initial; register_final; meter_reset; meter_replacement; interval_start; interval_end; mean_W; delta_seconds; E_direct_jh; E_shared_j; source_active_idle_fixed; d_jh; all_beneficiary_driver; served_floor_polygon; reserved_device_seconds; reserved_endpoint_seconds; frame_ID; retained_bytes; paperless_evidence; no_plant_evidence; route_exclusion_evidence | 读取原始电子收据/验收历史及全期实体柜台/场址路线证据。期初、期末及每次复位/更换记录表数；时间标注直接kWh及独立互斥子回路。另一真实功率记录模式以预先验证覆盖负载变化的频次记录mean_W及区间秒、缺口和时钟。power_owner前追踪实际服务地面多边形及完整全受益方执行/闲置/固定预留。全部房东/共享区域、全部时段检查设备及无纸/添加物缺席；未知则不适用。 | Item(s)；kWh；W；s；MJ；m2*s；设备*s；字节；无量纲份额 | 每次验收变化；每计量区间及缺口；每实际路线/状态变化 | 事先固定完整池，含营业/闭店/闲置/维护及晚事件替换历史 | 全部直接/共享/房东零售服务回路及服务区域 | 每参考流 | 原始表数/校准/回路图、时钟响应/覆盖、全受益方闭合、路线排除签署检查 |
| cp_assets | assets | building; rack; counter; light; fan; checkout; terminal; router; camera; recorder | 持久物理对象生命周期及暴露台账 | pool_ID; original_ID; event_ID; source_ID; stage_ID; owner_ID; recipient_ID; version; actual_state; actual_native_n; native_unit; provider_B; provider_D; provider_unit; source_extent; actual_assigned_x; applied_layers; all_owner_map; direct_shared_mode; presence_evidence; absence_evidence; calibration_ID; uncertainty; gap_start; gap_end; exact_overlap_ID; asset_ID; model; full_BOM; count_one; source_stage_list; manufacture_n; manufacture_B; manufacture_D; install_event; maintenance_event; terminal_portion_ID; terminal_intake_kg; completed_U; expected_L; observed_e; final_E; lifecycle_status; old_f; new_f; old_V; new_V; original_Q; all_history_owner_map; geometry_vertices; void_polygon; floor_union_m2; rack_footprint_m2; counter_surface_m2; physical_interval_seconds; stage_execution_seconds; reserved_terminal_seconds; reserved_endpoint_seconds; frozen_FOV_map; retention_byte_seconds; exposure_unit | 购置及每实际来源/几何/寿命变化时读完整型号/BOM及原始阶段范围。用校准长度工具、顶点/空洞记录实测建筑净水平地面多边形并集、货架投影占地及柜台工作面，不用标称面积或层板总和。记录单一物理设备时间轴及互斥受益方预留，以校准同步时钟秒/3600一次。用实际所有者技术/寿命证据建立同单位预期L；保留完整全历史实际e及原Q。终端载体发运/接收独立称量并核实完整处理。全部新旧记录按asset_owner。常规几何/质量检查用工具须纳入其普通作业或实际资产；真正前瞻LCA专用仪器须独立用途证明。 | Item(s)计数1；各供应方原生单位及交换单位；e与L同为m2*h或物理设备h；kg；s；无量纲f | 每物理时间区间、维护/终端事件及全历史替换更正 | 购置至预期寿命且含全部实际先前池；仅最终退役闭合实际E | 各实际整对象及每历史受益方，供应方/维护/接收阶段 | 每参考流 | 对象库存/型号/BOM、阶段守恒、维度校准、全历史同单位份额/版本、终端载体接收 |
| cp_digital | digital | network; payment; administration; capture; retention | 原生原始连接/任务/帧/保存台账 | pool_ID; original_ID; event_ID; source_ID; stage_ID; owner_ID; recipient_ID; version; actual_state; actual_native_n; native_unit; provider_B; provider_D; provider_unit; source_extent; actual_assigned_x; applied_layers; all_owner_map; direct_shared_mode; presence_evidence; absence_evidence; calibration_ID; uncertainty; gap_start; gap_end; exact_overlap_ID; connection_ID; connection_seconds; endpoint_ID; reserved_endpoint_seconds; all_reserved_endpoint_seconds; request_ID; original_request_time; reservation_time; parent_attempt_ID; task_kind; actual_processing_seconds; consumed_nonprocessing_reserved_seconds; all_task_stage_seconds; independent_all_original_task_count; target_line_reserved_seconds; request_all_reserved_line_seconds; w_request_jh; exact_stage_x_h; frame_ID; frame_count; native_capture_D; capture_time; FOV_vertices; beneficiary_polygons; target_fov_area_seconds; all_fov_area_seconds; frozen_capture_share; measured_bytes_capture; storage_start; storage_end; retention_seconds; storage_mode; aggregate_byte_seconds; capture_provider_ID; storage_provider_ID; N_network_h; N_payment_h; N_administration_h; N_capture_h; N_retention_h | 读原始供应方日志及同步本地预留/事件日志，保留原始失败/超时/取消阶段。采集每实际独立帧或可追溯完整无损帧索引范围的实测计数、时间戳/时钟及校准视野几何；采集时冻结互斥全受益方图。读实际字节长度及独立保存区间，含删除/重写/缺口；不用标称fps、磁盘容量或请求数替代。实测篮内/任务内顺序处理及实际消耗预留阶段秒；以全请求ID独立计原始整来源D。匹配远程供应方原生D/来源及精确本地重叠排除后执行job_owner/digital_owner。 | 连接h；端点*s；原始任务计数；帧计数；字节；s；GB*h；m2*s；供应方原生/交换单位 | 每原始区间/请求/尝试/帧及字节保存状态变化；完整采样时钟频次证明 | 完整采集/任务/连接及后续保存历史，含失败及闲置阶段 | 实际柜台/网络/安防来源及全实际受益方；本地/远程阶段划分 | 每参考流 | 原始ID/时间戳、供应方来源/D、完整全责任闭合、字节日志、几何/时钟校准、精确来源阶段排除 |
| cp_support | support | cleaning; sanitary; qa | 原始清洁预订、卫生使用及质量检查任务来源视图 | pool_ID; original_ID; event_ID; source_ID; stage_ID; owner_ID; recipient_ID; version; actual_state; actual_native_n; native_unit; provider_B; provider_D; provider_unit; source_extent; actual_assigned_x; applied_layers; all_owner_map; direct_shared_mode; presence_evidence; absence_evidence; calibration_ID; uncertainty; gap_start; gap_end; exact_overlap_ID; job_ID; original_request_time; reservation_time; all_direct_original_count; all_shared_original_count; target_line_reserved_seconds; request_all_reserved_line_seconds; w_request_jh; exact_stage_x_h; original_D_job; booked_surface_vertices; booked_surface_m2; q_direct_booked_m2; q_shared_booked_m2; all_owner_booked_m2; worked_m2; target_reserved_floor_m2s; all_reserved_floor_m2s; worker_ID; occasion_ID; sanitary_ingress; sanitary_egress; shift_start; shift_end; frozen_all_purpose_cells; target_purpose_seconds; all_purpose_seconds; task_stage_ID; performed_stage_seconds; consumed_reservation_seconds; all_same_stage_driver; tool_ID; tool_model; tool_BOM; tool_native_D; source_portion_ID; formulation_origin_kg; original_source_kg; m0_s; disjoint_preuse_loss_sj; original_source_native_n; original_source_B; original_source_D; g_direct_sj; g_shared_se; source_driver_d_j; all_source_driver; sanitary_dispensed_origin_netkg; sanitary_fixture_operating_seconds; qualified_qa_sequential_seconds; causal_driver_qualification; actual_pass_traversed_m2; reserved_preexecution_m2; reserved_container_count; all_reserved_container_count; first_open_event; pre_first_open_loss_event; available_source_kg; observed_accounted_source_kg; final_export_origin_kg; unused_origin_kg; opened_origin_kg; solution_origin_kg; film_origin_kg; tool_origin_kg; container_residue_origin_kg; held_origin_kg; first_use_event; carrier_gross_kg; carrier_tare_kg; carrier_net_kg; water_registers; effluent_volume; density_sample_mass; calibrated_volume; independent_R; completed_U; retained_source_states; dispatched_source_states; specimen_original_ID; specimen_fate; B_unassigned; all_B_exact; B_exact_h; q_job_h; N_cleaning_h; N_sanitary_h; N_qa_h; completed_m2; completion_criterion_source; tool_original_source_ID; tool_count_one; tool_commissioning_state; tool_occupied_start; tool_occupied_end; tool_actual_occupied_seconds; tool_e_h; tool_expected_L_h; tool_final_E_h; tool_preuse_fate; tool_preuse_event_ID; tool_preuse_direct_reserved_count_h; tool_preuse_shared_reserved_count; tool_preuse_target_frozen_reserved_count; tool_preuse_all_frozen_reserved_count; tool_preuse_owner_map; tool_raw_V; tool_old_V; tool_new_V; tool_old_f; tool_new_f; tool_original_Q; actual_temperature_C; actual_solids_mass_fraction_kg_per_kg_wet_mixture; actual_solute_concentration_kg_per_m3_mixture; composition_measurement_basis; tool_prior_exposure_history; tool_prior_allocation_history; tool_history_absence_proof | 执行前识别每实际原始合同/请求/预留，中止也采完整来源。实测原始预订水平几何并冻结完整全责任预留；分别记录实际已作业worked_m2及按实际合同验收完成completed_m2，不混同。以事先冻结完整班次图时间标注每员工实际卫生设施进出。质量检查按供应BOM/标签人工检查完整原装配置；采全部重复/失败阶段、实际牺牲样品及精确去向。直接分别实测顺序人员/设备阶段秒及实际消耗的非处理预留资源，不用成功作业因子。每包含物理来源读原始n/B/D或已证x、完整实际工具/BOM/寿命、配方及首次使用来源台账、校准供水表、实际温度/固体条件直接完整废液体积/密度及废物接收。不得由库存闭合推断化学组成/数量。执行对应cleaning_owner/sanitary_owner/qa_owner及bounded_source，保持来源阶段守恒。 逐工具原件保留真实占用秒、生命周期预期/最终h和互斥投用前整对象毁损证据/冻结责任图；未动用库存不算消耗。密度样品实际温度固定记录°C；适用时固体质量分数为kg固体/kg完整湿混合物，溶质浓度为kg溶质/m3实际混合物（同一实测温度/组成），保留实际来源/计量基准，不给默认浓度/固体值。 | 预订m2；实际作业m2；验收完成m2；m2*s；使用次/任务/容器/工具对象计数；s；匹配e/L的物理设备h及工具h；kg；m3；kg/m3；°C；kg固体/kg完整湿混合物；kg溶质/m3实际混合物；供应方原生/交换单位 | 每原始预留/使用次/任务/阶段及实际资源/去向事件，完整计量区间频次 | 完整原始作业/班次/来源历史，含失败、未用、留存及后续修正 | 精确准入清洁表面、实际员工卫生设施及本地/远程常规质量检查来源 | 每参考流 | 原始预订几何/班次图/任务ID、独立全责任D、完整来源BOM/单位、电表/时钟/密度/秤校准、实际阶段/去向闭合 |
| cp_transport | transport | transport_loaded; transport_empty; transport_idle | 实际公路来源/托运/事件/责任模式台账 | pool_ID; original_ID; event_ID; source_ID; stage_ID; owner_ID; recipient_ID; version; actual_state; actual_native_n; native_unit; provider_B; provider_D; provider_unit; source_extent; actual_assigned_x; applied_layers; all_owner_map; direct_shared_mode; presence_evidence; absence_evidence; calibration_ID; uncertainty; gap_start; gap_end; exact_overlap_ID; destination_class; trip_ID; consignment_ID; segment_ID; mode; vehicle_ID; technical_allowable_payload; actual_vehicle_tare; net_cargo_geometry; binding_capacity_unit; original_reservation_time; reserved_binding_capacity; all_causal_reservations; cargo_gross_kg; cargo_tare_kg; cargo_net_kg; segment_start; segment_end; actual_km; powered_idle_seconds; source_mode_activity; consignment_mode_driver; event_mode_driver; owner_mode_driver; all_child_mode_driver; provider_empty_idle_scope; A_loaded_h; A_empty_h; A_idle_h; cargo_weighing_mode; weigh_support_tare_kg; loaded_vehicle_gross_kg; matched_empty_vehicle_tare_kg; provider_payload_basis; actual_factory_packing_kg; actual_consignment_packing_kg; actual_pallet_cargo_scope; payload_basis_conversion_evidence | 记录实际车辆/行程/路段时序、校准里程/GPS距离、时钟及动力静止区间，配实际货物称重及技术载荷/皮重或校准净货舱几何。出发前冻结因果全受益方预留，含失败/未用货容。每后续层保持匹配模式数量，保留实际已分配x及已用层证据。先追溯精确原始归属类；已含来源路线事件仅作核查，不另重复。无实物路段以实际事件证明，不臆测距离0。执行transport_owner。 直接货物毛重只扣边界外独立称重支承皮重；完整原包装不自动扣，车辆皮重只用于互斥整车称重模式，按实测来源匹配实际供应方载荷基准。 | kg；m3；km；s；t*km；vehicle*km；vehicle*h；kg*km或m3*km；kg*h或m3*h；供应方原生/交换单位 | 每实际载货、空载或动力静止路段及预留/状态更正 | 完整来源路线及全部托运/事件/责任子项和原始用途历史 | 实际接货后公路移动及全受益方，已含来源仅核查 | 每参考流 | 实际GPS/里程/时钟/秤校准、技术货容、事先全子项预留、原生供应方边界及已用层守恒 |
| cp_residual | residual | racket_waste; carton_waste; partial_treatment; partial_standby | 独立载体门及实际完整/部分处理台账 | pool_ID; original_ID; event_ID; source_ID; stage_ID; owner_ID; recipient_ID; version; actual_state; actual_native_n; native_unit; provider_B; provider_D; provider_unit; source_extent; actual_assigned_x; applied_layers; all_owner_map; direct_shared_mode; presence_evidence; absence_evidence; calibration_ID; uncertainty; gap_start; gap_end; exact_overlap_ID; carrier_ID; constituent_BOM; discard_decision; original_goods_ID; consignment_ID; attempt_ID; return_event_ID; dispatch_gross_kg; dispatch_tare_kg; D_carrier; receiver_gross_kg; receiver_tare_kg; R_carrier; original_pretreatment_portion_ID; U_carrier; completion_time; completed_source_U; rejected_state; partial_stage_ID; processing_start; processing_end; actual_processing_seconds; consumed_nonprocessing_reservation; actual_reserved_station_capacity; consumed_station_seconds; all_consumed_station_capacity_seconds; N_partial_standby_h; portion_net_kg; residence_entry; residence_exit; interval_mass_samples; cadence_qualification; all_child_same_stage_driver; held_start; observed_end; condemned_actual_kg; physical_waste_returns; dispatched_kg; sample_exit_kg; endpoint_portion_ID; endpoint_start_gross; endpoint_start_tare; endpoint_start_time; endpoint_end_gross; endpoint_end_tare; endpoint_end_time; event_free_proof; independently_measured_same_portion_state_change; confirmed_missing_kg; R_kg; D_racket_h; D_carton_h; N_partial_h; partial_driver_mode; direct_subdivision_proof; sequential_occupancy_proof; concurrent_processing_flag; mass_time_causal_qualification; interval_mass_time_kg_seconds; all_same_stage_mass_time_kg_seconds; actual_source_scope; actual_partial_assigned_x; partial_applied_layers | 发运前核实实际弃置及当前组成/状态载体；校准秤独立称发运及接收毛重/皮重，签署接收完整实际混合组成。仅依据实际完成记录标记独立原始处理前份额已完整处理；仅接收不是处理。计时实际顺序部分处理及独立已消耗非处理来源阶段，保留部分状态载体。若来源驱动kg*s，按事先验证频次、缺口及完整互斥区间覆盖，在实际进入/退出/事件边界独立采样校准份额毛重/皮重，匹配质量时间仅积分一次。独立称期初/末留存载体及同份额无事件状态变化，不用库存残差估值。执行waste_owner；共享视图不重复称量或完整处理。 partial_driver_mode由真实顺序占用/独立细分证明或实际并发未细分且已验证kg*s因果范围确定，不由建模者任选；正共享来源的每剩余层都保留同一实际驱动及完整分母，未知不完整。 | 载体kg；处理前kg；s；处理h；实际工位容量数；station*s；station*h；kg*s；现状态kg变化；供应方原生/交换单位 | 每实物发运/退回/接收/实际完成/部分阶段及全部留存状态区间 | 完整载体/份额及实际资源历史至最终处理，含版本状态更正 | 门店留存废物、全部实际发运/接收/处理门及全处理来源受益方 | 每参考流 | 秤/时钟覆盖/校准、签署实际混合载体接收、独立处理前/完成ID、部分资源日志、独立残差证明 |
| cp_modules | support | support_module_evidence | 核心推导与独立外部模块来源台账 | raw_core_x; disjoint_raw_external_x; z_m_x; D_m; Q; exact_overlap_ID; source_ID; stage_ID; applied_layers; module_ID; module_version; exchange_property_unit; original_source_extent; original_Q | 保留计算所得未归一化核心交换向量及其实际行/来源/阶段链；独立读取外部模块导出、参考分母D_m、来源范围及已用层。归一化z_m_x*D_m仅恢复一次，逐项与核心及其他模块核对精确重叠ID，只保留同属性/单位互斥原始向量。核心raw是前述具名计算的推导结果，不是新增实测交换。来源/分母/重叠未知阻断完成。 | 各交换原生单位及分母单位；无量纲已用层标志 | 每来源/模块/数量或Q更正 | 完整池及全部历史修正版本 | 完整核心及每个准入外部模块/供应方来源 | 每参考流 | 原始导出/分母/哈希/版本、精确来源阶段重叠证明及逐交换守恒 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | accepted_service | Q=count distinct valid_original_set；A_service=Q/Q。执行service_count，保留original_Q及late_event_ID替换版本。 | Q; valid_original_set; original_Q; late_event_ID; cp_retail | Q; A_service |  |
| calc_goods | failed_original; supplier_return; unaccepted_handover; inbound_loaded; inbound_empty; inbound_idle; inbound_handling | N_F=sum_i F_i；W_F=sum_i F_i*(B_Wi/D_Wi)；I_mode_F=sum_i F_i*I_mode_i；I_handling_F=sum_i F_i*I_handling_i。执行goods_owner及transport_owner。H_supplier与H_unaccepted计实际独立原件/事件移动；原始值仅/Q一次。 人工搬运H_handling_F=sum_i F_i*(H_exec_i+H_res_i)/3600，原生person*h；I_handling_F是分别恢复执行/实际消耗预留原生阶段后sum_i F_i*I_handling_i的环境向量，不是本卡person*h数量。执行inbound_handling完整同阶段方法，确证raw不重复B/D。 三入场模式的原生标量分别为A_inbound_loaded_i=sum_stage A_inbound_loaded_stage_i（t*km）、A_inbound_empty_i=sum_stage A_inbound_empty_stage_i（vehicle*km）、A_inbound_idle_i=sum_stage A_inbound_idle_stage_i（vehicle*h），各A_inbound_mode_F=sum_i F_i*A_inbound_mode_i；对应三卡仅用这些标量/Q。I_mode_i=sum_independent_stages A_inbound_mode_stage_i*inbound_stage_B/inbound_stage_D（各阶段自身匹配原生D），或同范围实际已展开inbound_stage_x_i仅按尚未应用层处理；I_mode_F=sum_i F_i*I_mode_i仅为环境交换向量。实际raw与活动各自保持独立来源/阶段/范围证据；不把raw再乘B/D、不用平均背景、不从环境向量逆算原生活动。W包含阶段在独立标量与向量同时互斥省略；原始I归属、当前F选择及最终Q各仅应用一次。 | N_F; F_i; S_i; T_i; O_i; B_Wi; D_Wi; I_stage_n; I_stage_B; I_stage_D; I_stage_unit; H_supplier; H_unaccepted; Q; cp_goods; handling_stage_ID; handling_stage_kind; worker_ID; physical_person_interval_start; physical_person_interval_end; direct_exec_person_seconds_i; shared_exec_person_seconds; exec_person_seconds_i; all_exec_person_seconds; direct_consumed_reserved_person_seconds_i; shared_consumed_reserved_person_seconds; reserved_person_seconds_i; all_reserved_person_seconds; actual_consumed_reservation_evidence; handling_stage_B; handling_stage_D; handling_stage_native_unit; handling_stage_x_i; handling_applied_layers; H_exec_i; H_res_i; H_handling_F; inbound_mode; inbound_source_stage_ID; inbound_original_I_owner_ID; inbound_stage_native_unit; inbound_stage_B; inbound_stage_D; inbound_stage_x_i; inbound_stage_attribution_scope; inbound_stage_applied_layers; inbound_stage_W_containment_proof; A_inbound_loaded_stage_i; A_inbound_empty_stage_i; A_inbound_idle_stage_i; A_inbound_loaded_i; A_inbound_empty_i; A_inbound_idle_i; A_inbound_loaded_F; A_inbound_empty_F; A_inbound_idle_F; I_loaded_i; I_empty_i; I_idle_i; I_loaded_F; I_empty_F; I_idle_F | N_F; W_F; I_loaded_F; I_empty_F; I_idle_F; I_handling_F; H_supplier/Q; H_unaccepted/Q; H_handling_F/Q; A_inbound_loaded_F/Q; A_inbound_empty_F/Q; A_inbound_idle_F/Q |  |
| calc_power | electricity | E_MJ_h=3.6*sum_j(E_direct_jh+E_shared_j*d_jh/all_beneficiary_driver)；仅有证明才省略缺席共享项。执行power_owner；最终E_MJ_h/Q。 | E_direct_jh; E_shared_j; d_jh; all_beneficiary_driver; mean_W; delta_seconds; parent_contains_submeter; source_active_idle_fixed; Q; cp_retail | E_MJ_h/Q |  |
| calc_assets | building; rack; counter; light; fan; checkout; terminal; router; camera; recorder | V_a=sum_stage actual_native_n*provider_B/provider_D；f_a_h=observed_e/expected_L；仅最终退役f_a_h=observed_e/final_E。F_asset_h=sum_a f_a_h仅针对同行/型号向量；行展开用sum_a f_a_h*V_a/Q，不用平均向量计数。执行asset_owner；以original_Q把每个old_f*old_V替换为new_f*new_V。 | actual_native_n; provider_B; provider_D; observed_e; expected_L; final_E; old_f; new_f; old_V; new_V; original_Q; all_history_owner_map; exposure_unit; Q; cp_assets | F_asset_h/Q; sum_a f_a_h*V_a/Q; 完整历史替换差量 |  |
| calc_digital | network; payment; administration; capture; retention | matched_endpoint_share=reserved_endpoint_seconds/all_reserved_endpoint_seconds；frozen_capture_share=target_fov_area_seconds/all_fov_area_seconds；N_network_h=sum connection_seconds/3600*matched_endpoint_share；N_payment_h及N_administration_h=sum_original_request_j w_request_jh一次，执行job_owner；N_capture_h=sum frame_count*frozen_capture_share；N_retention_h=sum measured_bytes_capture*retention_seconds*frozen_capture_share/10^9/3600。执行digital_owner及job_owner；供应方整原生D及精确阶段展开仍独立；最终N_row_h/Q。 | connection_seconds; reserved_endpoint_seconds; all_reserved_endpoint_seconds; actual_processing_seconds; consumed_nonprocessing_reserved_seconds; all_task_stage_seconds; independent_all_original_task_count; target_line_reserved_seconds; request_all_reserved_line_seconds; w_request_jh; exact_stage_x_h; frame_count; native_capture_D; target_fov_area_seconds; all_fov_area_seconds; frozen_capture_share; measured_bytes_capture; retention_seconds; aggregate_byte_seconds; actual_assigned_x; Q; cp_digital | N_network_h/Q; N_payment_h/Q; N_administration_h/Q; N_capture_h/Q; N_retention_h/Q |  |
| calc_support | cleaning; sanitary; qa | 清洁q_job_h=q_direct_booked_m2+q_shared_booked_m2*target_reserved_floor_m2s/all_reserved_floor_m2s；纯直接省略缺席共享项；N_cleaning_h=sum q_job_h，采用原始booked_surface_m2；N_sanitary_h=sum target_purpose_seconds/all_purpose_seconds；N_qa_h=sum_original_request_j w_request_jh一次，执行qa_owner。V_job_h=(q_job_h/original_D_job)*B_unassigned+B_exact_h；B_all=B_unassigned+sum_allh all_B_exact。执行cleaning_owner/sanitary_owner/qa_owner、support_source_conservation及bounded_source；G_sj=sum first-use g_sj+disjoint_preuse_loss_sj，V_source_sj=(G_sj/m0_s)*(original_source_native_n*original_source_B/original_source_D)；精确B_exact_h不再乘目标份额。最终N_row_h/Q并匹配向量展开。 带类型别名：对每原始清洁job，q_job_h为该job目标预订m2、original_D_job为全责任原始预订m2；对每原始卫生使用来源，q_job_h为目标原始使用次加权计数、original_D_job为独立全原始使用次计数；对每原始QA请求来源，q_job_h为一次原始request的w_request_jh计数、original_D_job为独立全部原始request计数。每个B_unassigned仅匹配其自身服务类型/单位/D，不把清洁m2用于count服务；精确最终责任来源仍不再乘q/D。工具/抹布源按cleaning_owner：tool_e_h=tool_actual_occupied_seconds/3600；正常生命周期f=tool_e_h/tool_expected_L_h（仅真实最终退役才改tool_final_E_h），或互斥f_pre_h整对象损失分支，源向量只归属一次。 | booked_surface_m2; q_direct_booked_m2; q_shared_booked_m2; all_owner_booked_m2; target_reserved_floor_m2s; all_reserved_floor_m2s; q_job_h; original_D_job; target_line_reserved_seconds; request_all_reserved_line_seconds; w_request_jh; exact_stage_x_h; target_purpose_seconds; all_purpose_seconds; performed_stage_seconds; consumed_reservation_seconds; all_same_stage_driver; B_unassigned; all_B_exact; B_exact_h; m0_s; disjoint_preuse_loss_sj; original_source_native_n; original_source_B; original_source_D; g_direct_sj; g_shared_se; source_driver_d_j; all_source_driver; sanitary_dispensed_origin_netkg; sanitary_fixture_operating_seconds; qualified_qa_sequential_seconds; causal_driver_qualification; actual_pass_traversed_m2; reserved_preexecution_m2; reserved_container_count; all_reserved_container_count; first_open_event; pre_first_open_loss_event; available_source_kg; observed_accounted_source_kg; final_export_origin_kg; unused_origin_kg; opened_origin_kg; solution_origin_kg; film_origin_kg; tool_origin_kg; container_residue_origin_kg; held_origin_kg; actual_native_n; provider_B; provider_D; actual_assigned_x; Q; cp_support; worked_m2; completed_m2; completion_criterion_source; tool_original_source_ID; tool_count_one; tool_commissioning_state; tool_occupied_start; tool_occupied_end; tool_actual_occupied_seconds; tool_e_h; tool_expected_L_h; tool_final_E_h; tool_preuse_fate; tool_preuse_event_ID; tool_preuse_direct_reserved_count_h; tool_preuse_shared_reserved_count; tool_preuse_target_frozen_reserved_count; tool_preuse_all_frozen_reserved_count; tool_preuse_owner_map; tool_raw_V; tool_old_V; tool_new_V; tool_old_f; tool_new_f; tool_original_Q; actual_temperature_C; actual_solids_mass_fraction_kg_per_kg_wet_mixture; actual_solute_concentration_kg_per_m3_mixture; composition_measurement_basis; tool_prior_exposure_history; tool_prior_allocation_history; tool_history_absence_proof | N_cleaning_h/Q; N_sanitary_h/Q; N_qa_h/Q; V_job_h/Q; 工具完整来源单次归属及全历史替换 |  |
| calc_transport | transport_loaded; transport_empty; transport_idle | A_loaded_h=sum按模式归属实际cargo_net_kg*actual_km/1000；A_empty_h=sum按模式归属actual_km；A_idle_h=sum按模式归属powered_idle_seconds/3600。起始actual source_mode_activity或actual_assigned_x及每后续层按transport_owner采用匹配child/all_child_mode_driver。最终A_mode_h/Q。 | cargo_net_kg; actual_km; powered_idle_seconds; reserved_binding_capacity; all_child_mode_driver; source_mode_activity; consignment_mode_driver; event_mode_driver; owner_mode_driver; actual_assigned_x; applied_layers; Q; cp_transport; cargo_weighing_mode; cargo_gross_kg; cargo_tare_kg; weigh_support_tare_kg; loaded_vehicle_gross_kg; matched_empty_vehicle_tare_kg; provider_payload_basis; actual_factory_packing_kg; actual_consignment_packing_kg; actual_pallet_cargo_scope; payload_basis_conversion_evidence | A_loaded_h/Q; A_empty_h/Q; A_idle_h/Q |  |
| calc_waste | racket_waste; carton_waste; partial_treatment; partial_standby | D_racket_h及D_carton_h=sum实际dispatch_gross_kg-dispatch_tare_kg后按固定同阶段责任；N_partial_h=sum已归属actual_processing_seconds/3600；N_partial_standby_h=sum已归属actual_reserved_station_capacity*consumed_station_seconds/3600。完整处理仅用completed_source_U中独立原始U_carrier；原始部分及已消耗预留保留自身匹配向量。R_kg=observed_end-predicted_end。执行waste_owner；最终D_carrier_h/Q及N_partial_h/Q，不重复目标份额。 | dispatch_gross_kg; dispatch_tare_kg; R_carrier; U_carrier; completed_source_U; actual_processing_seconds; consumed_nonprocessing_reservation; actual_reserved_station_capacity; consumed_station_seconds; all_consumed_station_capacity_seconds; all_child_same_stage_driver; portion_net_kg; residence_entry; residence_exit; observed_end; held_start; condemned_actual_kg; physical_waste_returns; dispatched_kg; sample_exit_kg; independently_measured_same_portion_state_change; confirmed_missing_kg; Q; cp_residual; partial_driver_mode; direct_subdivision_proof; sequential_occupancy_proof; concurrent_processing_flag; mass_time_causal_qualification; interval_mass_time_kg_seconds; all_same_stage_mass_time_kg_seconds; actual_source_scope; actual_partial_assigned_x; partial_applied_layers | D_racket_h/Q; D_carton_h/Q; N_partial_h/Q; N_partial_standby_h/Q; 独立U处理原始向量; 带符号R_kg |  |
| calc_complete | all inventory rows | raw_x_total=raw_core_x+sum disjoint_raw_external_x；normalized_external_raw=z_m_x*D_m；final_x=raw_x_total/Q。failed_original及各独立F入场仅展开一次；保留原始来源/事件/阶段ID及精确责任已用层。执行once_q。 | raw_core_x; disjoint_raw_external_x; z_m_x; D_m; Q; exact_overlap_ID; source_ID; stage_ID; applied_layers | final_x |  |
| calc_carton | carton_source; carton_waste | C_carton_F=sum_c sum_i F_i*v_ci/all_original_reserved_volume；V_c=carton_B/carton_D；原始carton_raw_F=sum_c f_cF*V_c。执行carton_owner，W_contains_carton_stage为真则同阶段互斥省略；最终C_carton_F/Q并匹配原箱向量。 | carton_ID; carton_BOM; carton_B; carton_D; carton_stage_ID; W_contains_carton_stage; first_packing_event; reserved_packed_envelope_dimensions; carton_internal_geometry; disjoint_packing_cell_layout; v_ci; all_original_reserved_volume; first_use_state; F_i; Q; cp_goods | C_carton_F/Q; carton_raw_F/Q |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_complete | all inventory rows | 发布数据使用前按公开原文及精确原始receipt核实每实际行/过程/方向/类型/状态/名称/属性/单位/UUID/介质。未绑定明确未核实，不豁免错配；仍须实际原生数量、供应方及背景范围。制造商标称规格不证明LCI/BOM/质量或分店批次。 | 对应原始协议及精确来源/测量/责任/版本证据；不是自我声明 |
| measurement_complete | all inventory rows | 要求原始采集何物/何处/何时字段、带类型单位、事件/频次及完整时空覆盖、原始校准/响应/时钟/缺口/不确定性证据。供应方原生D独立为正并匹配实际范围。每采集列保持本义，原始标识符不是方法或单位。实际解析业务字段与双语源逐项比较，不仅看schema/指纹。 | 对应原始协议及精确来源/测量/责任/版本证据；不是自我声明 |
| conservation_complete | all inventory rows | 独立对账实际全受益方来源范围及精确责任向量、原始货物及物理载体；带符号残差须调查。不重归一已知份额掩盖未知，不由标称规格推质量，不悄然丢失败/零驱动池。核查Q、全部实际新旧生命周期记录、完成U及同模式运输全子项驱动。 | 对应原始协议及精确来源/测量/责任/版本证据；不是自我声明 |
| source_complete | all inventory rows | 保留实际第一手来源版本/区域/型号/定位/限制及精确字节哈希。GHG一般细分/物理分配原则不规定本PCR驱动、不提供因子、不证明符合性或科学批准。产品页仅为技术目录证据；实际完整供应/原生来源覆盖仍待现场采集。明确保留方法学审查待定。 | 对应原始协议及精确来源/测量/责任/版本证据；不是自我声明 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | all inventory rows | 要求scope_gate、route_gate及plant_gate证据；来源/路线/状态未知或观察到排除过程时完整性失败，不作零。数据元数据须逐项包含必需限定信息。 |  |
| validate_quantity | all inventory rows | 要求service_count、goods_owner、asset_owner及实际适用的来源专属计算/采集证据。每最终basis.kind必须reference_flow，不残留process_output。同一有限正Q，独立原生D/L/E及被计算同单位驱动分母；零产出池保持原始。不得重复制造、入场、资产生命周期、载体所含组分或精确目标份额。 |  |
| validate_projection | all inventory rows | 比较双语及生成guidance的每行身份/数量/单位/公式、全部12个采集协议字段、完整Raw/Inputs/来源Used for及普通强制义务。每稳定引用须解析至实际过程/行/规则/协议。正常同步两次须字节一致；schema及有限检查通过仅为机械证据，不是方法学批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 候选增量RETAIL服务数据规范 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅在全部准入、采集、身份及科学审查完成后，用于同配置同路线服务核算 |
| excluded_use | 不能当成整拍制造或上场功能LCA；不覆盖完整分类叶或已穿线/示范/电商/配送路线 |
| required_metadata | 全部必需限定信息、源版本/原生D、W/I责任、支持/资产全历史及Q更正 |
| required_quality_disclosure | 未绑定身份、实际缺失/缺口、误差/残差、源覆盖及方法学科学审查待定；机械通过不代替批准 |
| update_trigger | 配置/渠道/包装/准入设备/实际额外来源、晚退回、资产寿命/BOM或原生来源改变 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62255 | official_guidance | UNSD, CPC Version3.0, subclass62255 explanatory note, accessed2026-11-03. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62255 | 解释注实际384/494/49921范围；仅支持较窄运动用品分类关系，不提供门店数据 |
| babolat-101552 | handbook | Babolat, Pure Drive Gen11 Unstrung101552 official product technical characteristics, accessed2026-11-03. https://www.babolat.com/us/pure-drive-gen11-unstrung/101552.html | 仅历史案例的未穿线型号、颜色/握把、石墨标示及明确描述的亚麻拍芯/贴片；推荐拍线不等于已随附拍线。不作品牌/配置准入、完整BOM/LCI或实测质量默认值 |
| tw-catalog | handbook | Tennis Warehouse, Babolat Pure Drive2025 Racquet retailer catalog, accessed2026-11-03. https://www.tennis-warehouse.com/descpageRCBABOLAT-BPD25R.html | 实际产品/握把目录及可另选穿线的区别；目录库存不是实体分店批次/路线证明 |
| tw-store | handbook | Tennis Warehouse, Contact Us:181 Suburban Road, San Luis Obispo, CA93401, Retail Hours, accessed2026-11-03. https://www.tennis-warehouse.com/CustService/contactus.html | 真实实体网球零售渠道地址/营业标签；不证明该配置在分店销售或现场资产/能耗 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, chapter9 printedp63/PDFp65, tables9.1–9.2. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 实际阅读的一般细分、物理关系及一致性原则；本PCR具体驱动为编写方法，不声称标准规定数值/全部符合 |
