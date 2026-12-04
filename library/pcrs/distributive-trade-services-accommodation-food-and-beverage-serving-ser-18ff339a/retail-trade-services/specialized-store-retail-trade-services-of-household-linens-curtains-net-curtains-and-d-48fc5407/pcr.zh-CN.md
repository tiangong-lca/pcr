---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-d-48fc5407
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 床品专门店原装棉织枕套包柜台零售

## 1. 范围与适用性

零售参考对象是一份同质原装枕套包。本方法是实体床品专门店的增量服务，固定退回、源责任和全部命名支持项的方法；范围窄于分类叶。规范义务均写入受支持表格。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-d-48fc5407 |
| classification_refs | CPC 3.0 62232; narrower; 家用床品、窗帘、网眼窗帘及其他家用纺织品专门店零售服务 |
| covered_products | 原厂声明件数的成品机织棉枕套包的床品专门店柜台服务；实际尺寸、颜色/整理、纤维链/再生声明及品牌定义g |
| excluded_products | 纱线/按米织物/服装、其他纺织品或纤维配方、窗帘/网制品、批发/电商配送、现场洗涤/蒸整/改制/裁剪/修补及拆包销售 |
| representative_product | DVALA白色50x80cm、货号706.211.62两件包仅为案例，不是厂家/颜色/尺寸要求或精确再生比例/BOM默认值 |
| production_route | 收货及标签/数量/封装检查；常温干燥货架；床品店人工柜台；顾客自提；完整包退回/隔离/处置；独立日常质量检验 |
| market_state | 原包装内工厂制成机织棉枕套完整内容物，核实实际纤维链/整理及收货态质量，不默认干质量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 床品专门店柜台零售原装棉织枕套包 |
| 数量要求 | 一份最终有效原装枕套包零售服务 |
| 性能要求 | 正确货号/批次、声明件数的完整枕套、已验收原包及实际披露的质量/交易条件；不宣称认证质量 |
| 使用寿命或周期 | 预先固定的同质池至截止日；后期变更替换原池/版本 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一包原装棉织枕套的床品专门店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际货号/地区/批次; 声明件数的原包和枕套 ID; 实测原始收货质量及完整物料清单; 实际外包装和二级纸箱配置; 实体床品专门店柜台渠道; 收货和验收门; 池/截止日/版本; 真实保管事件及当前有效验收; 原始 S/F/T/O 源责任; 退回/废弃/样品状态; 完整支持项/供应商原单位分母; 未解决身份及科学审查状态; configuration_ID; 每原包枕套正整数件数n_g、各case_ID、棉纤维/整理、尺寸、外包装与纸箱配置; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_pack | 物品数量 | Item(s) | 一份原包服务为一个 Item(s)，含全部枕套 ID，绝不按包内件数增加服务数。原件数、实测织物 kg、完整外包装 kg 及运输活动相互独立。 |
| normalization | 所有清单行 |  |  | 全部最终卡数量按每参考流，basis_kind 为 reference_flow，仅最终除 Q 一次。原始活动和源台账保持未归一化。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 门店收货门处实际同质供应商原装枕套包 |
| starting_condition_role | 保管起点；失败原件制造及独立入场运输明确保留 |
| product_classification_scope | CPC 3.0 62232; narrower; 第271组制成纺织品 |
| recursive_input_rule | 不得把零售服务递归为商品生产；failed_pack 是实际外部产品输入 |
| upstream_dataset_requirement | 发运门每完整原包实际供应商 W_i，含精确物料清单/二级包装模式；独立入场 I_i；成功 S 仅进入另行命名 GOODS |
| disclosure | 命名完整范围，固定原单位活动、源责任和完成方法；未知数量/供应商/身份保持未验证 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：每原包枕套正整数件数n_g、各case_ID、棉纤维/整理、尺寸、外包装与纸箱配置。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 |  |
| scope | 所有清单行 | 要求实体家用床品专门店人工柜台购买、顾客现场领取原厂声明件数的成品机织棉枕套包。尺寸、颜色、品牌及再生棉比例随g变化，不设货号或50x80cm门槛。核验实际品类/渠道、库存、批次/地区、枕套、纤维身份/链、织造/整理、原包装及完整BOM。IKEA案例棉/最低再生标签不是完整BOM、精确比例或环境分配份额；实际批次声明须具备原始纤维链、组分实测质量及比例基准/边界。最低值不能当精确值或产生假定原生余量，纤维质量比例不得分割供应商环境向量。排除纱线/按米织物/服装、其他纤维配方/产品、窗帘、批发/配送、拆包销售及现场洗涤/烘干/蒸整/改制/裁剪/修补；护理建议为下游使用，不是零售公用工程。原件直接质量按收货态，不作无据水分/干基校正。 | un-cpc-62232; ikea-dvala-70621162 |
| class_scope | all inventory rows | 可复用类别为原厂声明件数的成品机织棉枕套包的常温实体床品专门柜台零售。一包为一项服务且含声明件数枕套，尺寸/颜色/整理及有证据再生比例可跨g变化；其他纤维产品和拆包销售在范围外，不设DVALA/白色50x80cm/最低20%默认值。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或含声明件数枕套的尺寸/包装变体均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均替代包或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62232; ikea-dvala-70621162 |
| route | 所有清单行 | 纳入常温干燥货架、人工搬运、数字记录/收据，且无零售新增包装/打印、专用搬运车辆或纸箱开启工具。须证明全部直接/共享/房东/租赁/临时/备用空间及营业/闭店/闲置/维护期间均无服务供暖/制冷/购热、固定燃烧或制冷剂设备。实际照明、零售信息/安防/支付/管理及温湿度记录仪仍纳入。覆盖未知即不完整。外包地板清洁属于 cleaning_in；无现场商品洗涤或清洁剂使用。仍有效 S 的顾客使用后独立回收不属于本交易退回路线，须先声明状态/用途扩展。 | ikea-dvala-70621162 |
| responsibility | failed_pack; service_out | RETAIL 为收货至最终柜台服务增量，加 F 原件发运门制造及独立 F 入场运输、全部实际执行退回/支持活动和处理。每个 original_ID 当前仅属 S 有效成功、F 终端零售失败或日常牺牲检验、T 有证据的继续转交责任方、O 未决之一。完整原件 W_i 包含全部枕套、完整原外包装及精确二级包装份额一次。W_F=sum(当前 F 的 W_i)；N_F 统计原件。仅 N_F>0 时 failed_pack 展开 W_F/N_F，绝不再加 W_F。S 制造/入场不属 RETAIL，可在独立 GOODS 中加一次；T/O 保留明确责任方/未决责任。验收撤销即移除原 S，即使无实物退回；仍有效验收的纯财务变更不撤销。再售不重复制造或形成第二份原件服务。单一最终原件责任随全部物理后代保留，不按当前废物质量或纤维标签分割原生产。 | ghg-product |
| return_state | service_out; failed_pack; intact_pack_waste; textile_pair_waste; wrapper_waste | 拆封或损坏退回不自动是废物或 F：独立记录当前验收、实际保管、状态、废弃决定、接收方和 W/I 责任方。完整拆封原包可回商品隔离，仅有合格验收证据时再售、带继续 T 责任退供应商，或实际废弃为 textile_pair_waste。分离原包装仅在真实废弃/发运时成为 wrapper_waste，不能由拆封推断。完整未拆封废弃原包为 intact_pack_waste，与其分开派出的织物/包装部分互斥。外部保留且无合格验收的失败商品保留明确接收方/状态和继续背景责任，不能虚构零售废物。缺件/拆分部件或实际粉尘/边角料/洗涤须在完成前补具体卡和协议。 | ghg-product |
| qa_boundary | qa_support; failed_pack; receiving_balance_support; receiving_tape_support | 日常外观/数量/封装/缺陷检查使用实际门店资本/电力；独立日常实验室提交为一项实际原合同包检验任务，含每次执行尝试、失败/中止/无结果资源、全部样品/载体去向及精确原单位向量。整包实验室牺牲仅归 F 一次；原 W/I 不在实验室向量重复。保留/退回样品记录真实移动，不虚构第二次废物发运。实验室运输/处理/资本遵循各自控制性物理方法，不被通用阶段秒数覆盖。专用增量 LCA 称量/测绘/测量研究设备，仅在预先固定独立数据采集用途、另记活动/费用且不得事后按负担改名时排除；日常零售/质量检验记录仪、设备及实验室设备仍纳入。 cp_goods 的日常收货台秤和校准卷尺属于门店常规质量检验资产，归各自命名生命周期卡，不适用专用 LCA 排除，也不能假定由外部实验室物料清单涵盖。 | ghg-product |
| modules | 所有清单行 | 纳入实际完整建筑/固定设施、货架、柜台、灯、收银/检验终端、安防相机、管理设备、一台实际温湿度记录仪、网络 CPE、NVR/介质、外部后台/支付/管理/图像采集/存储、完整清洁、日常质量检验、实际 F 入场/退回/支持运输、维修及终端资产。每张命名生命周期/服务卡在按 capital_method/support_activity/complete_method 获得实际型号/物料清单/原单位 D/源向量及已执行阶段覆盖前保持未验证，不虚构已有供应商。资产包含实际完整制造/安装、维护/更换、运输及终端材料/处理，使用精确互斥源 ID。实际独立支持组成须进入同一有界命名向量或完成前补具体对齐原子扩展，绝不设零或仅列缺项。  实际门店收货台秤及完整校准卷尺明确为 receiving_balance_support 和 receiving_tape_support，包含全部校准/维护/寿命阶段。 | ghg-product |
| waste_gate | intact_pack_waste; textile_pair_waste; wrapper_waste; carton_waste | 各输出为实际观察水分/状态下的完整载体实测发运，独立核实接收方及实际完整载体/物料清单。织物对排除分离外包装，完整包排除另记后代，外包装包含所有实际所附标签/胶，实测缺席另有记录，纸箱排除内包及另派扎带/膜。不得由标签假定纯棉/纸/聚合物。须有实际接收方完整载体及所含组分处理范围；新分离载体先补具体行。D 发运、独立 R 处理前收货和最终完全处理的唯一原始处理前入场 U 是不同门。实际拒收/部分处理/搬运保留实际资源，不对全部收货 kg 套完整处理因子，不重复载体所含物质或自动给回收抵扣。 | ghg-product |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原装枕套包柜台服务 | required | scope; route | 服务及失败原件制造 | Q |
| cleaning | 外包地板清洁作业 | required | 实际完整源包 | 支持清洁 | Q |
| waste | 实际残余载体发运 | conditional | 实际废弃/发运；缺席须证据；未知不完整 | 实物载体及所关联实际处理 | Q |
| support | 命名必需支持 | required | 实际完整阶段/源覆盖 | 固定源解析方法 | Q |

