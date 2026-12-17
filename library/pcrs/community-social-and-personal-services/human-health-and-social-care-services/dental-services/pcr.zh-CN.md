---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.dental-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 牙科服务

## 1. 范围与适用性

本PCR覆盖完整牙科服务类别：常规检查、牙病诊断及预防、龋病及口腔疾病或异常治疗、牙周、儿童牙科、牙髓、重建修复、正畸与口腔外科；明确包括医院为住院患者提供的牙科手术。不能仅因场所将其改归外科或其他住院服务。学校、企业、照护机构附属诊所及独立诊室均在范围内，跨机构、品牌、设备和真实路线。[un-cpc-2025]

对象为已交付牙科临床功能，不是单独牙冠、种植体、矫治器或材料的销售制造；这些产品及技工制作作为具自身真实参考量的上游投入。非牙科医疗功能及独立护理、救护车或一般医院服务保留真实范围；仅计入牙科病例所用归属支持，引用组件供应时替代重叠资源。边界不明的功能须对照原始牙科定义审查，不按地点或发票名称选择。[un-cpc-2025]

采集前固定service_family、具体临床任务或指征及疾病严重度层、牙列年龄组、牙位部位牙面牙根或牙弓范围、材料修复体或矫治器规格、技术影像及麻醉路线、service_mode为single_visit或bounded_course、实际起止和完成交付质量结局。疗程涵盖所声明阶段及就诊；进行中疗程不得呈现为已完成完整疗程。已完成有界阶段可按自身明确功能接口单独建模。修订重做、失败及拆封未用资源仍须归属或保留核对残余；完成不是治愈或保证修复体寿命。

| service_family | 必需物理功能分层 |
| --- | --- |
| preventive_diagnostic | 检查或预防任务、牙列牙位范围、患者需求、实际影像及交付 |
| periodontal_endodontic | 牙位牙面、牙周或根管功能与严重度、处理根管及实际阶段 |
| restorative_prosthetic | 牙位缺损范围、修复体设计材料、固定或可摘范围及临床安装 |
| orthodontic | 牙颌功能需求、牙弓矫治器路线、阶段或疗程范围及全部实际就诊 |
| oral_surgery | 具体口腔手术、部位、复杂度、麻醉及复苏或住院支持范围 |

不同功能、部位、原生范围、材料状态或服务模式不是可互换牙科计数。分别保留真实牙数、材料质量、椅旁或操作分钟、影像范围、就诊次数及相关复苏床小时。加权机构组合须声明病例构成，不能视为一个普遍可比牙科服务。环境比较须匹配功能质量并有明确随访或耐用性证据，不规定通用材料寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.dental-services |
| classification_refs | CPC 3.0 93123; exact |
| covered_products | 第1节完整牙科临床功能，包括住院牙科及口腔外科 |
| excluded_products | 单独产品制造销售、非牙科临床功能及重复计算的独立支持 |
| representative_product | 一个有明确功能牙位材料范围、质量终点及模式的完成牙科病例；非全部牙科的数值代理 |
| production_route | 评估及明确计划 → 实际牙科任务及所需诊断麻醉 → 交付或明确疗程终点；并行再处理和实际废物交接 |
| market_state | 已交付明确临床服务；费用、牙冠或矫治器销售量不等于完整病例 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付一种明确功能、牙位材料范围及质量的牙科服务 |
| How much | 一个同层完成牙科病例，明确为单次就诊或有界疗程及真实范围 |
| How well | 保留实际临床规范、交付物、质量及结局，不将不同路线或材料默认临床等效 |
| How long or cycle | 声明起止、全部包含就诊和阶段、实际椅旁及支持时长、交付终点及随访范围 |
| reference_flow_link | `dental_case` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的明确牙科服务病例 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | service_family及临床功能指征; 疾病及年龄牙列层; 牙位部位牙面牙根牙弓及数量; 材料产品设计规格; 实际技术影像麻醉; service_mode及全部阶段就诊; 时间及终点; 质量交付结局; 住院或支持接口; 机构地区时期; 供应参考与阶段; 资产寿命; 废物及缺口 |

