---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-tobacco-products
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门烟草店原厂未开封弗吉尼亚与白肋混合烟斗烟丝罐柜台零售

## 1. 范围与适用性

本较窄方法适用于原厂未开封金属罐装、加料弗吉尼亚/白肋混合制成烟斗烟丝，在实体专门烟草店有人值守柜台销售。每个数据集保留其实际同质厂家/配方/来源/批次/地区/装量配置g。参考对象是增量RETAIL服务，而非烟草制造或吸用。以下结构化规则固定准入门、数量、责任及每项具名支持的完成条件。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-tobacco-products |
| classification_refs | CPC 3.0 62228; narrower; 专门店烟草制品零售服务 |
| covered_products | 原厂未开封金属罐装、加料弗吉尼亚/白肋混合制成烟斗烟丝的专门烟草店柜台服务；品牌、型号、混配比例及装量为g参数 |
| excluded_products | 卷烟/雪茄/鼻烟、其他叶型混配或未加料路线；原叶；散装/分装/非金属商品；烟斗/卷纸/电子设备；批发/配送/吸用/餐饮 |
| representative_product | Gawith Hoggarth NORTH STAR50g罐、型号NS50GT仅为描述Virginia/Burley及加料的有限商业案例，不是量化配方、强制厂家/装量或实际现场库存 |
| production_route | 供应商收货；标签/密封检查；常温干燥货架；有人值守柜台；顾客自提；受控退回及残余物 |
| market_state | 完整原厂未开封罐；核实实际供应商储存说明及闭合状态；不默认干物质、含水率、气密或恒定质量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 专门烟草店柜台未开封 弗吉尼亚与白肋混合烟斗烟丝 原罐零售 |
| 数量要求 | 一项最终有效原罐零售服务 |
| 性能要求 | 实际准入g原批次/包装匹配、闭合有效、供应商储存及柜台验收条件有记录；不宣称健康、安全或法规批准 |
| 使用寿命或周期 | 预先固定服务池至截止时间，后续修订原记录 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 专门烟草店柜台一罐未开封 弗吉尼亚与白肋混合烟斗烟丝 原罐零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际厂家/SKU型号与地区; 批次及Virginia-Burley加料配方; 原始实测湿内容量及完整罐物料清单; 原始闭合及供应商储存说明; 实体专门烟草店柜台渠道; 收货与最终验收门; 服务池与截止时间; 实物总事件及当前S/F/T/O; 实测包装状态及载体去向; 支持源覆盖及供应商分母; 供应商版本与未绑定身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_tin | 物品数量 | Item(s) | 原罐数量、独立实测原始湿内容物kg和实际完整载体kg各自独立。实际标签标称装量仅作描述，不能确定服务/载体换算；吸用量不属于服务分母。 |
| normalization | all inventory rows |  |  | 所有最终量均为每参考流、reference_flow，仅最终除Q一次，原始台账不预除。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售收货门实际均质未开封加料弗吉尼亚/白肋混合烟斗烟丝金属原罐 |
| starting_condition_role | 保管起点；失败制造/入场量仍明确纳入 |
| product_classification_scope | CPC 3.0 62228 narrower; 第250组烟草制品 |
| recursive_input_rule | 服务不递归为商品生产；failed_tin为实际外部产品输入，不是排除的保管卫星流 |
| upstream_dataset_requirement | 仅正F时核实供应商发运门完整原烟草及包装W_F/N_F制造量；原F运输I_F独立；成功S仅归另名GOODS |
| disclosure | 具有固定完成方法的具名核心及支持清单；披露所有未验证身份、数量、源包及科学审核状态 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | 要求实体专门烟草店有人值守柜台购买、顾客现场领取原厂未开封金属罐装、加料弗吉尼亚/白肋混合制成烟斗烟丝。核验实际物种/叶型身份、调制/切制/混配/加料生产路线、完整实际配方和添加剂声明、地区批次标签、湿净内容量、罐身/封盖/内衬/封口/标签/胶与二级包装BOM。品牌、厂家、型号、混配比例、加料配方和标称装量为实际g参数，不继承NORTH STAR默认值。厂家描述仅定性，批发登录不能证明实体零售或实际批次/BOM/LCI；须有实际门店品类与交易证据。排除其他烟草产品/叶型路线、未加料烟草、原叶、非金属/散装/分装商品、卷纸、烟斗/电子设备、零售切制/混配、吸用/点燃/品吸及餐饮。独立破坏性常规质检按qa_support发运未开封原件，仅一次转F且实际sampled_exit_kg退出库存一次；实验室开封/样品/载体去向只在实际完整任务向量内，不再计intact_tin_waste。方法研究须预先独立声明。 | un-cpc-62228; gh-north-star |
| class_scope | all inventory rows | 可复用类别为原厂未开封金属罐装、加料弗吉尼亚/白肋混合制成烟斗烟丝的常温实体专门柜台零售，须记录实际配方、烟草/加料来源、水分及制造路线；不宣称整个烟草叶类或吸烟服务覆盖，不设品牌/50g门槛。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62228; gh-north-star |
| route | all inventory rows | 仅准入实际供应商说明、闭合状态、温度及相对湿度记录支持全观察期的原闭合罐常温干燥货架储存。密封不能证明水分恒定或挥发物为零。须证明直接/共享/房东/租赁/临时/备用服务空间在营业/闭店/闲置/维护期间不存在服务本路线的供暖/制冷（含外购热）、固定燃烧、加湿/除湿及制冷剂设备。已准入照明、零售信息技术/安防运行均计量。使用数字收据及源记录，无零售另加袋/标签/打印或独立开箱工具；仅徒手开启实际瓦楞外纸箱和人工搬运。每项缺席须有全期证据，未知为不完整，实际出现排除路线则为不适用，不能记零消耗。不得现场开罐、提供品吸或补湿。顾客在外保留开封/损坏物是状态记录，不能自动成为已验收服务或废物；保留实际接收方/状态/背景责任。仍具有有效S验收的开封退回是独立用途的消费者回收，不属本路线。撤销验收的开封/损坏退回仍保留实际隔离/状态历史，不得套未开封载体身份；须先有实际变化状态卡、固定方法和双语投影方可宣称完整。拒收不能删除实际搬运/逆向资源。 | gh-north-star |
| responsibility | failed_tin; service_out | RETAIL为收货门至最终柜台服务的增量系统，包括失败原件制造及其独立入场运输、实际逆向移动、废物及全部支持模块。每个original_ID当前仅有一种责任：S为最终有效服务，F为终结零售失败或日常质检牺牲，T为有证据的持续责任转移，O为开放待定。W_i是供应商发运门完整原湿烟草配方及经核实完整原包装制造量；I_i是独立发运至收货运输。均质F原件通过failed_tin一次展开sum(W_i for F)，不得再加W_F。S制造和入场运输排除在RETAIL外，仅可在另名GOODS系统中加一次。T/O保留具名原始责任方及开放义务。即使无实物退回，撤销验收也替换原S状态；纯财务退款不撤销验收。责任转移不是实物交换。 | ghg-product |
| custody_fate | failed_tin; service_out | 外部保留但无最终合格验收的原件不是服务，也不是零售商废物。须记录具名接收方、实际状态、保管及持续W_i/I_i责任；供应商退回须有实际接收回执及持续责任方。真实移动与S/F/T/O变化独立保留；内部转移ID在汇总抵销。不得删除未验收外部保留或把其背景分配为虚构零售处理。 | ghg-product |
| tobacco_state | failed_tin; service_out; intact_tin_waste | 要求供应商原始灌装记录：在实际湿配方灌装后立即、闭合件/标签添加前，经校准配对称空罐身皮重及装料罐身重量，original_wet_fill_kg=fill_loaded_kg-fill_tare_kg。保留filling_time、源/批次、实际配方、称量仪器及校准、原始参考分母；不能套0.050 kg或烘干换算。供应商闭合件/内衬/封口/标签/胶粘剂和二级包装须有实际完整物料清单/源证据，不能假定纯马口铁或默认皮重。不得把加料质量设零。供应商灌装记录或源完整性不可得时，身份/数量/背景保持未验证，不能另选分母。不在现场为销售破坏性开罐；独立质检样品任务按scope/qa_support执行。完整在库原件和待运未开封载体部分，在记录时间对每个同一retained_portion_ID分别校准测initial_retained_kg及final_retained_kg；stock_state_change_kg为全部互斥且无事件的相同保留部分sum(final_retained_kg-initial_retained_kg)，不从样品放大到库存。对已识别待运子集，independently_measured_state_change_kg仅一次等于同子集stock_state_change_kg，不是额外调整。期末汇总须另行独立实测，不能由平衡计算。湿质量变化绝不证明水/挥发性组分、外环境排放、干烟草损失或制造数量。有符号未解释差异保持调查/不完整。经证明的原始参考基线错误须用original_reference_correction_ID一起替换原部分、源向量/分母、全部责任及所有受影响历史池/版本，不能虚构实物退回/处置调整。 要求供应商实际批次签署组分声明，列植物种/品种、加料组分及原始湿源质量和完整配方物料清单，与真实灌装记录核对；Virginia/Burley商品类型不能证明植物种，也不能把加料设零。仅有精确配方/完整原包装范围证据才可保留完整商品源向量；组分质量本身不能拆分环境向量。  用supplier_moisture_state_ID记录供应商实际批次水分状态证据，关联原湿配方/灌装来源及状态/时刻。如有供应商水分数值声明，按moisture_report_ID/moisture_method_ID保留原报告值、单位、湿/干基分母、取样批次/时间、实际测定方法/版本、校准及基质验证证据；未验证报告仍未验证，不从Virginia/Burley名称、加料配方、密封状态或保留湿质量变化推断水分比例。本方法只用实际灌装/收货湿态原件数量及完整整原件源向量：水分声明仅作状态/来源核查，不作干质量换算，也不允许另选参考分母。必需实际来源/水分状态证据缺失则阻断该g，不授权默认水分比例、泛化干燥测定或重建蒸发排放。 | gh-north-star |
| modules | all inventory rows | RETAIL包括核心及下列具名支持卡，必须纳入建筑壳体及固定装置、货架/柜台、照明及信息技术/安防/支付/管理资本和运行、网络/后台服务、日常质检、实际F入场运输、逆向及支持运输、修理和终端资产。以实际原子源向量及下列固定驱动量执行capital_method、support_method、transport_method及complete_method；缺席模块须有全期签署证据。每张支持卡固定一个实际可计量产品或服务及其原始活动。在该身份下按实际型号/实例/供应商分别记录，绝不能把异质型号向量当作一个物品相加。身份、数量或包证据未知须明确保留。缺失源或供应商边界不得用金额、零或泛化扩展声明替代。 已要求的日常现场秤及物理环境温湿度记录仪明确归balance_support/ambient_logger_support，执行capital_method/instrument_activity及精确运行/校准/实验室排除；不新增实际采样、烟草开封或路线范围。 | ghg-product |
| waste_gate | intact_tin_waste; carton_waste | intact_tin_waste为实际报废未开封原罐，含实际全部烟草内容物及完整罐身/闭合件/内衬/封口/标签/胶粘剂和观察状态，并由匹配接收方认可。它不是纯烟草或纯马口铁，不存在标称0.050 kg载体质量。直接发运净kg D、独立称重接收kg R和最终完全处理同状态唯一原入量kg U为不同门。拒收/部分处理保留全部真实搬运/运输/处理资源；状态变化须先有实测匹配卡方可完整。整载体处理一次包含烟草/加料及罐组分，不再另排所含物质或给回收抵扣。carton_waste为观察含水状态的干燥储存原瓦楞外纸箱，不含罐、捆带或膜；实际新增组分须有匹配卡及真实阶段/源守恒。 | gh-north-star |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原罐柜台服务 | required | scope及route | 服务及失败制造 | Q |
| cleaning | 合同地面清洁 | required | 实际合同完整服务包 | 支持清洁 | Q |
| waste | 残余载体交接 | conditional | 实际载体存在；不存在须签署缺席证据；未知不完整 | 整载体处理 | Q |
| support | 必需外部支持完成 | required | 固定模块完成；不得隐性排除 | 逐源原子扩展 | Q |