### 过程：零售 (`retail`)

#### 输入

##### 产品流

###### 门店计量边界供应的交流电 (`electricity_in`)

计量所纳入干燥货架、检验/柜台、照明、本地信息/安防/记录仪实际电力，不使用铭牌或护理周期默认值。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6*E_h/Q MJ
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_power`
- 来源:

###### 供应商发运门处零售失败责任的原装棉织枕套包 (`failed_pack`)

每个当前 F 包对应一个实际完整原件制造源。全部枕套及完整原包装保留在同质原供应商向量内；独立 F 入场运输按 transport_activity。

- 选定流: 供应商发运门处零售失败责任的原装棉织枕套包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: ikea-dvala-70621162

#### 输出

##### 产品流

###### 一包原装棉织枕套的床品专门店柜台零售服务 (`service_out`)

统计最终有效合格完整包交接的不同原件；包内枕套不形成多份服务。

- 选定流: 一包原装棉织枕套的床品专门店柜台零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_goods`
- 来源: un-cpc-62232

### 过程：合同地面清洁 (`cleaning`)

#### 输入

##### 产品流

###### 原预留面积零售地板清洁合同任务服务 (`cleaning_in`)

原正预留面积合同任务，包含实际失败/取消/未用预留资源。R_clean_h_m2/Q 是原单位服务活动；clean_method 分开逐属性/单位展开 JOB 未分配源及实际精确 FINAL_OWNER 阶段贡献，精确责任方资源不再乘面积/原单位 D/寿命份额，最终逐属性/单位合计仅除 Q 一次。作业/完成面积仅独立质量核查。

- 选定流: 原预留面积零售地板清洁合同任务服务
- 流属性/单位: 面积 / m2
- 数量规则: R_clean_h_m2/Q m2
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_clean`
- 来源: ghg-product

### 过程：残余载体 (`waste`)

#### 输出

##### 废物流

###### 报废未拆封原装棉织枕套包及完整原包装 (`intact_pack_waste`)

发运门实际同状态完整载体，毛质量减独立实测皮重，并保留唯一原件/部分 ID。waste_method 和 treatment_activity 区分实物 D、接收 R、完成 U 及所有部分处理资源。

- 选定流: 报废未拆封原装棉织枕套包及完整原包装
- 流属性/单位: 质量 / kg
- 数量规则: D_intact_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: ikea-dvala-70621162

###### 与外包装分离的废弃完整退回棉织枕套织物 (`textile_pair_waste`)

发运门实际同状态完整载体，毛质量减独立实测皮重，并保留唯一原件/部分 ID。waste_method 和 treatment_activity 区分实物 D、接收 R、完成 U 及所有部分处理资源。

- 选定流: 与外包装分离的废弃完整退回棉织枕套织物
- 流属性/单位: 质量 / kg
- 数量规则: D_pair_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: ikea-dvala-70621162

###### 废弃完整棉织枕套原包外包装 (`wrapper_waste`)

发运门实际同状态完整载体，毛质量减独立实测皮重，并保留唯一原件/部分 ID。waste_method 和 treatment_activity 区分实物 D、接收 R、完成 U 及所有部分处理资源。

- 选定流: 废弃完整棉织枕套原包外包装
- 流属性/单位: 质量 / kg
- 数量规则: D_wrapper_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: ikea-dvala-70621162

###### 排除内装原包的废弃原瓦楞运输纸箱 (`carton_waste`)

发运门实际同状态完整载体，毛质量减独立实测皮重，并保留唯一原件/部分 ID。waste_method 和 treatment_activity 区分实物 D、接收 R、完成 U 及所有部分处理资源。

- 选定流: 排除内装原包的废弃原瓦楞运输纸箱
- 流属性/单位: 质量 / kg
- 数量规则: D_carton_target/Q kg
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_waste`
- 来源: ikea-dvala-70621162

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

###### 独立日常零售枕套包实验室检验服务 (`qa_support`)

按固定活动单位计的实际独立日常零售枕套包实验室检验服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一项以原整包提交且由qa_job_ID唯一识别的检验合同任务，包括无有效结果或执行中止的任务。重复尝试属于同一任务及其实际阶段向量，不得另套成功检验因子；support_activity固定全部资源归属。

- 选定流：独立日常零售枕套包实验室检验服务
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

###### 完整温湿度记录仪生命周期服务 (`logger_support`)

一台实际集成记录仪，含完整机身、传感器、电源/电池及介质。两个通道共用同一实体设备区间；logger_method 先对该区间仅划分一次，再进行寿命分配。门店运行电力不在其生命周期向量重复。

- 选定流: 完整温湿度记录仪生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店收货台秤生命周期服务 (`receiving_balance_support`)

一件实际完整门店实物对象，具有独立型号/物料清单/原单位安装数量及原源阶段；onsite_measurement_method 固定实体设备时间暴露，capital_method 固定全历史生命周期分配。实际供应商/型号/数量采集前保持未验证。

- 选定流: 完整门店收货台秤生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

###### 完整门店校准卷尺生命周期服务 (`receiving_tape_support`)

一件实际完整门店实物对象，具有独立型号/物料清单/原单位安装数量及原源阶段；onsite_measurement_method 固定实体设备时间暴露，capital_method 固定全历史生命周期分配。实际供应商/型号/数量采集前保持未验证。

