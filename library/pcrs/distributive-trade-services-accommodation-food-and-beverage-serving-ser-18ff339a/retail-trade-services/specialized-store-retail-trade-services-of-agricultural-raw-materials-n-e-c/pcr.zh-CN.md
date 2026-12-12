---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 原装纸盒未精制蜂蜡块的专门店零售服务

## 1. 范围与适用性

本方法针对一个固定原装纸盒天然蜂蜡原料块的专门店柜台增量零售。范围主动窄于官方农业原料零售子类。采用下列支持的范围/路线/装置/原源/状态门；完整零售结果须包含全部实际支持阶段并解决证据。本文不提供实测现场值或默认损失因子。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c |
| classification_refs | CPC 3.0 62219；天然昆虫蜡0296类；较窄方法子集，映射决策仍在外部 |
| covered_products | 原纸盒包装的天然未精制蜂蜡块，实际供应方等级及声明装量，每池一个核实供应方型号/批/BOM；等级为须实际证据的原源标签 |
| excluded_products | 精制/漂白/加色蜡、蜡烛、抛光剂、蜡油混配、散装补充、现场转化蜡、批发及远程履约 |
| representative_product | Bax Bees食品级花源蜂蜡grade #1、1000g原纸盒规格，须有实际批及专门店柜台证据，不把目录标称质量当数据 |
| production_route | 供应方实际熔炼/过滤/成块及原包装入W；接收、闭合原盒环境温度保管及专门店柜台交付；无现场转化 |
| market_state | 实际完整闭合原包装中的固体未精制天然混合物；当前实际kg及原参考m0独立记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 对固定原纸盒蜂蜡原料的专门店柜台零售服务 |
| 数量要求 | 一件最终有效原包装服务，1 Item(s) |
| 性能要求 | 最终顾客验收实际符合范围的原等级/规格/批及完整闭盒；不推断化学/符合性批准 |
| 使用寿命或周期 | 一个记录柜台验收周期及至披露截止日的完整迟退/状态历史 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件原装纸盒未精制蜂蜡块的专门店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 蜂蜡来源及蜂种; 供应方型号及声明等级; 声明装量规格及实际净重; 完整原包装BOM及状态; 原源批及唯一原件ID; 供应方路线及W/I阶段边界; 专门实体店及柜台票据; 验收及当前S/F/T/O历史; 事先同质池及截止日; 实际装置缺席及全期设备范围; 实际供应方及全部受益对象图; 未解决身份及科学/现场完成范围; configuration_ID; 蜂种/蜂蜡来源、实际供应方等级、声明及独立实测蜡块净重、完整纸盒BOM; configuration_source_ID; configuration_BOM_revision |

数据集元数据或等效参考流证据须声明每个限定信息；缺失为不完整，绝非默认值。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_count | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一次服务计数与所有归一卡采用完全相同Q基准；独立包装件数/净kg检查不把服务参考转换为kg。 |
| failed_count | failed_original | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 原源等价完整原件计数为N_F/Q；m0或蜂蜡净kg不能替代整包供应方件数。 |
| electricity_unit | ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 用实际归属kWh*3.6转MJ，再除一次Q。此以净热值命名的能量属性不要求燃烧蜂蜡。 |
| carrier_mass | boxed_wax_waste; wax_sample_waste; cardboard_waste | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 用有证据状态下当前实际整载体kg，不用标称原源质量或干物；库存QA与最终处理U分开。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际供应方发运原件W及独立I，声明等级/型号/批/完整原盒，进入声明的专门店柜台路线 |
| starting_condition_role | 明确增量RETAIL责任边界，含失败原商品背景及全部实际零售支持 |
| product_classification_scope | CPC3.0 62219专门零售内的0296昆虫蜡原料子集，主动较窄 |
| recursive_input_rule | 不得从retail_service递归到另一retail_service；failed_original关联W一次及独立I一次，成功S保留独立GOODS |
| upstream_dataset_requirement | 确切实际供应方W向量，含整包及实际上游路线；独立I；全部实际完整供应方向量附原D/单位/阶段及匹配身份 |
| disclosure | 实际门槛、池/Q及修订、S/F/T/O、原源/供应方范围及身份、残差及局部/未知科学或现场覆盖 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：蜂种/蜂蜡来源、实际供应方等级、声明及独立实测蜡块净重、完整纸盒BOM。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 |  |
| scope_gate | all inventory rows | 仅准入一个有记录供应方等级/型号/批族的未精制、未漂白、未加色天然蜂蜡块，采用声明装量，使用实际完整原装无塑料纸盒，通过蜂产品专门店货架/柜台选择、付款并交付最终用户。冻结实际蜂蜡来源/蜂种证据及包装BOM（盒体、闭合件、标签、胶黏剂和任何实际内层）。Bax目录证明候选产品，店页证明专门店，不证明批组成、实际SKU货架可得性、柜台成交或纯度。须由带日期现场观察、批标签、供应方工艺/BOM记录和关联票据核实。目录重量互相矛盾时，不能据此认定实际净重或包装兼容性。门槛证据未知则适用性不完整。 | un-cpc62219; bax-wax; bax-shop |
| route_gate | all inventory rows | 零售从实际原件供应方发运/接收责任记录起，包括闭盒接收、环境温度保管、柜台验收、失败和纠正处理。不准入现场熔化、过滤、漂白、切块、混配、重新包装、制烛、餐饮或散装补充。上游熔炼、实际过滤、成块、保管和原包装仍属W，不受营销词unprocessed影响。排除蜡烛、化妆品、抛光剂、蜡油混合物、批发及网络/邮寄/自提履约。独立牺牲质控原件可为测量而开盒，按F及试样去向处理，绝非有效销售。 | bax-wax; bax-products; fao-wax |
| plant_gate | retail; support | 本环境温度、无服务型温控装置路线须有全期证据，证明直接服务、共享、房东、租赁、临时及备用全部区域在营业、闭店、闲置及维修时段均无加热/冷却（含购热及非制冷剂加热）、固定燃烧和制冷剂设备。门槛不排除必要照明、收银、网络或安防设备；这些仍属ac/资产/数字。装置未知不是零；实际有装置路线须先有经审查的化学组分/状态专属扩展，本PCR才能完成该数据集。不得插入无用通用气体模型。记录实际阴凉干燥及与农药隔离条件和异常，不设默认温度、含水率、纯度或排放因子。 | fao-wax |
| source_boundary | failed_original; loaded; empty; idle; retail_service; counter_handover; supplier_return | 每个original_ID保留在供应方发运门的完整W向量，涵盖实际蜂蜡生产/熔炼/成块和原包装制造，并单列到接收门的入场I。供应方声明是规格，不是LCI向量。当前独热S/F/T/O指成功商品责任/零售失败责任/已明确转移的持续责任/未决库存，每原件指标之和为一，不按质量拆其环境向量。RETAIL经failed_original纳入W_F，经freight纳入独立I_F；排除S商品W_S和I_S。另行命名的GOODS系统可加S一次。供应方退货保留明确接收方及持续T/O/W/I归属；实物退回不抹除责任，也不新造制造。捆绑W+I须有阶段拆分证据，否则不完整。只有counter_handover和supplier_return为明确非表征实物保管卫星输出，不参与共产品分配，不再次链接W/I。实际在外未验收保留的原件须有真实接收方、当前状态及后续处理/使用责任；未知去向保持不完整，不自动变本店废物。当前在外库存与全部实际交付事件和Q各自独立。 |  |
| completion | all inventory rows | 实际存在时，列出的支持、数字、运输、质控及废物阶段均强制纳入。核实完整合同服务或实际完整型号包，仅在有原单位/分母、组分/BOM、时段/事件边界及签署供应方向量时，才能保留为一个原始交换。覆盖未知阻止完整性。实际额外材料、二级包装、人员出行、外包阶段、其他设备、改变的废物状态或外部转移须先有逐名原子卡、单过程协议及对齐的正常投影才能完成，不得静默截断。局部台账须标为局部RETAIL。完成时每个归一化外部向量z按其有证据原分母D还原，只把同身份/属性/单位的原始分子与原始核心分子相加，精确按原源/阶段/事件去重，再除一次Q。不得把kg与MJ相加，不得漏ac或W_F，也不得再加F。 |  |
| wax_state | all inventory rows | 蜂蜡是天然混合物，不是主体单一化学物质量。供应方100% pure是产品声称，不给出批组成、零水分、零挥发物或默认因子。FAO既述挥发/香气成分也述熔炼；无店内熔化及inert一词不能证明外部化学转移为零。追踪同份额当前独立重量/状态及全部实际开盒、洒落、沉积、外部路径和库存变化。质量残差只作QA。原源组成、可测状态变化或外部组分转移未知，使有关边界不完整；完成前须建立原源专属化学组分身份及核实数量/路径方法，并在双语中增加每种实际化学组分/介质原子卡及原始协议。不得造VOC集合流，不由室内浓度推外部通量，不造零速率，不把废弃载体内含蜂蜡再次当排放。这是明确科学完成门，不是未测量的零排放声称。 | fao-wax |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 接收、闭盒保管与柜台验收 | required | 每实际阶段；每条件行须发生/缺席证据，未知为不完整 | 增量零售前景及关联完整供应方活动 | 一个共同最终有效服务Q |
| support | 合同支持与寿命资产 | required | 每实际阶段；每条件行须发生/缺席证据，未知为不完整 | 增量零售前景及关联完整供应方活动 | 一个共同最终有效服务Q |
| digital | 零售数字支持 | required | 每实际阶段；每条件行须发生/缺席证据，未知为不完整 | 增量零售前景及关联完整供应方活动 | 一个共同最终有效服务Q |
| freight | 互不重叠的运输活动 | required | 每实际阶段；每条件行须发生/缺席证据，未知为不完整 | 增量零售前景及关联完整供应方活动 | 一个共同最终有效服务Q |
| residual | 废物载体与实际处理 | required | 每实际阶段；每条件行须发生/缺席证据，未知为不完整 | 增量零售前景及关联完整供应方活动 | 一个共同最终有效服务Q |

