---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-agricultural-raw-materials-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的未洗净剪毛绵羊原毛市场摊位零售

## 1. 范围与适用性

执行scope_gate及全部边界/分配/采集/验证规则。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-agricultural-raw-materials-n-e-c |
| classification_refs | CPC 3.0 62419; narrower |
| covered_products | 临时市场摊位面对面向最终手工纺线或纤维手工艺使用者零售全新、未洗净、未染色、未梳理的绵羊 Ovis aries 剪毛原毛。纳入人工检验、剔除不良部分及称量；实际品种、毛被/批次、纤维状态、水分、油脂/汗盐和植物杂质含量、质量规格、产地及供应路线分别构成配置g。品牌、农场、微米数、毛丛长度、颜色、包装规格或价格均不是默认准入条件。 |
| excluded_products | 排除拔毛/屠宰羊毛、其他动物纤维、混纺、回收纤维、洗净/炭化/粗梳/精梳/染色羊毛、纱线、活羊、商业转售及固定店铺/网络/邮购路线。最终保留交付后的客户出行、洗毛/纺纱/使用和通常客户处置在外。零售洗毛、染色、化学处理、机械纤维加工或湿法保存须先编写独立路线才能适用；实际发生的排除操作不得在研究中静默删除。 |
| representative_product | 未洗净未染色绵羊剪毛原毛类，无品牌/等级默认。 |
| production_route | 养羊及剪毛/初分级至供应发运→实际公路货运和遮蔽保管→摊位检验/人工分拣/称量/包装→验收交付及原订单责任闭合。 |
| market_state | 实际水分/油脂/汗盐及留存杂质状态的原毛，按g分别描述。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的未洗净剪毛绵羊原毛市场摊位供应 |
| How much | 1kg最终保留合格交付净原毛，实际交付状态。 |
| How well | 符合实际批次和声明验收规格，未知合格性不计合格。 |
| How long or cycle | 一个c_cohort有限闭合零售原件组。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含货物负担的未洗净剪毛绵羊原毛市场摊位供应 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 实际g/羊种/批次/来源；交付净重及水分/组成；采样/方法；B/D/Q；场址/责任/期间；原件/权益/退回时钟；分配/去重；未知身份及不确定性。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 质量 | kg | 参考为1kg实际交付净原毛，Q按c_cohort，不是干毛/清洁毛/标准回潮毛。 |
| m_native | all other rows |  |  | 各卡保留本征单位并仅除Q一次；1000kg=1t，3600s=1h；体积/质量换算须实测匹配状态密度，数量不能默认换kg。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整农场/剪毛至供应发运来源，加责任零售及索赔闭合。 |
| starting_condition_role | 含货物上游接口及零售原生采集边界。 |
| product_classification_scope | CPC3.0 62419; narrower |
| recursive_input_rule | 同原毛内部转移/退回保留原向量，不递归加入最终零售服务。 |
| upstream_dataset_requirement | 按source_gate和a_farm取得准确g、本征B/D、完整资源/关口/责任及来源哈希。 |
| disclosure | 按identity_function披露所有限定信息、代理分配及完成缺口。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 临时市场摊位面对面向最终手工纺线或纤维手工艺使用者零售全新、未洗净、未染色、未梳理的绵羊 Ovis aries 剪毛原毛。纳入人工检验、剔除不良部分及称量；实际品种、毛被/批次、纤维状态、水分、油脂/汗盐和植物杂质含量、质量规格、产地及供应路线分别构成配置g。品牌、农场、微米数、毛丛长度、颜色、包装规格或价格均不是默认准入条件。 | un62419; un624; un02941 |
| identity_function | retail | 原ID pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-agricultural-raw-materials-n-e-c；CPC3.0 62419经纺织动物原料0294/02941构成narrower。排除拔毛/屠宰羊毛、其他动物纤维、混纺、回收纤维、洗净/炭化/粗梳/精梳/染色羊毛、纱线、活羊、商业转售及固定店铺/网络/邮购路线。最终保留交付后的客户出行、洗毛/纺纱/使用和通常客户处置在外。零售洗毛、染色、化学处理、机械纤维加工或湿法保存须先编写独立路线才能适用；实际发生的排除操作不得在研究中静默删除。参考为实际最后交付水分及杂质状态下最终保留的1kg合格净原毛，不含包装及另行剔除物。包含声明批次规格允许的固有油脂/汗盐和留存植物杂质；不是清洁干纤维、整张毛被、蛋白质量或标准回潮质量。记录实际g、场址/主体/期间、验收、来源关口/B/D、净/干质量、方法、不确定性及身份缺口。 | un62419; un02941; iwto; awta |
| gates | retail | 货物来源包含繁育/饲养、饲料/土地、肠道/粪便排放、动物照料、农场能源/水/化学品、剪毛、农场分拣及至供应发运的全部资本/运输/包装；原毛不得零负担入库。零售包含至组闭合的全部责任收货、保管、失败销售、取样、分拣损失、包装、支付、退回/补发及废物阶段。入场运输容器仅归实际货物/货运来源一次；周转容器制造、修理、清洁及回运保留寿命分配。零售新增包装另计。客户自有容器在外，但商户提供/清洁时须补入实际资源。 | iwto; sdsu |
| source_gate | retail | 逐g及材料/服务实例保留准确对象/状态/配方、责任供应者、合同或等效自营作业规格、资源向量B、本征交付产出D>0、期间/地域/来源哈希及明确组分排除。完整服务来源披露能源、材料、资本制造/维护/报废、直接排放和处理。活动按实物计量，不用费用。建立组件—阶段—地点—时段责任矩阵，防止完整服务与其已含设备/能源/运输重复。共址或同期的独立设备不构成重复。来源缺失、分配模式不明或寿命无据均属不完整。 |  |
| condition_gate | retail | 收货及每次操作/条件变化时按实际放行合同检查批次身份、水分、油脂、污染、蛀虫、霉变、自热及化学异味，不虚构安全阈值。干燥遮蔽保管不能证明水分交换或逸散纤维为零。全期间日志确认加热、冷却、洗涤、杀虫剂、新增包装及其他操作发生或未发生。疑似降解/挥发损失、液体渗漏、经化学处理材料、新介质或未解释质量剩余，须补准确物质/卡/协议及来源后才能称建模完整，不能用CO2代理或置零。 | sdsu; awta |
| goods_testing | retail | 代表性水分/组成样品具有唯一批次及取样阶段ID；破坏性试样不回销售库存或Q。样品原毛货物负担只继承一次；实验室完整试验来源承担实际制样、试剂、水、能源、设备和处置。货物已含供应商试验不重复。零售送样仅在实验室来源未含时归freight，按责任矩阵识别实际已含阶段，不添加第二来源。 外送样品移交后的实际排放、摄入及残余处理仅归其试验来源一次；在外期间从零售暴露/操作中剔除该样品。原位测量仍把库存及其通量留在零售，试验来源排除这些生产交换，仅负责不同的试验资源。执行c_exchange归属及c_test实体运行计数。 | awta |
| waste_gate | retail | 废弃原毛、收集分拣残余、空牛皮纸袋及空LDPE袋按接收载体分开。残余是实际收集且称量的一种羊毛/植物/尘土载体并记录组成，不把其组分再作废物或空气排放。实际分离子载体替代父载体，不在同次移交同时记父子。废物输出只记保管移交；匹配处理来源包含自身收集/运输/拒收或回运及最终阶段资源一次。零售freight排除全部废物运输。可恢复自有库存为内部转移，不作负生产。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的未洗净剪毛绵羊原毛市场摊位零售 | required | 实际满足scope_gate | foreground | retail_service |

### 过程：含货物负担的未洗净剪毛绵羊原毛市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 未洗净未染色绵羊剪毛原毛 (`goods`)

实际g特定原料采用供应发运水分/油脂/植物杂质状态；净原毛kg不含运输皮重。完整农场/发运来源按a_farm及c_goods。

- 选定流: 未洗净未染色绵羊剪毛原毛
- 流属性/单位: 质量 / kg
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: un02941; iwto

###### 公路货物运输服务 (`freight`)

一项实际车辆/服务方/闭合趟次的羊毛或商户材料运输来源，分别保留货载、容器和阶段。按a_transport纳入责任逆向/空驶路段，排除废物运输及实验室已含送样。

- 选定流: 公路货物运输服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 遮蔽原毛保管服务 (`warehouse`)

一个实际保管区间及库区，完整设施/操作/维护来源，按实测m3*h；排除另计原毛水分/纤维交换及stall/work已含组件。

- 选定流: 遮蔽原毛保管服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_warehouse/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 临时市场摊位空间服务 (`stall`)

实际预留市场面积时间；完整公共设施/安保/场地清洁来源，排除已另计商户设备/运行电力/人工。

- 选定流: 临时市场摊位空间服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 人工原毛检验分拣及零售作业服务 (`work`)

明确的实际人时，含失败销售/索赔及现金操作，并含秤/桌/手工工具资本维护；不含实验室仪器/试剂、电子支付服务方资源及另计电力。工资、工作人员餐食及通勤在外。