- 选定流: 完整门店校准卷尺生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | all inventory rows | 预先声明一个同货号/批次/配置/路线/场址池及截止日。Q=count(当前最终有效合格完整包交接的不同 original_ID)；退回/再售后每原件仍最多贡献一次。撤销已离开集合，不再扣一次。保留失败/拒收/闭店/闲置/零销售批次。Q=0 明确不可归一化。后期退回/验收/源更正替换原分子/分母/去向/池/版本，不转计新批次。不按价格分配或给共产品抵扣。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 逐原源执行 direct_branch：没有共享量时 q_h=q_direct_h，不计算 a_h 或不存在的分母。仅实际 q_shared>0 时用 q_h=q_direct_h+q_shared*a_h。电力先拆互斥实测照明/设施固定源（d_h=served_m2_h*served_h_h）及信息技术/柜台运行/闲置源（d_h=reserved_device_seconds_h），覆盖全部实际受益方，含失败/未用/闲置预留；再以完整已知有限正同单位 all_driver=sum_all(d_h) 计算 a_h=d_h/all_driver。完整互斥子池与总表核对；仅扣总表实际包含的子表。清洁仅使用 clean_method 的原冻结合同预留面积及实际纯直接/正共享/已分配分支；作业/完成面积只是独立质量核查。不得围绕未知受益方重新归一化已知份额。 | ghg-product |
| capital_method | 所有清单行 | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 实际完整记录仪按 logger_method 使用一次实体设备暴露量。各资产包含实际完整对象终端载体，不另设重复前景设备废物。建筑拆除按实际明确的拆除载体，不假定接收门有完整建筑。日常零售/质量检验的测量/采集仪器必须明确进入实际完整资产/服务物料清单；预先专用的增量 LCA 仪器按 qa_boundary 独立排除。 建筑完整固定设施包明确排除另记货架/柜台/灯具/收银终端/相机/管理计算机/记录仪/CPE/NVR的各实际对象和原源阶段；完整包若已含相同实际对象，先取得原源分阶段分离，不可保留双份或用名义质量分割其环境向量。 receiving_balance_support 和 receiving_tape_support 是 cp_goods 及本店库存/发运测量所用实际门店实物对象，暴露量由 onsite_measurement_method 固定，每个实际型号/物料清单/原单位安装数量分开记录。生命周期向量含完整对象制造、安装、真实校准/维护/更换、资产运输及终端载体/处理，排除已计量门店电力。实验室仪器仅按有证据的实验室源/阶段进入 qa_support，不能假定其包含门店秤/尺。建筑/柜台/收银/清洁/实验室包明确排除这些相同本地对象/阶段。若完整原柜台源已包含同一设备，组合前须实际按阶段分离或明确唯一设备源纳入；重叠未知保持不完整。 | ghg-product |
| support_method | all inventory rows | 实际共享支付/管理事件按实测各行处理秒/全部行处理秒分配，失败保留在源内。网络唯一连接区间按全部受益方预留端点连接秒分配实际源小时。独立安防采集使用实际供应商单位活动n及每原始向量B/D，并冻结包含空预留区的互斥视场m2×时间图。后续存储按全部保留数据包实测字节×时间分配并保留原采集图，绝不因后续存储重新分配采集制造。使用字节和秒，明确十进制GB=10^9字节或GiB=2^30字节。日常质检资源按实测直接源量或同事件实测处理时间分配；科学方法开发研究须预先独立。供应商阶段不兼容或缺少实际n/D/图时为不完整，不由建模者另选驱动量。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_goods | retail | failed_pack; service_out | 原包及保管台账 | original_ID; event_ID; article_ID; region; lot; specification_revision; textile_pair_ID; case_ID_1; case_ID_2; original_wrapper_ID; carton_ID; supplier_original_count; source_BOM; supplier_direct_original_textile_kg; supplier_direct_original_wrapper_kg; original_receipt_gross_kg; source_vector_mode; supplier_B_x; supplier_D; assigned_secondary_vector_x; secondary_source_count; secondary_assigned_count; original_W_i; original_I_i; responsibility; final_valid; Q; N_F; W_F; I_F; N_F_status; zero_failure_evidence_ID; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; physical_state; acceptance_event_ID; acceptance_revocation_ID; financial_only; return_purpose; pool_ID; version; actual_count; actual_dimensions_cm; observed_label; actual_component_BOM; tare_instrument_ID; supplier_record_ID; measured_receipt_temperature_C; measured_receipt_RH; scope_evidence_ID; route_absence_ID; qa_sample_ID; qa_job_ID; lab_sample_dispatch_kg; lab_sample_return_kg; sample_frame_ID; random_selection_record_ID; secondary_source_vector_x; fibre_chain_record_ID; constituent_measured_kg; fraction_basis_ID; sample_selection_n; sample_frame_count; random_seed_record; selected_original_ID; condemnation_event_ID; transfer_ID; state_transfer_ID; logger_ID; climate_record_ID; climate_timestamp; temperature_C; relative_humidity_percent; climate_clock_ID; climate_clock_calibration_ID; climate_sensor_calibration_ID; configured_cadence_s; cadence_effective_start; cadence_effective_end; observed_gap_start; observed_gap_end; gap_coverage_status; label_condition_source_ID; acceptance_condition_source_ID; actual_temperature_limit; actual_RH_limit; limit_unit; limit_time_basis; response_qualification_ID; climate_original_owner_map_ID; receiving_balance_asset_ID; receiving_tape_asset_ID; instrument_calibration_record_ID; logger_zone_ID; clock_offset_s; temperature_uncertainty_C; RH_uncertainty_percent; coverage_interval_start; coverage_interval_end; calibration_check_time | 对每个供应商原包建立唯一 original_ID，并确认具有声明正整数件数 n_g 的已识别枕套、实际标签/批次/地区及实体床品专门店柜台证据；原包计数与全部 case_ID 分开。使用校准天平逐原包测量入场毛质量，并保留供应商对同一原件在包装前直接称量的净织物质量、完整外包装质量、实际完整物料清单和供应商数量/向量。不得以目录 0.28 kg、纤维百分比、标称尺寸或样本均值代替逐原件源质量。供应商直接记录缺失时质量/物料清单不完整；本 PCR 不设推断未开封净质量的抽样分支。用校准尺量实际尺寸并核查数量、封装、污损及标签是否符合该货号；全期温湿度是实际储存质量记录，护理温度不是零售运行参数。追踪每次真实交接/退回/转移、最终验收、撤销及独立财务调整。拆封但完整退回的一包枕套在处置前仍可属商品；拆封不等于废物。记录实际接收方及全部声明织物件；缺件/拆分材料路线须先补充对齐扩展。原包装和二级纸箱另建历史账。供应商完整组合向量与原包向量加二级包装向量互斥。日常独立实验室牺牲样品使用预先声明的同质批次原件 ID 抽样框，记录不放回简单随机选择；每个选中原包实际归 F，不用于估计未测原件的净质量。保留实际任务/尝试及每次样品发运/退回/去向，不假定成功结果。 预先确定检验目的及独立随机抽取的实际原件数 sample_selection_n，抽样框 sample_frame_count 覆盖该同质批次全部 original_ID，保存随机种子及选中名单，不能按检验成败删样本；这不用于未测原件质量扩展。整包牺牲在实际报废决定时仅记一次 condemned，进入待处样品库存；真实实验室交接仅在 lab_sample_dispatch_kg/component_lab_exit_kg/sampled_exit_kg 对应台账移出一次，不能又记相同 component_dispatch_kg 或整包废物发运。 receipts 仅指供应商实际入商品库；customer_returns 仅指顾客真实完整包返还，不包括状态更正或实验室样品返还。internal_in/internal_out 按相同 transfer_ID 成对记录并在汇总消除；gross_customer_handovers 包含全部实际已验收/未验收交付；supplier_returns 是商品真实退供应商；condemned 是商品转待处库存的一次内部状态转移。实验室返样仍属样品/待处库存，不列 customer_returns；任何重新入商品库须独立真实状态转移和验收记录。 全期储存质量核查按每个服务区和冻结原责任图，导出每台实际记录仪所有 climate_record_ID、climate_timestamp、temperature_C 和 relative_humidity_percent。记录传感器/时钟 ID、校准时钟偏差及传感器不确定性/核查证据、实际 configured_cadence_s 及其生效区间、每个观测缺口起止和覆盖状态。采样节奏及位置依据实际标签/验收的时间与条件要求预先固定，并在 response_qualification_ID 中独立证明记录仪响应/区域覆盖；保留全部原读数，不插值，也不能用收货读数替代。全池营业/闭店/闲置期间均须按已证明采样节奏完整覆盖时刻；缺口、区域响应未知或限值证据缺失均保持不完整。label_condition_source_ID/acceptance_condition_source_ID 指向实际带日期原文、actual_temperature_limit/actual_RH_limit、limit_unit 和 limit_time_basis；原文无数值限值时披露该原文事实及实际观察条件，不虚构阈值或借用护理温度。适用性/验收条件未知不能宣称已经核实。receiving_balance_asset_ID/receiving_tape_asset_ID 将实际门店仪器连至其命名资本记录和校准证据。 | Item(s) 原包与枕套数分开；kg 原毛质量/织物/包装及实验室载体；cm 尺寸；C 温度；% RH；比例/各源交换原单位；气候记录 UTC 时刻；配置节奏/缺口 s；温度 C；相对湿度 %；实际限值单位/时间基准按原文；时钟偏差 s；温度不确定性 C；相对湿度不确定性百分点；覆盖/核查 UTC 时刻 | 逐收货/保管/验收/质量检验事件及截止修订；按预先证明的配置节奏导出每个实际温湿度样本、每次缺口/节奏修订及每次仪器校准 | 全池及原件后期更正历史 | 实际门店、供应商同原件直接记录及真实接收方 | 每参考流 | 校准；实际原件 ID/物料清单；完整保管/验收/源历史；独立盘点 |
| cp_power | retail | electricity_in | 实测源台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version; register_reset_ID; replacement_meter_ID; interval_start; interval_end; included_submeter_ID; clock_calibration_ID ; d_h | 在实际电表边界测量所有营业/闭店/闲置区间，校准时钟/电表且仅用一种积分模式；按shared_method映射不重叠运行/闲置/固定源及全部受益方。保留签署电路及全期路线缺席证据。 电表模式保留实际初末读数、复位、更换及区间边界；记录仪模式保留校准的平均有功 W 和秒。两模式互斥。 | kWh; W; s; m2; h; 比例; MJ | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 实测源台账 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_stage_ID; clean_source_extent; clean_source_raw_x; clean_source_exchange_unit; clean_original_owner_ID; clean_original_pool_ID; clean_original_version; clean_source_proof_ID; clean_included_layers; clean_original_source_ID; clean_original_stage_ID; clean_original_native_activity; clean_original_native_D; clean_original_vector_x; clean_original_vector_units; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; clean_independent_all_source_x; clean_source_portion_ID | 在实际预约时点测定原合同 clean_job_ID/pass_ID 水平表面多边形 m2，冻结正 R_clean_job_m2、D_clean_job_m2=R_clean_job_m2、原合同及全部受益方完整互斥预留面积图，独立签核。按 cleaning_attempt_ID 及唯一 clean_source_stage_ID 保留实际预约/路途/准备/运行/失败/取消/未用预留资源，不套成功任务预期向量。逐属性/单位交换 x 记录 clean_source_extent=JOB 或 FINAL_OWNER：JOB 是尚未分至服务受益方 h 的实际原任务原始源贡献；FINAL_OWNER 是已分至一个精确原责任方/池/版本的实际原始贡献，须有 clean_original_owner_ID、clean_original_pool_ID、clean_original_version、clean_source_proof_ID 和 clean_included_layers。独立保留实际原源/阶段身份、原单位活动/D/向量及各交换属性/单位。运输/处理/资本先按各自控制性物理方法形成该精确任务或最终责任方原始贡献，保留每个已应用层证明。以完整原任务源记录的 clean_independent_all_source_x 独立核对 B_clean_job_all_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x)，覆盖全部失败/取消/未用预留资源。每个唯一 clean_source_stage_ID/clean_source_portion_ID 贡献记录仅有一个范围、至多一个精确责任方。同一原源/阶段的不同实际已分配部分保留不同部分 ID，合计须与该原源核对，不得重复同一物理部分。作业/完成面积只是独立结果质量核查，不是驱动量。纯直接预留不求共享比值，已分至目标的预留保留实际已分配量。排除商品残余物处理及本店电力、收货秤/尺、记录仪的相同生命周期阶段。 | 预留/作业/完成面积 m2（独立量）；几何 m；时长 h/s；份额比例；clean_source_raw_x 及各 B_clean_*_x：实际交换 x 属性/单位；原活动/原单位 D 与面积及每项向量交换单位分开；原责任方/源/阶段/证明 ID 是标识符 | 每个原预约及每次尝试/执行阶段/中止/取消和修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原预留/源/阶段证明；精确责任方/池/版本及已包含层证据；独立完整原任务向量守恒；阶段去重 |
| cp_waste | waste | intact_pack_waste; textile_pair_waste; wrapper_waste; carton_waste | 实测源台账 | treatment_source_mode; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; source_extent; carrier_ID; event_ID; owner_ID; source_ID; carton_ID; consignment_ID; attempt_ID; return_ID; carrier_state; gross_kg; tare_kg; D_intact_target; D_pair_target; D_wrapper_target; D_carton_target; D_g_target; D_g_consignment; m_g_target; all_m_g; m_g_source; R_g; U_g; D_provider; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; recipient; acceptance; treatment_stage; Q; pool_ID; version; stage_ID; portion_ID; interval_ID; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; original_ID; component_ID; source_component_kg; component_opening_kg; component_received_kg; component_returned_kg; component_internal_in_kg; component_customer_handover_kg; component_supplier_return_kg; component_internal_out_kg; component_dispatch_kg; component_lab_exit_kg; component_confirmed_missing_kg; component_state_change_kg; component_observed_close_kg; discard_decision_ID; intact_descendant_exclusion_ID; wrapper_BOM; actual_carton_BOM; state_pair_ID; component_portion_ID; endpoint_start_time; endpoint_end_time; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_calibration_record_ID; no_event_evidence_ID; endpoint_state; endpoint_temperature_C; endpoint_relative_humidity_percent | 逐运单校准称发运毛/皮重，独立记录处理前接收净入量及最终完整处理证据；分别保留全部真实发运/退回和同状态唯一U。独立称期初/期末、同一保留部分无事件状态变化、真实样品退出及接收方去向。不得由平衡倒推质量调整。 保留唯一原处理前部分入量质量及完成证明，使完整模式在源/运单/载体/责任各层使用U来源kg；在相同层级对每个部分/搬运阶段区间独立测时间加权实际部分质量及驻留秒。D/R/U、原部分责任图、实际原始n/B/D、完整同模式子分母及分配跳层证明独立保留；不得用全部接收R作完整beta或用仅质量作部分beta。 按实际物理状态/物料清单/唯一部分区分完整包、分离完整织物对、完整外包装和纸箱；分离外包装不再包含于 intact_pack_waste。源组分使用独立实际收货/库存/去向 kg，不用标称质量，也不由拆封自动推断废弃；实际废弃和发运门分开。 每个 state_pair_ID 保留相同 component_portion_ID/源/组分图、独立起止 UTC 时刻、毛质量及独立实测皮重 kg、端点天平 ID 和校准/核查证书、实际状态/温度/湿度。以全区间完整移动/处理/取样台账核实 no_event_evidence_ID：状态变化配对不得包含新增、移除、取样或未解决保管变化。两端均用经校准、分辨率适宜的秤重新称量同一保留部分，保留原始带符号测值/不确定性，不能由库存闭合推断任一端点。采集全池及原更正历史的每次配对和全部实测期初/期末库存；端点或无事件证明无效/缺失即不完整。 | D/R/U及部分/库存质量：kg；实际阶段驻留：s；完整处理驱动量：唯一U来源kg；部分/搬运驱动量：kg*s；份额：比例；ID：标识符，无物理单位；n_j_unit=D_j_unit：源n_j与供应商分母D_j的实际原始资源/服务参考单位，按每个真实源保留；B_j_exchange_units：每项原B_j交换的实际属性/单位，与n_j/D_j及驱动量kg或kg*s分开保留；端点毛/皮重 kg；端点 UTC 时刻；区间 s/h；端点 C 及 %RH | 逐真实移动、独立库存观察和每次无事件同部分起止配对，及原记录更正 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; logger_support; receiving_balance_support; receiving_tape_support | 实测源台账 | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_ID; physical_device_interval_ID; logger_interval_h; served_union_polygon_ID; served_union_m2; beneficiary_union_m2; logger_direct_device_h; logger_shared_device_h; logger_device_h_h; logger_all_union_m2; all_logger_device_h; channel_ID; channel_overlap_audit_ID; measurement_asset_ID; measurement_asset_type; measurement_asset_model; measurement_asset_BOM; measurement_interval_ID; measurement_interval_start; measurement_interval_end; measurement_direct_device_h; measurement_shared_device_h; measurement_reserved_seconds_h; all_measurement_reserved_seconds; measurement_device_h_h; all_measurement_device_h; measurement_owner_map_ID; instrument_calibration_record_ID; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 多通道记录仪采集一次实体设备区间及同时服务的并集几何，不对温度和湿度通道各记整设备小时；唯一划分按 logger_method。 在实际本店收货/质量检验/库存测量位置，逐实体资产/型号/序列号/物料清单识别台秤和完整卷尺并计数。逐受益方测唯一设备预留区间起止，含准备、失败尝试、校准及闲置/未用预留。冻结完整互斥的原设备时间责任图；onsite_measurement_method 仅把秒换为实体设备小时一次。保留实际校准证书/核查记录、完整原生命周期源/阶段原单位分母及全历史暴露修订，不能假定归独立实验室。 | m2; Item(s); m2*h; 设备*h; 比例; m ；h 实际记录仪区间；m2 服务并集及各受益方分区；本地测量区间 UTC 时刻及 h；预留秒 s；实体设备小时 设备*h | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测源台账 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit; z_m_x; D_m; external_source_native_unit; external_exchange_property_unit; complete_source_ID; complete_stage_ID ; d_h; all_driver; attributed_n | 测真实唯一网络区间、购物篮/管理事件行秒、图像帧、冻结视场图、字节×时间及独立日常检验事件。保留直接/共享模式、所有受益方、原始n/B/D及源阶段排除项。统计原始整包提交的唯一qa_job_ID任务，不统计已完成有效结果检验数。保留qa_attempt_ID、每个实际执行阶段、取消/失败/无结果状态、原单一任务责任方、实际阶段活动/单位及完整任务参考向量。测量整包样品交接及实验室所有实际样品/载体去向。实际实验室资源、样品处置、实验室资本、运输及样品处理仍在实测任务向量内；牺牲原包W/I仍属failed_pack及F运输，不在实验室向量重复。记录同单位实际帧数capture_n/capture_provider_D，核对独立CPE/路由器及NVR/介质合同/物料清单归属，并保留远端供应商资本/能源覆盖。不宣称现场安全或符合标准。 实际合同检验针对该完整枕套包：原件身份/标签/缺陷及实际委托的织物检验记录在 qa_job_stage；每个已执行阶段保留自身原始实测资源与方法范围，不套通用成功检验因子。专门研究排除按 qa_boundary。 对完成聚合逐外部模块收集原归一化交换 z_m_x、其同一原始分母 D_m、原源/阶段 ID、活动原单位及各交换属性/单位；D_m 是该模块原量基准，不是本 PCR 的 Q。complete_method 从这些原字段计算 external_raw_m_x；core_raw_x 为本清单已有原分子和 F 制造展开，绝不再分配或再加。 | h; s; Item(s); 字节; GB*h; m2*s; 比例 ；z_m_x：实际x交换量/D_m；D_m：实际模块原始参考单位；external_exchange_property_unit：逐向量交换属性/单位 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 三个层级均实测源/运单/事件/责任方载荷×载货距离、发车前冻结因果容量×空驶距离、因果容量×有动力闲置时长。分别记录模式、实际限制kg/m3证据、完整互斥子分区、原预留及原始供应商n/B/D。保留实际已分配量、精确分配范围及每个跳层证明，未知/失败/未用记录不得重归一化。 | 载荷/预留容量：kg或有体积限制证据的m3；距离：km；闲置时长：h；载货/空驶驱动量：kg*km或m3*km；有动力闲置驱动量：kg*h或m3*h；份额：比例；n_s_unit=D_s_unit：实际供应商原始活动/参考单位（对应具名服务的t*km、vehicle*km或vehicle*h）；B_s_exchange_units：每项原向量交换的属性/单位，逐项保留，不以驱动量单位替代 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| direct_branch | all inventory rows | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及清洁R_clean_direct_h_m2/R_clean_shared_m2的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 所有含共享比值的公式均执行该明确分支，包含 logger_method 和 onsite_measurement_method：已证明共享项为零时，在计算前省略该项，不能用零乘未定义比值。共享量未知不等于零。精确已分配记录从实际已分配量起算，仅跳过有证据已经应用的层，并保留源/范围/单位/责任方/池/版本证明。shared_n/direct_n_h/d_h/all_driver 是各控制方法原字段的分单位别名，不是额外测量；使用该方法专属驱动量，不替换成通用驱动。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| climate_coverage_method | service_out | 逐实际记录仪/服务区/原责任区间，将每个 climate_timestamp 与预先生效的 configured_cadence_s、起止覆盖及原 response_qualification_ID 核对。保留完整按时序的 temperature_C/relative_humidity_percent 读数和实际时钟/传感器校准证据，不能只有收货读数。每个缺失时刻/区间均以 observed_gap_start/observed_gap_end/gap_coverage_status 明确记录缺口，不插值填补，也不能跨未解决缺口宣称全期覆盖。核对实际 label_condition_source_ID 及 acceptance_condition_source_ID、温湿度限值单位及 limit_time_basis 后才检查观测条件；原文无数值限值就记录该事实，不能转为护理温度或猜测湿度默认值。实际条件、源要求、区域响应、校准或节奏覆盖未知均保持不完整，不能据此判定合格验收。本规则检查记录，不推断商品损坏或新增排放。 | logger_ID; climate_record_ID; climate_timestamp; temperature_C; relative_humidity_percent; climate_clock_ID; climate_clock_calibration_ID; climate_sensor_calibration_ID; configured_cadence_s; cadence_effective_start; cadence_effective_end; observed_gap_start; observed_gap_end; gap_coverage_status; label_condition_source_ID; acceptance_condition_source_ID; actual_temperature_limit; actual_RH_limit; limit_unit; limit_time_basis; response_qualification_ID; climate_original_owner_map_ID; logger_zone_ID; clock_offset_s; temperature_uncertainty_C; RH_uncertainty_percent; coverage_interval_start; coverage_interval_end; calibration_check_time | 温湿度记录覆盖及实际验收条件证据状态 |  |
| service_method | service_out | Q=count(符合声明件数的原包验收且 final_valid 的不同 original_ID)；service_out=Q/Q=1 Item(s)。状态撤销从 final_valid 移除原件，不重复扣除。 | original_ID; final_valid; pool_ID; version; Q | 1 Item(s)；service_out |  |
| goods_method | failed_pack | N_F=count(当前责任为 F 的不同 original_ID)；failed_pack=N_F/Q。仅N_F>0时，才以供应商实际原件数/物料清单/参考向量构造均质每原件制造背景W_F/N_F并仅展开一次。若完整original-ID及当前责任证据证明N_F=0，则failed_pack输入不发生，且不计算W_F/N_F；保留该池/截止时间/版本的N_F_status、zero_failure_evidence_ID及完整原件ID/责任台账。失败状态未知或不完整不能当作零，并阻止采用该缺席分支。F入场I_F独立按transport_method恢复。保留仅商品数量平衡predicted_close=opening+receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemned-confirmed_missing。gross_customer_handovers按unique(original_ID,event_ID)统计已验收或从未验收的实物交付。residual=observed_close-predicted_close：正为未解释超额，负为未解释短缺；不得把residual加回实测期末数。隔离仍属商品。报废仅一次把商品转到待运废物，后续发运不能再扣商品。 original_W_i 使用实际完整原供应商向量：完整组合模式保留 supplier_B_x/supplier_D 且验证已含二级纸箱；仅原包模式按实测原包数，仅加 assigned_secondary_vector_x=secondary_source_vector_x/secondary_source_count 一次，使用完整有限正的同质同纸箱原包数量。已含纸箱的向量不得再加纸箱份额。两模式保留全部原源 ID/阶段和实物二级组分守恒；供应商标签假设不是环境份额。身份/数量/物料清单缺失或组分责任不同使该整包分支不完整。  supplier_D 为 supplier_B_x 对应的实际同质原包数量，保留每项向量交换的单位；仅原包模式 original_W_i=supplier_B_x/supplier_D+assigned_secondary_vector_x，完整组合模式 original_W_i=supplier_B_x/supplier_D。secondary_assigned_count 统计归属该源纸箱部分的精确原包数，secondary_source_count 统计该原纸箱全部实际同质原包受益方，含失败/未使用原件；每原件二级包装向量为 secondary_source_vector_x/secondary_source_count，每原件仅获一次。不得把整段多原件已分配纸箱向量加给每个原件，只合计不同原件部分。|original_ID; event_ID; article_ID; region; lot; specification_revision; textile_pair_ID; case_ID_1; case_ID_2; original_wrapper_ID; carton_ID; supplier_original_count; source_BOM; supplier_direct_original_textile_kg; supplier_direct_original_wrapper_kg; original_receipt_gross_kg; source_vector_mode; supplier_B_x; supplier_D; assigned_secondary_vector_x; secondary_source_count; secondary_assigned_count; original_W_i; original_I_i; responsibility; final_valid; Q; N_F; W_F; I_F; N_F_status; zero_failure_evidence_ID; opening; receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemned; confirmed_missing; observed_close; recipient; physical_state; acceptance_event_ID; acceptance_revocation_ID; financial_only; return_purpose; pool_ID; version; actual_count; actual_dimensions_cm; observed_label; actual_component_BOM; tare_instrument_ID; supplier_record_ID; measured_receipt_temperature_C; measured_receipt_RH; scope_evidence_ID; route_absence_ID; qa_sample_ID; qa_job_ID; lab_sample_dispatch_kg; lab_sample_return_kg; sample_frame_ID; random_selection_record_ID; secondary_source_vector_x; fibre_chain_record_ID; constituent_measured_kg; fraction_basis_ID; sample_selection_n; sample_frame_count; random_seed_record; selected_original_ID; condemnation_event_ID; transfer_ID; state_transfer_ID| N_F/Q；独立商品数量余差 | ghg-product |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h)；原始q以kWh计，electricity_in=3.6*E_h/Q MJ。功率记录模式q=sum(mean_W*delta_seconds)/3600000 kWh；区间kWh电表模式使用校准的终读数减初读数，二者互斥。不得对已积分区间再次积分。 本规则所有共享比值表达式均受 direct_branch 条件控制：已证明不存在/为零的共享部分在计算前省略，仅实际正共享部分才计算完整有限正同单位分母。实际已分配源量保留有证据的精确范围量，不用全源量替代或重复目标归属。 | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q | 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | 每个实际原合同 clean_job_ID/pass_ID 以预约时实测冻结预留表面固定 D_clean_job_m2=R_clean_job_m2>0。每原任务/原单位 D 及原池/版本独立保留。R_clean_direct_h_m2 是实际精确分至 h 的预留；已证明没有共享量时 q_clean_job_h=R_clean_direct_h_m2，不计算不存在比值。仅 R_clean_shared_m2>0 时用 q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2，其中 R_clean_all_m2=sum_all_h(R_clean_target_m2)=R_clean_shared_m2 为全部受益方（含失败/取消/未用预留）同任务完整互斥已知有限正预留面积图。直接/共享集合互斥，R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2。已精确分至目标/原池/版本的预留从其实际已分配量起算，不能用整任务量省略因子替代。R_clean_h_m2=sum_job(q_clean_job_h)；卡 cleaning_in=R_clean_h_m2/Q m2 记录原单位预留服务活动。其逐属性/单位源展开只能执行下列源阶段函数，不能用 q_clean_job_h 乘含精确责任方资源的整任务供应商向量。逐实际源阶段及相容交换 x 仅选一个 clean_source_extent。JOB 表示实际原始源贡献已归该完整原任务，但尚未分至受益方 h。FINAL_OWNER 表示 clean_source_raw_x 已实际分至精确 clean_original_owner_ID/clean_original_pool_ID/clean_original_version，并以实际原源/阶段、交换单位、已分配范围、clean_source_proof_ID 及 clean_included_layers 证明每个已应用层。按适用的 transport_activity/treatment_activity/capital_method 先形成 JOB 或 FINAL_OWNER 原始贡献；实际原单位活动/供应商 D、处理部分/模式或寿命份额已在其中仅应用一次。FINAL_OWNER 仅跳过已证明已应用的层；源/范围/单位/责任方/池/版本或层证据缺失即不完整，不能改为 JOB 或回填全源量。B_clean_unassigned_job_x=sum(仅 JOB 阶段的 clean_source_raw_x)。B_clean_exact_h_x=sum(仅精确匹配本 h/池/版本的 FINAL_OWNER 阶段 clean_source_raw_x)；其他责任方的精确资源不进入 h。B_clean_job_all_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x)=clean_independent_all_source_x，以完整原任务源记录独立核对，覆盖实际准备/路途/执行/失败/中止/取消/未用预留阶段，包含作业/完成面积为零情形。JOB 与精确责任方集合互斥，原源/阶段/物理范围记录不得重复或有未解释缺口，每个相容 x 分单位保留原始守恒。目标 h 的 B_clean_job_h_x=(q_clean_job_h/D_clean_job_m2)*B_clean_unassigned_job_x+B_clean_exact_h_x。仅未分配 JOB 资源承接预留面积份额。FINAL_OWNER 实际资源仅加一次，不再乘面积、供应商/原单位 D、寿命份额或责任因子，也不能回填其整任务/全源量。RETAIL 按 complete_method 仅接收一次 sum_job(B_clean_job_h_x)/Q 作为清洁逐属性/单位原始贡献，不再作目标归属。不能为原单位卡构造统一全任务 B/D 因子；即使 q_clean_job_h 为零也不能删除有证据的实际精确责任方阶段。作业/完成面积仅独立结果质量核查，不作分母、成功因子或删除资源理由。实际完整源边界保留配方/水/工具/洗涤/清洁自生废物废水/人员设备运输/资本/终结阶段，排除已列门店电力/本地仪器/记录仪相同阶段和商品残余处理，不重复所含水/化学品/废水。合同价格不是生命周期清单。 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_stage_ID; clean_source_extent; clean_source_raw_x; clean_source_exchange_unit; clean_original_owner_ID; clean_original_pool_ID; clean_original_version; clean_source_proof_ID; clean_included_layers; clean_original_source_ID; clean_original_stage_ID; clean_original_native_activity; clean_original_native_D; clean_original_vector_x; clean_original_vector_units; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; clean_independent_all_source_x; clean_source_portion_ID | R_clean_h_m2/Q m2; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; sum_job(B_clean_job_h_x)/Q | ghg-product |
| waste_method | intact_pack_waste; textile_pair_waste; wrapper_waste; carton_waste | 每个互斥载体状态g，D_g_target为实际实测目标独占发运净kg，或D_g_consignment*m_g_target/all_m_g，其中all_m_g=sum_all(m_g_source)>0来自独立测得完整同状态源质量；若供应商已分至目标/池/版本则保留实际已分配D_g_target，不能用整运单量。不得重复乘源比例。g=intact/pair/wrapper/carton 分别对应 D_intact_target/D_pair_target/D_wrapper_target/D_carton_target。output=sum(D_g_target)/Q kg；独立保留实测接收门R_g及其当前同状态源图，绝不由D推断R。待运废物predicted_close=opening_held+condemned_kg+actual_returned_kg-dispatched_kg-sampled_exit_kg+independently_measured_state_change_kg-confirmed_missing_kg；residual=observed_close_held-predicted_close，正为超额/负为短缺。不得由余差倒推状态变化或由湿重减少推断排放。U_g为按运单/尝试/退回/源追踪、最终完全处理的唯一同状态接收净kg，不能假定等于D。完整处理一次使用供应商U_g/D_provider向量；实际拒收/部分处理使用其实际活动/向量，不宣称完整处理。无移动状态修改替换原记录。 | D_g_target; D_intact_target; D_pair_target; D_wrapper_target; D_carton_target; D_g_consignment; m_g_target; all_m_g; m_g_source; gross_kg; tare_kg; R_g; U_g; D_provider; consignment_ID; attempt_ID; return_ID; source_ID; opening_held; condemned_kg; actual_returned_kg; dispatched_kg; sampled_exit_kg; independently_measured_state_change_kg; confirmed_missing_kg; observed_close_held; Q | 发运kg/Q；独立接收门及待运库存核对 |  |
| transport_method | all inventory rows | transport_activity是源/运单/事件/责任方方程、分模式驱动量、完整子分母及已证明分配范围跳层的唯一控制规则；其实际分层Inputs在此适用，不另设第二套分配规则，也不另选o_c_h。实际原单位供应商n_s/B_s/D_s及其单位与分配驱动量独立保留。F入场仅选择原F部分；供应商/顾客/废物退回保留所有真实尝试。核实精确载货/空驶/有动力闲置供应商覆盖；未覆盖阶段采用已有具名且互斥的loaded_transport/empty_transport/idle_transport活动。资产运输先入V_a再乘一次寿命比例，已覆盖阶段不在其他模块重复。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 分单位原始运输分子 | ghg-product |
| complete_method | all inventory rows | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_method/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum(S original original_W_i+original_I_i for matching x)/Q仅为可选另名系统；完整RETAIL不要求加入S。  core_raw_x 为已有电力、F 原制造及其他核心卡实际未归一化分子；external_raw_m_x=z_m_x*D_m，按原源阶段取得原量后才执行剩余一次归属。可选 GOODS 的 original_W_i/original_I_i 与 cp_goods 同名原字段。| core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; original_W_i; original_I_i | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; logger_support; receiving_balance_support; receiving_tape_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 logger_support 的 e_a_h=logger_method 得出的 logger_device_h_h，两通道共用一次实体设备区间；L_a/最终 all_history_e 在全部期间/受益方使用相同实体设备小时方法。 receiving_balance_support/receiving_tape_support 的 e_a_h=onsite_measurement_method 得到的 measurement_device_h_h，预期 L_a 和最终 all_history_e 使用同实体设备小时基准，全部历史受益方记录仅替换一次。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_device_h_h; measurement_device_h_h | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 逐实际源保留原单位provider_B_x/provider_D及actual_n；仅展开attributed_n/provider_D*provider_B_x一次。network_h_h=direct_n_h+shared_n*endpoint_seconds_h/all_endpoint_seconds（网络源实际小时）；payment_n_h=direct_n_h+shared_n*line_seconds_h/all_line_seconds（唯一原授权尝试）；admin_h_h对实际处理小时用相同行时间事件图。capture_n_h=direct_n_h+capture_n*FOV_m2_seconds_h/all_FOV_m2_seconds，使用包含空预留区的互斥冻结完整视场图。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*byte_seconds_h/all_byte_seconds)/(bytes_per_GB*3600)；GB的bytes_per_GB=10^9，不是GiB。每个存储数据包保留原采集图；存储不重分配采集。qa_n_h=sum(不同已提交 qa_job_ID 的 qa_job_owner_h)。一项原整包合同任务具有冻结且有证据的原用途单一责任方/池；qa_job_owner_h对该责任方为1，对其他已证明责任方为0，绝不由后期验收或S/F/T/O变化推断。中止/无有效结果任务仍按已提交任务统计；同一任务状态修改或重复qa_attempt_ID不增加任务数。每项任务qa_job_D=1 Item(s)，实际qa_job_V_x为所有尝试中唯一识别的已执行阶段资源向量之和，包括准备、预留/闲置、失败、取消处置、实际实验室运输及样品/载体去向。共享阶段资源用attributed_stage_n=qa_stage_direct_h+qa_stage_shared_n*qa_stage_reserved_seconds_h/all_qa_stage_reserved_seconds，执行direct_branch，使用全部任务受益方同单位实测预留处理秒完整分母，含未用/失败预留；然后仅展开attributed_stage_n/qa_stage_provider_D*qa_stage_provider_B_x一次。每个原任务绑定其自身实测阶段构成供应商向量qa_job_V_x/qa_job_D；相容原始量合计前保留独立任务/状态供应商记录。无有效结果或完成检验数为零不能删除实际阶段资源，也不得套用完整成功检验因子。独立订立的检验合同具有新qa_job_ID，但同一未开封原件实际再提交时仍保留实际qa_original_ID；仅实际新包使用新original_ID。所有重复尝试、真实发运/退回event_ID及样品处理保留原制造责任，不产生第二个F原件；sampled_exit_kg及actual_returned_kg对每次真实不同移动仅记录一次，状态修改不产生移动。仅共享源存在时按direct_branch计算完整正分母。网络排除另行记录的支付/管理/安防后台阶段。资本/本地电力排除仅针对已在building_support、shelf_support、counter_support、lighting_support、checkout_support、camera_support、admin_device_support或electricity_in中的精确原本店源/资产/阶段，须记录排除源ID及阶段。每个远端网络/银行/后台/采集/存储/实验室供应商自身必需的建筑、设备、能源、维护、运输及寿命终结仍由实际完整服务背景承担。不同供应商ID本身不能证明互斥。本地路由器/调制解调器/CPE生命周期仅归实际network_support端点连接合同，含真实完整对象/型号/物料清单、制造/安装、维护/更换、资产运输及终端处理；本地录像机/NVR/存储介质生命周期按相同完整对象要求仅归实际storage_support的GB*h合同。记录local_hardware_ID、hardware_owning_row、hardware_contract_ID及精确原hardware_stage；camera_support和checkout_support明确排除这些独立硬件对象，网络/存储排除已计量门店电力。完整服务向量须证明按capital_method分配硬件寿命、原始分母及全历史更正；源区间至SKU仅归属一次，已分至最终责任方的源量保留其实际已分配量。合同/物料清单/阶段覆盖缺失保持未验证，绝不设零或假定相机/收银包含它。采集单位为一帧实际已处理图像Item(s)：capture_n_unit=capture_provider_D_unit=Item(s)，capture_provider_D统计实际帧，不是任务或秒；使用实际采集provider_B_x/capture_provider_D向量，按实际不同frame_ID计数。直接frame_ID集合与原始共享源capture_n的frame_ID集合互斥，合并后与原源帧台账核对；capture_n为实测共享集合，不是直接细分后再计一次全源帧数。纯直接帧源不计算共享视场分母。qa_original_ID与cp_goods的original_ID为同一身份，不是新包身份。存储仍为上述十进制GB*h实际保留；不得从帧数或存储收费推断供应商向量。这些服务排除商品制造，F原件制造独立在failed_pack中。 质量检验运输和处理阶段分别使用 transport_activity 和 treatment_activity，逐层保留匹配原单位活动/驱动量；资产阶段用 capital_method。qa_stage_reserved_seconds 仅用于具有因果关系的同阶段处理/设备/人员资源，不能对已物理归属的源再乘目标份额。任务向量由实际源/阶段记录组装，不能仅从合同价格或检验数推断。 本规则所有共享比值表达式均受 direct_branch 条件控制：已证明不存在/为零的共享部分在计算前省略，仅实际正共享部分才计算完整有限正同单位分母。实际已分配源量保留有证据的精确范围量，不用全源量替代或重复目标归属。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; source_hours; direct_n_h; shared_n; line_seconds_h; all_line_seconds; endpoint_seconds_h; all_endpoint_seconds; capture_n; FOV_m2_seconds_h; all_FOV_m2_seconds; byte_seconds_h; all_byte_seconds; direct_byte_seconds_h; shared_byte_seconds; bytes_per_GB; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; scope; presence; owner_ID; pool_ID; version; Q; mode; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; hardware_contract_ID; hardware_original_denominator; hardware_source_owner; capture_n_unit; capture_provider_D; capture_provider_D_unit; frame_ID; qa_job_ID; qa_attempt_ID; qa_original_ID; qa_job_status; qa_job_owner_h; qa_job_stage; qa_stage_actual_n; qa_stage_provider_D; qa_stage_provider_B_x; qa_stage_direct_h; qa_stage_shared_n; qa_stage_reserved_seconds_h; all_qa_stage_reserved_seconds; qa_job_V_x; qa_job_D; qa_job_count_unit; z_m_x; D_m; external_source_native_unit; external_exchange_property_unit; complete_source_ID; complete_stage_ID | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 按持久源/路段/模式/池/版本记录映射源s -> 运单c -> 原事件e -> 原责任方h。固定capacity_basis=kg；仅有实际体积限制capacity_binding_evidence_ID时用m3，同一父分母不得混合kg与m3。三个层级保持同一source_mode。载货模式：d_s_c=payload_s_c*loaded_km_s_c；d_c_e=payload_c_e*loaded_km_c_e；d_e_h=payload_e_h*loaded_km_e_h，均采用每个子项实际载荷及实际路段距离。空驶模式：d_s_c=causal_reserved_capacity_s_c*empty_km_s_c；d_c_e=causal_reserved_capacity_c_e*empty_km_c_e；d_e_h=causal_reserved_capacity_e_h*empty_km_e_h；每个容量均为该次发车前在reservation_freeze_ID下冻结且与空驶有因果关系的预留量，包括失败/未用预留。有动力静止闲置模式：d_s_c=reserved_capacity_s_c*idle_h_s_c；d_c_e=reserved_capacity_c_e*idle_h_c_e；d_e_h=reserved_capacity_e_h*idle_h_e_h，采用实测闲置时长及该区间实际因果预留容量，包括失败/未用预留。空驶层不能复用载货载荷份额，任何闲置层均不能用距离0或只用时间。每个精确父项的all_d_s=sum_all_c(d_s_c)、all_d_c=sum_all_e(d_c_e)、all_d_e=sum_all_h(d_e_h)；alpha_s_c=d_s_c/all_d_s、beta_c_e=d_c_e/all_d_c、gamma_e_h=d_e_h/all_d_e，且o_c_h=sum_e(beta_c_e*gamma_e_h)。每个精确物理范围内核对all_d_c=d_s_c及all_d_e=d_c_e，缺口或重叠保持不完整，不得强行闭合。子记录构成父项实际同模式范围的完整互斥分区；共享分母须已知、有限、为正、同单位，不围绕未知子项重归一化。若完整zero_child_evidence_ID证明子项驱动量及已分配量均为零，该子项不发生交换，不计算其零分母后代比值；任何实际正活动或未知子项均保留，且除有证明的直接分配外保持不完整。有证明的纯直接层按direct_branch保留实际已分配活动，不计算零/不存在的共享比值。SOURCE模式从实际全源n_s开始：q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h)。CONSIGNMENT模式从精确源/路段/模式/运单实际已分配q_s_c开始，仅跳过有证明已纳入的alpha：q_s_h=sum_c_e(q_s_c*beta_c_e*gamma_e_h)。FINAL_OWNER模式仅保留精确源/路段/模式/事件/责任方/池/版本的实际已分配q_s_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个跳层及实际已分配量；较宽源或运单量绝不能仅省略因子就变成目标量。每个未证明下游层仍须一次使用同模式比值。支持/逆向事件责任在活动发生时冻结；后续商品S/F/T/O仅选择原商品入场I_F，不改写已发生支持/逆向活动责任。原始实际活动n_s/q与供应商B_s/D_s独立；仅展开q_s_h*B_s/D_s一次。t*km供应商的loaded_tkm_h=q_s_h（仅原始活动为kg*km时用实际kg*km/1000）；vehicle*km供应商的empty_vkm_h=q_s_h；vehicle*h供应商的idle_vh_h=q_s_h。完整供应商须有绑定源的载货/空驶/闲置活动及原分母证据，已覆盖阶段不得重复外加。 用n_s_unit=D_s_unit记录实际供应商参考活动单位，并以B_s_exchange_units记录每项原向量交换单位；分配驱动量kg*km/m3*km/kg*h/m3*h不能替代这些原单位。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | loaded_tkm_h; empty_vkm_h; idle_vh_h; 按模式逐层的alpha_s_c/beta_c_e/gamma_e_h | ghg-product |
| treatment_activity | intact_pack_waste; textile_pair_waste; wrapper_waste; carton_waste | 发运D_g_target、独立称量处理前接收R_g及唯一已证完整处理的原始入量U_g独立保留。以portion_ID及completion_proof_ID识别每个原同状态处理前入量部分p：仅该精确部分随后已证完全处理时，U_p才为其独立实测入量净kg；绝不是处理后灰、发运D、全部接收R或重复退回/尝试/状态记录。未证明完成就不能分配完整处理，实际失败/未知活动仍保留，完成状态未知为不完整。完整源j每一层都用U来源kg：u_j_c=sum_p_in_j_c(U_p)；u_c_g=sum_p_in_c_g(U_p)；u_g_h=sum_p_in_g_h(U_p)。p_in_j_c、p_in_c_g及p_in_g_h集合仅将同一源j/阶段及精确父运单/载体/责任范围内这些已完成原入量部分划成互斥分区。U_j_all=sum_all_c(u_j_c)、U_c_all=sum_all_g(u_c_g)、U_g_all=sum_all_h(u_g_h)；alpha_j_c=u_j_c/U_j_all、beta_c_g=u_c_g/U_c_all、gamma_g_h=u_g_h/U_g_all。拒收、未完成或仅接收的部分绝不进入这些完整U分母，原载体层及责任层也不例外。原事件责任来源为报废/丢弃时冻结的完整portion_owner_map_ID，不是后期销售或任意新责任方；未知部分来源不能靠已知部分重归一化填补。拒收/搬运/部分阶段资源源j固定实际stage_ID及实际物理部分区间：k_j_c=sum_p_interval_in_j_c(stage_mean_portion_kg*stage_portion_residence_s)；k_c_g合计该运单/载体相同实际阶段kg*s记录；k_g_h合计该载体/原事件责任方相同实际阶段kg*s记录。stage_mean_portion_kg是实测stage_portion_residence_s内独立观测的实际部分时间加权平均质量，不是旧收货kg或由平衡倒推的质量。保留实际阶段/状态/时间观测及变化，区间质量/来源不能解析则保持不完整。K_j_all=sum_all_c(k_j_c)、K_c_all=sum_all_g(k_c_g)、K_g_all=sum_all_h(k_g_h)；alpha_j_c=k_j_c/K_j_all、beta_c_g=k_c_g/K_c_all、gamma_g_h=k_g_h/K_g_all。同一精确父范围内，完整模式核对U_c_all=u_j_c及U_g_all=u_c_g，部分模式核对K_c_all=k_j_c及K_g_all=k_c_g；缺口/重叠保持不完整，不能强制修正。任何部分/搬运层都不能改用仅接收kg或仅责任参考kg份额。完整与部分源池须由实测物理互斥阶段/资源记录组成，与原源总量核对，同一资源不得在两模式重复；未拆开的全部接收供应商向量不能改标签冒充仅完整U源。每个共享分母覆盖该父项所有实际子项，须已知、有限、为正且模式一致（完整为kg，部分为kg*s）；保留拒收/失败/未用因果记录，不能隐藏未解释源资源。有zero_child_evidence_ID证明的零子项，其完整/部分已分配量为零，对该缺席分配不计算后代比值；拒收/搬运/部分真实资源仍保留在各自实际源记录，未知绝不当零。纯直接层按direct_branch用实际已证明分配量，不求0/0，也不另留建模者可选驱动量。实际n_j及原单位供应商B_j/D_j与这些驱动量独立。SOURCE：q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h)。CONSIGNMENT从实际已分配q_j_c开始，仅跳已证明alpha，保留beta/gamma。CARRIER从实际已分配q_j_g开始，仅跳已证明alpha/beta，保留gamma。FINAL_OWNER仅保留精确源/阶段/模式/部分/事件/责任方/池/版本的实际已分配q_j_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个已纳入层及实际已分配量；未证明下游层仅应用一次，全源量不能替代已分配量。实际归属原分子q_j_h*B_j/D_j仅展开一次。废物输出供应商把这些互斥完整/部分向量恢复为原始合计，仅相同身份/属性/单位相加，再除原发运D_g_target一次；输出D_g_target/Q展开为处理分子/Q。迟到处理更正用原历史发运分母及原责任方/池/版本，当期发运0不是新分母。不得对D或R统一套完整处理因子、由二者推断U，或在此废物输出旁再加重复产品处理输入。 用n_j_unit=D_j_unit记录该实际源资源/服务的参考单位，以B_j_exchange_units记录每项原向量交换的属性/单位；完整kg与部分kg*s仅为分配驱动量，不能替代原源或向量单位。 | treatment_source_mode; source_ID; treatment_stage; stage_ID; consignment_ID; carrier_ID; portion_ID; interval_ID; event_ID; owner_ID; pool_ID; version; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; D_g_target; R_g; U_g; Q; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units | q_j_h; q_j_h*B_j/D_j; 完整U来源kg或部分阶段kg*s逐层归属处理向量 | ghg-product |
| logger_method | logger_support | 对每台记录仪 physical_device_interval_ID，不论通道数，仅采集一次整集成设备区间 logger_interval_h。独占直接区间产生 logger_direct_device_h。已证明 logger_shared_device_h=0 时，区间归属设备小时等于 logger_direct_device_h，不计算 beneficiary_union_m2/logger_all_union_m2。仅实际 logger_shared_device_h>0 时，测绘固定互斥完整的同时水平服务并集；logger_all_union_m2=sum_all(beneficiary_union_m2，含空/失败预留)=served_union_m2 必须已知有限正，此时区间归属小时=logger_direct_device_h+logger_shared_device_h*beneficiary_union_m2/logger_all_union_m2。已精确分至责任方/池/版本的区间保留实际已分配设备小时及证明，仅跳过已包含归属。对区间归属值求和得 logger_device_h_h；直接/共享实体区间互斥，且 sum_all_h(logger_device_h_h)=all_logger_device_h。温度/湿度通道不得各获整设备小时，重叠服务区在并集中仅计一次。e_a_h=logger_device_h_h；预期 L_a/最终 all_history_e 以同实体设备小时划分覆盖全部寿命受益方，含闲置。capital_method 替换每个历史 fV 版本。共享量、几何、受益方或通道覆盖未知即不完整，不能当零或后选驱动。 | logger_ID; physical_device_interval_ID; logger_interval_h; served_union_polygon_ID; served_union_m2; beneficiary_union_m2; logger_direct_device_h; logger_shared_device_h; logger_device_h_h; logger_all_union_m2; all_logger_device_h; channel_ID; channel_overlap_audit_ID; e_a_h; L_a; all_history_e; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers | logger_device_h_h; e_a_h | ghg-product |
| onsite_measurement_method | receiving_balance_support; receiving_tape_support | 对每个实际 measurement_asset_ID（一台实体收货台秤或一把完整校准卷尺），保留原完整设备/物料清单原单位 D_a 数量及实际 measurement_interval_ID 起止。按原 UTC 秒测实体区间小时=(measurement_interval_end-measurement_interval_start)/3600。同一实体设备时间在全部实际受益方图中仅划分一次，含准备、失败、核查/校准及闲置/未用预留，不能逐称量/尺读数各记整区间。已证明纯直接区间用归属设备小时=measurement_direct_device_h，不求不存在比值。仅 measurement_shared_device_h>0 时用归属设备小时=measurement_direct_device_h+measurement_shared_device_h*measurement_reserved_seconds_h/all_measurement_reserved_seconds，all_measurement_reserved_seconds=sum_all(该区间完整互斥实测原受益方预留秒)>0，且已知有限。已精确分配设备小时保留实际已分配量及原源/责任方/池/版本证明。逐归属区间求和得 measurement_device_h_h，sum_all_h(measurement_device_h_h)=all_measurement_device_h；未解释余差/未知受益方不重分配。e_a_h=measurement_device_h_h；预期 L_a 和最终 all_history_e 以同实体设备小时方法覆盖全部寿命受益方和区间。capital_method 仅应用一次，真实校准/维护源向量先归原资产，保留全部历史替换差量；不能将余量归报废期，或把同一本地对象再计柜台/清洁/实验室。 | measurement_asset_ID; measurement_asset_type; measurement_asset_model; measurement_asset_BOM; measurement_interval_ID; measurement_interval_start; measurement_interval_end; measurement_direct_device_h; measurement_shared_device_h; measurement_reserved_seconds_h; all_measurement_reserved_seconds; measurement_device_h_h; all_measurement_device_h; measurement_owner_map_ID; instrument_calibration_record_ID; D_a; D_a_unit; e_a_h; L_a; all_history_e; source_ID; owner_ID; pool_ID; version; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers | measurement_device_h_h; e_a_h | ghg-product |
| component_stock | intact_pack_waste; textile_pair_waste; wrapper_waste; carton_waste | 逐实际源 component_ID（枕套j（j=1..n_g）、带所附标签/胶的外包装、二级纸箱）保留源起始当前状态及每次真实毛移动，独立称量同状态净 kg。component_predicted_close=component_opening_kg+component_received_kg+component_returned_kg+component_internal_in_kg-component_customer_handover_kg-component_supplier_return_kg-component_internal_out_kg-component_dispatch_kg-component_lab_exit_kg-component_confirmed_missing_kg+component_state_change_kg；component_residual=component_observed_close_kg-component_predicted_close，正为未解释超出、负为未解释短缺。报废/拆封是内部状态转移，不再产生组分出口。intact_pack_waste 内织物/包装移动共用其唯一实物部分 ID，不另产生额外发运。组分 state_change 使用同一保留已识别部分在无事件区间的独立端点配对称量，不由闭合倒算或护理/纤维标签推断；当前水分状态变化不改写原供应商基线 W。已知缺失不虚构处理，未解释残差保持不完整。各库存/保管/商品账均区别于最终服务 Q 和 S/F/T/O 源责任。 仅对合格无事件同部分配对，component_state_change_kg=sum_pair((endpoint_end_gross_kg-endpoint_end_tare_kg)-(endpoint_start_gross_kg-endpoint_start_tare_kg))。保留源/组分/部分身份、起止时刻、状态、独立实测皮重及 no_event_evidence_ID；配对不得重叠或重复使用同一部分时间区间。已知真实新增/移除/取样仍属独立移动项，不进入该差值。相匹配合格待处库存部分仅汇总一次为 independently_measured_state_change_kg；这是独立观察，不是闭合调整。 | original_ID; component_ID; source_component_kg; component_opening_kg; component_received_kg; component_returned_kg; component_internal_in_kg; component_customer_handover_kg; component_supplier_return_kg; component_internal_out_kg; component_dispatch_kg; component_lab_exit_kg; component_confirmed_missing_kg; component_state_change_kg; component_observed_close_kg; discard_decision_ID; intact_descendant_exclusion_ID; state_pair_ID; component_portion_ID; endpoint_start_time; endpoint_end_time; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_start_balance_ID; endpoint_end_balance_ID; endpoint_calibration_record_ID; no_event_evidence_ID; endpoint_state; endpoint_temperature_C; endpoint_relative_humidity_percent | component_predicted_close; component_residual |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | all inventory rows | 绑定前每行须有精确实际身份/类型/状态/属性/单位及官方原件直读UUID证据，不推断UUID。未绑定候选行须完成相应数量及供应商边界。 | 逐行原件及回执；实际供应商向量 |
| coverage_gate | all inventory rows | 已知缺席须有全期直接/共享/房东证据；未知为不完整。实物总移动、最终有效验收及S/F/T/O责任独立。所有协议flow_role行必须属于其过程，复用台账ID且不重复归一化。 | 签署完整台账；协议审计；修订历史 |
| support_gate | all inventory rows | 资本、运行、信息技术/安防/支付/管理、清洁、日常质检、运输及实际废物源行满足complete_method前不得宣称完整RETAIL；独立审核前科学审核保持待定。 | 具名原子支持记录；向量阶段去重；审核记录 |
| pack_gate | failed_pack; service_out | 核实一原包包含其声明件数的完整枕套；标称尺寸/纤维标签/包装重量不证明实测净质量、完整物料清单、再生比例环境份额、实际专门店或供应商 LCI。保持整包源守恒及完整组合/二级包装互斥模式。不默认科学或消费者安全批准。 | 实际供应商原件、包装前直接称量/物料清单及独立门店/批次/验收证据 |
| state_gate | intact_pack_waste; textile_pair_waste; wrapper_waste; carton_waste | 分别审计 component_stock、waste_method 和 treatment_activity：实际废弃、同状态 D/R、唯一处理前入场且已完成 U 及部分 kg*s 阶段源；完整包/后代不重复，拆封退回不自动当废物。未完成/拒收阶段保留资源和原责任方。 | 实际签署接收方/部分/完成证据；独立源/库存称量及阶段/时间记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_identity | 所有清单行 | 执行 scope/route/pack_gate 及全部类别限定信息；分类涵盖271/273/279不把本准入棉织枕套包类别扩展到绳缆、窗帘、纱线或服装。 | un-cpc-62232; ikea-dvala-70621162 |
| validate_ledgers | 所有清单行 | 独立核对原包数、全部枕套 ID、组分 kg、待处废物 kg、样品转移、当前验收及 S/F/T/O；消除匹配内部转移 ID 并保留零产出批次。无移动状态变更不是实物移动。带符号残差与已知缺失分开。 |  |
| validate_complete | all inventory rows | 要求精确兼容原始源合计后除Q一次；所有阶段责任、供应商分母、资产历史替换、不重复分配及双语行/规则/协议/输入一致。缺失模块/身份/未知观测均明确保持不完整，不得默认通过。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成全部固定源及身份核实后的同原装枕套包专门店 RETAIL；可另建 GOODS |
| excluded_use | 整个家用纺织品零售叶；仅制造；家庭洗护；现场改制；将不完整支持当完整 |
| required_metadata | 货号/批次/地区/原包及完整物料清单；实际渠道/门；池/Q/截止日/版本；供应源/二级包装模式；S/F/T/O；全部实际供应商/原单位分母及阶段重叠 |
| required_quality_disclosure | 未绑定流身份；未验证实际支持/供应商包及数量；独立观察残差；科学审查待完成 |
| update_trigger | 实际货号/物料清单/包装/路线/供应商/寿命/源变化；后期验收/退回/处理更正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62232 | official_guidance | United Nations Statistics Division, CPC Version 3.0, 62232, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62232 | 实际解释注释：271/273/279类货物贸易；仅采用其中更窄的制成家用床品范围 |
| ikea-dvala-70621162 | handbook | IKEA, DVALA pillowcase white 50x80 cm, article 706.211.62, https://www.ikea.com/gb/en/p/dvala-pillowcase-white-70621162/ | 实际两件包、标称尺寸及棉标签/护理规格；不作为净质量、完整物料清单/LCI、实际批次/门店或零售运行值 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF p.65, printed p.63, Tables 9.1/9.2, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅采用优先细分及物理关系分配的一般原则；具体驱动量/公式和门由 PCR 采集设计确定，不宣称完整标准符合性 |