### 过程：接收、闭盒保管与柜台验收 （`retail`）

#### 输入

##### 产品流

###### 交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` （`ac`）

计量适用门店运行在使用点的交流电，包括照明和本地终端、网络及安防设备。ac_calc只扣除已证实包含在父表内且由另一完整供应方计入的电路。

- 选定流：交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_MJ / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：

###### 归属零售失败责任的原装纸盒未精制蜂蜡块 （`failed_original`）

以供应方发运门为基准的完整原块及完整原盒的原源等价量。只计当前F原件；这是W_F制造及原包装投入，不是第二次实物接收，也不是纯蜂蜡kg投入。独立入场I_F仍在freight中。

- 选定流：归属零售失败责任的原装纸盒未精制蜂蜡块
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：`bax-wax`

#### 输出

##### 产品流

###### 一件原装纸盒未精制蜂蜡块的专门店柜台零售服务 （`retail_service`）

对声明等级及装量规格的一件完整闭合原包装提供的最终有效柜台零售服务。所有验收修订后每个original_ID只计一次。service_calc由实际最终有效集合将显示的1 Item(s)建立为Q/Q。

- 选定流：一件原装纸盒未精制蜂蜡块的专门店柜台零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：


###### 柜台实际交付的原装闭盒未精制蜂蜡块 （`counter_handover`）

按唯一(original_ID,event_ID)对计的真实完整闭盒原件移动，包含实际重复移动各一次，状态修订不造新移动。本行是明确非表征的实物保管卫星输出，不是额外可分配共产品、服务Q或新制造；同一W/I沿用当前S/F/T/O记录。开盒、损坏或改变状态须先加实际状态专属卡。

- 选定流：柜台实际交付的原装闭盒未精制蜂蜡块
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：gross_handover_count / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：

###### 实际退回供应方的原装闭盒未精制蜂蜡块 （`supplier_return`）

按唯一(original_ID,event_ID)对计的真实完整闭盒原件移动，包含实际重复移动各一次，状态修订不造新移动。本行是明确非表征的实物保管卫星输出，不是额外可分配共产品、服务Q或新制造；同一W/I沿用当前S/F/T/O记录。开盒、损坏或改变状态须先加实际状态专属卡。