全部限定信息进入元数据。计数属性及单位组仅支持量纲，不建立牙科产品流UUID；兼容直读前该参考保持未解决。就诊、治疗牙、矫治器或椅旁小时不能用通用系数换为完整疗程。[ghg-product-2011]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| case_count | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_case核对完整匹配病例数N >0；原始服务产出N，归一产出1，不再除1。 |
| native_separation | dental_case | 原生范围量 | declared native unit | 牙数、材料质量、就诊次数、时间及影像范围分别保留，影像患者剂量不换成电量，完整疗程不以就诊数直接替代。 |
| conversion | all inventory rows | 实际流量纲 | declared row unit | 计数转质量用匹配实物的有证据单位质量，长度转质量用匹配弓丝等实际线密度；体积用匹配正密度及气体温压，制剂与成分分开；kWh至MJ仅乘3.6一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已明确任务和患者牙列状态的牙科病例开始；患者身体及原有修复体不被当作新制造产品 |
| starting_condition_role | foreground_start |
| product_classification_scope | 跨场所完整牙科功能，含住院牙科及口腔外科，按病例真实范围建模 |
| recursive_input_rule | 分包同类任务、影像、麻醉或技工输入按真实功能参考和阶段只计一次，移除父病例已含资源 |
| upstream_dataset_requirement | 逐项真实材料药品产品制造、设备场所生命周期、公用工程及再处理和废物处理供给 |
| disclosure | 功能部位材料、就诊疗程接口、所有支持及供应覆盖、寿命和分配、旧材料移除、处理去向及数据缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_function | 纳入所声明功能的实际检查预防、治疗修复、所需影像麻醉复苏及相关住院支持；住院牙科保持牙科身份，但独立支持不得再次计完整住院。 | un-cpc-2025 |
| boundary_reprocess | 实际复用品制造寿命与每次清洗包装再处理分开；保留器械相容说明和循环监测及失败召回，不把牙科手机表面擦拭当作已完成其所需再处理。 | cdc-dental-reprocessing |
| boundary_suction | 纳入抽吸、管路清洁、真实水量和材料污染及分离处理，汞合金移除区分原有材料与新供给。分离器污泥、未用汞合金、废药液和余下抽吸废水分流，各有真实接收处理，不假定捕集率或把污水转移当现场环境释放。 | epa-dental-effluent; who-healthcare-waste-2024 |
| boundary_support | 包含归属待机压缩真空、场所设备寿命及维护；供应完整模块或拆阶段互斥。记录实际运输及患者就诊出行模块或排除，未纳入不等于零负荷，不宣称完整终身口腔路径。 | ghg-product-2011; fda-xray-imaging |

## 6. 过程清单结构

这些精简条件原子例子覆盖关键路径，不是通用套装。具体制剂材料设备是作者初始化候选，须有真实组成、临床使用及直读身份；引用方法不验证身份、剂量或通用使用。每种其他实际粘接酸蚀冲洗清洁润滑剂、麻醉药、防护、包装、合金、矫治组件、燃料制冷剂污染物及废物均须分列。有证据物理缺失路线才不适用，适用未测交换为缺失非零；真实附加燃料或冷却回路须有自身物理平衡，采购或补充不建立排放。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| dental | 明确牙科临床病例 | required | 所选病例真实功能及逐行条件；无默认材料或设备 | foreground_production | per reference flow |
| assets | 真实影像复用器械及场所 | required | 所选病例真实功能及逐行条件；无默认材料或设备 | foreground_production | per reference flow |
| reprocess | 真实再处理及废物交接 | required | 所选病例真实功能及逐行条件；无默认材料或设备 | foreground_production | per reference flow |

### 过程：明确牙科临床病例（`dental`）

#### 输入

##### 产品流

###### 电力，交流电（`dental_power`）

计量实际牙科设备、抽吸真空、压缩机、影像及归属诊所支持负荷，包括待机；排除另记的再处理电量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：能量 / kWh
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utility`

###### 牙科供给设备用水（`dental_water`）

记录实际供水等级及质量、冲洗和管路维护用量，区分循环水、患者体液和另计再处理水。

- 选定流：牙科供给设备用水
- 流属性/单位：体积 / 立方米
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 氟化钠牙科涂料（`fluoride`）

条件性预防诊疗制剂候选；需真实产品组成浓度及耗用涂料，不规定通用氟剂量。

- 选定流：氟化钠牙科涂料
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 树脂基牙科修复复合材料糊剂（`composite`）

仅适用实际修复路线；识别制剂和牙位牙面范围，称量发出、退回及废弃糊剂；其他粘接或酸蚀剂另建交换。

- 选定流：树脂基牙科修复复合材料糊剂
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 胶囊装牙科汞合金（`amalgam`）

仅适用声明地点时期实际使用的充填；记录供给制剂及实测汞分数，分开胶囊包装。移除旧充填不意味着新购汞合金。

- 选定流：胶囊装牙科汞合金
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_mercury`

###### 牙胶根管充填尖（`gutta_percha`）

仅适用实际牙髓治疗制剂及牙根根管范围；记录牙胶尖质量、切除废料，其他真实封闭材料分别记录。

- 选定流：牙胶根管充填尖
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 氧化锆牙冠（`crown`）