### 过程：原罐柜台服务 (`retail`)

#### 输入

##### 产品流

###### 入场电表交流电 (`electricity_in`)

收货、密封/日期检查、干燥储存、柜台及纳入的信息技术/安防支持的实测电力，不用名义设备功率。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_h/Q MJ
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：

###### 供应商发运门原厂未开封 弗吉尼亚与白肋混合烟斗烟丝 整罐，零售失败责任 (`failed_tin`)

每个F原件具有一次完整原烟草配方及原罐制造背景；实际灌装量和供应商物料清单/向量独立于实际标签标称装量。入场运输独立。这不是服务、废物kg或纯烟叶原料。

- 选定流：供应商发运门原厂未开封 弗吉尼亚与白肋混合烟斗烟丝 整罐，零售失败责任
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：gh-north-star

#### 输出

##### 产品流

###### 专门烟草店柜台一罐未开封 弗吉尼亚与白肋混合烟斗烟丝 原罐零售服务 (`service_out`)

最终有效合格原罐柜台服务；不宣称烟草生产、吸用量、使用周期或干物质。

- 选定流：专门烟草店柜台一罐未开封 弗吉尼亚与白肋混合烟斗烟丝 原罐零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：un-cpc-62228

### 过程：合同地面清洁 (`cleaning`)

#### 输入

##### 产品流

###### 合同预留干燥货架零售地面清洁服务 (`cleaning_in`)

一个原始清洁合同任务实际实测的预留地面面积。clean_method固定正原始预订分母及每个实际执行/失败/中止/取消/未用阶段资源；实际作业/完成面积仅为独立结果核对，不能作为服务分母。该有界服务名称不证明实际供应商或已完成清洁存在。