- 选定流：实际退回供应方的原装闭盒未精制蜂蜡块
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：supplier_return_count / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_retail`
- 来源：

### 过程：合同支持与寿命资产 （`support`）

#### 输入

##### 产品流

###### 合同约定的完整门店表面清洁作业 （`cleaning`）

按实际测量的一平方米一次作业计的书面清洁合同：其自有水、逐名配方、可重复使用工具、湿/固载体、处理和人员出行必须全部在核实向量内。排除本店AC。合同缺阶段则不完整，须展开为实际原子卡。

- 选定流：合同约定的完整门店表面清洁作业
- 流属性/单位：清洁表面积 / m2
- 数量规则：C_m2 / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 合同约定的蜂蜡批次质量控制检测项目组 （`qa_service`）

按一个冻结实验室订单和方法版本下已实施的一组项目计，供应方向量含实际样品、重复、失败运行和资源；该计数不构成食品级、纯度或安全批准。分析服务向量排除原蜂蜡W。退回未用蜂蜡试样/原盒处理及单独实测样品出行仍在residual/freight；供应方实际包含这些阶段时须拆出它们，或凭证据抑制确切重叠外部阶段，不得两边都计。

- 选定流：合同约定的蜂蜡批次质量控制检测项目组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_QA / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 按记录建筑面积计的完整门店建筑寿命周期包 （`building`）

一个实际明确建筑及互不重叠的实测建筑面积基准，包内含结构、固定设施及安装、维修和终端处理；排除货架、灯具及零售设备。V_A为实际D_A m2上的整建筑总量，每m2供应向量为V_A/D_A。本行K_B_A=D_A*f_A_h，恰好展开一次为f_A_h*V_A。运行在包外。

- 选定流：按记录建筑面积计的完整门店建筑寿命周期包
- 流属性/单位：面积 / m2
- 数量规则：K_B / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 记录型号的完整蜂蜡陈列货架单元 （`shelf`）

有型号/BOM及寿命周期包记录的实际完整货架单元，不是主体金属质量。每个唯一货架实例D_A=1 Item(s)，V_A为该整实例向量；份额件数仅与V_A/D_A展开一次。制造、安装、独立资产运输、维修及终端处理在V_A计一次。

- 选定流：记录型号的完整蜂蜡陈列货架单元
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：K_S / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 记录型号的完整门店照明灯具 （`lamp`）

一个核实型号包中的完整灯具，含实际驱动器、外壳和发光组件。每个唯一灯具D_A=1 Item(s)，V_A为整实例向量，与份额件数仅按V_A/D_A展开一次。运行电力属ac；有证据更换件入V_A，不重复整灯制造。

- 选定流：记录型号的完整门店照明灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：K_L / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 记录型号的完整本地零售终端系统 （`terminal`）

一个实际商业边界明确的系统，须有收银、扫描、网络及安防端点的签署完整BOM。异质散装设备组合不是本产品，须分成逐型号原子卡。每个唯一边界明确系统D_A=1 Item(s)，整实例V_A/D_A与份额件数仅展开一次。本地运行属ac，远端服务属digital。

- 选定流：记录型号的完整本地零售终端系统
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：K_T / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

#### 输出


### 过程：零售数字支持 （`digital`）

#### 输入

##### 产品流

###### 零售端点网络连接服务 （`network`）

一个确切合同及时间段的实际连接小时，具有供应方边界/分母。支付、管理、拍摄及存储使用连接，并不意味着它们已被连接服务包含。

- 选定流：零售端点网络连接服务
- 流属性/单位：时长 / h
- 数量规则：H_N / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 零售购物篮支付授权服务 （`payment`）

一个供应方合同下的实际唯一授权尝试。包括失败及撤销尝试；多商品购物篮按实测行处理份额分配一次。

- 选定流：零售购物篮支付授权服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_P / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 零售管理批处理服务 （`administration`）

一个实际供应方边界内有唯一ID的接收、库存或退回批处理；用批内实测行处理时间分给全部受益对象。远端边界排除本地设备运行。

- 选定流：零售管理批处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_A / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 零售安防影像拍摄生产服务 （`capture`）

按书面供应方单位（本卡为一帧已拍画面）计的实际原始拍摄活动n_capture及原分母D_capture。冻结、互不重叠的原视场面积时间图分配拍摄生产；保留时间不能重分配。非帧单位供应方须有另行匹配的原子卡。

- 选定流：零售安防影像拍摄生产服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_C / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 零售安防数据存储服务 （`storage`）

一个存储合同保留的实测字节小时，与原拍摄生产及网络分开。采用原拍摄责任图，附实际副本、删除时间及供应方阶段证据。

- 选定流：零售安防数据存储服务
- 流属性/单位：数据存储暴露量 / GiB*h
- 数量规则：B_H / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

#### 输出


### 过程：互不重叠的运输活动 （`freight`）

#### 输入

##### 产品流

###### 道路载货运输服务 （`loaded`）

实际原源层载荷质量乘分段距离；最初商品I_F入场仅按当前F计入；实际零售失败/退回、质控及废物行程按冻结原发事件池承担一次责任，后续S/T/O不得抹除。载货质量分配须符合实际质量约束且无体积约束的资格。载货不等于满载。资产运输先进入寿命向量。

- 选定流：道路载货运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：T_K / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

###### 道路车辆空驶服务 （`empty`）

按自身冻结的因果行程货载预留图计的实际空驶车辆距离，包括失败及未用预留。即使载荷t*km为零，该活动也可非零。

- 选定流：道路车辆空驶服务
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：V_K / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

###### 道路车辆带动力静止服务 （`idle`）

实际发动机/动力开启的静止时长，按记录的约束容量单位下的预留容量时间分配。距离为零不消除此模式消耗的燃料或电力。

- 选定流：道路车辆带动力静止服务
- 流属性/单位：车辆时长 / vehicle*h
- 数量规则：V_H / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

#### 输出


### 过程：废物载体与实际处理 （`residual`）

#### 输入

#### 输出

##### 废物流

###### 废弃的完整纸盒未精制蜂蜡块 （`boxed_wax_waste`）

实际完整废弃原件，包括蜂蜡及完整原纸盒，仅扣外部重复收集容器皮重。须有接收方对该确切混合状态的签署接收及完整处理；内含组分不得再次排放或处理。

- 选定流：废弃的完整纸盒未精制蜂蜡块
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_box / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 废弃的未精制蜂蜡质控试样 （`wax_sample_waste`）

记录检测后实际剩余的取样蜂蜡载体，仅限状态仍匹配本蜂蜡试样。含溶剂或其他已改变的实验室废物须有自身经接收的状态专属卡/供应方，不得用本行。

- 选定流：废弃的未精制蜂蜡质控试样
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_sample / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 废弃的蜂蜡原纸盒 （`cardboard_waste`）

仅从牺牲取样或其他已开盒失败原件移除并单独发出的实际原盒；按实际经接收状态称量。排除仍在boxed_wax_waste中的盒。额外二级纸箱须有自身原源/型号卡。

- 选定流：废弃的蜂蜡原纸盒
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_card / Q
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
| pool_allocation | all inventory rows | 观察销售前先声明一个同质等级/规格/包装/BOM及场址路线时段池h。保留未决、闲置、闭店、失败、零销售时段及所有实际受益对象。优先独立实测细分：q_k_h=q_direct_k_h+q_shared_k*a_k_h，完整共享池内sum_h a_k_h=1。不得再分配q_direct或已归属q_k_h。受益对象未知或驱动量总和为零/未知，使整个共享原源不完整；不得把已知部分重归一或删失败池。Q=0明确不可归一，保留所有分子，仅能并入事先声明的同配置池。迟到验收/去向/供应方修订须替换原池全部分子/分母和归属版本。 |  |
| asset_allocation | building; shelf; lamp; terminal | 每个物理资产实例A及其完整互斥整实例向量V_A使用持续台账，V_A不是已按m2或每件归一的向量。V_A包含建造/制造、安装、维修、独立资产运输和寿命终结各一次，排除本地运行和远端服务。供应方数量D_A及单位D_unit_A须匹配同一实例：建筑D_A=actual_building_area_A，单位m2，面积与整建筑V_A覆盖面积完全相同；一件货架、灯具或终端实例D_A=1 Item(s)，具有唯一实际asset_ID及完整型号/BOM。多件供应方原源须先还原并以原源守恒独立分解至每个实际实例；未知分解为不完整，不得任意乘件数。单位供应向量v_A=V_A/D_A。实测e_A_h：建筑/货架为服务建筑面积时间（m2*h），灯具/终端为预留设备时间（h），包括失败/未用预留。依据有证据预期寿命暴露量L_A，f_A_h=e_A_h/L_A且历史f之和<=1。行数量D_A*f_A_h只展开一次：(D_A*f_A_h)*v_A=f_A_h*V_A。每次寿命/向量/面积基准修订均以delta_A_h=f_new_A_h*V_new_A-f_old_A_h*V_old_A替换每一旧受益对象，两侧均用整实例总量；保留D_old_A/D_new_A及其单位向量版本，不再乘面积或安装件数。退役时E_A=sum全部历史实际暴露量，以f_final_A_h=e_actual_A_h/E_A替换全部历史。不得把残差分给退役期。已按确切最终责任归属的向量只跳过该有证据分配。 |  |
| carrier_ownership | boxed_wax_waste; wax_sample_waste; cardboard_waste | 整盒废物、分离蜂蜡试样及移除原盒是互斥的实物载体/份额，不是同一原件的三份副本。牺牲整件仅转为F一次，取样不再从商品扣一次。其保留试样及纸盒沿用同一原源ID历史；破坏或供应方处理不新造W。保留所有载体实际发出/退回尝试、当前暂存、已确认遗失和独立实测状态变化。不假定回收信用或避免生产替代。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_retail | retail | ac; failed_original; retail_service; counter_handover; supplier_return | 原件保管、验收、原源归属及电力记录 | original_ID; pool_h; final_valid_acceptance; cutoff; movement_date; revision_date; scope_evidence; s_i; f_i; t_i; o_i; W_i; I_i; m0_i; original_BOM; original_version; event_ID; transfer_ID; opening_count; received_count; internal_in_count; gross_handover_count; internal_out_count; supplier_return_count; condemned_count; confirmed_missing_count; observed_close_count; opening_kg; received_kg; internal_in_kg; gross_handover_kg; internal_out_kg; supplier_return_kg; condemned_kg; confirmed_missing_kg; state_delta_kg; observed_close_kg; endpoint_weights; meter_ID; source_k; meter_start_kWh; meter_end_kWh; mean_W_k_interval; delta_seconds_k_interval; measurement_mode; excluded_submeter_k; containment_evidence; q_direct_k_h; q_shared_k; reserved_device_seconds_k_h; all_reserved_device_seconds_k; served_area_time_k_h; all_served_area_time_k; lot_ID; grade; variant; wax_origin_species; actual_wax_net_kg; actual_original_box_kg; closure_state; counter_receipt_ID; recipient_ID; plant_absence_evidence; state_observations; calibration_evidence; source_ID; asset_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; attribution_level; owner_pool_version; W_S_e; I_S_e; external_custody_original_ID; external_state; final_recipient; external_retained_count; released_to_goods_count; goods_supplier_return_count; goods_to_q_count; released_to_goods_kg; goods_supplier_return_kg; goods_to_q_kg; opening_q_count; returned_to_q_count; internal_in_q_count; q_supplier_return_count; q_external_transfer_count; q_condemned_count; q_confirmed_missing_count; internal_out_q_count; observed_close_q_count; opening_q_kg; returned_to_q_kg; internal_in_q_kg; q_supplier_return_kg; q_external_transfer_kg; q_condemned_kg; q_confirmed_missing_kg; internal_out_q_kg; q_state_delta_kg; observed_close_q_kg; quarantine_disposition; quarantine_state; quarantine_recipient_ID | 在供应方发运及门店接收时扫描实际批/等级/声明装量规格及唯一original_ID，清点包装件，使用经校准秤称完整原包装，并取供应方匹配蜂蜡净重/完整纸盒实测。标称标签不是净重；独立牺牲同批原件提供破坏性净重/BOM检查及不确定性与F去向。每次真实交付/退回/转移/判废记录日期、柜台票据、接收方、当前闭合/状态及实际件数/kg。每次顾客退回先入独立隔离待判，实测件数/当前完整kg；隔离、决定、放行商品、退供应方、外部转移及实际判废各为关联互斥事件。商品及隔离期初/期末和无事件状态变化均独立盘点/称量，不自动判废或重复判废。附现场/渠道证据观察该确切SKU的货架/柜台。独立盘点期末；对同一保留份额无事件前后单独称量以得state_delta。保留区间功率或起末电表、电路拓扑、运行/闲置/固定细分及全部受益对象预留。审查含共享/房东供给的全期装置缺席。 | 互斥商品/隔离件数; 各台账当前完整原件kg; 原源参考kg; kWh; W; s; m2*h; 无量纲份额 | 每原件/事件/修订及功率区间；独立期初/期末盘点 | 完整预定池及全部迟退/供应方重述历史 | 供应方门及专门店全部实际服务区域 | 每参考流 | 称重会话前后零点/皮重及可溯源标准物；表计序列/校准、时钟同步及中断；原供应方规格/BOM/向量阶段证据、签署原源归属、实际柜台票据及范围观察；调查残差及未知，不填零 |
| cp_support | support | cleaning; qa_service; building; shelf; lamp; terminal | 清洁作业、实验室订单及寿命资产记录 | pass_ID; direct_m2_c_h; shared_m2_c; cleaned_m2_c_h; all_cleaned_m2_c; contract_ID; provider_vector; provider_D; provider_stages; panel_attempt_ID; sample_original_ID; sample_preparation_seconds_h; all_sample_preparation_seconds; test_method_revision; test_controls; sample_fates; asset_ID; asset_model; asset_BOM; V_A; vector_version; actual_building_area_A; count_shelf_A; count_lamp_A; count_terminal_A; e_A_h; L_A; historical_exposure; e_actual_A_h; E_A; f_old_A_h; f_new_A_h; V_old_A; V_new_A; installed_stock; retired_stock; removed_component_fates; measurement_uncertainty; scope_evidence; asset_acquisitions; retirement_event_ID; terminal_net_kg; provider_constituents; sample_carrier_ID; source_ID; event_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; attribution_level; owner_pool_version; D_A; D_unit_A; provider_unit; D_old_A; D_new_A; unit_vector_version | 测每次清洁面积/作业及互斥直接/共享部分，包括失败/重复清洁。取得确切清洁合同原源向量、原始分母和所有阶段，而非发票费用。逐批质控订单记录实际方法/版本、对照、试样、失败运行、制样时间及最终试样/纸盒/废物去向；独立样品此后不得当闭合原件销售。取得每个实际唯一资产实例型号/BOM、整实例V_A、匹配D_A/D_unit_A及原provider_D/provider_unit、新旧D及向量版本、实测安装数量/建筑面积、建筑/货架全部历史服务面积时间及灯具/终端预留设备时间、预期L及每次修订。不得捏造寿命或完整包声明。 | 每清洁作业及实际建筑实例m2; 每项目组/物理资产实例Item(s); m2*h; h; s; 原provider_D/provider_unit及D_A/D_unit_A; 无量纲寿命份额 | 每实际作业/检测组/资产事件及暴露区间；每寿命修订 | 全池及资产全部历史和终结替换修正 | 实际门店、实验室、承包方及每个资产受益对象 | 每参考流 | 可溯源卷尺/面积图、时钟及设备记录；签署型号及阶段边界、供应方原分母、全部受益对象对账、质控原报告及保管链、全历史版本差额 |
| cp_digital | digital | network; payment; administration; capture; storage | 连接区间、唯一购物篮/批次尝试及拍摄/存储记录 | source_ID; source_interval; source_connection_h; endpoint_seconds_h; all_endpoint_seconds; authorization_attempt_count; line_processing_seconds_h; all_line_processing_seconds; batch_count; batch_line_seconds_h; all_batch_line_seconds; n_capture_c; D_capture; capture_quantities; capture_units; FOV_area_time_c_h; all_FOV_area_time_c; capture_owner_pool_version; bytes_copy; retained_hours; storage_mode; storage_source_byte_hours; packet_byte_hours; all_packet_byte_hours; provider_D; provider_vector; provider_stages; attribution_level; source_stage; storage_source_ID; capture_source_ID; copy_ID; delete_time; absence_evidence; event_ID; asset_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; owner_pool_version | 导出实际供应方活动计数器及原时间戳/单位/D/向量和阶段边界。记录全部受益对象实测端点预留秒、逐购物篮行处理及逐批行秒数，包括失败。测绘完整带时间戳摄像视场及全部空/失败预留；随每帧/原源责任/池/版本冻结互斥原图。记录实际拍摄帧数及原每帧原源数量；保留包括副本的实际存储字节及保留/删除时间。区分直接/汇总存储，核实全部数据包总量。某项实际可选服务不存在时，须有全期设备/配置/日志清册证明。 | h; s; 授权/批次/帧数; m2*h; 字节; 字节*h; GiB*h; 供应方原源单位 | 每唯一时间段/尝试/帧包及存储保留区间 | 全池含闲置及关联原拍摄的保留尾期 | 实际门店端点及实际远端供应方基础设施边界 | 每参考流 | 时钟同步、计数器分辨率/缺口及不确定性；供应方原数量/单位与D、唯一事件哈希、完整事件内份额、视场测绘及冻结责任图、副本/删除日志、阶段去重证据 |
| cp_freight | freight | loaded; empty; idle | 实际行程模式、托运、预留及原源责任记录 | trip_ID; consignment_ID; mode_m; distance_km_j_segment; payload_tkm_j_c; all_payload_tkm_j; empty_vehicle_km_j; all_reserved_capacity_empty_km_j; powered_stationary_vehicle_h_j; all_reserved_capacity_idle_h_j; binding_capacity_unit; reservation_evidence; original_ID; source_ID; owner_pool_version; attribution_level; provider_D; provider_vector; provider_stages; calibration_evidence; supplier_dispatch_date; receiving_date; recipient_ID; asset_ID; event_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; trip_purpose; mass_binding_evidence; payload_kg_j_c_i_segment; payload_tkm_j_c_i; all_payload_tkm_j_c; reserved_capacity_j_c_i; empty_km_j_c_i; reserved_capacity_empty_km_j_c; all_reserved_capacity_empty_km_j_c; idle_h_j_c_i; reserved_capacity_idle_h_j_c; all_reserved_capacity_idle_h_j_c; original_receiving_pool_i; f_i; frozen_event_pool_i; event_date; event_pool_version; provider_unit; provider_consignment_activity_j_m_c | 对每个实际载货/空驶/带动力静止区间取得车辆遥测、逐分段原源实际kg、距离/时长、完整两层托运/原件模式分母及出发前原源预留。载货质量分配须证明质量约束且无体积/其他约束；空驶/静止另采核实kg/m3预留基准。冻结每个真实非最初入场事件目的、原发零售池及原版本；后续商品S/T/O不得抹除事件。保留全部托运/原件份额、失败/未用预留、供应方发运及接收日期、真实接收方/状态。取得匹配供应方原始范围/单位/D/向量和明确模式/燃料/能源/处理排除；采用完整行程包时，以三个实际模式对账作QA并证明无重叠。资产运输先进入原资产台账，再作寿命分配。 | 实际载荷kg及t; kg或m3约束预留容量; km; h; t*km; vehicle*km; vehicle*h; 供应方原数量/单位; 无量纲两层份额 | 每行程/分段/模式、预留及责任修订 | 全部实际F入场、纠正、退回、质控及废物移动，含失败行程 | 实际供应方/门店/实验室/接收方及资产路线 | 每参考流 | 载荷秤及GPS/时钟校准、路线/模式及预留对账；已知正值的全部受益对象分母；确切供应方原源范围、单位、阶段和归属层；无重复空驶/静止包 |
| cp_residual | residual | boxed_wax_waste; wax_sample_waste; cardboard_waste | 分类型废物载体、发出/退回、暂存及处理记录 | carrier_ID; attempt_ID; original_ID; source_portion_map; owner_pool_version; gross_kg; outside_tare_kg; dispatch_kg; returned_kg; recipient_ID; treatment_status; provider_stages; opening_waste_kg; generation_waste_kg; physical_waste_return_kg; gross_waste_dispatch_kg; sample_exit_kg; confirmed_missing_waste_kg; independent_waste_state_delta_kg; observed_close_waste_kg; endpoint_weights; condemnation_count; calibration_evidence; receiver_acceptance; held_waste_kg; sample_state; source_ID; event_ID; asset_ID; stage; included_constituents; exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; attribution_level; treatment_input_wet_kg_c; receiver_intake_gross_kg_c; receiver_outside_tare_kg_c; receiver_intake_time; receiver_state_ID; receiver_provider_ID; direct_carrier_wet_kg_c_i; shared_carrier_wet_kg_c; shared_source_portion_wet_kg_c_i; all_shared_source_portion_wet_kg_c; event_owner_c_i_h; frozen_waste_event_pool_i; event_pool_version | 每次实际产生、试样转移、发出及实物废物退回时，以经校准秤、实际外容器皮重和关联原件/份额/载体/尝试ID称实际同状态载体。共享载体须混合前测全部当前同状态整载体原源份额及完整分母，保留直接细分优先及冻结原发零售事件池责任。供应方处另记经校准处理前接收湿净kg、接收状态/时间及实际完整处理，不用处理后残重。独立称暂存废物期初/期末及无事件同份额状态变化。取得接收方对确切组成/状态的签署接收，以及实际完整处理、拒收/部分/退回状态和全部搬运/运输记录。无移动状态变化只替换记录。改变状态须在覆盖完整前有实际新原子载体卡。 | 当前整载体及处理前接收湿净载体kg; 原件/尝试件数仅QA; 当前湿原源份额kg; 带符号残差kg; 无量纲份额 | 每载体/尝试/状态事件及独立期初/期末 | 全部原源历史及全部退回/处理尾期 | 实际门店、实验室及接收/处理地点 | 每参考流 | 秤/皮重、保管链及确切接收组分/状态；处理证明而非仅收货；原源-载体-责任守恒及带符号残差审查；暂存/遗失不是虚构发出 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_calc | retail_service | Q=截止时池h中当前final_valid_acceptance=true且符合scope_gate的不同original_ID数。撤销即移除该当前状态，即使无实物退回；不得从已最终有效集合再减一次。纯财务折扣/退款在验收仍有效时不改变Q。分别保留实际移动日期及状态修订日期。服务量=Q/Q；原商品质量是独立QA台账，不得以标称装量*Q代实测质量。 | original_ID; pool_h; final_valid_acceptance; cutoff; movement_date; revision_date; scope_evidence; cp_retail | Q及一次服务参考 |  |
| original_calc | failed_original | 对原件i，s_i+f_i+t_i+o_i=1且当前一个指标为1。N_F=sum_i f_i；W_F=sum_i f_i*W_i；I_F=sum_i f_i*I_i。failed_original=N_F/Q，仅当N_F>0且有同质完整原件向量证据时用每原件供应方W_F/N_F；异质向量展开实际独立卡，不得再加W_F。N_F=0须有F为零证据，不作零分母计算。原校正参考质量m0_i及完整原纸盒/BOM与W_i一同冻结；任何已证明基准修正均替换全部历史数量/向量/归属，绝非处置调整。S背景仅进入另设GOODS。T和O有明确持续责任及未决边界，不是零信用。 | original_ID; pool_h; s_i; f_i; t_i; o_i; W_i; I_i; m0_i; original_BOM; original_version; Q; cp_retail | N_F; W_F; 独立I_F; 独热历史 |  |
| stock_calc | retail_service; failed_original; counter_handover; supplier_return | 商品与隔离待判库存分别建账。每次实际顾客退回均先入隔离待判库存并记录处置决定，不论能否再次销售；不合销售条件的退回不自动是废物。原已在库商品转隔离时以goods_to_q计一次。只有记录的范围/状态门通过后才能放行回商品；实际退供应方、外部转移或判废分别为关联独立事件。商品专属P_count=opening_count+received_count+internal_in_count+released_to_goods_count-gross_handover_count-internal_out_count-goods_supplier_return_count-goods_to_q_count-condemned_count-confirmed_missing_count。商品P_kg=opening_kg+received_kg+internal_in_kg+released_to_goods_kg-gross_handover_kg-internal_out_kg-goods_supplier_return_kg-goods_to_q_kg-condemned_kg-confirmed_missing_kg+state_delta_kg。隔离P_q_count=opening_q_count+returned_to_q_count+goods_to_q_count+internal_in_q_count-released_to_goods_count-q_supplier_return_count-q_external_transfer_count-q_condemned_count-q_confirmed_missing_count-internal_out_q_count；P_q_kg=opening_q_kg+returned_to_q_kg+goods_to_q_kg+internal_in_q_kg-released_to_goods_kg-q_supplier_return_kg-q_external_transfer_kg-q_condemned_kg-q_confirmed_missing_kg-internal_out_q_kg+q_state_delta_kg。各计数按唯一(original_ID,event_ID)对计；每个kg项均为同一实际事件的当前完整原件质量，不得以标称质量乘件数。goods_to_q与released_to_goods为成对内部状态转移，在合并保管量中各抵销一次。supplier_return_count=goods_supplier_return_count+q_supplier_return_count，supplier_return_kg=goods_supplier_return_kg+q_supplier_return_kg，为supplier_return卫星中互斥的实际移动。gross_handover_count含已验收及从未验收的全部实际柜台交付，状态修订不造移动。相同transfer_ID的内部对应事件在汇总时抵销。R_count=observed_close_count-P_count；R_kg=observed_close_kg-P_kg；R_q_count=observed_close_q_count-P_q_count；R_q_kg=observed_close_q_kg-P_q_kg：均为观察减预测，正为盈余、负为短缺。商品及隔离期末件数和质量均独立盘点/称量。state_delta_kg/q_state_delta_kg采用无事件同一保留份额的独立端点称量，不从闭合倒算。只有实际记录的判废才将对应商品或隔离份额转暂存废物一次；q_condemned不同时计condemned_count，随后废物发出不是再次判废。Q、原W/I责任及隔离保管彼此独立。内部隔离/放行不产生新制造或表征交换。实际外部转移或改变实物状态，须在完整前有匹配原子状态专属卡；不得为闭合台账虚构废物或移动。不推断干质量、水分损失、化学通量或残差修正。 | original_ID; event_ID; transfer_ID; opening_count; received_count; internal_in_count; released_to_goods_count; gross_handover_count; internal_out_count; goods_supplier_return_count; goods_to_q_count; condemned_count; confirmed_missing_count; observed_close_count; opening_kg; received_kg; internal_in_kg; released_to_goods_kg; gross_handover_kg; internal_out_kg; goods_supplier_return_kg; goods_to_q_kg; condemned_kg; confirmed_missing_kg; state_delta_kg; observed_close_kg; opening_q_count; returned_to_q_count; internal_in_q_count; q_supplier_return_count; q_external_transfer_count; q_condemned_count; q_confirmed_missing_count; internal_out_q_count; observed_close_q_count; opening_q_kg; returned_to_q_kg; internal_in_q_kg; q_supplier_return_kg; q_external_transfer_kg; q_condemned_kg; q_confirmed_missing_kg; internal_out_q_kg; q_state_delta_kg; observed_close_q_kg; supplier_return_count; supplier_return_kg; quarantine_disposition; quarantine_state; quarantine_recipient_ID; endpoint_weights; cp_retail | P_count; R_count; P_kg; R_kg; P_q_count; R_q_count; P_q_kg; R_q_kg; 独立Q及保管量 |  |
| ac_calc | ac | 每个互斥原源k保留表计末值减初值kWh，或仅在区间功率记录替代表计时采用sum mean_W_k_interval*delta_seconds_k_interval/3600000。只在证实包含关系且外部有重复阶段证据时减excluded_submeter_k。将实际实测运行、预留闲置及设施固定kWh池分开，同单位之和与父表对账。q_k_h=q_direct_k_h+q_shared_k*a_k_h。运行及预留闲置灯具/设备池采用reserved_device_seconds_k_h / all_reserved_device_seconds_k；设施固定池采用served_area_time_k_h / all_served_area_time_k。保留空/失败预留及闭店时段。E_MJ=3.6*sum_k q_k_h。不得扣不相交电路、二次分配原源或对mean_W*duration积再积分。 | meter_ID; source_k; meter_start_kWh; meter_end_kWh; mean_W_k_interval; delta_seconds_k_interval; measurement_mode; excluded_submeter_k; containment_evidence; q_direct_k_h; q_shared_k; reserved_device_seconds_k_h; all_reserved_device_seconds_k; served_area_time_k_h; all_served_area_time_k; Q; cp_retail | E_MJ及父表对账 |  |
| support_calc | cleaning; qa_service | 每次实际清洁作业c，C_c_h=direct_m2_c_h+shared_m2_c*cleaned_m2_c_h/all_cleaned_m2_c；C_m2=sum C_c_h，须有全作业覆盖及实测面积分区。cleaned_m2_c_h/all_cleaned_m2_c仅用共享作业部分，直接部分排除在该驱动量外；直接面积之和加共享面积须与原完整实测作业对账。不得另计与核实完整合同重叠的水或湿载体交换。合同完整性未证实时保留整个原合同测量，并在完整前增加互斥实际资源/载体卡，不能假设因子。N_QA=sum实际唯一panel_attempt_ID，按样品直接归属，确为共享项目组时按实测sample_preparation_seconds_h/all_sample_preparation_seconds。失败运行/重复及牺牲样本原件仍纳入。检测报告须标明实际分析方法/版本、对照、制样、耗用试样和全部处置/供应方阶段；目录纯度声明或通过次数不能确立化学身份。 | pass_ID; direct_m2_c_h; shared_m2_c; cleaned_m2_c_h; all_cleaned_m2_c; contract_ID; provider_vector; provider_D; provider_stages; panel_attempt_ID; sample_original_ID; sample_preparation_seconds_h; all_sample_preparation_seconds; test_method_revision; test_controls; sample_fates; Q; cp_support | C_m2; N_QA; 原供应方阶段边界 |  |
| asset_calc | building; shelf; lamp; terminal | 按每个实际物理实例A执行asset_allocation。建筑K_B_A=D_A*f_A_h m2采用v_A=V_A/D_A，故K_B_A*v_A=f_A_h*V_A，恰好一次。货架/灯具/终端每个唯一实例的记录count_shelf_A/count_lamp_A/count_terminal_A为一，D_A=1 Item(s)；K_S_A/K_L_A/K_T_A=D_A*f_A_h，各仅与同一实例v_A展开一次。显示的K_B/K_S/K_L/K_T仅可汇总相同单位向量、原型号/BOM、D基准及版本的数量，否则须有实际独立卡。安装总件数是库存QA，不是整实例V_A的第二个乘数。任何归一化供应方向量须先按实际provider_D/provider_unit还原，再建立匹配整实例V_A及D_A。D_old_A/D_new_A与整向量历史差额须符合asset_allocation，不再加制造/面积/件数因子。整机终端净称量已排除拆除部件，不再扣。对账购入、安装/预留/退役库存和拆除件去向。完整包内含部件及终端处理不是额外前景耗用/废物。运行电力仍属ac。 | asset_ID; asset_model; asset_BOM; V_A; D_A; D_unit_A; provider_D; provider_unit; vector_version; actual_building_area_A; count_shelf_A; count_lamp_A; count_terminal_A; e_A_h; L_A; historical_exposure; e_actual_A_h; E_A; f_old_A_h; f_new_A_h; V_old_A; V_new_A; D_old_A; D_new_A; unit_vector_version; installed_stock; retired_stock; removed_component_fates; Q; cp_support | K_B; K_S; K_L; K_T; 匹配整实例/单位向量及全历史差额 |  |
| digital_calc | network; payment; administration; capture; storage | 每个唯一原源时间段保留原始活动及供应方D/向量/阶段。网络H_N=sum source_connection_h*(endpoint_seconds_h/all_endpoint_seconds)，除非已有确切原责任/池/版本归属证据。N_P=sum authorization_attempt_count*line_processing_seconds_h/all_line_processing_seconds。N_A=sum batch_count*batch_line_seconds_h/all_batch_line_seconds。包括所有失败/空预留、尝试及批次。拍摄时间段c建立互斥带时间戳视场受益对象面积乘覆盖时长：b_c_h=FOV_area_time_c_h/all_FOV_area_time_c，对全部实际/空预留受益对象求和为一；N_C=sum n_capture_c*b_c_h。核实每帧原源数量的实际单位及D_capture；capture_raw_h=sum_c n_capture_c*b_c_h*capture_quantities/D_capture，每个向量坐标保持自身交换身份/单位。此处展开供应方一次，不与N_C第二次展开并加。未分解非帧总量保持不完整。以拍摄原源/池/版本永久冻结b_c_h。存储直接模式sum实际bytes_copy*retained_hours*b_c_h/1073741824；汇总模式用原存储原源字节小时乘实际packet_byte_hours / all_packet_byte_hours，再乘一次b_c_h；两模式互斥。B_H是归属GiB*h。GB=10^9字节；GiB=2^30字节。后续保留不重分配拍摄生产。每项服务向量排除本地ac/设备资本及其他单计远端阶段；重叠未知则不完整。 | source_ID; source_interval; source_connection_h; endpoint_seconds_h; all_endpoint_seconds; authorization_attempt_count; line_processing_seconds_h; all_line_processing_seconds; batch_count; batch_line_seconds_h; all_batch_line_seconds; n_capture_c; D_capture; capture_quantities; capture_units; FOV_area_time_c_h; all_FOV_area_time_c; capture_owner_pool_version; bytes_copy; retained_hours; storage_mode; storage_source_byte_hours; packet_byte_hours; all_packet_byte_hours; provider_D; provider_vector; provider_stages; attribution_level; Q; cp_digital | H_N; N_P; N_A; N_C; B_H; 冻结拍摄归属 |  |
| transport_calc | loaded; empty; idle | 记录每个实际行程j及互斥模式m的供应方原单位/D/向量和原源范围。仅当mass_binding_evidence证明实际载荷质量为共享容量约束且准入载荷不受体积或其他约束时，才可用载货质量分配；受体积约束或约束未知须有经审查匹配分配扩展，不能用质量公式。以实测payload_kg_j_c_i_segment和distance_km_j_segment计算payload_tkm_j_c_i=sum_segment(payload_kg_j_c_i_segment/1000*distance_km_j_segment)。payload_tkm_j_c=sum_i payload_tkm_j_c_i；all_payload_tkm_j=sum_c payload_tkm_j_c；A_j_L=all_payload_tkm_j，a_j_L_c=payload_tkm_j_c/all_payload_tkm_j。载货原源到原件份额b_j_L_c_i=payload_tkm_j_c_i/all_payload_tkm_j_c，all_payload_tkm_j_c=sum_i payload_tkm_j_c_i，覆盖完整实际托运。空驶A_j_E=empty_vehicle_km_j；reserved_capacity_empty_km_j_c=sum_i reserved_capacity_j_c_i*empty_km_j_c_i；all_reserved_capacity_empty_km_j=sum_c reserved_capacity_empty_km_j_c；a_j_E_c=reserved_capacity_empty_km_j_c/all_reserved_capacity_empty_km_j。另设托运内b_j_E_c_i=reserved_capacity_j_c_i*empty_km_j_c_i/all_reserved_capacity_empty_km_j_c，all_reserved_capacity_empty_km_j_c=sum_i reserved_capacity_j_c_i*empty_km_j_c_i。带动力静止A_j_I=powered_stationary_vehicle_h_j；reserved_capacity_idle_h_j_c=sum_i reserved_capacity_j_c_i*idle_h_j_c_i；all_reserved_capacity_idle_h_j=sum_c reserved_capacity_idle_h_j_c；a_j_I_c=reserved_capacity_idle_h_j_c/all_reserved_capacity_idle_h_j；b_j_I_c_i=reserved_capacity_j_c_i*idle_h_j_c_i/all_reserved_capacity_idle_h_j_c，后一个分母对全部i求和。空驶和静止按实际因果行程在出发前冻结预留，采用一个核实约束kg或m3容量单位，含失败/未用预留；其各自模式份额不得复用载货份额。两层全部分母覆盖完整实际原源/托运，模式发生时须为已知正值，不能将已知部分重归一隐藏未知。最终模式分子A_j_m_h=sum_c sum_i A_j_m*a_j_m_c*b_j_m_c_i*r_j_m_i_h。仅最初原商品入场，r_j_m_i_h=f_i*indicator(original_receiving_pool_i=h)，使独立I_F随当前F，S入场仍在RETAIL外。实际零售退回/失败/纠正/质控/废物处理行程，r_j_m_i_h=indicator(frozen_event_pool_i=h)，在有记录的原发零售事件池承担一次完整责任；后续S/T/O重分类不得抹除已发生的活动。迟到修正以实际日期替换原事件池版本，不造新行程。资产模式先入确切实例V_A再乘一次寿命f，不入这些当前零售总量。已归属托运的活动以实际provider_consignment_activity_j_m_c作为该c的原源分子，只跳过a，仍采用一次b及适用r；跳过a后不得仍保留整行程A_j_m；按确切原最终责任/池/版本已归属的活动只跳过已有证据层次。T_K=sum_j A_j_L_h；V_K=sum_j A_j_E_h；V_H=sum_j A_j_I_h。确证完全匹配的完整行程供应方可包含各模式一次，此时单模式测量只作QA，不再相加。空驶/静止是否包含未知为不完整，绝非零。 | trip_ID; consignment_ID; mode_m; trip_purpose; mass_binding_evidence; payload_kg_j_c_i_segment; distance_km_j_segment; payload_tkm_j_c_i; payload_tkm_j_c; all_payload_tkm_j; all_payload_tkm_j_c; empty_vehicle_km_j; reserved_capacity_j_c_i; empty_km_j_c_i; reserved_capacity_empty_km_j_c; all_reserved_capacity_empty_km_j; all_reserved_capacity_empty_km_j_c; powered_stationary_vehicle_h_j; idle_h_j_c_i; reserved_capacity_idle_h_j_c; all_reserved_capacity_idle_h_j; all_reserved_capacity_idle_h_j_c; binding_capacity_unit; reservation_evidence; original_ID; original_receiving_pool_i; f_i; frozen_event_pool_i; event_ID; event_date; event_pool_version; source_ID; owner_pool_version; attribution_level; provider_D; provider_unit; provider_vector; provider_stages; asset_ID; Q; cp_freight; provider_consignment_activity_j_m_c | T_K; V_K; V_H; 独立I_F及冻结实际事件责任；资产V_A |  |
| waste_calc | boxed_wax_waste; wax_sample_waste; cardboard_waste | 每个同状态carrier_ID保留全部发出/实物退回尝试及完整原件/原源份额图。处理数量M_c=treatment_input_wet_kg_c为匹配供应方处理前接收的实际同状态湿净质量，由经校准称量receiver_intake_gross_kg_c-receiver_outside_tare_kg_c取得，关联接收时间、载体/尝试/状态及供应方。它既不是处理后残重，也不是全部发出kg。外容器皮重只排实际外部收集容器，绝不排原纸盒或内含蜂蜡。U仅含该匹配完整处理供应方随后证实实际完整处理的唯一接收载体份额；仅收货、拒收、退回、部分处理及仍暂存份额不合格。全部真实移动、搬运及部分处理仍按互斥实际扩展保留。同一匹配载体c内优先直接细分：q_c_i=direct_carrier_wet_kg_c_i+shared_carrier_wet_kg_c*shared_source_portion_wet_kg_c_i/all_shared_source_portion_wet_kg_c。direct_carrier_wet_kg_c_i为独立实测互斥原源整载体湿质量；shared_carrier_wet_kg_c=M_c-sum_i direct_carrier_wet_kg_c_i为独立对账的剩余整载体。all_shared_source_portion_wet_kg_c=sum_i shared_source_portion_wet_kg_c_i，覆盖当前同状态全部实际原源份额，混合前实测并与共享载体对账。未知部分或未核实当前图为不完整，不得仅按已知部分重归一。纯直接模式须有shared_carrier_wet_kg_c=0证据，不计算共享比率。共享载体为正时须有已知正值完整分母及匹配当前湿状态份额。共享比率只用一次，不再分配直接份额。状态改变/分离的退回须有新实测当前图及匹配原子卡。q_c_h=sum_i q_c_i*event_owner_c_i_h，其中event_owner_c_i_h=indicator(frozen_waste_event_pool_i=h)，为记录的原发零售判废/取样/废物事件池一次完整责任，不受随后S/F/T/O背景修订影响；保留原源/事件/责任/池/版本。确切已最终归属目标的数量只跳过有证据原源/责任层，不跳过仍缺层。D_box/D_sample/D_card=sum_U q_c_h，仅用匹配处理前接收湿质量一次。状态修订不造移动。P_w=opening_waste_kg+generation_waste_kg+physical_waste_return_kg-gross_waste_dispatch_kg-sample_exit_kg-confirmed_missing_waste_kg+independent_waste_state_delta_kg；R_w=observed_close_waste_kg-P_w，正为盈余、负为短缺，汇总期末独立实测。实际商品或隔离判废只提供一次generation_waste_kg；condemnation_count不是kg。保留试样不同时作sample_exit。废物发出不是再次商品/隔离判废。不从残差推断状态变化或环境通量。 | carrier_ID; attempt_ID; original_ID; source_portion_map; owner_pool_version; gross_kg; outside_tare_kg; dispatch_kg; returned_kg; recipient_ID; treatment_status; provider_stages; treatment_input_wet_kg_c; receiver_intake_gross_kg_c; receiver_outside_tare_kg_c; receiver_intake_time; receiver_state_ID; receiver_provider_ID; direct_carrier_wet_kg_c_i; shared_carrier_wet_kg_c; shared_source_portion_wet_kg_c_i; all_shared_source_portion_wet_kg_c; event_owner_c_i_h; frozen_waste_event_pool_i; source_ID; event_ID; event_pool_version; attribution_level; opening_waste_kg; generation_waste_kg; physical_waste_return_kg; gross_waste_dispatch_kg; sample_exit_kg; confirmed_missing_waste_kg; independent_waste_state_delta_kg; observed_close_waste_kg; endpoint_weights; Q; cp_residual | 由匹配处理前接收湿kg得D_box; D_sample; D_card；P_w; R_w；暂存/未完整份额 |  |
| completion_calc | all inventory rows | 对每个确切交换身份e/属性/单位保留原始核心分子n_core_e，含ac和关联failed_original展开W_F，以及互斥支持/数字/运输/处理原始模块分子n_ext_e。外部记录若为原分母D上的归一化z_e，则在同一原池/版本按n_ext_e=z_e*D还原，再仅实施仍缺归属层。完整RETAIL_e=(n_core_e+sum互斥n_ext_e)/Q。供应方向量只展开一次，不把选定交换及展开组分作为两份清单相加。比对实际source_ID、event_ID、asset_ID、时间、阶段和内含组分，不只看供应方标签。已最终归属h的原始记录只跳过该确切责任乘法。未决T/O/暂存/未知模块及带符号残差须披露为不完整。成功商品保留独立GOODS_e=RETAIL_e+(W_S_e+I_S_e)/Q，仅在明确请求且有证据时采用，绝非RETAIL完整的前提。 | exchange_identity; property; unit; n_core_e; n_ext_e; z_e; D; Q; source_ID; event_ID; asset_ID; stage; included_constituents; attribution_level; owner_pool_version; W_S_e; I_S_e; cp_retail; cp_support; cp_digital; cp_freight; cp_residual | 完整RETAIL向量或明确局部状态；可选独立GOODS |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_quality | all inventory rows | 只有直接公开Tiangong响应及完整性收据按实际对象确认UUID、观察状态、确切双语baseName、类型、限定信息、属性/单位链及环境区室后，才可绑定每个实际行。历史观察仍为历史。数量/质量单位支持不绑定商品、合同服务或废物。ac只绑定使用点交流电，不绑定电压、地域、供应方或技术。未知身份逐行保持未解决，不支持最终完整数据集。 | 原响应及确切哈希；实际对象/介质/属性比对与双语名 |
| quantity_quality | all inventory rows | 要求完整经校准原量及协议专属单位/分母。未知不是零。不得以目录价格、标称1kg、目录密度/组成/熔点范围或通用每件因子代实际数量/供应方原源。保留直接细分、全部受益对象覆盖及单次最终归一。报告不确定性、检出/分辨及缺失区间，不造数值容差或归零钳制。 | 分型原记录；校准/时钟/中断证据；完整原源/责任对账及替换历史 |
| method_quality | all inventory rows | 数据生产者负责范围门、实际柜台交易、记录等级/规格/批/BOM、W/I阶段分开、全部供应方纳入及S/F/T/O责任。保留原方法版本及批/样品证据。例行零售质控资源/出行和F/样品去向仍属零售；方法研究仅在事先有目的记录及实际共享原源分配时另列，不得为减负担重贴标签。本PCR或供应方广告不推断纯度、食品级适用性、安全使用、标准符合或科学批准。 | 签署前景责任声明、原源阶段图、实验室订单及完整样品链 |
| completeness_quality | all inventory rows | 每项条件实际交换须以全期记录证明发生或不存在。未知边界、蜂蜡外部组分、供应方覆盖、遗失库存、带符号残差、身份或所需状态专属扩展均须列为不完整。局部代数/解析器检查不确立现场、供应方、科学或发布批准。所有修订义务须在完整复用前进入支持规则/协议/卡及同步中英文投影。 | 发生/缺席登记、未绑定行清单、明确跳过边界、全历史差额及双语业务字段审计 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | all inventory rows | 按实际记录检查scope_gate、route_gate、plant_gate及wax_state。分类映射不是适用性或科学批准；0296含精制/着色昆虫蜡，本方法主动只准入更窄未精制未加色子集。须有实际供应方路线及柜台SKU证据，不以网页购物篮代柜台交易。 | un-cpc62219 |
| validate_reference | retail_service; failed_original | 确认来自最终有效不同原件的一个共同Q、另存唯一实际移动事件、独热原源历史和实际当前状态件数/kg台账。Q=0不可归一。迟退、基准修正及去向改变须替换原版本，不转嫁另一池或扣两次。 |  |
| validate_inventory | all inventory rows | 检查每行过程/方向/产品-废物-基本流类型、实际状态、属性/单位、数量及协议成员关系。真实完整混合物/包在有确切边界证据时可整体保留。实际不同型号、状态、化学物或外部化学组分须先有原子扩展才能完整。不得用任意主体材料身份或VOC合并选择器。 |  |
| validate_balance | all inventory rows | 对账原始父原源、直接/共享分配、全部寿命历史、服务与保管分开、实物暂存废物、实际完整处理唯一U及原源责任图。R_count/R_kg/R_w均为观察减预测，正为盈余、负为短缺。报告残差及不确定性，绝不捏造处理、默认零缺席、排放、信用或库存修正。 |  |
| validate_completion | all inventory rows | 供应方/阶段/身份核查后执行一次completion_calc；全部最终卡基准均为reference_flow。保留所有原始单位及互斥向量。仍未绑定或科学未决的数据集为局部/不完整，不能称完整零售服务或可发布。保留实际已做检查、跳过范围及待办现场/供应方/科学决策。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专门店柜台RETAIL服务数据集；支持边界/证据完整前为局部 |
| downstream_use | 方法/身份/现场/供应方完成后的secondary_dataset; background_dataset |
| allowed_use | 仅固定原装纸盒未精制蜂蜡等级/规格、实际专门店柜台路线及证据限定时段 |
| excluded_use | 其他蜡/等级/加工品/渠道、标称质量因子、以局部模块称全业务、化学/食品/安全批准、静默零排放假设 |
| required_metadata | 十二项限定信息；实际Q/截止日及修订原件ID；原始供应方D/单位/原源/阶段/池/版本；S/F/T/O及实际实物载体历史 |
| required_quality_disclosure | 实际已做/跳过检查、校准/不确定性、身份及科学/现场/供应方缺口、外部组分范围、带符号残差、暂存/遗失库存和全历史替换差额 |
| update_trigger | 等级/批/蜂种/包装/路线或装置变化、退回/验收修订、供应方边界/身份变化、发现外部转移或新资产寿命证据 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62219 | official_guidance | UNSD CPC Version 3.0, subclass 62219 explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62219 ; 访问日期2026-11-01 | 含0296的分类范围；窄子集由本PCR选择，不构成映射接受或方法批准 |
| bax-wax | handbook | Bax Bees, Beeswax Block (food grade, dark, light, heather), 供应方商业规格正文; https://baxbees.co.uk/shop/beeswax-products/beeswax-block/ ; 访问日期2026-11-01 | 仅候选等级/1000g规格/原盒及所述未精制状态；小块历史重量冲突及实际批/BOM/路线须实证；不是LCI、纯度或用途背书 |
| bax-shop | handbook | Bax Bees, The Honey Shop, 第一方门店说明; https://baxbees.co.uk/the-honey-shop/ ; 访问日期2026-11-01 | 实体蜂产品专门店存在及经营范围；不是所选SKU实际可得、成交、设备或数量证据 |
| bax-products | handbook | Bax Bees, Beeswax Products, 第一方产品范围说明; https://baxbees.co.uk/product-category/beeswax-products/ ; 访问日期2026-11-01 | 供应方明确描述将收集蜡熔化；广告unprocessed不排除上游熔炼/成块；排除添加配方产品 |
| fao-wax | official_guidance | R. Krell, Value-added products from beekeeping, FAO Agricultural Services Bulletin 124 (1996), 第4章，第4.1–4.3及4.6–4.9节; https://www.fao.org/4/w0076e/w0076e12.htm ; 访问日期2026-11-01 | 天然混合物/蜂种区别、实际熔炼、储存隔离及化学身份谨慎原则；挥发成分意味着inert不证明外部转移为零。不采用历史数值范围/组成因子 |