仅适用实际氧化锆牙冠；保留牙位设计、安装质量及技工制作阶段；完整牙冠供应清单替代已含制造，不替代临床安装工作。

- 选定流：氧化锆牙冠
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 聚甲基丙烯酸甲酯义齿（`denture`）

仅适用实际可摘义齿设计及牙弓牙数范围；记录组成和供给质量，不假定其他基托或人工牙材料等价。

- 选定流：聚甲基丙烯酸甲酯义齿
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 不锈钢正畸弓丝（`archwire`）

仅适用匹配真实正畸阶段；记录弓丝规格、发出安装切除质量及疗程更换弓丝；其他矫治组件另建卡。

- 选定流：不锈钢正畸弓丝
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 钛牙科种植体植入部件（`implant`）

仅适用实际指定种植路线；保留材料设计、部位、植入部件质量及供应阶段；基台和修复牙冠为不同组件。

- 选定流：钛牙科种植体植入部件
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 利多卡因牙科注射液（`lidocaine`）

仅适用真实局麻制剂，包括浓度及共配成分；区分药液、药筒包装、给药、可用退回和弃液。

- 选定流：利多卡因牙科注射液
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 丙泊酚注射乳剂（`propofol`）

仅在声明病例真实镇静或麻醉使用时纳入；记录制剂、临床范围及残余，不作为通用牙科麻醉药建议。

- 选定流：丙泊酚注射乳剂
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 牙科镇静用氧化亚氮（`n2o`）

仅实际供应时纳入；记录该物质库存、交付及管道钢瓶损失、回收和真实销毁，不设默认流量或诊疗时长。

- 选定流：牙科镇静用氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`

###### 医用氧气（`oxygen`）

仅记录声明病例真实供氧，保留气体条件、质量、留存和供应损失范围，不把载气当作无负荷。

- 选定流：医用氧气
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_gas`

###### 不锈钢牙科注射针（`needle`）

仅适用真实一次性针设计及数量，质量独立于注射器、药筒及锐器容器材料。

- 选定流：不锈钢牙科注射针
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

###### 聚氯乙烯吸唾管（`saliva_ejector`）

实际使用该一次性设计时记录耗用质量、污染及去向；复用设计须有独立寿命和再处理记录。

- 选定流：聚氯乙烯吸唾管
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_material`

#### 输出

##### 产品流

###### 已完成的明确牙科服务病例（`dental_case`）

一个固定功能牙位材料范围的完成牙科病例，具声明单次就诊或有界疗程终点；原始产出为N个匹配病例，归一为一个。

- 选定流：已完成的明确牙科服务病例
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_case`

##### 基本流

###### 氧化亚氮，排入空气（`n2o_air`）

仅记录氧化亚氮特定真实空气排放，包括抽除后室外排气；总NOx不是N2O，购气或补充不是排放实测。

- 选定流：氧化亚氮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`

### 过程：真实影像复用器械及场所（`assets`）

#### 输入

##### 产品流

###### 牙科供给设备（`dental_unit`）

仅适用实际集成供给设备配置，保留制造维修及寿命服务驱动；运行电水和抽吸支持保留独立范围。

- 选定流：牙科供给设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 可复用牙科手机（`handpiece`）

仅适用实际牙科手机附件及有证据复用寿命；真实兼容再处理循环与按使用分配的制造分开。

- 选定流：可复用牙科手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 可复用不锈钢拔牙钳（`forceps`）

仅适用真实拔牙或口腔外科路线使用该器械，追踪配置、使用报废及验证再处理，不虚构复用次数。

- 选定流：可复用不锈钢拔牙钳
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 牙科X射线成像设备（`dental_xray`）

仅适用真实模态配置、检查部位及采集范围；保留运行待机和患者质量剂量记录，不将患者剂量换为电量。

- 选定流：牙科X射线成像设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 蒸汽灭菌器（`sterilizer`）

仅适用真实现场蒸汽灭菌；寿命制造与每次实测循环不同；完整外供再处理仅替代其覆盖设备及操作一次。

- 选定流：蒸汽灭菌器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

###### 牙科诊疗场所（`building`）

按有证据全寿命占用面积时间归属真实建造维修报废，牙科病例确含住院支持时纳入相关部分，不每年重置整栋建筑。

- 选定流：牙科诊疗场所
- 流属性/单位：面积 / 平方米
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_asset`

### 过程：真实再处理及废物交接（`reprocess`）

#### 输入

##### 产品流

###### 电力，交流电（`reprocess_power`）