- 选定流: 人工原毛检验分拣及零售作业服务
- 流属性/单位: 时间 / h
- 数量规则: A_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 交付至商户设备的电网电力 (`electricity`)

实际商户工具输入电表kWh，匹配电压/地域/期间及发输配来源；剔除完整服务已含相同电力。

- 选定流: 交付至商户设备的电网电力
- 流属性/单位: 能量 / kWh
- 数量规则: A_electricity/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 电子零售支付处理事件服务 (`payment`)

按c_payment的一项实际唯一服务方—阶段—类型—结果事件及完整互不重叠资源来源；Item(s)为日志事件，不是销售或费用。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流: 电子零售支付处理事件服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 原毛批次水分及组成试验组服务 (`laboratory`)

按c_test的一次实际开始的批次/样品/方法组成试验实体运行，按配置、样品负荷及终态结果分层，含失败/中止/重测/空白运行。完整独立来源承担仪器/资本、人工、设施、能源、耗材/试剂、制样、实际合同送样及改变状态样品的实际交换/残余处理。样品原毛货物只继承一次，故从本来源排除。Item(s)为实体运行，不是费用、报告或仅成功结果数。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流: 原毛批次水分及组成试验组服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_laboratory/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_lab`
- 来源: awta

###### 原毛保管水分转移及纤维逸散试验服务 (`exchange_test`)

按c_test的一次实际开始的批次/容器/操作/条件试验实体运行，失败/中止/重测/空白结果分别构成来源单元。完整自营或外购来源承担仪器/校准、围护、人工/设施、采样介质、能源及外送样品实际交换/残余。样品货物只继承一次。原位零售库存的实际交换从本来源排除，由零售仅计一次；c_exchange防止直接计量和外推同时归属。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流: 原毛保管水分转移及纤维逸散试验服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_exchange_test/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 无涂层牛皮纸原毛零售袋 (`kraft`)

实际新增完整纸袋，声明纤维/胶黏剂/油墨结构，计净袋kg。塑料复合/内衬须准确独立对象，不用标称袋重。

- 选定流: 无涂层牛皮纸原毛零售袋
- 流属性/单位: 质量 / kg
- 数量规则: A_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 低密度聚乙烯原毛零售袋 (`ldpe`)

实际新增完整LDPE袋及配方，计净袋kg；其他聚合物/结构不得静默替代。

- 选定流: 低密度聚乙烯原毛零售袋
- 流属性/单位: 质量 / kg
- 数量规则: A_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 废弃未洗净绵羊剪毛原毛处理服务 (`treat_wool`)

一个实际接收者/路线/阶段验收载体kg；按waste_gate/c_waste包含其收集/运输及实际处理资源/排放来源，不重复已完成阶段。

- 选定流: 废弃未洗净绵羊剪毛原毛处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_wool/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的原毛分拣残余处理服务 (`treat_litter`)

一个实际接收者/路线/阶段验收载体kg；按waste_gate/c_waste包含其收集/运输及实际处理资源/排放来源，不重复已完成阶段。

- 选定流: 收集的原毛分拣残余处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_litter/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空无涂层牛皮纸原毛袋处理服务 (`treat_kraft`)

一个实际接收者/路线/阶段验收载体kg；按waste_gate/c_waste包含其收集/运输及实际处理资源/排放来源，不重复已完成阶段。

- 选定流: 废弃空无涂层牛皮纸原毛袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空低密度聚乙烯原毛袋处理服务 (`treat_ldpe`)

一个实际接收者/路线/阶段验收载体kg；按waste_gate/c_waste包含其收集/运输及实际处理资源/排放来源，不重复已完成阶段。

- 选定流: 废弃空低密度聚乙烯原毛袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 从环境空气摄入的水蒸气 (`vapour_in`)

按c_exchange逐区间实测向内净交换正量，不将购入原毛内水再次记录。

- 选定流: 从环境空气摄入的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

#### 输出

##### 产品流

###### 含货物负担的未洗净剪毛绵羊原毛市场摊位供应 (`retail_service`)

通过声明含货物零售服务最终保留的1kg合格原毛，采用实际最后交付状态；不是清洁纤维当量。

- 选定流: 含货物负担的未洗净剪毛绵羊原毛市场摊位供应
- 流属性/单位: 质量 / kg
- 数量规则: 1 kg
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 废弃未洗净绵羊剪毛原毛 (`waste_wool`)

实际拒收整毛被/部分仍为原毛状态，实测水分/污染，不含包装或已分离残余。实验室经化学改变残渣不是本载体。

- 选定流: 废弃未洗净绵羊剪毛原毛
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_wool/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的原毛分拣残余 (`waste_litter`)

一种实际收集分拣/扫集载体，测羊毛纤维、植物、尘土、油脂及水分组成；不重复各组分或已排入环境空气的纤维。

- 选定流: 收集的原毛分拣残余
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_litter/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空无涂层牛皮纸原毛袋 (`waste_kraft`)

实际空纸袋载体，含原胶黏剂/油墨及实测附着污染，不重复剩余羊毛。

- 选定流: 废弃空无涂层牛皮纸原毛袋
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空低密度聚乙烯原毛袋 (`waste_ldpe`)

实际接收状态空LDPE袋载体，测附着污染，不再计原袋制造或重复羊毛。

- 选定流: 废弃空低密度聚乙烯原毛袋
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 释放至环境空气的水蒸气 (`vapour_out`)

按c_exchange逐区间实测向外净交换正量，与摄入及原毛留存水库存分开。

- 选定流: 释放至环境空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

###### 排放至环境空气的绵羊原毛纤维粉尘 (`dust`)

实际跨保管外边界的逸散纤维，记录粒径/组成及接收空气介质。室内沉积仍为库存或收集残余；矿物/植物粉尘为不同身份，发生时须准确增卡。

- 选定流: 排放至环境空气的绵羊原毛纤维粉尘
- 流属性/单位: 质量 / kg
- 数量规则: A_dust/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_exchange`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_farm | goods | 对已准入三产品羊群池，本PCR固定采用实测投入的蛋白质量分配PMA，明确作为详细生理模型的代理，不声称二者等价。采用有据完整农场生产组，包含全部购入动物和繁育继承投入、羊毛/活体动物/奶产出及库存历史。先区分物种并直接归属可追踪产品工序；剩余混物种非饲料共享资源按一个声明且验证的动物能量模型、实际饲料/动物记录所测或建模物种能量需求分配，不用默认牲畜单位。在PMA前按a_farm_routes、a_farm_internal、a_farm_separate、a_farm_extra及a_farm_gaps确定来源资源池。只有已证实以羊毛、放行活体动物和放行奶为对外有用共同产出的羊群剩余池，才准入三产品PMA；某项实际未发生须有零产出证据。在已准入的三产品羊群池内固定蛋白质量分配：P_w=sum(实际脂毛kg*实测清洁干纤维比例*实测纤维蛋白比例)；P_l=sum(实际放行活体动物kg*匹配实测体蛋白比例)；P_m=sum(实际放行奶kg*实测奶蛋白比例)。剩余R按P_w/(P_w+P_l+P_m)归羊毛，该已准入三产品池的全部实际产品/去向均参与；内部循环、可分离活动及额外对外产出遵循各自明确路径规则。不采用84%、18%或纯蛋白默认。购入/期初动物负担只进入一次；未解决动物库存保留归属向量，阻止闭合组结果。死亡和不可用产出属损失，不作分母产品。毛级之间共享毛资源按实测清洁干毛蛋白质量分配，等级专属分拣仍直接归属。所得各生产毛级向量须分别追踪继承期初库存、实际放行/发运、其他转移与期末结存。仅实际放行/发运原件携带的向量（含已归属生产损失/处理份额），除其独立称量发运净原毛D；不能把整个生产毛级向量除发运量后又将库存向量结转。后续库存损失责任留在原负责队列，不丢弃向量或重复计损失。另以同组实际产品收入报告经济份额敏感性，不替代固定基准方法。组成缺失或分母非正为不完整。 | iwto |
| a_farm_routes | goods | 在应用a_farm之前，逐完整农场来源队列列明全部产出及转移ID、数量与状态、功能、实际去向/接收者、生产及分离阶段、责任归属和继承资源组件ID。同一来源边界内经证实的内部循环采用a_farm_internal；可独立分离活动采用a_farm_separate；具有共同责任的额外对外有用产出采用a_farm_extra。期初/期末库存、死亡、拒收及废物处理继续对账；去向标签、售价或零价格本身均不能确立产品或废物身份。同一物流的不同部分可按有据路径分别处理，但数量及组件记录必须互斥。本组规则细化上游来源核算，不改变零售产品类或参考流。 | iwto |
| a_farm_internal | goods | 内部循环须有声明来源边界内相互匹配的发送/接收过程ID、带日期的数量/状态，以及明确保留的原始资源向量；仅同属一个法人或持有发票不能证明内部循环。粪肥返回完全为同一羊群来源生产饲料的土地时，在相应农场/饲料过程中保留收集、储存、运输、施用及相关排放一次，包含损失与库存变化。按声明基准核对实际湿质量、干物质和实测/建模养分平衡；养分量不等于粪肥湿质量。内部转移不作为额外对外产出加入蛋白分母，本归因型基准方法不赋予避免化肥或替代抵扣。记录实际化肥采购/消耗，内部转移不得再次作为新增外部上游投入。如果接收作物或活动同时服务对外产品或其他物种，须识别全部受益者并应用已有适用饲料/物种来源规则及a_farm_separate；不得把其全部负担归羊群，也不得假定循环无负担。去向/边界/平衡证据缺失时按a_farm_gaps处理。 | iwto |
| a_farm_separate | goods | 只有实际投入、产出、继承资源和排放可以独立对账的过程才能分离；仅移除额外产品的包装或后处理，不能分离其共同生物生产。先核算购入/期初投入及期末库存，再从同一总资源台账中扣除完整可分离向量一次。共享实体服务组件可按全用户实测消耗归属：电力/燃料/水采用本征单位分表量，人工采用任务人时，空间采用占用/预留面积时间，资本或维护按因果资产面向全部用户/全寿命的完整服务容量时间，保留设置及闲置责任。仅有资源强度匹配证据时，设备时间才可代表消耗；否则采集负荷/消耗，不得平均不同操作。逐组件k及受益者j，区分完整直接归属向量Full和部分直接向量D。总组件B的R=B-sum(Full)-sum(D)；从同一组件分母中移除相应完整或部分已覆盖需求。对剩余受益者J，X_j=D_j+R*d_remaining_j/sum_J(d_remaining)；完整归属受益者仅取得Full_j。已剩余R不得再扣，已归属X原样使用。逐组件核对sum_all(X)=B，负剩余量/负需求为错误。R=0无需相除；正R没有有据剩余驱动时保留具名绝对责任并标记不完整。本程序仅分离实体服务，不为新产品分配不可分离饲料、动物生理或其他共同生物生产。a_farm已有混物种能量分配对其规定资源池优先适用。 | iwto |
| a_farm_extra | goods | 先按a_farm_separate细分全部额外产出的可分完整责任。对外粪肥必须按a_farm_manure分类、定界并执行c_manure_source；只有其全部共同责任已按该规则纳入后，剩余无额外有用产出的三产品池才继续a_farm PMA。其他真正共同有用产出，只有q_joint_mechanism确认不能建立或使用可用物理分配依据时，才按a_farm_economic固定规则分整个剩余池，不能把新产出塞入蛋白分母。额外物理机理有可用依据时按a_causal_source/c_causal_source执行；固有物理归属不可用时，q_joint_mechanism转固定整池经济法，计量暂缺仍属证据缺口。放行动物离场后才形成的皮张等仍属下游过程，不能虚构为农场关口产出。 | iwto; fao-small-ruminants-2016; ghg-product-2011 |
| a_farm_manure | goods | 逐实际对外粪肥部分明确接收者、作物养分需求、实测湿/干/养分数量、真实关口收入、是否按原产生状态交付或经增值处理，以及全部储存/处理/运输/施用组件责任。按最终FAO2016，经证实原状态、无收入并供后续生产性使用的材料为残余物：粪肥不携出动物生产分配份额，但至有据田间施用点之前全部粪肥管理资源/排放留在动物池；接收方田间施用/利用及其田间排放归作物池。无避免化肥抵扣。动物系统处置/处理及实测超出作物农艺养分需求的部分属废物责任，含超量部分田间排放；不能以有用名义移归作物。有价值共同粪肥按c_manure_source分配整个不可分羊群池，不能三产品PMA后再加一份。分离后专属增值作业直接归造成作业的产出。供出/接收签字台账须匹配同一关口、数量及完整继承向量，排除对方已拥有组件，分别追踪库存/损失和内部循环。仅零转移价不能证明残余物身份；用途、收入、养分需求或责任证据缺失属missing_field_evidence，不能赋零负担。 | fao-small-ruminants-2016 |
| a_farm_economic | goods | c_manure_source按FAO2016第9.3.2节准入的有据日粮能量未知例外，仍独立适用于整个剩余羊群池，不能更改普通三产品PMA。细分及适用固定物理方法之后，若q_joint_mechanism确认physical_allocation_unusable，即物理关系本身不能建立或不能用作分配依据，本分支必须用于指定整个剩余共同池。这包含有据非线性交互或实体固定联产比导致无法确定可用产出专属物理贡献的情形，即便总生产机理已知。若存在可用且验证过的物理依据，非线性本身不够构成回退。此回退方法已固定，不要求供方自选方法或新增机理专属PCR研发。通常可补的表计/产出/库存记录、可获取系数或验证缺失，属missing_field_evidence，不属本准入条件；不能因方便或结果更低切换。签字来源判定记录实际机理/约束、检验过的适用物理依据及其不能表达贡献的原因，与尚待采集记录分别列明。按来源层级检查显著纯品牌溢价、供给约束和关联交易价格影响；采用有据且不含这些影响的同关口相同物理品级价值，保留实际第三方对照及后续成本扣减证据。禁止任意校正价格；缺可靠关口估值仍属证据不完整，不能赋零。本PCR固定将整个剩余池按经济价值分配，包含目标产品及全部其他有用产出；不能保留目标的物理份额再追加共产品经济份额。各产出用实际净数量q_j和进一步加工前的同阶段关口单位价值p_j，统一货币/基准日期，按匹配生产年度12个月数量加权关口价格；v_j=q_j*p_j，R=B_gross-sum_all D_j，X_j=D_j+R*v_j/sum_all v。D_j为互斥且单独计量的产品专属作业；此类作业不能把产品从剩余共同生产受益者中移除。已是剩余R不得再次扣除，已归属X直接使用。全部有用生产产出含已分配成品库存均参加；库存保留准确向量，后续放行不再分配。闭合前将未解决在制品及继承期初库存按实际向量单独保留；损失/废物不获产品价值或抵扣，其负责生产/处理资源仅一次留在B。每项有用产出均留在完整产出集，采用有据非负关口价值。独立证实真实零关口价值的有用产出保留v_j=0，总价值分母为正时经济权重为零；不得虚构正价或删产出。未分类的零值、负值、缺失或不可靠价值须核实实体分类/估值证据并保持不完整，不能截零或当作已核真实零值。处置费不是产品价值。R=0无需除法；正R但总价值缺失或非正时保留绝对责任并判不完整；负R或负数量须修正。X_target是全部已分配生产产出的向量，不是发运向量。保留单位/批次谱系：继承期初库存向量与本期生产向量，须对到实际放行/发运、期末结存和其他外转互斥向量。均质新产出分拆按占实际该产出数量的实测份额携带向量，或保留直接追踪原件/批次向量；库存放行携原已分配向量，不再分配。生产损失/废物及其处理已一次留在负责有用产出的X；后续库存损失把原向量留在负责履行/损失队列，不得作为库存外转抵扣或再次添加生产损失项。发运因子仅为V_actual_dispatch/actual_target_dispatch；不得把全期间X_target除以较小发运量。仅将准确实际放行向量携入零售队列一次。要求全产出/组件sum X=B对账、供接转移编号及价格期间敏感性（各年度实测最低/最高关口单价）；敏感性不替代固定基准分支。无替代抵扣。 | ghg-product-2011; fao-small-ruminants-2016 |
| a_farm_gaps | goods | 逐goods/来源过程版本/队列/产出/组件记录未解数量、绝对向量及不确定性。按q_joint_mechanism区分physical_basis_usable但缺记录的missing_field_evidence、须固定整池经济处理的physical_allocation_unusable，以及尚缺分支证据的allocation_basis_unresolved。供方工程师负责机理约束/验证，来源保管人负责表计/去向/库存/价格和供接记录；数据作者核对适用a_farm/a_farm_manure/c_manure_source或a_causal_source，再执行a_farm_economic已定回退。仅知总量非线性生产机理，不能自行确定产出专属物理贡献；固有归属不可用按固定经济路径处理，无需专属PCR研发。缺字段/价格/归属时指明所需准确记录及责任人，保留绝对责任并仅阻断依赖来源因子/原队列结果；未知不填零。缺口为空仍须完整签字产出/去向及组件对账。 | iwto |
| a_causal_source | goods | 明确固定的产品/阶段方法及独立细分后，当一手机理方程或受控证据建立可用物理分配依据时，按c_causal_source执行：逐实际受益者j，由实测生产投入/产出及适用工况确定非负同组件原生需求d_total_kj。可识别加性式d_total_kj=a_kj*q_j是一种准入形式，a_kj单位为组件原生资源单位/产出本征单位；它不是通用模型，也不是唯一可用物理关系。若一手方程无需建模者另选交互/基础份额即可唯一确定各受益者需求，非线性原生需求函数也准入；只有总量非线性生产定律，不能证明各自需求。独立计量U_k须与sum_all d_total_kj在验证过的计量/模型不确定性内一致，包含全部用户、库存及失败，无隐藏交互/基础组件。系数/函数须有明确一手方程、单位、适用工况及独立验证；仅回归拟合不够。加性系数若不能由一手守恒唯一确定，须受控独立变化识别；实体固定联产比不能靠虚构独立观察变成可识别。共享待机/准备/资本组件适用时用既有匹配服务/容量规则。q_j是因果生产需求，可识别失败归其负责受益者，不能把废物另立产品或把q_j当发运分母。适用时，已准入羊群PMA（a_farm）、内部循环/可分来源规则（a_farm_internal/a_farm_separate），以及对外粪肥分类/饲料功能/特别回退规则（a_farm_manure/c_manure_source/a_farm_economic）优先。按q_joint_mechanism区分固有物理归属不可用与计量暂缺；已知生产机理本身不禁止固定经济回退。 | ghg-product-2011 |
| a_resources | retail | 逐资源组件声明总量、剩余或已分配。逐实体组件，F仅包括完整资源向量Full_j及完整匹配原生需求已一起直接归属的受益者；J保留部分直接归属受益者及互斥直接T_j。总B：R=B-sum_F Full_j-sum_J T_j；F取得X_j=Full_j，J取得X_g=T_g+R*w_remaining,g/sum_J w_remaining。w_remaining为准确移除直接向量实际覆盖需求后同一剩余组件的实测需求；其他组件直接归属不移除本组件需求。资源比例、费用或向量大小不能证明已覆盖物理需求。R=0直接使用直接向量，不相除。正R但剩余驱动未知/为零时保留具名绝对责任及分配不完整。要求组件需求/剩余非负且sum_all X=B。已剩余R：加T_g及其份额，不再扣除。已分配X_g：原样使用，不另加直接量或份额。本征因子f乘匹配活动A只一次得到X=A*f，再除Q一次。固定驱动：设备实测kWh；未分表剩余电用经校准设备负载×时间；人工按活跃人秒；摊位按预留m2*h；仓储按占用/预留m3*h；寿命资本按全部受益者完整容量时间，含闲置/搭设/闭摊。修理先归因果资产再用同寿命驱动。驱动缺失或零但资源非零时保留未分量/不完整。 |  |
| a_transport | freight | 每车趟次从车库出发至回库有唯一ID及不重复载货/空驶/逆向/停留路段。逐趟次资源组件先按a_resources处理完整/部分直接覆盖及匹配剩余需求。独立观测完整原生A_t,g仍为sum_loaded_segments(实运毛kg_g,s*实际km_s)/1000 tkm，不从原生活动中减资源负担量。剩余驱动w_remaining,t,g仅为全部剩余受益者同组件尚未覆盖的实际运输毛kg*km部分之和；只有完整匹配资源和需求一起覆盖时才移除完整受益者，不按负担向量比例反推覆盖kg*km。仅按这些匹配剩余驱动分R_t，再加互斥直接向量一次。没有直接覆盖需求时，退化为全受益者完整趟次质量距离。保留实际路段/货载/覆盖ID并逐组件sum_all X=B；R=0不除驱动，正R但不能识别剩余需求则不完整，不置零。空驶/调位/停留及车辆/基础设施寿命份额仅进入该向量一次；寿命待机资源按趟次车辆小时/全部寿命趟次车辆小时进入，保留非行程闲置负担。f_t,g=X_t,g/A_t,g，其中A_t,g为独立观测完整载货质量距离tkm，再A_t,g/Q*f_t,g=X_t,g/Q。不得逐路段套整趟因子。A或全趟驱动缺失/为零而资源非零则不完整。 |  |
| a_no_credit | retail | 零售废物或失败销售不获抵扣。分拣损失、拒收、失败替换及商户导致废物的原货物和因果资源只归成功组Q一次。有据可恢复供应转移带出原继承向量，但不移走零售商造成的服务负担。实际出售二级毛须先明确产品分配才能完成，不能伪作负废物。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原始计量与追溯记录 |original_lot; g; species; breed; supplier; dispatch_history; inherited_vector; G; T; moisture; grease; suint; vegetation; clean_dry_fibre; protein; acceptance; customer_handover_return; entitlement; claim_clock; B; D; farm_all_products_stocks; original_dispatch_M; original_dry_solids; transferred_original_material_dry_solids; immutable_source_vector; U_g; T_g; split_merge_shares; specimen_handoff_return; in_situ_stock_key; all_useful_output_ID_function_destination_stage; three_product_pool_membership; measured_separable_component_removals; other_shared_useful_output_flag; unresolved_output_responsibility; farm_source_process_ID; output_route_rule_ID; sender_receiver_process_ID; output_quantity_state_basis; internal_external_destination_proof; separation_acceptance_point; component_resource_mode; complete_direct_Full; partial_direct_D; remaining_physical_demand; all_component_beneficiaries; inherited_resource_vector; closing_stock_vector; manure_dry_matter_nutrient_balance; recipient_use_disposal_evidence; transfer_price_disposal_fee; supplier_recipient_responsibility; gap_type; affected_component_IDs; affected_source_g_cohort; gap_owner_required_record | 供应者提供原始批次/羊群/剪毛记录、完整农场来源、每项有用产出的库存/责任记录，以及a_farm已准入三产品池的实测蛋白数据。商户对每次收货、分拆、状态变化、毛交付/退回及终态，用校准秤和实际皮重称量并签署验收及实际合同时钟。按c_mass链接代表性组成样品与cp_lab结果。核对供应票据/发运、实物库存及全部最终接收者，标称毛被/袋规格和生产者主张不代替计量。 按c_goods将原始发运等价转移份额及向量与当前湿转移kg分别对账；按c_exchange从非试验零售暴露/操作中剔除外送样品，原位库存继续保留而不虚构外送。 逐产出/转移及来源期间闭合，由农场来源责任人和接收者签署a_farm_routes分类、数量/状态、分离点及组件责任。a_farm_internal须核对成对转移、期初/期末库存、实际粪肥干物质/养分和全部施用相关资源/排放。a_farm_separate须保留经校准原始表计/任务/空间/资产容量记录、本征单位、全部受益者及匹配直接覆盖需求；逐Full/D/剩余/已归属组件及库存结转仅对账一次。供应者与商户将未解决a_farm_gaps记录绑定goods及受影响来源因子/原队列，明确负责证据提供者和关闭检验。现场证据缺失可通过补齐规定记录关闭；先按既有羊群/粪肥物理规则和a_causal_source/c_causal_source，再由q_joint_mechanism在物理分配固有不可用时选择已固定经济回退；通常缺记录仍属现场证据缺口。签名、售价或缺少电子记录均不能独自证明实体产出路径。| kg；kg干物质；声明基准的kg养分；h；时间戳；kWh；m3；person*s；m2*h；容量*h；声明货币 | 逐原件/事件及每次批次/状态变化 | 完整农场生产及来源资源队列、全部转移/库存期间，以及使用时的有据资产寿命容量 | 农场及饲料生产、内部/独立接收过程、对外交付点、供应发运及全部保管场址 | per reference flow | 签字原始质量/身份/来源/索赔记录、校准、采样及本征对账 |
| cp_farm_joint | retail | goods | 共同农场来源实测及责任记录 | stage_pool_ID; mechanism_output_function_matrix; rejected_physical_basis_and_supplier_unavailability_evidence; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; source_mode; gross_B; disjoint_product_specific_D; residual_R; all_useful_outputs; q_j_native_unit; p_j_currency_per_native_unit; gate_price_month_quantity; currency_base_date; price_year; finished_stock_vector; opening_WIP_vector; losses_waste_owner; donor_receiver_transfer_ID; all_output_component_balance; annual_price_min_max_sensitivity; diet_dry_matter_digestibility_energy; unknown_energy_feed_period_register; laboratory_supplier_enquiries_reconstruction_unavailability; heat_increment_feeding; actual_sheep_states; model_equations_version_validation; F_each_function; manure_recipient_crop_nutrient_need; productive_excess_disposal_split; application_point_owner; field_emission_owner | 农场责任人逐完整实际羊群队列及各粪肥部分在生产/库存/转移/田间使用闭合时记录；接收者签署作物养分预算、实际生产性施用或超量/处置、匹配数量状态及互不重叠资源/排放责任。实验室/饲料顾问测代表性日粮干物质、消化率及能量，保留校准/采样、声明绵羊模型方程/版本/验证、实测动物/生产历史、区别于维持的采食热增耗及全功能消耗饲料对账。对c_manure_source日粮能量未知例外，农场/饲料顾问签署实际饲料/期间缺失能量、实验室/供方询问及无法重建匹配能量的记录；能量已知但缺功能归属者不准入。仅在a_farm_economic条件通过时，农场会计提供全部产品同关口年度原始量价、货币、直接作业、库存及价格敏感性记录。保留来源版本、田间阶段排放责任和全部继承向量完整对账；仅农场签字不能证明物理模型或养分平衡。 | kg湿重；kg干饲料；MJ饲料能量；MJ采食热；kg养分；货币/原生产出单位 | 每个来源队列、日粮/模型变化、输出转移及关口期末 | 完整饲料/动物/产出期间及匹配12月价格年度 | 羊群来源至田间施用/接收作物责任点 | per reference flow | 采样校准、模型原方程验证、双方签字养分/组件/饲料/价格对账 |
| cp_causal_source | retail | goods | 物理来源实测与分配路径证据记录 | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision | 指定供方过程工程师提供实际过程/组件图、一手物理方程及带单位需求推导、适用工况内全部原始投入/产出/表计数据和校准。通过机理守恒及独立验证确定实际产出专属需求；采用加性系数式时，须唯一机理识别或受控可识别变化，不能仅靠观察相关。将固有共同产出/交互约束与计量暂缺分别记录，按q_joint_mechanism定路径。来源责任人记录全部受益者、匹配直接/覆盖需求、独立U_k、验收前固定的不确定性、资源/库存向量及sum X=B。数据作者按准确证据哈希检查a_causal_source/c_causal_source，逐row/source/component记录通过或具体q_joint_mechanism失败项。逐实际运行/配置采集并核对完整来源期间、全部有用产出、库存及失败。经济路径由负责财务/来源保管人提供全部产出同关口12个月量价、成对库存/转移向量和实际相同物理品级第三方价值对照，识别品牌、供给约束、关联交易及有据后续成本调整。数据作者按固定经济规则核对可靠匹配估值及全池对账。不用合成系数、默认需求、任意回归归一化或供方自选分配因子。 | 组件原生资源单位；产出本征单位；资源单位/产出单位；已声明不确定性单位 | 每次实际运行/配置变化及来源期间闭合 | 全部原始来源期间、受控试验及独立验证 | 准确原生产阶段组件及全部实际接收者 | per reference flow | 一手机理、识别推导、原始干预/独立验证、校准及全组件对账 |
| cp_services | retail | freight; warehouse; stall; work; electricity; payment | 原始计量与追溯记录 | owner; all_service_Full_T_vectors; all_service_total_covered_remaining_native_demand; segment_payload_coverage_IDs; all_service_zero_driver_owner; all_service_component_closure; component_stage_interval; tour_id; segment_id; gross_kg; km; all_beneficiaries; m3; m2; reserved_h; person_seconds; kWh; resource_mode; B; D; lifetime_capacity; payment_event_id_type_result; source_hash; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | 承运者记录全部载货/空驶/逆向/停留路段和实测货载、完整闭合趟次资源向量及全受益者质量距离；供应者/运营者记录实际资本寿命及趟次小时。仓储/市场经营者测库区几何及预留半开区间，商户分表计电及人时。支付方提供唯一分类事件日志及完整匹配资源来源。按a_resources/a_transport/c_native/c_payment核对责任矩阵、全期间现金/电子记录、合同资源及实体活动，不用费用代理。逐实体服务组件采集全部受益ID、完整Full和部分T向量，以及独立观测匹配总/已覆盖/剩余原生需求、原总量/剩余/已分配模式、实际路段/货载/覆盖键、零驱动责任及组件sum X=B；来源责任人签署闭合后才提供目标原生因子。原生活动仍为完整观测活动，不减资源向量数量。 对payment：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | tkm; m3*h; m2*h; h; kWh; Item(s); core*s; byte; byte*h; person*s; m2*s | 逐移动/事件/表计区间及每次来源/资产改变 | 完整责任组及全部关联期间 | 全部责任运输/保管/市场及服务方场址 | per reference flow | 校准表计/GPS/时钟、完整服务者B/D及责任对账; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_lab | retail | laboratory; goods | 原始计量与追溯记录 | test_id; lot; specimen_id; specimen_mass; method_version; sampling_map; endpoint; water_selectivity; grease_ash_vegetation; dry_fibre_protein; raw_readings; replicate_blank; uncertainty; initiated_test_run_count; sample_fate; resource_B_D; physical_run_start_end; outcome_cell; initiated_run_count; specimen_load; all_beneficiary_direct_parts; staff_seconds; instrument_reserved_seconds; lab_reserved_m2_h; lifetime_idle_pool; source_resource_mode; native_cell_D; shared_blank_batch; specimen_handoff; in_situ_stock_key; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; run_share_alpha; calibration_batch_ID; requesting_cohort_instrument_seconds | 有能力实验室在取样前按实际毛被/批次及非均质污染确定代表性取样点；商户和采样者记录每个取出样品和实际保管。实验室记录实际经验证的羊毛选择性水分计量，另测清洁干纤维、油脂/灰分/植物杂质及蛋白比例，明确原/干/清洁基准、标准校准、空白、平行样、检出限及不确定性。不得单凭未经验证烘干失重推水分，也不得用未经验证固定氮系数推蛋白。按c_test在准确方法/配置/样品负荷/结果单元计实际开始实体运行及成功/失败/中止/重测/空白结果。记录全部受益者直接资源、人工人时、仪器预留时间、实验室预留面积时间和完整寿命/闲置池，按c_target_resources保留实际直接资源并仅归属剩余资源后，计算目标X_target,c/A_c。完整来源记录每项自有/外包资源、样品移交、实际移交后交换、送样及改变状态残余。外送/残余退回与cp_goods、c_balance对账。来源系数和样品质量不是最终Q。 对laboratory：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | Item(s)；kg；质量分数；s；m2*h；kWh | 逐批次/条件层及方法/来源变化 | 完整责任组及全部关联期间 | 取样保管点及实际实验室 | per reference flow | 采样计划、实验室直接报告/原始读数、完整试验资源及样品去向记录; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_materials | retail | kraft; ldpe | 原始计量与追溯记录 | bag_id; material_BOM; opening; receipts; first_use; discarded_unused; reuse; transfers; closing; net_kg; B_D_hash | 商户按实际结构/批次称新增袋，采用校准且有代表性的皮重核查；分别记首次使用、因果未用报废、退回及复用。核对完整库存和每个实际包装成员。未列聚合物/内衬/标签/扎带须先补准确卡及来源，不得遗漏。复用客户/供应容器按gates及来源归属处理，不计新增袋制造。 | kg | 逐收货/包装/报废/复用事件及库存闭合 | 完整责任组及全部关联期间 | 全部商户保管/包装点 | per reference flow | 组成记录、校准质量、库存及责任台账 |
| cp_exchange | retail | vapour_in; vapour_out; dust; exchange_test | 原始计量与追溯记录 | lot; custody_owner; T; RH; elapsed_s; fleece_container_state; F_m3_s; H2O_kg_m3; enclosure_water_kg; actual_wall_line_condensate_open_close; sampled_H2O_not_in_outlet_kg; external_reaction_H2O_net_kg; predefined_interval_state_keys; response_calibration; signed_net_uncertainty; independent_directional_records; blank; fleece_kg_h; handled_kg; escaped_fibre_sample_kg; total_sample_air_m3; capture_recovery; size_composition; deposition_stock; uncertainty; test_run_id; initiated_run_count; test_resource_B_D; test_residue_fate; physical_run_start_end; outcome_cell; initiated_run_count; specimen_load; all_beneficiary_direct_parts; staff_seconds; instrument_reserved_seconds; lab_reserved_m2_h; lifetime_idle_pool; source_resource_mode; native_cell_D; shared_blank_batch; specimen_handoff; in_situ_stock_key; M_sample_raw_time_series; dt_h; E_sample_kg_h; E_actual_non_test_kg_h; H_sample_kg; H_actual_non_test_kg; actual_vs_extrapolated_owner; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; run_share_alpha; calibration_batch_ID; requesting_cohort_instrument_seconds | 各保管主体对实际运输/仓储/摊位全部区间记录温度/相对湿度、库存和操作。试验责任者选择代表g/容器/操作层，按c_exchange进行校准配对水通量捕集和操作边界纤维采样，含无源背景、回收率/泄漏检查且不改变实际条件。保留原始时序、样品代表性及全部未覆盖区间；实测总失重不能证明纯水或粉尘。按condition_gate检查降解并调查未解释干重变化。按c_exchange记录样品及非试验零售原毛质量时序、秒及换算小时、E_sample/E_actual kg*h、处理H_sample/H_actual kg、外送/回流移交及原位归属键。按c_test计每个实际开始实体运行及终态结果，包含失败和空白。采集完整全受益者直接资源、人工/仪器时间、实验室预留面积时间、寿命/闲置池及实际来源单元运行数D，按c_test及c_target_resources采用逐组件归属的目标X_target,c/A_c，不使用全单元均值。这些资源不得另归laboratory或商户设备。外送样品移交后实际通量/残余留在本试验来源，零售E_actual及H_actual剔除它。原位库存通量留在零售，从试验来源及外推暴露中剔除。 对exchange_test：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | Item(s); kg; kg*h; m3/s; kg/m3; s; h; m2*h; kWh; degC；相对湿度 | 逐g/条件/操作层及连续保管暴露记录 | 完整责任组及全部关联期间 | 全部实际保管及匹配试验地点 | per reference flow | 原始校准配对计量、空白、捕集效率、覆盖及不确定性; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_waste | retail | waste_wool; treat_wool; waste_litter; treat_litter; waste_kraft; treat_kraft; waste_ldpe; treat_ldpe | 原始计量与追溯记录 | carrier_id; parent_child; composition; moisture; new_generated_kg; stock; stage_id; receiver; accepted_rejected_kg; route; haul_movement_id; source_B_D_hash | 商户称每个生成/分离载体并记实际组成；接收者核验验收/拒收质量及阶段。保留库存、回流、改变状态残余及部分处理关联。按waste_gate/c_waste把每个实体载体及唯一运输移动对至一个完整处理阶段来源；废物标签本身不证明去向。实验室已含改变状态样品仍归实验室来源；实际退回载体则须另识别并保留继承处理历史。 | kg | 逐生成/移交/接收阶段及期末库存 | 完整责任组及全部关联期间 | 全部实际保管及接收设施 | per reference flow | 称量/分析/接收记录及完整路线资源清单 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | laboratory; exchange_test; payment | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | 收货前定义有限原批次/g及责任商户组；追踪全部实体分合、交付、退回、替换、取样、转移、损失和废物至闭合。Q=sum每次最后验收交付后最终保留的合格净原毛kg。加入替换前先冲销退回部分，替换仅履行同原权益一次。仅退款不是实物退回。记录实际合同验收及退回/索赔时钟触发、时长、时区及解决，不设默认天数。库存/去向/索赔未解决或Q<=0阻止单位结果完成。迟到事件以关联更正重开版本。 | original_lot; g; entitlement; net_kg; accepted; return; claim_clock | Q |  |
| c_mass | goods; retail_service | 逐收货、状态变化、样品及交付，用校准秤测毛重G和实际匹配皮重T，M=G-T。剔除已分离残余及包装，保留实际固有组分。采用可区分水与挥发油脂损失的经验证羊毛水分方法，测批次/状态专属w=kg H2O/kg原样；保留终点和匹配样品身份。干质量=M*(1-w)，并非清洁纤维。以有据代表性实验室组成试验测清洁干纤维比例及剩余油脂/灰分/植物杂质，不把发票洗净率或标准回潮当实际水分，已按原毛基准的清洁比例不得再乘一次。另报清洁毛当量只是限定信息，不是Q或新增产品。样品货物只继承一次，试验/销毁来源只计一次。 | G; T; specimen; moisture_basis; grease; ash; vegetation; clean_dry_fibre_fraction; protein_fraction | M; dry_kg; composition | awta; iwto |
| c_manure_source | goods | 对与羊毛/活体动物/奶共同产出的有价值粪肥，首先按农场声明且验证的绵羊能量模型完成来源特定饲料功能核算：实测日粮采食/消化率/能量、动物数量/体重/状态及生产历史，建立每项实际产品功能在统一饲料干物质/能量基准的消耗饲料等价量F_j。用实测日粮能量密度e_diet（MJ/kg已消耗饲料干物质），统一F_j为kg等价消耗饲料干物质：F_manure=HI_feeding/e_diet，HI_feeding为匹配日粮采食/消化热增耗MJ，区别于维持能量。其他F_j来自同一验证模型及日粮能量约定；模型须明确把维持/繁育及继承动物责任归入实际羊毛/活体/奶功能，不得再计一次消化热。要求sum_all F_j=同基准实际消耗饲料，库存/损失独立计量，不用默认生理/组成。分母包含粪肥及每项实际有用产品（含淘汰和幼龄动物），不是羊毛蛋白或粪肥养分质量。完整直接细分后剩余生物池按X_j=D_j+R*F_j/sum_all F，R=B_gross-sum_all D。对完整向量应用，原库存/转移向量只保留一次；同一R不能追加PMA。FAO2016第9.3.2节明确在日粮能量含量未知时准许有价值粪肥的特别经济回退。须有签字实际日粮记录清单，识别饲料/期间及缺失能量值、实验室/供方询问记录，以及无法有效重建匹配能量的原因；保留全部实测采食/动物/产出记录并明确未知能量。只有这一有据日粮能量未知条件，才能按a_farm_economic分该整个剩余羊群池的全部有用产出，即便粪肥生产的生理关系已知。此为有特定来源支持、优先于a_farm_economic一般无已成立物理关系条件的例外，不是建模者选项，也不能绕过已有可用能量证据。若日粮能量已知而模型功能归属/热增耗/维持划分缺失或无效，不能用此例外：须补齐所需验证功能证据并保持不完整。同一R不能部分用PMA而粪肥用经济法。缺数据不填零。R=0无需除法；正R但饲料总量零/缺失时不完整，除非有据经济回退通过。负F/R或饲料守恒失败须修正。直接或已分配向量不再次分份额。生产分配后，以原单位/批次谱系，将继承期初向量加本期羊毛生产向量，与互斥实际放行/发运、其他转移及期末库存向量对账。均质新产出分拆按占实际羊毛产出的实测份额携带X_wool，直接追踪批次保留自身向量。仅V_actual_wool_dispatch除匹配实测发运质量D，不能用全部生产X_wool。生产损失/废物/处理只一次内含于有用产出向量；后续库存损失保留原负责队列向量，不作外转抵扣或重复收费。期末库存保留向量，后续放行原样携出；饲料法结果另报经济敏感性。 | diet_intake_digestibility_energy; unknown_energy_feed_period_register; laboratory_supplier_enquiries_reconstruction_unavailability; sheep_energy_model_version_validation; heat_increment_feeding; feed_equivalent_by_function; maintenance_reproduction_mapping; actual_feed_balance; manure_output_class_gate; cp_farm_joint | all_product_vectors; wool_source_vector_per_dispatch_kg | fao-small-ruminants-2016; ghg-product-2011 |
| c_causal_source | goods | 逐已准入k及来源模式，完整直接向量Full_kj与部分直接D_kj分别记录。总量模式R_k=B_k-sum_all Full_kj-sum_all D_kj；已是剩余模式原样用记录R_k，同时保留原同组件总量/直接归属凭证，按原B_k=R_k+sum_all原Full_kj+sum_all原D_kj重建，保留原全部受益者覆盖及匹配已覆盖原生需求。缺原完整覆盖证据时，不能仅凭R_k声称全向量闭合；保留R_k及其责任，但依赖来源仍不完整，且不得再次扣除这些直接项；已归属模式原样用X_kj并跳过全部再分配。B_k、Full_kj、D_kj、U_k和各d_kj须覆盖同一实体资源组件、表计/过程边界、期间及全部用户。D_kj负担量、货币值或其占B_k比例，不能证明已覆盖原生需求。仅从d_total_kj移除直接计量或有机理证据的同组件覆盖需求：d_remaining_kj=d_total_kj-d_covered_kj。完整覆盖责任不留剩余需求；其他组件的直接作业不移除本组件需求。对剩余受益者J，X_kj=D_kj+R_k*d_remaining_kj/sum_J d_remaining_kj；完整覆盖者仅获Full_kj。要求系数、数量、需求、剩余非负，完整覆盖全部受益者，逐组件sum_all X_kj=B_k。R_k=0无需除法；正R_k但剩余需求零/未知时保留绝对归属并判不完整。不能跨组件相加不兼容驱动单位，不能用一组件系数分其他全部清单流。库存与发运按既有来源/库存规则携带实际归属向量；仅实际发运向量除匹配本征发运量。参数不确定性须传播至归属，不得改成自由份额。不能建立可用物理需求时按q_joint_mechanism处理：固有分配不可用者执行固定经济分支，计量暂缺者仍不完整；不得用任意非线性拆分制造物理份额。 | row_id; source_process_ID; source_version_hash; component_ID; gate_period; all_output_ID_function_state_destination; q_j_unit; U_k_unit; a_kj_unit; primary_mechanism_equation_locator; identifiability_derivation; controlled_independent_variation_rank; independent_validation_data; predeclared_uncertainty_envelope; zero_intercept_interaction_test; source_mode; Full_kj; D_kj; d_covered_kj; d_remaining_kj; all_beneficiary_balance; stock_dispatch_vector_IDs; missing_equation_or_evidence_ID; allocation_branch_status; intrinsic_constraint_or_interaction_evidence; temporary_missing_field_owner; gate_value_brand_supply_related_party_check; accountable_process_engineer; data_author_closure_decision; cp_causal_source | component_target_vectors; actual_dispatch_vector | ghg-product-2011 |
| c_goods | goods | 逐来源配置g，U_g为责任组引入原件的独立实称供应发运净原毛kg之和，包含保留原来源向量的期初原件。A_goods,g=U_g-T_g。T_g仅为有据可恢复供应/其他转移按原始发运等价kg表达的数量，绝不是当前吸湿/干燥后的转移kg。保留不可变原件ID、原M_l、水分/组成和向量v_l=M_l*f_l及可追溯分合历史。对已证明同质的原始层，转移份额s_l=转出部分实测原始材料干固体/原始发运干固体；排除后加水/材料，受污染时不得直接扣全部当前干固体，并保留采样不确定性。于是T_g=sum_l(M_l*s_l)，带出向量=sum_l(v_l*s_l)。不同原始层须保留各自可追溯向量；原始材料份额未知阻止扣除转移及结果完成。留存加转移的原向量份额须对回原始总量；因果废弃部分按a_no_credit保留负担。同原件客户退回/再售不增加U。f_g=B_g/D_g含a_farm及至发运全部阶段。贡献=sum_g((U_g-T_g)*f_g)/Q；组件来源因子不同时先合计各可追溯向量再除Q，不平均不相容g。不设A_goods=Q，也不对已按原毛归一的因子再乘洗净率。 | original_id; original_dispatch_M; original_dry_solids; transferred_original_material_dry_solids; split_history; U_g; T_g; original_vector; g; B; D | A_goods; goods_burden_per_Q |  |
| c_native | all input rows | 归属后独立采本征A：电表kWh、工作人秒/3600 h、仓储实测m3乘占用/预留h、摊位实测m2乘预留h、新袋材首次使用加因果报废未用kg。去重同物理组件—空间—区间，不删除同期独立资产。laboratory与exchange_test各按c_test计实际已开始的实体运行，包括成功、失败、中止、重测和空白结果单元；重复报告不是新运行。方法/配置/样品负荷/结果单元分开，本征来源运行数D独立于零售kg或Q。f使用同本征单位，A/Q*f仅一次给归属资源/Q。 | meter; dimensions; intervals; person_seconds; material_stock; test_id; B; D | A_i; X_i/Q |  |
| c_test | laboratory; exchange_test | 一个原生Item(s)为具有不可变运行ID、方法/版本、服务方/配置、试样负荷层、空白/试样角色及终态结果的一次实际启动运行；真实失败、中止、重复和空白运行仍保留，重复日志/预约不新增工作。各服务种类/格及目标原生A独立观测。采集完整全供应方B_cell和D_cell仅用于对账。组件驱动分别固定为人员活跃人秒、含准备/失败的仪器占用/预留秒、实验室预留m2*h及实际组件计量能源。完整资本/维修/报废保留全用户寿命仪器预留秒或实验室m2*h、闲置/非运行资源，不重复操作能源。共享空白/校准实体运行ID仅计一次；对实际请求队列的运行份额alpha按该校准批次实测队列仪器秒分配且合计一。先直接归属可追踪的队列专属组件，仅剩余共享空白/校准组件使用同批队列仪器秒，并移除该组件准确直接覆盖的需求。原生运行份额alpha仍使用完整实测请求队列仪器秒，与资源归属独立记录。A_c=sum该目标实际运行份额，不是全供应方D_c；已归目标的组件不再乘alpha。原位零售库存交换按c_exchange只归零售，导出试样交换留在试验来源。逐组件按c_target_resources对实际运行/受益份额归属并汇总为X_target,c；正A_c（对应卡即A_target,p或A_laboratory）得到f_target,c=X_target,c/A_c，(A_c/Q)*f_target,c=X_target,c/Q仅一次。不能将全运行B_cell/D_cell或X_cell/D_cell用作目标因子，即使方法/结果标签相同。已有完整目标归属向量保持不变。零活动资源、正剩余分配不完整、库存结转及缺来源/试样/残余证据按c_target_resources处理；未知绝非零。 | run_id; service_kind; method_configuration; specimen_load; result; all_cell_run_count; all_direct_components; staff_seconds; instrument_reserved_seconds; lab_m2_h; lifetime_pools; shared_blank_batch; resource_mode; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; run_share_alpha; calibration_batch_ID; requesting_cohort_instrument_seconds | A_target; X_target; f_target; laboratory_resources_per_reference |  |
| c_payment | payment | 逐实际服务方/配置/阶段/类型/结果格，A_payment_cell为独立日志记录的唯一目标事件数，包括实际发生的失败、重试、授权、捕获、结算、退款、冲正及争议工作。重复导出不增加事件；不同真实阶段的组件互斥。D_cell统计全部实际匹配服务方事件，B_cell为其完整来源归属资源，仅用于对账。按c_target_resources先归属实际直接测量的事件CPU/网络/存储/留存/人员组件。处理剩余用实际活跃CPU核心秒，网络用实测传输字节，留存/存储用占用字节小时，终端待机资源用全部会话实际预留终端秒，服务方人员用活跃人秒，房间资源用占用/预留面积时间。每个物理组件有自己的全受益者期间及匹配驱动；须证明实际组件/配置的因果适用性及校准，否则该来源不完整。资本与维护按现有寿命/全用户规则作为独立来源组件，保留准备/闲置/失败资源，不得整机加已含部件重复。本规则不允许相加不同量纲或按事件计数分配。按c_target_resources从实际目标组件形成X_target,cell，而非A_payment_cell*(B_cell/D_cell)。A_payment_cell为正时f_target,cell=X_target,cell/A_payment_cell，sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q仅一次；Q指本记录最终合格参考分母，按配置时即Q_g。零活动、直接/剩余/完整归属及原资源只结转一次均按c_target_resources。费用、销售次数或货币退款不计量物理工作。商户人员、独立计量电力及来源已含终端/服务方组件互斥。仅当完整全期付款方式、现金及处理方记录证实全部为现金交易且无电子尝试时，才可证明电子支付活动未发生；电子记录缺失不能证明未发生。实际现金行政仍由唯一归属的商户工作来源负责。 | event_id; provider_stage; result; core_seconds; reserved_seconds; B; D; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_exchange | vapour_in; vapour_out; dust | 各互不重叠保管条件采用同g原毛/容器及匹配空白测水交换，保留实际温度/相对湿度/时间和透湿表面配置。在经验证外部捕集围护中，J_H2O=integral[(F_out*C_out-F_in*C_in)-(F_blank,out*C_blank,out-F_blank,in*C_blank,in)]dt+DeltaS_H2O-DeltaS_blank+J_sample_net-J_external_reaction_net。F为m3/s、C为kg H2O/m3、dt为秒、S为实测围护水kg；实际原毛/容器水另行对账，不又作围护修正。S包含外部围护实际气相、壁/管和冷凝水库存，不只气相湿度。实测或有界约束实际基质诱发的动态壁/管暂存及回收；空围护固定空白本身不能证明实际动态暂存为零。J_sample_net为实际减匹配空白累计采样移出且未计入已测出口的H2O；J_external_reaction_net为实际减空白的有符号外部仪器H2O生成减消耗，均不包含真实原毛/容器交换。库存、采样或相关反应未知时结果不完整。J为区间净边界交换，不是同时毛蒸发/摄入。结果前按校准仪器响应和已记录操作事件固定不重叠原件/物种/来源角色/介质/原生状态区间键，不选择窗口或对噪声切符号聚合。严格正的不确定区间进入vapour_out，严格负区间按向内量进入vapour_in；跨零界保留未决方向，不取均值零或裁零。已独立识别实际有向记录分别保留且不净抵，同一已表示原件区间不再经J加第二次。不抵消相反区间或不同原件/角色/介质。只有J可识别时，卡明确报告该分辨率有向净量；隐藏同时毛交换仍不可识别，对应下游毛量用途仍不完整。本候选控制体方法不声称羊毛装置已验证。代表试样E_sample=integral(M_sample,raw(t)*dt_h)，采用实际测得随时间变化的净原毛kg及小时；dt_h=dt_s/3600，上述气体J积分仍用秒。逐匹配层及方向，r_dir=J_dir/E_sample，单位kg H2O/(kg*h)，要求E_sample>0。E_actual=integral(M_non_test_retail,raw(t)*dt_h)，仅纳入实际观测匹配条件和随时间变化质量；外推J_actual,dir=r_dir*E_actual。不用标称/起始样品kg乘无关时长，也不对条件层缺失的实际暴露外推。此经验暴露比仅在独立核实初始水分、纤维/容器几何及透湿面积质量比/装填、通风和状态轨迹匹配时准入；须用重复匹配试样支持实际暴露范围内的比例关系及不确定性。不得按原毛kg*h将单样外推至不同几何或水分动力学。比例/代表性未建立时保留直接观测及未覆盖区间不完整，不臆造通用羊毛系数。包装背景分开。外送样品在记录的实体移交时离开零售库存；之后实际通量和残余仅归laboratory/exchange_test来源，实验室停留期间从零售E_actual及处理kg总量中剔除。样品J可估计其他匹配零售材料的速率，但样品自身实际通量只在试验来源计一次。对实际零售库存原位测量不虚构样品外送：库存实际测得通量仅归零售交换，试验来源仅承担仪器/耗材并排除该库存通量。从E_actual外推中剔除直接计量的库存区间，再将其实测J加一次。以唯一材料—地点—区间—介质键确定该归属。逸散羊毛纤维按每次操作采用校准边界空气重量采样，记录空白及采样/总气体体积；A_dust,event=(m_sample_fibre-m_blank_fibre)*(V_total/V_sample)/eta，其中样本纤维质量须与同采非羊毛固体区分，使用实际有代表性的采样/总气量及独立实测回收率eta>0。报告质量已校正回收率时不再除eta；已代表整个边界气量时不再乘体积比。eta未知/非正或流量不具代表性时不完整。代表操作事件r_dust=A_dust,event/H_sample，其中H_sample为该试验事件实际处理原毛kg，要求H_sample>0。仅用r_dust乘其他匹配非试验零售操作事件独立实测H_actual，绝不用保管kg*h。H_actual剔除外送试验样品操作，其实际释放归试验来源。原位直接计量零售事件仅加入实测A_dust,event一次，并从外推H_actual中剔除。沉降/收集纤维属残余，不是大气排放；绑定身份前确认实际组成/粒径/介质。检出限结果为有界不确定性，不是零。水分、降解或挥发干扰未知时对应结果不完整。 | F; C; time; enclosure_water; actual_wall_line_condensate_open_close; sampled_H2O_not_in_outlet_kg; external_reaction_H2O_net_kg; predefined_interval_state_keys; response_calibration; signed_net_uncertainty; independent_directional_records; blank; fleece_kg_h; handled_kg; air_sampling; calibration; M_sample_raw_time_series; dt_s; dt_h; E_sample_kg_h; E_actual_non_test_kg_h; H_sample_kg; H_actual_non_test_kg; export_handoff; in_situ_key; actual_vs_extrapolated_owner | A_vapour_in; A_vapour_out; A_dust | epa-product-chambers-1989 |
| c_balance | goods; waste rows | 分别维护原毛湿kg、干固体、H2O及包装库存。相容实物质量满足：期初+原件收货+毛实体退回+转入+实测摄入=客户毛实体交付+供应/其他转出+新生废物+实际送样+实测排放+期末。毛交付包含后来退回/拒收的交付，Q另为最终保留净质量。送入完整实验室来源的样品质量不同时作零售废物；实验室退回残余是有据新保管输入，保留已完成处理。干固体排除实测H2O，不把原毛与干重相加。固有油脂/尘土/植物杂质在实际分离前留于原毛中，分离后转至实测子载体。因果分拣/拒收/损失资源仅归属一次，保留未解决剩余/不确定性，不虚构废物或令其消失。 | opening; receipts; returns; handovers; transfers; sample; waste; uptake; emissions; closing | reconciled_native_ledgers |  |
| c_waste | all waste and treatment rows | A_waste,i为生成/实体移交时实测新载体kg；A_treat,i,s为各互不重叠处理阶段s实际验收载体kg。验收/拒收/库存/再发运分开，不重复已完成阶段。去向专属f_s已承担实际运输及处理，不再乘去向比例或添加freight。接收者/路线/验收未知，以及有资源发生却验收kg为零时均不完整，不假定处置或零。 | carrier_id; stage_id; generated_kg; accepted_kg; rejected_kg; source_B_D | A_waste_i; A_treat_i_s |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | laboratory; exchange_test; payment | 完成须具备c_target_resources的I/F/J成员、直接资源/物理需求配对、全用户组件闭合、实际目标X及独立观测原生A。拒绝将供应方B/D均值作为目标来源；缺值或责任人保持未决，不能置零。来源与现场清单的原生、结转和零活动绝对路径须有互斥组件ID。 | 组件原始仪表/任务日志；来源版本；签名归属及对账；目标/原生/绝对路径登记 |
| q_identity | retail | 全部具体参考/产品/废物/基本流UUID均未绑定。逐实际实例取得官方直接响应及receipt，核准确字节/哈希、UUID/状态、官方中英文名称、实际材料/状态/角色/类型、属性/单位及接收介质。参考质量支持仅识别属性/单位组。近似名、搜索命中或提议产品类不绑定具体流；身份缺失阻止数据集完成。 | 官方原响应、receipt及实例适用性 |
| q_complete | retail | 要求完整g专属本征来源、全期间签字条件/未发生记录、原始字段、校准/采样证据、全部库存/退回/损失及归属对账。未知不是零，低于检出限为不确定性区间。实际未列材料、反应或路线须补来源/卡/协议。来源案例价格、等级、默认回潮/蛋白比例、阈值或资产寿命均不成为本PCR默认。 商品在a_farm PMA之前须具备a_farm_routes产出/去向表、a_farm_internal循环平衡及a_farm_separate完整组件对账。a_farm_extra只针对实际额外对外共同产出。按a_farm_gaps区分物理证据暂缺、以固定经济法处理的固有分配不可用及路径证据未定；识别受影响组件/来源因子/队列，仅仍缺必要路径/字段证据的依赖结果保持不完整。保留全部绝对资源，未解决来源及未验证内部循环均不得赋零。| 签字台账、不确定性、来源组件归属及未解决缺口 |
| q_joint_mechanism | goods | 逐row_id goods/来源版本/组件/关口期间记录全部产出身份/功能/数量/本征单位/去向、绝对B/直接/库存/损失向量及适用固定物理规则。供方过程工程师提供实际机理约束及一手方程/验证证据；来源保管责任人提供原始表计/产出/库存/价格和供接记录；数据作者按本PCR层级签署唯一证据绑定判定。当指定固定方法或a_causal_source可确定实际贡献时，记physical_basis_usable；该依据输入缺失属missing_field_evidence，须明确字段/责任人/采集要求，不得自行经济切换。当有据共同交互、固定联产约束或功能不兼容使代表性产出专属物理依据不可用，而不只是未测量时，记physical_allocation_unusable。随后按a_farm_economic的固定关口价值、直接组件、库存/发运及分母规则，对整个剩余池全部有用产出执行；已知总物理机理不阻断此路径。本情形无需新增PCR方法修订。若证据不能区分不可用与数据暂缺，记allocation_basis_unresolved及准确缺失工程师/保管证据；保留绝对向量和依赖结果不完整，直至已有分支判定获证据。完成要求记录路径/证据哈希、全受益者/向量对账、经济法可靠价格、已剩余来源原总量重建及发运/库存谱系。仅供方文字说明而无原始记录、或任意非线性交互系数，均不能通过。 | cp_causal_source; ghg-product-2011 |
| q_alignment | retail | 逐双语卡及规则比较条件、方向、单位、公式和约束强度。按源核structured/guidance实际范围、清单、完整协议/计算/质量字段及链接，schema/fingerprint本身不能证明语义完整。报告来源日期/地点、不确定性及PMA代理/敏感性；候选和atomic/localized标记不是科学、认证或发布批准。 | 双语语义审查及源投影字段读回 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | 执行scope_gate、identity_function和c_cohort；原毛/洗净/染色或不同供应等级状态不能因共CPC而等价。 |  |
| v_accounting | retail | 核逐卡实际本征单位、A/Q、来源B/D及全部分配路径；对清毛实体退回、取样、干湿基准、废物父子及外界空气与内部库存。声称完整数据集前必须满足q_identity/q_complete/q_alignment。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 全部完成条件满足后作为匹配g及渠道的单位服务来源。 |
| allowed_use | 保持本声明含货物边界及方法的生命周期建模。 |
| excluded_use | 不作整叶平均、清洁纤维等价比较或品牌/法规认证。 |
| required_metadata | identity_function全部限定信息和q_alignment披露。 |
| required_quality_disclosure | 缺口、未验证身份、代理分配及不确定性。 |
| update_trigger | 实际g/来源/路线/合同/配方/方法变化及迟到索赔。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un62419 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62419 | 包含纺织动物原料0294；仅分类，不证明交易或许可。 |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 仅支持市场摊位渠道包含关系。 |
| un02941 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/02941 | 脂性剪毛羊毛类；不意味水洗毛或拔毛等于本较窄未洗净路线。 |
| iwto | handbook | IWTO 2016 Guidelines for conducting a life cycle assessment of the environmental performance of wool textiles, sections5.3–5.4,7.1–7.2.1 and9.2.4; https://iwto.org/wp-content/uploads/2020/04/IWTO-Guidelines-for-Wool-LCA.pdf | 系统分离、守恒分配、PMA代理及粪肥清单支持来源核算设计。本PCR明确路径和证据完成约定；该来源不提供通用外供粪肥分配因子。示例比例及截断不作默认或认证。|
| awta | handbook | https://awtawooltesting.com.au/about/faq/ | 客观原毛测试及代表性/监督采样区别。不声称FAQ提供本PCR选择性水分测定或默认洗净率/蛋白公式。 |
| sdsu | extension_guidance | https://extension.sdstate.edu/considerations-increasing-wool-value | 分拣/分级及污染物说明载体状态改变。示例微米/洗净率/价格不作准入或数值默认，洗净讨论在本零售路线外。 |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074，1989年8月；https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | 仅用于外部产品室平衡、响应、空白、回收和壁面汇设计，不证明羊毛装置已验证或可推同时毛交换。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapter 9 requirements, printed p. 63; Figure 9.2, printed p. 66; sections 9.3.3–9.3.4, printed pp. 69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 物理因子因果关系及物理关系本身不能建立或不能用于分配时的固定经济回退（第9章要求printed63，9.3.3–9.3.4指导）、共同过程出口价值与价格时间代表性依据；来源限于温室气体核算；可用需求准入及固有不可用/计量暂缺之区分是本PCR对来源层级的操作化，不是来源提供的通用非线性模型。本PCR把明确份额用于完整共同清单向量，属于候选PCR政策，不声称来源规定全环境分配或认可本PCR。 |
| fao-small-ruminants-2016 | official_guidance | FAO LEAP (2016), Greenhouse gas emissions and fossil energy use from small ruminant supply chains, Version 1, sections 9.2.3 and 9.3.2, printed pp. 37–41; https://www.fao.org/4/i6434e/i6434e.pdf | 最终版绵羊/山羊残余物、废物与对外粪肥边界；有价值粪肥按全部生理功能饲料需求比例，日粮能量未知时经济分配及混用警告。2014草案低于1%收入阈值未采用。完整向量实施及本PCR操作化采集规则属候选PCR政策，非FAO认可。 |