- 选定流：合同预留干燥货架零售地面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：R_clean_h_m2/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clean`
- 来源：ghg-product

### 过程：残余载体交接 (`waste`)

#### 输出

##### 废物流

###### 报废未开封加料弗吉尼亚与白肋混合烟斗烟丝金属罐，完整原始载体 (`intact_tin_waste`)

发运门实际未开封完整烟草罐废物，与外纸箱分离；接收确认须覆盖整个配方与包装状态及实测数量。

- 选定流：报废未开封加料弗吉尼亚与白肋混合烟斗烟丝金属罐，完整原始载体
- 流属性/单位：质量 / kg
- 数量规则：sum(D_tin_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：gh-north-star

###### 废弃干燥瓦楞纸板原运输纸箱 (`carton_waste`)

按实测含水状态称量的瓦楞纸板；实际金属捆带、缠绕膜或其他组分须各有卡片，不属于本身份。

- 选定流：废弃干燥瓦楞纸板原运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：sum(D_carton_target)/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

### 过程：必需外部支持完成 (`support`)

#### 输入

##### 产品流

###### 完整零售建筑壳体及固定装置生命周期服务 (`building_support`)

一个声明asset_ID/型号/物料清单的实际完整零售建筑壳体及固定装置生命周期服务，以m2计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售建筑壳体及固定装置生命周期服务
- 流属性/单位：面积 / m2
- 数量规则：D_a*f_a_h/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整干货零售货架生命周期服务 (`shelf_support`)

一个声明asset_ID/型号/物料清单的实际完整干货零售货架生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整干货零售货架生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整有人值守销售柜台生命周期服务 (`counter_support`)

一个声明asset_ID/型号/物料清单的实际完整有人值守销售柜台生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整有人值守销售柜台生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售电照明灯具生命周期服务 (`lighting_support`)

一个声明asset_ID/型号/物料清单的实际完整零售电照明灯具生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售电照明灯具生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售收银终端生命周期服务 (`checkout_support`)

一个声明asset_ID/型号/物料清单的实际完整零售收银终端生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售收银终端生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售安防相机生命周期服务 (`camera_support`)

一个声明asset_ID/型号/物料清单的实际完整零售安防相机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售安防相机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整零售管理计算机生命周期服务 (`admin_device_support`)

一个声明asset_ID/型号/物料清单的实际完整零售管理计算机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售管理计算机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整日常零售称量秤生命周期服务 (`balance_support`)

一台用于已规定日常门店收货、保留库存、发运及毛重/皮重/净重测量的实际完整秤；须有真实asset_ID/型号/物料清单/原始D_a件数及供应商原始D_provider_a。实际集成秤盘/称重传感器/显示器/电源与原配置、安装、校准、维修/更换、资产运输及终端处理按capital_method纳入，不能虚构已存在供应商。instrument_activity以同一物理设备小时台账覆盖每个真实受益方及区间。按精确源/资产/阶段排除electricity_in中相同门店有线/充电电力和qa_support独立实验室设备。独立增量LCA研究仪器须有事先记录的不同用途/边界；本处要求的日常秤不能后期改名以删除负荷。

- 选定流：完整日常零售称量秤生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 完整日常零售温湿度记录仪生命周期服务 (`ambient_logger_support`)

一台实际完整物理温湿度记录仪，按真实集成传感器/探头、外壳、安装件、电源及实际电池配置/物料清单；须有真实asset_ID/型号/原始D_a及供应商原始D_provider_a。按capital_method纳入真实制造/安装、校准、维护/换电池、运输及终端处理，不假定供应商或重复组分卡。instrument_activity对同时服务区域并集仅计一次物理设备小时，不能温度/湿度通道各计一整机小时。排除相同精确门店有线/充电电力及独立实验室资产，全部其他真实生命周期源仍纳入。实际配置/数量/向量覆盖未知为不完整。

- 选定流：完整日常零售温湿度记录仪生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product

###### 零售互联网端点连接服务 (`network_support`)

按固定活动单位计的实际零售互联网端点连接服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售互联网端点连接服务
- 流属性/单位：时间 / h
- 数量规则：network_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售支付授权处理服务 (`payment_support`)

按固定活动单位计的实际零售支付授权处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售支付授权处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：payment_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售后台管理处理服务 (`admin_support`)

按固定活动单位计的实际零售后台管理处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售后台管理处理服务
- 流属性/单位：时间 / h
- 数量规则：admin_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像帧处理服务 (`capture_support`)

按固定活动单位计的实际零售安防图像帧处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一帧由frame_ID识别的实际不同已处理图像，绝不是拍摄任务、片段或秒；原始capture_n与capture_provider_D均以同一Item(s)单位统计帧数。

- 选定流：零售安防图像帧处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：capture_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 零售安防图像存储服务 (`storage_support`)

按固定活动单位计的实际零售安防图像存储服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售安防图像存储服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：storage_GBh_h/Q GB*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 独立日常零售斗烟实验室检验服务 (`qa_support`)

按固定活动单位计的实际独立日常零售斗烟实验室检验服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一项以原整罐提交且由qa_job_ID唯一识别的检验合同任务，包括无有效结果或执行中止的任务。重复尝试属于同一任务及其实际阶段向量，不得另套成功检验因子；support_activity固定全部资源归属。

- 选定流：独立日常零售斗烟实验室检验服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：qa_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product

###### 实际载货公路货物运输服务 (`loaded_transport`)

按固定活动单位计的实际载货公路货物运输服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：实际载货公路货物运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：loaded_tkm_h/Q t*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆空驶调位服务 (`empty_transport`)

按固定活动单位计的实际公路货运车辆空驶调位服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆空驶调位服务
- 流属性/单位：车辆行驶距离 / vehicle*km
- 数量规则：empty_vkm_h/Q vehicle*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

###### 公路货运车辆有动力静止闲置服务 (`idle_transport`)

按固定活动单位计的实际公路货运车辆有动力静止闲置服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆有动力静止闲置服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：idle_vh_h/Q vehicle*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | 预先声明pool_ID、相同SKU/路线/场址配置及截止时间。纳入营业、闭店、闲置、拒收、隔离、失败及零销售批次。Q=count(最终合格交付有效的不同original_ID)；重复再销售不增加同一原件有效数量。Q=0保持不可归一化。迟到验收变化替换原池/版本的分子、分母和去向，不能再计入另一池。不提供共产品抵扣或价格分配。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 优先实测细分：q_h=q_direct_h+q_shared*a_h。电力先拆互不重叠的实际照明/设施固定源及信息技术/柜台运行/闲置源，前者按服务面积×时间，后者按所有受益方预留设备秒分配，包含失败和未用预留。每个照明/固定源d_h=served_m2_h*served_h_h；每个信息技术/柜台源d_h=reserved_device_seconds_h；a_h=d_h/all_driver，all_driver=sum_all(d_h)>0且已知。保持源单位独立并使完整子池与总表核对。只有总表包括子表时才扣子表。清洁仅按clean_method执行：实测原始正合同预留地面面积原始D、冻结且完整互斥的同任务预留图及真实原阶段向量；实际作业/完成m2仅为结果核对，不能作为驱动量/分母。不得围绕未知受益方重新归一化已知比例。 | ghg-product |
| capital_method | all inventory rows | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 building_support排除由各具名卡承担且逐一识别的货架/柜台/照明/收银/相机/管理/CPE/NVR对象，用source_ID/阶段/物料清单核对，不容固定装置范围模糊重叠。建筑终端源是处理前接收门实测的实际明确拆除材料载体，不是完整建筑交付；设备终端源为实际整机或有证据互斥拆除组分。各源独立保留完整原对象参考D及实际终端载体量，仅恢复源单位向量并分配寿命一次。已在完整生命周期向量中的资产维护水/废水/电力/运输不能再作为当前独立公用工程加计。 balance_support及ambient_logger_support另按instrument_activity固定物理设备h台账；原始D仍为完整实际设备件数。建筑/收银/管理/独立实验室/清洁包排除相同独立具名实际仪器对象及精确校准/维护/终端源阶段；仅实际唯一包内源证明可将该源移动一次，不能遗漏或重复。 | ghg-product |
| support_method | all inventory rows | 实际共享支付/管理事件按实测各行处理秒/全部行处理秒分配，失败保留在源内。网络唯一连接区间按全部受益方预留端点连接秒分配实际源小时。独立安防采集使用实际供应商单位活动n及每原始向量B/D，并冻结包含空预留区的互斥视场m2×时间图。后续存储按全部保留数据包实测字节×时间分配并保留原采集图，绝不因后续存储重新分配采集制造。使用字节和秒，明确十进制GB=10^9字节或GiB=2^30字节。日常质检资源按实测直接源量或同事件实测处理时间分配；科学方法开发研究须预先独立。供应商阶段不兼容或缺少实际n/D/图时为不完整，不由建模者另选驱动量。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_tin; service_out | 实测源台账 |original_ID; event_ID; SKU; region; lot; formula; net_fill; container_BOM; original_count; responsibility; final_valid; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; state; pool_ID; version; N_F_status; zero_failure_evidence_ID; original_wet_fill_kg; fill_tare_kg; fill_loaded_kg; filling_time; supplier_fill_meter_ID; actual_wet_formulation; container_body; container_closure; container_liner; container_seal; container_label; container_adhesive; original_package_BOM; original_source_D; original_source_unit; original_source_B_x; original_W_i; original_I_i; original_owner; actual_storage_instruction; temperature_C; relative_humidity_pct; closure_observation; physical_event_class; event_count; original_reference_mass_kg; retained_portion_ID; initial_retained_kg; final_retained_kg; independent_aggregate_close_kg; stock_state_change_kg; original_reference_correction_ID; actual_receipt_kg; W_i; I_i; core_raw_x; z_m_x; D_m; external_raw_m_x; source_value_mode; vector_identity; vector_property; vector_unit; original_vector_ID; overlap_source_stage_ID; botanical_species; cultivar; casing_components; casing_mass_kg; original_formulation_mass_kg; actual_formulation_source_BOM; supplier_lot_declaration_ID; endpoint_start_time; endpoint_end_time; initial_gross_kg; initial_tare_kg; final_gross_kg; final_tare_kg; initial_weighing_record_ID; final_weighing_record_ID; event_free_proof_ID; balance_asset_ID; weighing_calibration_ID; endpoint_clock_ID; endpoint_clock_calibration_ID; logger_asset_ID; zone_ID; channel_ID; measurement_time; sample_interval_s; gap_start_time; gap_end_time; logger_clock_offset_s; logger_clock_calibration_ID; logger_calibration_ID; storage_condition_source_ID; storage_instruction_version; acceptance_condition_ID; observed_condition_comparison; supplier_moisture_state_ID; moisture_report_ID; moisture_reported_value; moisture_reported_unit; moisture_basis; moisture_sample_lot; moisture_sample_time; moisture_method_ID; moisture_method_version; moisture_calibration_ID; moisture_matrix_validation_ID | 在收货/柜台/供应商/内部交接门追踪每个原件及每个真实移动；核对标签、批次、密封、日期及实际接收方，分别保留实物总次数和验收状态。校准的原始净灌装/整载体测量及供应商物料清单/向量证据独立；标签标称装量不是实测内容物或载体质量。隔离仍为库存；日常破坏性质检原件仅一次转F并实测样品去向。 在同一池/截止时间/版本，以完整原件ID/当前责任台账记录正值、已证零或未知的N_F_status；用zero_failure_evidence_ID链接实际完整零失败证明。记录缺失或责任未解决绝不能证明为零。 要求供应商原始灌装记录：在实际湿配方灌装后立即、闭合件/标签添加前，经校准配对称空罐身皮重及装料罐身重量，original_wet_fill_kg=fill_loaded_kg-fill_tare_kg。保留filling_time、源/批次、实际配方、称量仪器及校准、原始参考分母；不能套0.050 kg或烘干换算。供应商闭合件/内衬/封口/标签/胶粘剂和二级包装须有实际完整物料清单/源证据，不能假定纯马口铁或默认皮重。不得把加料质量设零。供应商灌装记录或源完整性不可得时，身份/数量/背景保持未验证，不能另选分母。不在现场为销售破坏性开罐；独立质检样品任务按scope/qa_support执行。完整在库原件和待运未开封载体部分，在记录时间对每个同一retained_portion_ID分别校准测initial_retained_kg及final_retained_kg；stock_state_change_kg为全部互斥且无事件的相同保留部分sum(final_retained_kg-initial_retained_kg)，不从样品放大到库存。对已识别待运子集，independently_measured_state_change_kg仅一次等于同子集stock_state_change_kg，不是额外调整。期末汇总须另行独立实测，不能由平衡计算。湿质量变化绝不证明水/挥发性组分、外环境排放、干烟草损失或制造数量。有符号未解释差异保持调查/不完整。经证明的原始参考基线错误须用original_reference_correction_ID一起替换原部分、源向量/分母、全部责任及所有受影响历史池/版本，不能虚构实物退回/处置调整。 各实际收货/退回/内部/顾客门须独立计唯一原件/事件对及实测收货整件kg；温度/相对湿度记录仪保留全池时间戳、时钟对齐、校准、缺口及与供应商说明比较。包装检查仅为实际闭合/批次证据，不是水分测定或默认排放率。 W_i=original_W_i及I_i=original_I_i为分单位原始源别名，不是额外实物输入或测量。 保留每个原向量值、身份/属性/单位、原始或已归一化模式及原始D_m；core_raw_x/external_raw_m_x为按complete_method对同一原记录计算的视图，不是第二次测量。源视图仅筛本协议过程，保留original_vector_ID/overlap_source_stage_ID。 要求供应商实际批次签署组分声明，列植物种/品种、加料组分及原始湿源质量和完整配方物料清单，与真实灌装记录核对；Virginia/Burley商品类型不能证明植物种，也不能把加料设零。仅有精确配方/完整原包装范围证据才可保留完整商品源向量；组分质量本身不能拆分环境向量。 保留部分端点证据须包含同一retained_portion_ID、实际endpoint_start_time/endpoint_end_time、initial_gross_kg/initial_tare_kg及final_gross_kg/final_tare_kg，并独立保留原称量ID、event_free_proof_ID、balance_asset_ID、称量及时钟校准链接。initial_retained_kg=initial_gross_kg-initial_tare_kg及final_retained_kg=final_gross_kg-final_tare_kg为tobacco_quantity使用的精确分单位端点别名，不是新的状态变化估计法。每端点观测实际非对象支撑物皮重；直接秤盘称量记录实际校准皮重读数，不能用名义容器皮重或虚构辅助容器。日常秤生命周期归balance_support，不新增开封或采样模式。真实对象变化/事件会打断无事件配对，仍作为独立移动保留。 全期环境观测须识别logger_asset_ID/zone_ID/channel_ID/measurement_time、实际temperature_C及relative_humidity_pct、事先记录且足以判定实际供应商储存说明的sample_interval_s、每个实际gap_start_time/gap_end_time、记录仪时钟偏移/校准及测量校准。实际完整区域/时间序列及缺口覆盖须与storage_condition_source_ID/storage_instruction_version/acceptance_condition_ID比较，保留observed_condition_comparison；未知区间保持不完整，不用家用温湿度默认值或假定合规。一台物理双通道记录仪按ambient_logger_support/instrument_activity纳入，不是两台设备或独立实验室资产。  用supplier_moisture_state_ID记录供应商实际批次水分状态证据，关联原湿配方/灌装来源及状态/时刻。如有供应商水分数值声明，按moisture_report_ID/moisture_method_ID保留原报告值、单位、湿/干基分母、取样批次/时间、实际测定方法/版本、校准及基质验证证据；未验证报告仍未验证，不从Virginia/Burley名称、加料配方、密封状态或保留湿质量变化推断水分比例。本方法只用实际灌装/收货湿态原件数量及完整整原件源向量：水分声明仅作状态/来源核查，不作干质量换算，也不允许另选参考分母。必需实际来源/水分状态证据缺失则阻断该g，不授权默认水分比例、泛化干燥测定或重建蒸发排放。 | Item(s); kg; 比例; 摄氏度; %RH; 时间戳; 端点时间戳; 时钟秒; 记录仪采样/频率/缺口秒; 实际环境摄氏度/%RH | 逐事件/清洁次数/区间及截止修订; 环境序列按事先记录sample_interval_s覆盖全部营业/闭店/闲置/维护区间，标记每个缺口 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_power | retail | electricity_in | 实测源台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version; meter_interval_ID; meter_reset_ID; meter_replacement_ID; initial_register; final_register; register_unit; interval_start; interval_end; logger_sample_ID; clock_offset_s; calibration_ID; d_h; core_raw_x; z_m_x; D_m; external_raw_m_x; source_value_mode; vector_identity; vector_property; vector_unit; original_vector_ID; overlap_source_stage_ID | 在各真实电路边界读取经校准初/终表数及原区间时间戳、电表ID、读数单位、复位/回绕/更换记录、总分表接线。按保留并签署的分段读数更正实际中间复位，仅合计互斥区间。另一互斥模式为记录各真实区间平均有功W和区间秒数及其时钟/校准/缺口，不在同一区间混用两种模式。覆盖营业/闭店/闲置/维护，按shared_method拆分直接/共享/运行/闲置/固定源。仅在总表确实包含子表时扣除子表。保留完整路线/设备缺席观察；仅发票不测这些量。 保留每个原向量值、身份/属性/单位、原始或已归一化模式及原始D_m；core_raw_x/external_raw_m_x为按complete_method对同一原记录计算的视图，不是第二次测量。源视图仅筛本协议过程，保留original_vector_ID/overlap_source_stage_ID。 | kWh; W; s; m2; h; ratio; MJ | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 实测源台账 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; surface_ID; reserved_polygon_vertices_m; excluded_void_polygons_m; geometry_instrument_ID; geometry_calibration_ID; reservation_time; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; q_clean_job_h; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; B_clean_assigned_h_x; D_clean_assigned_h_m2; assigned_reserved_h_m2; clean_source_scope; assigned_scope; assigned_layer_proof_ID; source_extent; clean_mode; cleaning_attempt_ID; executed_stage; stage_start; stage_end; job_status; worked_surface_m2; completed_surface_m2; provider_ID; original_vector_ID; vector_identity; vector_property; clean_vector_exchange_unit; overlap_source_stage_ID; scope; owner_ID; pool_ID; version; Q; C_clean_h_x; source_value_mode; z_m_x; D_m; core_raw_x; external_raw_m_x | 每次真实预订时识别original_contract_ID/clean_job_ID/pass_ID，用经校准测距仪以米测实际合同水平地面多边形、扣已识别孔洞/排除多边形，冻结正原始R_clean_job_m2及完整互斥全受益方直接/共享预留图，取得原面积/责任方/池/版本签署记录。按实际surface_ID表面调查，不用目录面积；直接加共享预留须核对至原任务面积。保留每个真实cleaning_attempt_ID、executed_stage、stage_start/end及状态，覆盖预订/运输/准备/作业/失败/中止/取消/未用预留，记录分单位原始实际资源及供应商原始分母，即使作业/完成面积为零也保留。实际worked_surface_m2/completed_surface_m2仅作为独立结果核对测量。读取签署真实配方/水/工具/洗涤/清洁来源废水废物/运输/资本/终端边界及原向量数据，不用价格或泛化成功任务因子。清洁归属前先按固定物理方法形成实际任务运输/处理/资产。记录JOB与精确FINAL_OWNER源范围、实际assigned_reserved_h_m2/D_clean_assigned_h_m2及B_clean_assigned_h_x、原源范围和跳层证明；已分配原始向量与全任务向量分离。用original_vector_ID/overlap_source_stage_ID核对门店电力及独立商品罐/纸箱废物，避免重复阶段或目标份额。保留原始或已归一化模式和D_m，供complete_method恢复。服务名称不能证明真实供应商/包覆盖。 | 预留/作业/完成面积m2（各自独立）; 几何m; 阶段时长h/s; 份额比例; 实际源活动/原始参考单位; 每个向量交换属性/单位 | 逐原预订、尝试、执行阶段、中止、取消及更正 | 原任务全历史及各池区间，包含零完成面积、闲置及失败阶段；迟到更正替换原版本 | 实际合同门店地面及原同任务全部受益方；精确供应商源边界 | 每参考流 | 几何及阶段仪器校准；原签署合同/预留图；全受益方面积核对；真实阶段/原始向量证据；已分配范围证明及源阶段去重 |
| cp_waste | waste | intact_tin_waste; carton_waste | 实测源台账 | treatment_source_mode; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; carton_opening; carton_received; carton_returned; carton_internal_in; carton_customer_handover; carton_supplier_return; carton_internal_out; carton_dispatch; carton_sample; carton_confirmed_missing; carton_state_change; carton_observed_close; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_tin_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; retained_portion_ID; initial_retained_kg; final_retained_kg; stock_state_change_kg; independent_aggregate_close_kg; core_raw_x; z_m_x; D_m; external_raw_m_x; source_value_mode; vector_identity; vector_property; vector_unit; original_vector_ID; overlap_source_stage_ID; stage_ID; U_origin_kg_j_c; U_origin_kg_c_g; U_origin_kg_g_h; all_U_origin_kg_j; all_U_origin_kg_c; all_U_origin_kg_g; stage_intake_kg_j_c; stage_intake_kg_c_g; stage_intake_kg_g_h; stage_residence_s_j_c; stage_residence_s_c_g; stage_residence_s_g_h; stage_kg_seconds_j_c; stage_kg_seconds_c_g; stage_kg_seconds_g_h; all_stage_kg_seconds_j; all_stage_kg_seconds_c; all_stage_kg_seconds_g; mode_consignment_driver_j_c; all_mode_consignment_driver_j; mode_carrier_driver_c_g; all_mode_carrier_driver_c; mode_owner_driver_g_h; all_mode_owner_driver_g; assigned_unit; assigned_scope; carrier_origin_portion_ID; receiver_intake_ID; original_owner_map_ID; endpoint_start_time; endpoint_end_time; initial_gross_kg; initial_tare_kg; final_gross_kg; final_tare_kg; initial_weighing_record_ID; final_weighing_record_ID; event_free_proof_ID; balance_asset_ID; weighing_calibration_ID; endpoint_clock_ID; endpoint_clock_calibration_ID | 逐运单校准称发运毛/皮重，独立记录处理前接收净入量及最终完整处理证据；分别保留全部真实发运/退回和同状态唯一U。独立称期初/期末、同一保留部分无事件状态变化、真实样品退出及接收方去向。不得由平衡倒推质量调整。 按tobacco_state复用同一保留部分端点记录，仅一次读取已识别待运子集，不作样品放大、由平衡倒推变化或重复测量。 保留每个原向量值、身份/属性/单位、原始或已归一化模式及原始D_m；core_raw_x/external_raw_m_x为按complete_method对同一原记录计算的视图，不是第二次测量。源视图仅筛本协议过程，保留original_vector_ID/overlap_source_stage_ID。 经校准独立处理前称重，识别每个receiver_intake_ID/carrier_origin_portion_ID、完整处理状态及冻结original_owner_map_ID。FULL在每个限制层独立识别唯一完成原入量kg。PARTIAL在每层记录实际同阶段部分入量kg及自身开始/结束/闲置时刻，驻留不同须保留独立区间，仅合计实际kg*s，不能用泛化平均驻留或全部R质量。实际直接计量原子资源保留精确原始源读数和最终分配证明。保留完整全受益方模式驱动量核对及实际已分配量。 保留部分端点证据须包含同一retained_portion_ID、实际endpoint_start_time/endpoint_end_time、initial_gross_kg/initial_tare_kg及final_gross_kg/final_tare_kg，并独立保留原称量ID、event_free_proof_ID、balance_asset_ID、称量及时钟校准链接。initial_retained_kg=initial_gross_kg-initial_tare_kg及final_retained_kg=final_gross_kg-final_tare_kg为tobacco_quantity使用的精确分单位端点别名，不是新的状态变化估计法。每端点观测实际非对象支撑物皮重；直接秤盘称量记录实际校准皮重读数，不能用名义容器皮重或虚构辅助容器。日常秤生命周期归balance_support，不新增开封或采样模式。真实对象变化/事件会打断无事件配对，仍作为独立移动保留。 | kg; kg*s; s; 比例; Item(s); 供应商原始资源单位; 端点时间戳; 时钟秒 | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; ambient_logger_support | 实测源台账 | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; core_raw_x; z_m_x; D_m; external_raw_m_x; source_value_mode; vector_identity; vector_property; vector_unit; original_vector_ID; overlap_source_stage_ID; physical_device_ID; physical_interval_ID; physical_interval_start; physical_interval_end; physical_interval_h; instrument_purpose_ID; instrument_job_ID; instrument_reserved_seconds_h; all_instrument_reserved_seconds; union_surface_map_ID; union_polygon_vertices_m; union_excluded_polygons_m; union_reserved_area_h_m2; all_union_reserved_area_m2; physical_device_exposure_h; instrument_scope_exclusion_ID | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 保留每个原向量值、身份/属性/单位、原始或已归一化模式及原始D_m；core_raw_x/external_raw_m_x为按complete_method对同一原记录计算的视图，不是第二次测量。源视图仅筛本协议过程，保留original_vector_ID/overlap_source_stage_ID。 对日常现场秤及一台物理温湿度记录仪按instrument_activity，保留完整物理设备/物料清单/原始D、实际预留区间及用途历史、校准的单台设备时钟、秤全受益方预留秒及记录仪同时区域互斥并集图。预期/最终寿命均以同物理设备小时计，不按通道或观察条数；追溯实际校准/更换/终端源向量及精确源阶段排除。 | m2; Item(s); m2*h; 设备*h; h; 比例; m; 供应商原始交换单位; 物理设备h; 预留秒; 同时服务并集m2; 时间戳 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测源台账 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit; core_raw_x; z_m_x; D_m; external_raw_m_x; source_value_mode; vector_identity; vector_property; vector_unit; original_vector_ID; overlap_source_stage_ID | 测真实唯一网络区间、购物篮/管理事件行秒、图像帧、冻结视场图、字节×时间及独立日常检验事件。保留直接/共享模式、所有受益方、原始n/B/D及源阶段排除项。统计原始整罐提交的唯一qa_job_ID任务，不统计已完成有效结果检验数。保留qa_attempt_ID、每个实际执行阶段、取消/失败/无结果状态、原单一任务责任方、实际阶段活动/单位及完整任务参考向量。测量整罐样品交接及实验室所有实际样品/载体去向。实际实验室资源、样品处置、实验室资本、运输及样品处理仍在实测任务向量内；牺牲原罐W/I仍属failed_tin及F运输，不在实验室向量重复。记录同单位实际帧数capture_n/capture_provider_D，核对独立CPE/路由器及NVR/介质合同/物料清单归属，并保留远端供应商资本/能源覆盖。不宣称现场安全或符合标准。 保留每个原向量值、身份/属性/单位、原始或已归一化模式及原始D_m；core_raw_x/external_raw_m_x为按complete_method对同一原记录计算的视图，不是第二次测量。源视图仅筛本协议过程，保留original_vector_ID/overlap_source_stage_ID。 | h; s; Item(s); 字节; byte*s; GB*h; m2*s; kg; 比例; 供应商原始资源单位 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; n_s; B_s; D_s; source_mode; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_total; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; mode_event_driver_c_e; all_mode_event_driver_c; mode_owner_driver_e_h; all_mode_owner_driver_e; event_payload_capacity; event_reserved_capacity; event_loaded_km; event_empty_km; event_idle_h; owner_payload_capacity; owner_reserved_capacity; owner_loaded_km; owner_empty_km; owner_idle_h; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; owner_ID; pool_ID; version; Q; core_raw_x; z_m_x; D_m; external_raw_m_x; source_value_mode; vector_identity; vector_property; vector_unit; original_vector_ID; overlap_source_stage_ID | 观察真实车辆/趟/段发车及到达时钟、里程表或经验证路线GPS、校准秤测载荷净kg（或用独立尺寸/实际装载图证明体积约束m3）、每项原始冻结因果容量预留及实际有动力静止区间。源、运单、事件及原责任方台账独立；各层按transport_activity采用同模式完整驱动量，纳入空驶/失败/未用预留。保留经校准路线/时间仪器、实际原始供应商n/B/D、签署纳入/排除阶段及SOURCE/CONSIGNMENT/EVENT/FINAL_OWNER模式真实已分配量。核对真实接收/退回尝试与源范围；仅发票/价格不是实物活动。 保留每个原向量值、身份/属性/单位、原始或已归一化模式及原始D_m；core_raw_x/external_raw_m_x为按complete_method对同一原记录计算的视图，不是第二次测量。源视图仅筛本协议过程，保留original_vector_ID/overlap_source_stage_ID。 | kg; m3; km; h; s; kg*km; m3*km; kg*h; m3*h; t*km; vehicle*km; vehicle*h; 比例 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_method | service_out | Q=count(distinct final_valid original_ID)；满足SKU/质量门禁后，output=Q/Q=1 Item(s)。不得再次减去已撤销验收。 | original_ID; final_valid; pool_ID; version; Q | 1 Item(s)；service_out |  |
| goods_method | failed_tin | N_F=count(当前责任为F的不同original_ID)；failed_tin=N_F/Q。仅N_F>0时，才以供应商实际原件数/物料清单/参考向量构造均质每原件制造背景W_F/N_F并仅展开一次。若完整original-ID及当前责任证据证明N_F=0，则failed_tin输入不发生，且不计算W_F/N_F；保留该池/截止时间/版本的N_F_status、zero_failure_evidence_ID及完整原件ID/责任台账。失败状态未知或不完整不能当作零，并阻止采用该缺席分支。F入场I_F独立按transport_method恢复。保留仅商品数量平衡predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing。gross_customer_handovers按unique(original_ID,event_ID)统计已验收或从未验收的实物交付。residual=observed_close-predicted_close：正为未解释超额，负为未解释短缺；不得把residual加回实测期末数。隔离仍属商品。报废仅一次把商品转到待运废物，后续发运不能再扣商品。 每次真实移动按收货、内部入、内部出、顾客实物交付、顾客实际退回、供应商退回、牺牲/报废或已确认遗失分类；数量统计唯一(original_ID,event_ID)对，不能把一张运单当一件。纯状态修改不产生实物移动。原背景源向量使用实际original_source_B_x/original_source_D及其原始同单位；original_W_i为正确分配完整原件向量，不是当前湿载体kg乘标称配方。相容交换合计前，各源/批次/型号独立保留。源分配纳入实际源数量及所有原件受益方，不围绕未知重新归一化。 | original_ID; event_ID; responsibility; W_F; N_F; I_F; Q; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; pool_ID; version; N_F_status; zero_failure_evidence_ID; original_wet_fill_kg; fill_tare_kg; fill_loaded_kg; filling_time; supplier_fill_meter_ID; actual_wet_formulation; container_body; container_closure; container_liner; container_seal; container_label; container_adhesive; original_package_BOM; original_source_D; original_source_unit; original_source_B_x; original_W_i; original_I_i; original_owner; actual_storage_instruction; temperature_C; relative_humidity_pct; closure_observation; physical_event_class; event_count; original_reference_mass_kg; retained_portion_ID; initial_retained_kg; final_retained_kg; independent_aggregate_close_kg; stock_state_change_kg; original_reference_correction_ID; actual_receipt_kg | N_F/Q；独立商品数量余差 | ghg-product |
| tobacco_quantity | failed_tin; service_out; intact_tin_waste | 实际供应商灌装事件且在闭合件/标签添加前，original_wet_fill_kg=fill_loaded_kg-fill_tare_kg，匹配original_ID/罐身皮重及经校准实际湿配方记录。对每个同一retained_portion_ID的无事件区间，stock_state_change_kg=sum(final_retained_kg-initial_retained_kg)；independently_measured_state_change_kg仅一次取精确已识别待运子集。汇总期末量另行独立称量。按tobacco_state核实完整实际配方/物料清单、原始源分母/责任，不作干基换算或推断水/挥发性组分排放。实际源基线更正替换所有受影响原向量/责任/历史，不作实物退回或库存余差调整。 保留部分端点证据须包含同一retained_portion_ID、实际endpoint_start_time/endpoint_end_time、initial_gross_kg/initial_tare_kg及final_gross_kg/final_tare_kg，并独立保留原称量ID、event_free_proof_ID、balance_asset_ID、称量及时钟校准链接。initial_retained_kg=initial_gross_kg-initial_tare_kg及final_retained_kg=final_gross_kg-final_tare_kg为tobacco_quantity使用的精确分单位端点别名，不是新的状态变化估计法。每端点观测实际非对象支撑物皮重；直接秤盘称量记录实际校准皮重读数，不能用名义容器皮重或虚构辅助容器。日常秤生命周期归balance_support，不新增开封或采样模式。真实对象变化/事件会打断无事件配对，仍作为独立移动保留。 | original_ID; original_wet_fill_kg; fill_loaded_kg; fill_tare_kg; filling_time; supplier_fill_meter_ID; original_package_BOM; supplier_lot_declaration_ID; botanical_species; cultivar; casing_components; casing_mass_kg; original_formulation_mass_kg; actual_formulation_source_BOM; retained_portion_ID; initial_retained_kg; final_retained_kg; stock_state_change_kg; independently_measured_state_change_kg; independent_aggregate_close_kg; original_reference_correction_ID; pool_ID; version; endpoint_start_time; endpoint_end_time; initial_gross_kg; initial_tare_kg; final_gross_kg; final_tare_kg; initial_weighing_record_ID; final_weighing_record_ID; event_free_proof_ID; balance_asset_ID; weighing_calibration_ID; endpoint_clock_ID; endpoint_clock_calibration_ID | original_wet_fill_kg; stock_state_change_kg; independent_aggregate_close_kg | gh-north-star |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h)；原始q以kWh计，electricity_in=3.6*E_h/Q MJ。功率记录模式q=sum(mean_W*delta_seconds)/3600000 kWh；区间kWh电表模式使用校准的终读数减初读数，二者互斥。不得对已积分区间再次积分。 每个纯直接源使用实际q_direct_h，不计算a_h/all_driver；共享贡献按direct_branch使用实测完整正驱动量。 | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | 每个实际原合同clean_job_ID/pass_ID，在真实预订时按原合同地面表面图、合同/任务/池/版本及签署预留记录实测并冻结D_clean_job_m2=R_clean_job_m2>0。它是预留服务面积，不是实际worked_surface_m2/completed_surface_m2。B_clean_job_x=sum(clean_stage_raw_x)为原始JOB范围所有真实预订/运输/准备/作业/失败/中止/取消/未用预留阶段的原始资源向量；保留每个原源身份/属性/单位/原始分母及实际阶段，即使worked_surface_m2=completed_surface_m2=0也不能删除。它不是成功因子、预期成功任务或价格。同任务直接预留R_clean_direct_h_m2优先；纯直接分支q_clean_job_h=R_clean_direct_h_m2，不计算不存在的共享比例。仅实际R_clean_shared_m2>0时，R_clean_all_m2=sum_all_h(R_clean_target_m2)>0须是包含失败/取消/未用预留全部受益方、完整已知有限互斥同单位的原共享预留图，且R_clean_all_m2=R_clean_shared_m2；此时q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2。直接与共享预留集合互斥，R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2；预先冻结图，实际更正须替换每个受影响原池/版本，绝不按后期零售产出重分配。R_clean_h_m2=sum_job(q_clean_job_h)；cleaning_in=R_clean_h_m2/Q m2。兼容合计前保留每个原任务向量/正原始D：JOB范围贡献为q_clean_job_h*B_clean_job_x/D_clean_job_m2。已分配到精确原目标/责任方/池/版本的源，保留真实已分配预留量assigned_reserved_h_m2=D_clean_assigned_h_m2>0及真实原始B_clean_assigned_h_x，并从B_clean_job_x排除；其贡献为assigned_reserved_h_m2*B_clean_assigned_h_x/D_clean_assigned_h_m2=B_clean_assigned_h_x，不再乘预留份额。已分配量须与其实际限制源范围/预留图核对，禁止使用全任务B仅省因子。不能把已分配预留再加入原服务面积台账。对每个同身份/属性/单位交换x，C_clean_h_x=sum_job(q_clean_job_h*B_clean_job_x/D_clean_job_m2+B_clean_assigned_h_x)，最终资源仅一次为C_clean_h_x/Q。若为实际清洁卡形成合并供应商向量，其真实分母为正R_clean_h_m2，向量为C_clean_h_x/R_clean_h_m2，绝非成功面积因子；仍保留原任务/源记录。实际目标资源缺失或未知匹配预留服务量时，该记录不完整，不能设零或另设默认分母。实际有证据完整清洁服务含真实配方/水/工具/洗涤/清洁来源废物废水/人员设备运输/资本/终端阶段。已在electricity_in的门店电力及商品罐/纸箱残余物处理按精确源/事件/资产/阶段排除在包外，不重复添加包内水/化学品/废水或生命周期阶段。实际运输、处理及资本先按transport_activity、treatment_activity、capital_method，以原始物理单位及原n/B/D、匹配模式/唯一完全处理U或部分阶段暴露量、一次寿命比例形成各任务源。此清洁预留图仅作用于仍属JOB范围的资源；已精确归目标的源保留B_clean_assigned_h_x，仅跳已证归属层。须核实签署完整合同/物料清单/阶段/向量边界，未知覆盖为不完整。此地面清洁方法不新增现场烟草开封、补湿或商品洒落物处理。 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; surface_ID; reserved_polygon_vertices_m; excluded_void_polygons_m; geometry_instrument_ID; geometry_calibration_ID; reservation_time; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; q_clean_job_h; R_clean_h_m2; D_clean_job_m2; B_clean_job_x; clean_stage_raw_x; B_clean_assigned_h_x; D_clean_assigned_h_m2; assigned_reserved_h_m2; clean_source_scope; assigned_scope; assigned_layer_proof_ID; source_extent; clean_mode; cleaning_attempt_ID; executed_stage; stage_start; stage_end; job_status; worked_surface_m2; completed_surface_m2; provider_ID; original_vector_ID; vector_identity; vector_property; clean_vector_exchange_unit; overlap_source_stage_ID; scope; owner_ID; pool_ID; version; Q; C_clean_h_x; source_value_mode; z_m_x; D_m; core_raw_x; external_raw_m_x | R_clean_h_m2/Q m2; C_clean_h_x/Q | ghg-product |
| waste_method | intact_tin_waste; carton_waste | 每个互斥载体状态g，D_g_target为实际实测目标独占发运净kg，或D_g_consignment*m_g_target/all_m_g，其中all_m_g=sum_all(m_g_source)>0来自独立测得完整同状态源质量；若供应商已分至目标/池/版本则保留实际已分配D_g_target，不能用整运单量。不得重复乘源比例。g=tin对应D_tin_target，g=carton对应D_carton_target。output=sum(D_g_target)/Q kg；独立保留实测接收门R_g及其当前同状态源图，绝不由D推断R。待运废物predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg；residual=observed_close_held-predicted_close，正为超额/负为短缺。不得由余差倒推状态变化或由湿重减少推断排放。U_g为按运单/尝试/退回/源追踪、最终完全处理的唯一同状态接收净kg，不能假定等于D。完整处理一次使用供应商U_g/D_provider向量；实际拒收/部分处理使用其实际活动/向量，不宣称完整处理。无移动状态修改替换原记录。 | D_g_target; D_tin_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | 发运kg/Q；独立接收门及待运库存核对 |  |
| transport_method | all inventory rows | transport_activity为控制性的源至运单至事件至原责任方方程。n_s、供应商B_s/D_s、实际源范围及原已分配量独立保留；载货/空驶/有动力闲置三活动不同。每个共享层采用该处固定同模式完整有限正驱动量，绝不使用当前空驶/闲置趟的零载荷。资产运输先归实际资产V_a，再乘一次历史寿命比例。只有F原商品入场I_i随当前S/F/T/O选择；实际支持/逆向事件责任在执行时冻结，不因服务失败或后续商品修订删除。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; n_s; B_s; D_s; source_mode; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_total; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; mode_event_driver_c_e; all_mode_event_driver_c; mode_owner_driver_e_h; all_mode_owner_driver_e; event_payload_capacity; event_reserved_capacity; event_loaded_km; event_empty_km; event_idle_h; owner_payload_capacity; owner_reserved_capacity; owner_loaded_km; owner_empty_km; owner_idle_h; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; owner_ID; pool_ID; version; Q | 分单位原始运输分子 | ghg-product |
| complete_method | all inventory rows | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_method/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum(S original W_i+I_i for matching x)/Q仅为可选另名系统；完整RETAIL不要求加入S。 | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; W_i; I_i | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; balance_support; ambient_logger_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| instrument_activity | balance_support; ambient_logger_support | balance_support与ambient_logger_support各按capital_method使用实际完整对象D_a件数、原始供应商D_provider_a/B_a_x及完整V_a_x；件数不是设备时间。一项physical_interval_h=(physical_interval_end-physical_interval_start)，以h计，属于一个physical_device_ID，纳入实际预留运行/校准/闲置/失败期。秤在每物理区间测各原受益方实际预留仪器任务秒：直接独占区间physical_device_exposure_h=physical_interval_h，不计算共享比；正共享区间physical_device_exposure_h=physical_interval_h*instrument_reserved_seconds_h/all_instrument_reserved_seconds，分母为完整已知有限正、全部受益方同单位秒，含失败/未用预留。记录仪每物理区间调查实际同时服务区域并集，并拆为互斥地面表面多边形；每个预留多边形归其原受益方/用途，含闲置/未用预留。物理记录仪区间仅分一次：正共享图physical_device_exposure_h=physical_interval_h*union_reserved_area_h_m2/all_union_reserved_area_m2，其中all_union_reserved_area_m2=sum_all_h(union_reserved_area_h_m2)>0为完整已知有限m2。直接独占并集仅用physical_interval_h，不求共享比。同实际区域同时由温度/湿度通道服务时在并集中仅出现一次；通道数、采样数或两个通道不能各乘整机小时或地面面积图。份额须核对至一个真实物理区间；缺口保持不完整，不设零或按销售重新归属。e_a_h=sum(physical_device_exposure_h)，单位为物理设备h；预期L_a和最终all_history_e均用同一单台设备小时基准覆盖全部受益方寿命区间，并按capital_method替换全历史差量。形成暴露量后不能再乘并集面积，也不把报废余量归最后一期。与建筑、收银/管理、清洁或独立实验室包的精确原资产/源/阶段重叠，通过instrument_scope_exclusion_ID仅排除一次；真实日常仪器资源仍纳入，qa_support独立实验室不能默默代替。真正独立增量LCA测量/方法研究用途须在使用资源前预先固定，不得为降低负荷后期重分类。实际型号/件数/寿命/源数据可待按此固定协议采集，不能造默认值。 | physical_device_ID; physical_interval_ID; physical_interval_start; physical_interval_end; physical_interval_h; instrument_purpose_ID; instrument_job_ID; instrument_reserved_seconds_h; all_instrument_reserved_seconds; union_surface_map_ID; union_polygon_vertices_m; union_excluded_polygons_m; union_reserved_area_h_m2; all_union_reserved_area_m2; physical_device_exposure_h; instrument_scope_exclusion_ID; asset_ID; model; BOM; D_a; D_provider_a; B_a_x; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; pool_ID; version; Q | physical_device_exposure_h; e_a_h; D_a*f_a_h/Q Item(s) | ghg-product |
| direct_branch | all inventory rows | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及按clean_method的清洁R_clean_direct_h_m2/R_clean_shared_m2的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 逐实际源保留原单位provider_B_x/provider_D及actual_n；仅展开attributed_n/provider_D*provider_B_x一次。network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds（网络源实际小时）；payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds（唯一原授权尝试）；admin_h_h对实际处理小时用相同行时间事件图。capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds，使用包含空预留区的互斥冻结完整视场图。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600)；GB的bytes_per_GB=10^9，不是GiB。每个存储数据包保留原采集图；存储不重分配采集。qa_n_h=sum(qa_job_owner_h over distinct submitted qa_job_ID)。一项原整罐合同任务具有冻结且有证据的原用途单一责任方/池；qa_job_owner_h对该责任方为1，对其他已证明责任方为0，绝不由后期验收或S/F/T/O变化推断。中止/无有效结果任务仍按已提交任务统计；同一任务状态修改或重复qa_attempt_ID不增加任务数。每项任务qa_job_D=1 Item(s)，实际qa_job_V_x为所有尝试中唯一识别的已执行阶段资源向量之和，包括准备、预留/闲置、失败、取消处置、实际实验室运输及样品/载体去向。共享阶段资源用attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds，执行direct_branch，使用全部任务受益方同单位实测预留处理秒完整分母，含未用/失败预留；然后仅展开attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x一次。每个原任务绑定其自身实测阶段构成供应商向量qa_job_V_x/qa_job_D；相容原始量合计前保留独立任务/状态供应商记录。无有效结果或完成检验数为零不能删除实际阶段资源，也不得套用完整成功检验因子。独立订立的检验合同具有新qa_job_ID，但同一未开封原件实际再提交时仍保留实际qa_original_ID；仅实际新罐使用新original_ID。所有重复尝试、真实发运/退回event_ID及样品处理保留原制造责任，不产生第二个F原件；sampled_exit_kg及actual_returned_kg对每次真实不同移动仅记录一次，状态修改不产生移动。仅共享源存在时按direct_branch计算完整正分母。网络排除另行记录的支付/管理/安防后台阶段。资本/本地电力排除仅针对已在building_support、shelf_support、counter_support、lighting_support、checkout_support、camera_support、admin_device_support或electricity_in中的精确原本店源/资产/阶段，须记录排除源ID及阶段。每个远端网络/银行/后台/采集/存储/实验室供应商自身必需的建筑、设备、能源、维护、运输及寿命终结仍由实际完整服务背景承担。不同供应商ID本身不能证明互斥。本地路由器/调制解调器/CPE生命周期仅归实际network_support端点连接合同，含真实完整对象/型号/物料清单、制造/安装、维护/更换、资产运输及终端处理；本地录像机/NVR/存储介质生命周期按相同完整对象要求仅归实际storage_support的GB*h合同。记录local_hardware_ID、hardware_owning_row、hardware_contract_ID及精确原hardware_stage；camera_support和checkout_support明确排除这些独立硬件对象，网络/存储排除已计量门店电力。完整服务向量须证明按capital_method分配硬件寿命、原始分母及全历史更正；源区间至SKU仅归属一次，已分至最终责任方的源量保留其实际已分配量。合同/物料清单/阶段覆盖缺失保持未验证，绝不设零或假定相机/收银包含它。采集单位为一帧实际已处理图像Item(s)：capture_n_unit=capture_provider_D_unit=Item(s)，capture_provider_D统计实际帧，不是任务或秒；使用实际采集provider_B_x/capture_provider_D向量，按实际不同frame_ID计数。直接frame_ID集合与原始共享源capture_n的frame_ID集合互斥，合并后与原源帧台账核对；capture_n为实测共享集合，不是直接细分后再计一次全源帧数。纯直接帧源不计算共享视场分母。qa_original_ID与cp_goods的original_ID为同一身份，不是新罐身份。存储仍为上述十进制GB*h实际保留；不得从帧数或存储收费推断供应商向量。这些服务排除商品制造，F原件制造独立在failed_tin中。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 三个独立层各优先采用实际直接细分。源模式驱动量d_s_c为实际载货约束容量载荷×观察loaded_km、发车前冻结因果预留容量×实际empty_km，或冻结预留容量×实际有动力静止idle_h。约束容量单位用kg；仅有实际车辆容量/载荷证据证明体积约束且全部受益方同单位测量时用m3。源份额alpha_s_c=d_s_c/all_d_s，all_d_s=sum_all(d_s_c)。每运单内，LOADED的mode_event_driver_c_e为实际事件载荷×event_loaded_km；EMPTY为冻结event_reserved_capacity×event_empty_km；IDLE为冻结event_reserved_capacity×event_idle_h；beta_c_e=mode_event_driver_c_e/all_mode_event_driver_c。每实际事件内，LOADED的mode_owner_driver_e_h为实际owner_payload_capacity×owner_loaded_km；EMPTY为冻结owner_reserved_capacity×owner_empty_km；IDLE为冻结owner_reserved_capacity×owner_idle_h；gamma_e_h=mode_owner_driver_e_h/all_mode_owner_driver_e。合计包括失败/未用实际预留及全部因果受益方，容量/时间/距离单位须匹配；比例和为1，不围绕未知重新归一化。当前载体kg0不能作为空驶/闲置分母。纯直接层按direct_branch保留真实已分配量，不计算不存在的共享分母。SOURCE从实际全源n_s起：q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h)。CONSIGNMENT从实际已分配q_s_c起仅跳alpha：q_s_h=sum_e(q_s_c*beta_c_e*gamma_e_h)。EVENT从实际已分配q_s_e起仅跳alpha/beta：q_s_h=q_s_e*gamma_e_h。FINAL_OWNER从精确源/阶段/事件/责任方/池/版本实际原始已分配q_s_h起，仅跳有证据已纳入层。绝不能用全源量仅省去因子。每次跳层保留assigned_activity、单位、范围及源范围。LOADED供应商活动t*km给loaded_tkm_h=q_s_h；原测kg*km仅除1000一次转t*km。EMPTY的vehicle*km给empty_vkm_h=q_s_h；IDLE的vehicle*h给idle_vh_h=q_s_h。供应商B_s/D_s独立于实物活动，须匹配原始模式单位及精确阶段覆盖。原F I_i按当前责任选一次；支持/逆向图按原执行冻结，绝不随后期销售/S/F/T/O改写。保留全部退回尝试及有动力静止等待。实际完整多阶段供应商证据可含互斥阶段；不得再加已含燃料/电力/维护/车辆资本。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; n_s; B_s; D_s; source_mode; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_total; d_s_c; all_d_s; payload_kg; payload_m3; loaded_km; reserved_capacity; empty_km; idle_h; mode_event_driver_c_e; all_mode_event_driver_c; mode_owner_driver_e_h; all_mode_owner_driver_e; event_payload_capacity; event_reserved_capacity; event_loaded_km; event_empty_km; event_idle_h; owner_payload_capacity; owner_reserved_capacity; owner_loaded_km; owner_empty_km; owner_idle_h; alpha_s_c; beta_c_e; gamma_e_h; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; owner_ID; pool_ID; version; Q | loaded_tkm_h; empty_vkm_h; idle_vh_h | ghg-product |
| treatment_activity | intact_tin_waste; carton_waste | 对每个实际处理资源源j独立保留原始n_j及B_j/D_j。每个真实源/阶段仅用一种实测模式：FULL针对随后证明已完全处理的唯一实际处理前入量部分；PARTIAL针对真实搬运/拒收/部分阶段资源，保留全部尝试及失败/中止/闲置执行。在源至运单、运单至载体部分、载体部分至冻结原责任方的每层，FULL驱动量依次为U_origin_kg_j_c、U_origin_kg_c_g、U_origin_kg_g_h：均是限制在该精确层/源范围的同一已证完全处理、唯一处理前U来源kg，绝非全部接收R或发运D。完整全受益方分母为all_U_origin_kg_j、all_U_origin_kg_c、all_U_origin_kg_g。拒收或仅部分处理部分不得进入任一FULL驱动量。相同各层PARTIAL驱动量为stage_kg_seconds_j_c=sum(stage_intake_kg_j_c*stage_residence_s_j_c)、stage_kg_seconds_c_g=sum(stage_intake_kg_c_g*stage_residence_s_c_g)、stage_kg_seconds_g_h=sum(stage_intake_kg_g_h*stage_residence_s_g_h)，仅合计该实际资源阶段互斥真实部分/区间记录。完整全部运单/载体/责任方分母为all_stage_kg_seconds_j、all_stage_kg_seconds_c、all_stage_kg_seconds_g。载体驻留不同时不得套运单平均驻留，也不能在源下层把kg*s换成kg。mode_consignment_driver_j_c/all_mode_consignment_driver_j、mode_carrier_driver_c_g/all_mode_carrier_driver_c、mode_owner_driver_g_h/all_mode_owner_driver_g须选上述对应FULL或PARTIAL量；alpha_j_c、beta_c_g、gamma_g_h为其各自比例。每个共享分母须完整已知有限正且驱动量单位相同，纳入所有受影响原受益方及失败/闲置区间；未知仍不完整。原责任图在报废/丢弃执行时冻结，限制到实际实测同状态接收部分/实际阶段，绝不随后期商品S/F/T/O改写。变化/分离状态须实际替换源图，不能缺少比例或默认零。直接实测或真实已分配的原子资源按direct_branch仅跳有证明已纳入层：SOURCE q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h)；CONSIGNMENT q_j_h=sum_g(q_j_c*beta_c_g*gamma_g_h)；CARRIER q_j_h=q_j_g*gamma_g_h；FINAL_OWNER保留精确资源/阶段/部分/责任方/池/版本实际q_j_h。每个跳层保留实际已分配量/单位/范围及原源范围，不能用全源量仅省因子或再分配一次目标量。U_g仍为独立称量、随后证明完全处理的唯一处理前原始入量，不是灰、D或未经限定的R。每个已归属q_j_h仅一次乘其原始B_j/D_j展开。对每个实际发运载体，仅恢复相同身份/属性/单位的兼容处理原始向量；其原始合计除D_g_target得到该载体废物输出供应商向量，再由D_g_target/Q展开成原处理量/Q一次。不能对拒收/部分处理量套完整处理因子，或在此废物输出旁重复加产品处理输入。D_g_target=0时该发运输出不发生且不求供应商每D比例；真实在库载体运行仍是按原事件及complete_method归属的实测源记录，不能删除。 | source_ID; stage_ID; treatment_source_mode; n_j; B_j; D_j; U_origin_kg_j_c; U_origin_kg_c_g; U_origin_kg_g_h; all_U_origin_kg_j; all_U_origin_kg_c; all_U_origin_kg_g; stage_intake_kg_j_c; stage_intake_kg_c_g; stage_intake_kg_g_h; stage_residence_s_j_c; stage_residence_s_c_g; stage_residence_s_g_h; stage_kg_seconds_j_c; stage_kg_seconds_c_g; stage_kg_seconds_g_h; all_stage_kg_seconds_j; all_stage_kg_seconds_c; all_stage_kg_seconds_g; mode_consignment_driver_j_c; all_mode_consignment_driver_j; mode_carrier_driver_c_g; all_mode_carrier_driver_c; mode_owner_driver_g_h; all_mode_owner_driver_g; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; source_extent; consignment_ID; carrier_ID; carrier_origin_portion_ID; receiver_intake_ID; original_owner_map_ID; event_ID; owner_ID; pool_ID; version; D_g_target; R_g; U_g; Q | 模式匹配的实际归属完整/部分处理原始向量；独立D/R/U门 | ghg-product |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | 绑定前每行须有精确实际身份/类型/状态/属性/单位及官方原件直读UUID证据，不推断UUID。未绑定候选行须完成相应数量及供应商边界。 | 逐行原件及回执；实际供应商向量 |
| coverage_gate | all inventory rows | 已知缺席须有全期直接/共享/房东证据；未知为不完整。实物总移动、最终有效验收及S/F/T/O责任独立。所有协议flow_role行必须属于其过程，复用台账ID且不重复归一化。 | 签署完整台账；协议审计；修订历史 |
| carton_stock | carton_waste | 追踪原始carton_ID及收货门独立原纸箱净kg，排除捆带/薄膜/罐并保留实际含水状态；干燥仅指常温干燥储存，不作烘干校正。carton_predicted_close=carton_opening+carton_received+carton_returned+carton_internal_in-carton_customer_handover-carton_supplier_return-carton_internal_out-carton_dispatch-carton_sample-carton_confirmed_missing+carton_state_change；carton_residual=carton_observed_close-carton_predicted_close，正为超额/负为短缺。拆平纸箱或报废仅是商品至待运状态内部变化，不是另一次退出。状态变化须用同一保留具名部分无事件配对重量独立测得，不能由平衡倒推。制造保持仅在经核实原始W_i向量中一次；纸箱当前湿kg不是新制造输入。 | 校准源收货及全部转移路径；匹配纸箱/运单ID；独立端点重量 |
| support_gate | all inventory rows | 资本、运行、信息技术/安防/支付/管理、清洁、日常质检、运输及实际废物源行满足complete_method前不得宣称完整RETAIL；独立审核前科学审核保持待定。 | 具名原子支持记录；向量阶段去重；审核记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | all inventory rows | 执行scope及route：CPC250烟草制品不是烟斗/电子设备或卷纸；标签标称装量及原闭合不证明干物质、质量恒定或现场批准。 | un-cpc-62228; gh-north-star |
| validate_ledgers | all inventory rows | 核对独立原件数量及待运废物质量，分别调查有符号余差及已确认遗失，汇总时抵销匹配内部转移ID，保留零产出池。要求接收门R及唯一已处理U，不能用发运D替代。 |  |
| validate_complete | all inventory rows | 要求精确兼容原始源合计后除Q一次；所有阶段责任、供应商分母、资产历史替换、不重复分配及双语行/规则/协议/输入一致。缺失模块/身份/未知观测均明确保持不完整，不得默认通过。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成固定补全及身份绑定后用于匹配的较窄未开封烟斗烟丝柜台RETAIL；GOODS可选且独立命名 |
| excluded_use | 整个烟草零售叶类；开封/散装/其他烟草；单独烟草制造；吸用；餐饮；未验证完整声明 |
| required_metadata | SKU/地区/批次/物料清单；门；Q/池/版本；全部源/供应商/分母；S/F/T/O；路线证据 |
| required_quality_disclosure | 未绑定身份；未验证具名支持记录；未解决观测余差；科学审核待定 |
| update_trigger | 实际配方/地区/包装/闭合/储存/批次路线/供应商/寿命变化；迟到退回/验收或源更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62228 | official_guidance | UNSD CPC Version 3.0 62228, explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62228; 读取日期2026-11-02 | 仅第250组烟草制品分类；不证明当前零售场所或方法获批。 |
| gh-north-star | standard | Gawith Hoggarth, NORTH STAR (50g TIN), Code NS50GT, Product Description, https://www.gawithhoggarth.ltd/north-star-50g-tin-1627; 读取日期2026-11-02 | 原厂一手具名罐装规格/型号及Virginia-Burley加料描述；不提供量化配方、完整物料清单、实际门店/批次数量、保质期、干基或生命周期清单证据。批发登录不能证明实体零售。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, Chapter9, PDF第65页印刷页63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分与物理关系原则；实际服务边界/驱动量为本PCR前景方法，不宣称符合整项标准。 |