计量真实清洗灭菌负荷及归属闲置、失败和召回批次，排除牙科或全诊所表计已含同一负荷。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：能量 / kWh
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_reprocess`

###### 牙科器械再处理用纯化水（`reprocess_water`）

计量真实清洗漂洗及范围内制汽供水；保留水等级纯化和循环，不把冷凝水当新供水。

- 选定流：牙科器械再处理用纯化水
- 流属性/单位：体积 / 立方米
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_reprocess`

###### 蛋白酶牙科器械清洗剂（`cleaner`）

仅适用真实兼容单一制剂，记录浓度、库存耗用及批次载荷；其他清洁消毒或润滑剂须具体分卡。

- 选定流：蛋白酶牙科器械清洗剂
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_reprocess`

#### 输出

##### 废物流

###### 待处理牙科抽吸废水（`suction_wastewater`）

计量真实抽吸和管路清洁排水，记录唾液血液、材料药品污染及接收方；分流汞合金固体和药物废物不再重复计入本流。

- 选定流：待处理牙科抽吸废水
- 流属性/单位：体积 / 立方米
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 含汞牙科汞合金分离器污泥（`amalgam_sludge`）

仅实际分离器污泥，注明湿干基、实测汞组成及回收处理接收方；不等于全部移除汞合金，也不假定捕集百分比。

- 选定流：含汞牙科汞合金分离器污泥
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_mercury_reprocess`

###### 未用胶囊装牙科汞合金（`unused_amalgam`）

仅真实不可回用未用制剂，区分可用退库、胶囊包装、来源汞及回收接收方。

- 选定流：未用胶囊装牙科汞合金
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_mercury_reprocess`

###### 未用利多卡因牙科注射液（`lidocaine_waste`）

记录真实弃液及浓度，区分可用退回、玻璃药筒及废针，并确认药品废物去向。

- 选定流：未用利多卡因牙科注射液
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 未用丙泊酚注射乳剂（`propofol_waste`）

仅纳入麻醉路线真实弃置乳剂，保留制剂身份及接收方，不假定下水道处置。

- 选定流：未用丙泊酚注射乳剂
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废不锈钢牙科注射针（`needle_waste`）

对真实废针锐器称量扣容器皮重，区分药筒注射器容器材料，追踪真实处理。

- 选定流：废不锈钢牙科注射针
- 流属性/单位：质量 / kg
- 数量规则：由匹配病例原始记录产生本卡原生总量，仅对未归属共享池分配；按第8节实际供应参考缩放后，仅按正N归一一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_native | 先按功能牙位材料及模式分层并直归实际发料或分表；共享椅旁设备、抽吸压缩和支持按有证据负荷时间或真实区域占用等驱动，仅未归属池接受份额。已归属批次资产或供应量不再乘第二份额，所有份额加残余核对总量。 | ghg-product-2011 |
| allocation_lifetime | 制造等价量不同于采购、期初在用存量和当前物理报废。全寿命累计份额涵盖所有用户时期、闲置预留及提前报废责任并保留修订，明确剩余份额；完整寿命闭账守恒至一。已按次分配寿命的原生服务和展开资产清单互斥。 | ghg-product-2011 |
| allocation_interface | 技工产品、分包影像麻醉、住院支持及再处理用真实功能参考与覆盖阶段；完整模块替代覆盖资源，不叠加第二个相同服务或制造。废料回收不是自动避免生产抵扣，须独立方法及真实去向。 | ghg-product-2011; epa-dental-effluent |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | dental | dental_case | 病例及临床范围台账 | 匿名病例ID；功能指征严重度；年龄牙列；牙位部位牙面牙根牙弓数量；材料设计；技术影像麻醉；模式；各次就诊时间与阶段；质量交付结局；住院支持接口；完整N | 核对完成临床记录及计划真实终点，保留失败重做和未完成疗程；影像记录真实模态协议、质量和适用剂量字段，不推定资源用量。 | Item(s); native counts; min; h | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_utility | dental | dental_power | 分表及负荷时间台账 | kWh原始表计；牙科抽吸压缩影像及支持负荷时间；电压组合地域；待机；全用户与病例组驱动；再处理重叠；供应R单位功能质量阶段版本 | 实测并核对直接与共享负荷及待机，已直归不再分配；原生供电与供应向量用真实参考匹配。 | kWh | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_material | dental | dental_water; fluoride; composite; gutta_percha; crown; denture; archwire; implant; lidocaine; propofol; needle; saliva_ejector | 逐物料制剂耗用台账 | 具体组成浓度基准；原始质量体积计数长度；匹配实测单件质量、线密度或批次密度；期初收货期末外退外转或发出内退；给药安装切余及废弃；包装覆盖；供应R单位功能质量配置阶段版本 | 分别核对制剂、成分、包装、安装及废弃；内部退回在期末体现不再扣减，采购不是耗用。 | kg; m3; Item(s); m | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_gas | dental | n2o; oxygen | 逐气体库存交付台账 | 气体；原始体积质量；温度绝对压力密度；钢瓶管道及机器交付；期初期末库存；损失回收销毁；病例时间；供应R单位功能质量阶段版本 | 按同物质、条件、地点时期核对真实耗用，不用通用流量、采购或补充量推定释放。 | kg | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_release | dental | n2o_air | 逐物种真实释放台账 | 原始组N2O投入、期初期末过程留存、有证据代谢转化、回收外转、实际销毁、其他去向及室外排气；采样方法与不确定性 | 实测或用有证据完整同边界平衡；抽除外排非销毁；总NOx不替代N2O，负值不明项须审查。 | kg | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_reprocess | reprocess | reprocess_power; reprocess_water; cleaner | 逐器械及批次再处理台账 | 实际器械及相容说明；清洗包装灭菌监测；装载、成功失败召回；原始kWh水量及逐清洁剂浓度耗用；全用户病例组驱动；供应R阶段质量及外包覆盖 | 读完整批次实测及物料账，保留失败召回和待机；手机及传感器等依真实要求再处理，不用表面擦拭替代所需过程。 | kWh; m3; kg | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_mercury | dental | amalgam | 逐汞来源及去向台账 | 新制剂质量与真实汞分数；期初期末未用库存、外部收货及互斥外部退货转移、发出及内部可用退库、废弃；实际移除旧修复体质量组成；期初期末管路分离器留存；新修复体保留；捕集污泥干湿基汞；废物废水其他真实去向；供应R及处理覆盖 | 逐来源核对汞和制剂质量，旧体移除不虚构新材料上游；核对分离器、旁路及废水真实接收，不用默认捕集或回收率。仅采集 dental 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg formulation; kg Hg separately | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_mercury_reprocess | reprocess | amalgam_sludge; unused_amalgam | 逐汞来源及去向台账 | 新制剂质量与真实汞分数；期初期末未用库存、外部收货及互斥外部退货转移、发出及内部可用退库、废弃；实际移除旧修复体质量组成；期初期末管路分离器留存；新修复体保留；捕集污泥干湿基汞；废物废水其他真实去向；供应R及处理覆盖 | 逐来源核对汞和制剂质量，旧体移除不虚构新材料上游；核对分离器、旁路及废水真实接收，不用默认捕集或回收率。仅采集 reprocess 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | kg formulation; kg Hg separately | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_waste | reprocess | suction_wastewater; amalgam_sludge; unused_amalgam; lidocaine_waste; propofol_waste; needle_waste | 逐具体废物接收台账 | 具体材料制剂污染；质量体积及容器皮重；患者体液和冲洗水来源；逐项废药液或锐器；接收运输处理；供应处理R单位阶段覆盖 | 分别称量计量具体分流，核对票据和实际处理；分流药物汞不再算混合废水，处理转移不自动为现场环境排放。 | kg; m3 | 每病例就诊、批次或交接 | 完整匹配病例组及归属支持期 | 真实诊所或医院及所含供应方 | 每参考流 | 原始临床、计量、组成、范围、完整分母及收支守恒证据 |
| cp_supplier | dental | 本过程有供应商数据的交换 dental | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 dental 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_assets | assets | 本过程有供应商数据的交换 assets | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_supplier_reprocess | reprocess | 本过程有供应商数据的交换 reprocess | 实际供应参考及范围伴随记录 | 真实有限正R；单位属性；参考流及原生功能范围；质量状态；技术配置；地域时期版本；覆盖寿命阶段；完整或分阶段选择；native_service或expanded_lifetime选择；已归属原生q_native；V_R及显式替代范围 | 作为每个供应清单导入的伴随记录，与具体采集协议相连；核对单位功能质量阶段，记录精确q_native / R缩放及移除重叠范围，未知R或不匹配不得导入。仅采集 reprocess 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | actual native supplier unit | 每次实际供应版本或范围绑定 | 实际供应清单覆盖期及生命周期阶段 | 对应供应方及所选服务范围 | 每参考流 | 原始供应参考、阶段覆盖、质量及配置证据、缩放和替代记录 |
| cp_asset_dental | dental | 资产使用与共享寿命分配依据 dental | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 dental 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset | assets | dental_unit; handpiece; forceps; dental_xray; sterilizer; building | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 assets 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |
| cp_asset_reprocess | reprocess | 资产使用与共享寿命分配依据 reprocess | 持续全寿命资产台账 | 实际资产量Q_asset与供应商R分开；资产配置；制造维修报废阶段；全寿命驱动L；全部N单位及全部其他受益者驱动；闲置预留和提前报废责任；已入账份额；明确剩余份额；原分母、注明日期修订及关联调整；供应商真实R、单位属性、功能质量配置、覆盖阶段与互斥表示 | 按supplier_native核对并缩放真实供应参考，不默认1；按asset_native或真实原生服务表示互斥使用；核对跨用户时期分配、历史修订、剩余责任和寿命闭账，不重复已含阶段或第二次除寿命。仅采集 reprocess 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s); kg; m2 | 每服务单位、批次、交接或表计时段 | 完整匹配服务组及归属支持期 | 实际机构、设备及所覆盖分包范围 | 每参考流 | 原始记录、实测校准、边界与全量分母、收支守恒及审计证据 |

### 计算规则

以下为作者操作公式，不是临床来源强度数值。对全部N个匹配完成牙科病例产生原生原始总量；native_pool只分配未归属池，已归属直接批次资产量不带重叠池。supplier_native按已归属原生A / 正R缩放真实供应向量；仅service_normalization将原生A及各原始缩放向量除N一次。原本每病例供应数据还原匹配原始组量，或单独采用N=1，不能两种同时。保留链接供给或展开覆盖清单而不重复负荷。制造等价量不是物理采购、期初在用存量或当前报废。

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_normalization | all inventory rows | 对每个非参考行，归一交换量 = A / N，A有限非负，N为同一固定模式、功能及原生范围层的正的实际完成单位数。原始服务产出N Item(s)，归一产出1 Item(s)，不再除字面值1；本规则是唯一除N步骤。 | cp_case; A; N | 每参考流交换量 | ghg-product-2011 |
| native_pool | all inventory rows except dental_case | 存在共享池分配时，A = 原始直接组群总量 + 共享池P × 本组驱动D / 全用户驱动T。D加总N单位匹配工作量，T覆盖同地点时期所有用户及归属闲置、质控、失败和取消工作；先从P扣除直归量，要求各项有限非负、T >0、0 <= D <= T。无重叠池时P=0且A=直接总量，不计算D/T。分配加残余守恒各池，本处不归一。 | cp_case; each native protocol; P; D; T | 已归属原始组群总量A | ghg-product-2011 |
| supplier_native | all inventory rows | 引入供应商清单向量V_R时，记录其真实有限正参考量R、单位及属性、参考流及功能、原生范围、质量状态、技术配置、地域时期版本及覆盖寿命阶段。与有限非负的原始组原生需求q_native匹配；q_native为native_pool已归属原始原生量A，经有记录的兼容单位换算后，原始组清单 = (q_native / R) × V_R。不得默认R=1，不用收费或异功能替代。这是上游向量缩放，不是除服务数N；仅service_normalization把所得原始组清单除以N。所声明范围采用完整生命周期供应清单，或覆盖互斥且合并范围有记录的分阶段清单，移除重复显式阶段和流。同一范围选择native_service原生服务表示（真实服务流、数量及已分配寿命覆盖），或asset_native的expanded_lifetime物理资产表示，两者互斥：每次使用服务数据不再除寿命，服务参考量不得用于物理资产卡。原生服务替换须有自身精确服务交换并移除覆盖资产或资源。R、单位功能质量或阶段覆盖未知时，供应输入保持未解决。 | cp_supplier; cp_supplier_assets; cp_supplier_reprocess; applicable native protocols; q_native; R; V_R | 原始组供应商清单向量 |  |
| stock_formulation | dental_water; fluoride; composite; amalgam; gutta_percha; crown; denture; archwire; implant; lidocaine; propofol; needle; saliva_ejector; n2o; oxygen | 逐具体产品原始组耗用 = 归属期初库存 + 外部实际收货 - 期末可用库存 - 对外可用退货或外转；内部退回已在期末库存体现，不再次扣减。也可采用核对发出减退回同一库存的可用量，两种方法不相加。耗用须核对至给药或分析使用、拆封未用损耗、废物和其他有证据去向。体积乘匹配正密度得质量；成分或溶质质量为制剂质量乘有证据质量分数，或体积乘兼容质量体积浓度，分数在0–1内。完整制剂包装与显式输液袋或包装行不重复。 | cp_material; cp_gas; stock/issue/destination records | 原始组产品耗用及独立成分量 |  |
| gas_native | n2o; oxygen | 气体质量 = 实测体积 × 相同温度及绝对压力下有证据密度，液体质量 = 体积 × 批次密度。单位匹配，密度绝对温压为正，数量有限非负；逐物质保留真实交付、库存、损失、回收和转化边界，加总匹配原始组记录，不设通用流量或排放比例。 | cp_gas; volume; density; temperature; pressure | 原始组逐化学品质量 |  |
| asset_native | dental_unit; handpiece; forceps; dental_xray; sterilizer; building | 仅在expanded_lifetime表示下，原始组物理资产量q_asset = 实际资产量Q_asset × 全N单位匹配寿命利用驱动之和 / 有证据全寿命驱动L。Q_asset为真实资产量，与供应商参考量R不同。各数量有限非负，L >0，配置及驱动单位匹配，跨受益者份额 <=1。建筑采用占用面积时间，器械用有证据运行或循环驱动，记录闲置或预留责任及未来利用不确定性。q_asset先作为无重叠资产共享池的直接原生量进入native_pool；归属后，supplier_native按所得A / R缩放匹配的物理资产供应向量，不直接乘资产量，除非R=1已有记录。选择完整生命周期或互不重叠阶段覆盖，不与同范围已按寿命分配的原生服务叠加。本规则仅产出尚未归一的物理q_asset，不是已缩放供应向量；归属、供应向量缩放后，仅service_normalization对各自原始量除N一次。 | cp_asset_dental; cp_asset; cp_asset_reprocess; cp_supplier; cp_supplier_assets; cp_supplier_reprocess; Q_asset; all cohort drivers; L; R; V_R | 原始组物理资产量及匹配缩放清单 |  |
| lifetime_close | dental_unit; handpiece; forceps; dental_xray; sterilizer; building | 逐资产及清单范围台账，每次修订核对全部已入账受益者份额之和 + 明确剩余份额 =1。纳入所有用户时期、闲置或预留容量责任、提前报废或未实现使用责任；未被完成服务取得的份额不可删除。保留原分母、假设、注明日期修订、此前已入账份额及关联调整，不默改历史或重置资产。实际寿命闭账时，仅在按一致有记录方法将剩余归属真实责任受益者或残余账户、无重叠且闭合总数为1后，剩余份额才为零；此前保留剩余份额，不宣称寿命分配完整。寿命估计修订须核对既有入账和未来或剩余责任，不隐性重缩历史。 | cp_asset_dental; cp_asset; cp_asset_reprocess; original/revised lifetime ledgers; all beneficiaries; residual accounts | 可审计寿命闭账或明确剩余份额 |  |
| count_mass | crown; denture; archwire; implant; needle; saliva_ejector | 实际原生计数 × 相同批次设计材料的有证据单件质量 = 原始质量；长度 × 有证据匹配线密度 = 原始质量。单位匹配、单位质量或线密度为正，实际计数长度有限非负；不以目录或收费计数跨规格换算。供应R原本计数或长度时可直接匹配同功能原生量，不再无必要转质量。 | cp_material; matching measurement/specification | 原始物料质量或兼容原生量 |  |
| batch_native | reprocess_power; reprocess_water; cleaner | 混合批次的共享余量须按全部实际受益者分配，包括目标队列以外的病例，仅汇总目标队列份额。核对批次总量，已直接归属的物料不进入共享余量。保留待机质控，已归属量不再受第二份额。本规则不除N，清洗灭菌与制造寿命阶段互不重叠。 | cp_reprocess; batch/load records | 原始组再处理量 | cdc-dental-reprocessing |
| release_native | n2o_air | 同物种边界原始组释放 = 归属投入 + 期初过程留存 - 期末过程留存 - 有证据代谢转化 - 外部回收 - 真实销毁 - 其他非空气转移；各项有限非负且去向互斥。实测或核对非负结果，负值或缺项保持待审，不截零；抽除室外排气仍为空气释放，总NOx不替代N2O。物理供给耗用及释放独立，不由采购补充推排放；最后仅归一一次。 | cp_gas; cp_release; supported actual species balance | 原始组N2O释放质量 |  |
| mercury_native | amalgam; amalgam_sludge; unused_amalgam; suction_wastewater | 汞质量与制剂或污泥湿干质量分开。实测组成使每项汞质量 = 对应物料质量 × 有证据汞分数，分数0–1。原始组同边界平衡：新制剂实际耗用汞 + 实际移除旧修复体释放汞 + 期初管路分离器留存 = 新修复体保留汞 + 期末留存 + 分流废物转移汞 + 剩余废水转移汞 + 真实独立环境释放及其他有证据去向。旧体移除是已有材料来源备忘，不是新制造输入；不计重复上游。污泥捕集实测，未知捕集或释放保持缺口，不把下水道转移当水体基本流；真实环境排放另设具体物种介质卡。各去向互斥、输入有限非负、负值不明残差须审查，不取默认捕集率。 | cp_mercury; cp_mercury_reprocess; actual formulation/legacy/retention/destination records | 原始组制剂、污泥及独立汞去向量 | epa-dental-effluent |
| waste_native | suction_wastewater; amalgam_sludge; unused_amalgam; lidocaine_waste; propofol_waste; needle_waste | 用扣皮重实测原始组质量体积及真实组成核对每项废物接收处理。分流汞和药液不再计混合抽吸废水；处理接收方的排放由其覆盖清单提供，不再做现场重复释放；回收无自动抵扣。 | cp_waste; cp_mercury; cp_mercury_reprocess; transfer/treatment records | 原始组具体废物量 | who-healthcare-waste-2024 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case | dental_case | 固定功能牙位材料范围模式，完整匹配N、真实质量终点和全部就诊；不把进行中疗程或异质病例当同一输出。 | cp_case |
| quality_native | all inventory rows | 保留原生实测、计数长度密度浓度温压及收支证据；实际供应R及单位功能质量阶段可核查；直归或已归属不二次分配，仅一次服务归一。 | cp_supplier; cp_supplier_assets; cp_supplier_reprocess; specific protocols |
| quality_scope | all inventory rows | 来源仅支持类别及方法情境，不验证候选身份或临床通用用量；披露机构时期技术、样本范围、上游阶段、寿命修订剩余及真实处理，不将缺失视为零。 | actual source and foreground records |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validate_category | 按牙科临床功能验证完整类别，住院牙科及口腔外科不得因医院场所改归其他完整住院类别；单独材料制作销售不是本参考功能。 | un-cpc-2025 |
| validate_case | 全部限定信息及唯一dental_case产品输出1 Item(s)，N >0且同功能牙位材料范围模式；真实阶段及质量可查，不将就诊或牙数通用换成疗程。 | ghg-product-2011 |
| validate_accounting | 原始量、分配、供应q/R及服务归一分开；实际R有限为正，单位功能质量阶段匹配，完整或分阶段、原生服务或展开寿命互斥；制造等价量非当前采购报废，寿命全部受益者加剩余守恒并保留修订。 | ghg-product-2011 |
| validate_pathways | 核实真实器械再处理、影像麻醉范围和N2O逐物种平衡；新旧汞来源、捕集污泥、未用制剂及剩余废水去向互斥，未知比例不设零，不把污水转移作现场排放。 | cdc-dental-reprocessing; epa-dental-effluent |
| validate_gaps | 逐原子流核对条件、身份属性单位及供应处理范围；未测适用流、未验证UUID、无证范围寿命或处置保持缺口，不宣称科学批准、完整实际清单或发布。 | who-healthcare-waste-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 固定临床功能及原生范围层的前景牙科病例清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅功能牙位材料质量及模式、接口和供给条件相符时作为牙科服务或明确组件 |
| excluded_use | 全部牙科无条件代理、自动把单次就诊当疗程、临床药材安全优劣判定、重复支持、未经审查发布 |
| required_metadata | 全部限定项、实际质量终点、全部阶段就诊、原生协议、供应R及阶段、设备寿命与处理接口 |
| required_quality_disclosure | 实测及缺失、UUID状态、组成及转换证据、病例构成、供应覆盖、寿命修订剩余、旧汞来源及实际去向、不确定性 |
| update_trigger | 功能范围材料、技术质量、就诊疗程、设备供应、再处理及废物去向实质变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–508, especially 93123 on 507. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整牙科类别及住院牙科例外；本病例层和LCA单位为作者方法 |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务单位及共享负荷原则，仅GHG方法；具体公式、资本、闭账及参考匹配为作者操作规则，不是全影响LCA因子 |
| cdc-dental-reprocessing | official_guidance | CDC Sterilization and Disinfection (15 May 2024), patient-care items, Process, Monitoring and environmental sections. https://www.cdc.gov/dental-infection-control/hcp/summary/sterilization-disinfection.html (retrieved 2026-12-09) | 真实器械清洁再处理、监测及失败记录的临床情境，不采用通用周期或耗量 |
| epa-dental-effluent | official_guidance | EPA Dental Effluent Guidelines, Background and separator/wastewater discussion. https://www.epa.gov/eg/dental-effluent-guidelines (retrieved 2026-12-09) | 汞合金新充填与旧移除、分离污泥及污水接收情境；美国技术监管情境不作全球法规结论，不移植数值排放或捕集率 |
| fda-xray-imaging | official_guidance | FDA Medical X-ray Imaging, Description and imaging-team QA/dose records. https://www.fda.gov/radiation-emitting-products/medical-imaging/medical-x-ray-imaging (retrieved 2026-12-09) | 成像真实协议质量记录背景，不给出牙科设备身份、默认曝光或能耗 |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste and Environmental and climate impact. https://www.who.int/news-room/fact-sheets/detail/health-care-waste (retrieved 2026-12-09) | 逐污染类型及真实处置情境，不采用医院平均废物比例 |
