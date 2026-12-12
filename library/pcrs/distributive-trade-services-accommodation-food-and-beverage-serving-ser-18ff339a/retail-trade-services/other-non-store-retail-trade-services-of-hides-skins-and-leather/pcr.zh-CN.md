---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-hides-skins-and-leather
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的干盐腌牛原皮市场摊位零售

## 1. 范围与适用性

执行scope_gate及全部支持的边界/采集/计算规则。证据说明方法及原料状态，不代表已观察到实际商户交易。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-hides-skins-and-leather |
| classification_refs | CPC 3.0 62415; narrower |
| covered_products | 面向最终非转售手工使用者，在临时市场摊位面对面供应来源于有据肉用生产/屠宰路线且不共同产出乳用或役用服务的干盐腌、未鞣制整张牛原皮。干盐腌指盐保存后干燥，不是湿盐腌、盐水浸泡或鞣制。实际牛类分类单元、产地、动物生产路线、皮批次、保留盐/毛/组织、水分、缺陷及保存历史分别定义配置g。品牌、供应商、皮尺寸、等级及固定盐/水分数字均不作准入条件。零售限检验、称重、干态搬运和包覆，不在零售环节重新加盐、清洗、去肉、脱毛、裁切、鞣制或化学保存。 |
| excluded_products | 排除须另用动物分配基准的乳用/役用/混合用途或死畜回收来源路线；其他动物皮、鲜皮/湿盐腌/盐水浸泡原皮、鞣革及皮革制品；商业转售、固定店铺/网络/邮购/自动售货路线、客户出行及交付后手工使用/处置。这是本PCR边界，不声称CPC62415排除其他所有原皮形态。实际发生范围外干预时保留其负担，须先准确增修边界/卡/协议才能完成数据集。 |
| representative_product | 跨供应商和实际配置的干盐腌牛原皮 |
| production_route | 已分配动物生产及屠宰→原皮干盐保存及包装至供应发运→责任公路运输/保管→市场摊位交付→原订单索赔及终态闭合。 |
| market_state | 未鞣制保存整张原皮，实际保留盐/毛/水分，不是成品革 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 干盐腌牛原皮市场摊位零售供应 |
| How much | 最终保留合格净保存原皮1kg |
| How well | 实际声明g/验收，按reference_gate物理净基准 |
| How long or cycle | 按c_cohort一个完全闭合原件收货队列 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 干盐腌牛原皮市场摊位零售供应 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 实际g/分类单元/产地/生产和保存历史；保留盐/毛/水分及缺陷；物理净重/皮重/外来物质量；供应者/来源B/D/关口；场址/期间/所有者；实际验收和退回政策；Q、分配、取样/校准、身份缺口及不确定性。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 质量 | kg | 参考=1kg；Q为c_cohort实际保留净kg，与全部投入/库存独立实测。 |
| m_native | all other rows |  |  | 各分子采用该卡本征单位，只除Q一次。1000kg=1t、3600s=1h。体积质量转换须实际组成及匹配温压密度，不假定皮张数/面积/kg等价。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已分配动物生产及屠宰→原皮干盐保存及包装至供应发运→责任公路运输/保管→市场摊位交付→原订单索赔及终态闭合。 |
| starting_condition_role | 含货物上游界面及零售保管 |
| product_classification_scope | CPC3.0 62415; narrower |
| recursive_input_rule | 自有退回保留原向量，不递归投入最终零售 |
| upstream_dataset_requirement | 按source_gate/a_goods准确来源B/D、全部组件及固定分配 |
| disclosure | 实际g/分类单元/产地/生产和保存历史；保留盐/毛/水分及缺陷；物理净重/皮重/外来物质量；供应者/来源B/D/关口；场址/期间/所有者；实际验收和退回政策；Q、分配、取样/校准、身份缺口及不确定性。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 面向最终非转售手工使用者，在临时市场摊位面对面供应来源于有据肉用生产/屠宰路线且不共同产出乳用或役用服务的干盐腌、未鞣制整张牛原皮。干盐腌指盐保存后干燥，不是湿盐腌、盐水浸泡或鞣制。实际牛类分类单元、产地、动物生产路线、皮批次、保留盐/毛/组织、水分、缺陷及保存历史分别定义配置g。品牌、供应商、皮尺寸、等级及固定盐/水分数字均不作准入条件。零售限检验、称重、干态搬运和包覆，不在零售环节重新加盐、清洗、去肉、脱毛、裁切、鞣制或化学保存。 排除须另用动物分配基准的乳用/役用/混合用途或死畜回收来源路线；其他动物皮、鲜皮/湿盐腌/盐水浸泡原皮、鞣革及皮革制品；商业转售、固定店铺/网络/邮购/自动售货路线、客户出行及交付后手工使用/处置。这是本PCR边界，不声称CPC62415排除其他所有原皮形态。实际发生范围外干预时保留其负担，须先准确增修边界/卡/协议才能完成数据集。 | un62415; un624; un02951; fao-hides |
| reference_gate | retail | 参考流为最终保留且合格的1kg干盐腌原皮，采用实际最后验收交付状态，含本体组织/毛和保留保存盐，但按c_mass排除包装及单独移除的剩余盐/外来物。不是1kg无盐干胶原、张数、面积或商业调整开票重量。另报实际盐和水分；不同配置不因均为1kg即质量等价。必填限定信息为实际g/分类单元/产地/生产和保存历史；保留盐/毛/水分及缺陷；物理净重/皮重/外来物质量；供应者/来源B/D/关口；场址/期间/所有者；实际验收和退回政策；Q、分配、取样/校准、身份缺口及不确定性。 | ict-contract; fao-hides |
| gates | retail | goods包含至供应发运的完整已分配动物/屠宰负担、原皮保存盐/干燥、损失和原包装。包含责任运输、保管、搭摊/运行、试样、支付、清洁、索赔、损失及直至闭合的废物路线。goods已含供应包装不得再作为新增零售材料。实际新增零售牛皮纸和LDPE膜分开实测；其他实际包装/化学品/燃料或接收介质须先准确补齐再完成，不能遗漏。 | fao-hides |
| source_gate | retail | 每个来源实例须有独立可查的实际资源向量B、本征产出D>0、准确对象/状态/组成、场址/时间、关口、所有者、模型/哈希及排除项。goods的D为按同一c_mass定义发运的净保存原皮kg，不是牲畜重或无盐组织。包含至发运的上游直接材料、能源、排放、废物、设备制造/维护和运输。每项有界服务采用实际合同或等效自营操作、本征活动及完整资源清单，价格不是活动。唯一组件/阶段/时段责任图防止货物包装、设备部件、能源、运输及处理重复；未知来源组分仍为缺失。 |  |
| condition_gate | retail | 每次收货、库存变化和发运记录实际保存状态、气味/可见腐败、虫害、受潮、渗漏及封装状态，保留照片和责任验收。FAO保存案例及ICT合同容差/时钟不是PCR默认、安全阈值或自动适用的消费者条款。商户在采集前声明实际适用且签署的验收/退回条款。按实际地点核对真实法律/卫生限制，分类不等于许可。全期间场址/作业日志确认干预和排放发生/未发生，不因未列卡即认为无活动。 | fao-hides; ict-contract |
| custody_gate | retail | 原皮水分/气体变化归实际发生的主体和时段，包括运输及摊外保管；这些服务来源排除另行计量的原皮交换。脱落盐在真实转移/排放前为有表征的固体载体，不是第二购盐输入。不抵扣历史动物碳吸收。实际渗液、空气颗粒、农药、霉菌生物量或其他物种须补准确状态/介质卡及采集后方可完成，不将全部失重推为水或CO2。 实验室负责试样区间及其实际交换仅按lab_gate处理，在零售直接通量卡之外。 | fao-hides |
| service_gate | retail | 摊位包含实际场地/公共构筑物/卫生/安保资源；仓储包含实际存储空间资源。独立空间/资产可同时存在，仅相同组件/时段责任去重。work为商户活跃人时，含衡器/搬运工具/管理资本和维护，排除单列表计电力、服务方支付处理和清洁。cleaning为每已清洁m2的一项实际表面清洁消毒服务，含声明药剂、水、用具、废液和处理；不混进原皮保管材料/气体平衡。自营和外包采用同样完整性要求。工作人员家庭饮食/通勤在本服务边界外。 |  |
| lab_gate | retail | 一个唯一标识的实际样品/方法/服务方/运行是实验服务产出；不同分析和气体围护运行保留独立本征来源实例。完整合同或等效自营实验操作包含商户移交后的送样、制样、仪器及寿命维护/资本、试剂、水、能源、空白/平行样、分析及准确残渣处理。原皮试样生产只在goods计一次；商户取样作业只在work计一次并从实验来源排除。销售路线禁止裁切不禁止另有标识的非待售试样进行破坏性实验制样。实验处理固体、萃取液和试验器具废物是该服务内部准确不同交换，不用整皮废物卡。逐一追踪全部实际残余状态和去向后方可采用完整来源；若残渣返回商户且位于该来源外，完成前须增准确材料/状态载体及操作/处理卡，不将切碎/萃取试样残渣当完整原皮。 从记录的试样移交实验室时点至其声明来源结束关口，全部实际试样气体排放和大气摄入仅归实验来源，含捕集试验和试后贮存。该时点后试样排除于零售c_flux暴露。试样实测速率可表征匹配的其他零售原皮，但不得重复加入试样通量。若在完整实验来源外交回，须先重新明确准确保管责任及状态，再计任何新零售暴露。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的干盐腌牛原皮市场摊位零售 | required | 实际发生scope_gate路线 | foreground | retail_service |

### 过程：含货物负担的干盐腌牛原皮市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 干盐腌牛原皮 (`goods`)

一个实际g/批次保存原皮，含供应发运状态保留盐/毛；来源含原包装负担，但净皮数量不含包装质量。

- 选定流: 干盐腌牛原皮
- 流属性/单位: 质量 / kg
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: fao-hides

###### 零售原皮及材料公路货运 (`freight`)

按a_transport的一项实际承运者/车辆/行程本征tkm来源；含产品退回，排除处理来源已含废物运输。

- 选定流: 零售原皮及材料公路货运
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 常温干盐腌原皮保管服务 (`warehouse`)

一个实际占用仓储空间/时间合同或等效自营操作；完整且不重叠设施/运行/资本来源，排除另测原皮通量。

- 选定流: 常温干盐腌原皮保管服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_warehouse/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 临时市场摊位空间服务 (`stall`)

一个实际场址/预留空间区间及service_gate完整资源来源。

- 选定流: 临时市场摊位空间服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 人工原皮零售搬运与管理服务 (`work`)

商户活跃作业，含检验、称重、搭摊、失败销售及索赔；准确工具/资本来源按service_gate。

- 选定流: 人工原皮零售搬运与管理服务
- 流属性/单位: 时间 / h
- 数量规则: A_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 电子零售支付处理事件服务 (`payment`)

一个明确服务方/阶段/类型/结果事件，含失败/冲正；按实际唯一ID计数，逐事件组件按c_native/c_target_resources归属；全服务方事件均值仅作诊断。

- 选定流: 电子零售支付处理事件服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 交付至商户设备的电网电力 (`electricity`)

实际电压/地区/期间的表计输入电力；另计前去除打包服务中相同电力。

- 选定流: 交付至商户设备的电网电力
- 流属性/单位: 能量 / kWh
- 数量规则: A_electricity/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 原皮操作表面清洁消毒服务 (`cleaning`)

一项实际完整表面操作，准确配方及材料/资源/废液来源按service_gate；不以泛称化学品或费用代理。

- 选定流: 原皮操作表面清洁消毒服务
- 流属性/单位: 已清洁表面积 / m2
- 数量规则: A_cleaning/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 无涂层牛皮纸包覆片 (`kraft`)

实际首次使用干纸配方及实测kg；涂层/复合纸须另有准确卡。

- 选定流: 无涂层牛皮纸包覆片
- 流属性/单位: 质量 / kg
- 数量规则: A_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 低密度聚乙烯原皮包覆膜 (`ldpe`)

实际LDPE配方及首次使用kg，含因果未用报废；无默认膜厚或袋重。

- 选定流: 低密度聚乙烯原皮包覆膜
- 流属性/单位: 质量 / kg
- 数量规则: A_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 废弃干盐腌牛原皮处理服务 (`treat_hide`)

按c_waste的准确接收者/路线/阶段验收kg，含完整废物收集/运输/处理来源；废物输出不重复挂来源。

- 选定流: 废弃干盐腌牛原皮处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_hide/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的原皮搬运富盐残余处理服务 (`treat_salt`)

按c_waste的准确接收者/路线/阶段验收kg，含完整废物收集/运输/处理来源；废物输出不重复挂来源。

- 选定流: 收集的原皮搬运富盐残余处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_salt/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无涂层牛皮纸原皮包覆物处理服务 (`treat_kraft`)

按c_waste的准确接收者/路线/阶段验收kg，含完整废物收集/运输/处理来源；废物输出不重复挂来源。

- 选定流: 废弃无涂层牛皮纸原皮包覆物处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE原皮包覆膜处理服务 (`treat_ldpe`)

按c_waste的准确接收者/路线/阶段验收kg，含完整废物收集/运输/处理来源；废物输出不重复挂来源。

- 选定流: 废弃LDPE原皮包覆膜处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 保存原皮试样实验室分析运行服务 (`laboratory`)

按lab_gate及c_lab的一项实际方法/样品/运行特定完整服务，用可追踪实验运行记录计数；Item(s)为有定义的运行，不是未定义小时或打包费用。 实际交接后试样排放/摄入只在本来源计一次，并从零售通量卡排除。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流: 保存原皮试样实验室分析运行服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_laboratory/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_lab`

##### 基本流

###### 从环境空气摄入的氧 (`oxygen`)

按c_flux实测零售保管外界摄入，排除实验室负责试样区间，不由皮重或先前动物呼吸假定。

- 选定流: 从环境空气摄入的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

###### 从环境空气摄入的水蒸气 (`vapour_in`)

实测零售保管正摄入区间，含吸湿/冷凝，与购水及随后释放分开，排除实验室负责试样区间。

- 选定流: 从环境空气摄入的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

#### 输出

##### 产品流

###### 干盐腌牛原皮市场摊位零售供应 (`retail_service`)

按reference_gate和c_cohort实际最终验收状态保留的1kg合格保存原皮。

- 选定流: 干盐腌牛原皮市场摊位零售供应
- 流属性/单位: 质量 / kg
- 数量规则: 1 kg
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 废弃干盐腌牛原皮 (`waste_hide`)

一个实际皮/组织载体及其剩余附着盐/毛/水分，在移除另计废物后单独称量。

- 选定流: 废弃干盐腌牛原皮
- 流属性/单位: 质量 / kg
- 数量规则: W_hide/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的原皮搬运富盐残余 (`waste_salt`)

一个实际收集脱落盐载体及实际组织/污物/水分污染；不是原生氯化钠或全部原保留盐。

- 选定流: 收集的原皮搬运富盐残余
- 流属性/单位: 质量 / kg
- 数量规则: W_salt/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无涂层牛皮纸原皮包覆物 (`waste_kraft`)

实际分离纸载体及附着污染，不重复原皮/盐父项质量。

- 选定流: 废弃无涂层牛皮纸原皮包覆物
- 流属性/单位: 质量 / kg
- 数量规则: W_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE原皮包覆膜 (`waste_ldpe`)

实际分离LDPE膜载体及有据污染，不是混合未知塑料。

- 选定流: 废弃LDPE原皮包覆膜
- 流属性/单位: 质量 / kg
- 数量规则: W_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 排放至环境空气的水蒸气 (`vapour_out`)

按c_flux实测物种特定向外通量，排除内部库存、产品/废物所含组分及实验室负责试样区间。确认分析物种及实际质量基准，不以总元素浓度替代。

- 选定流: 排放至环境空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

###### 排放至环境空气的生物源二氧化碳 (`co2`)

按c_flux实测物种特定向外通量，排除内部库存、产品/废物所含组分及实验室负责试样区间。确认分析物种及实际质量基准，不以总元素浓度替代。 认定生物源前核实实际碳来源，其他碳来源须独立准确身份。

- 选定流: 排放至环境空气的生物源二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_co2/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

###### 排放至环境空气的氨 (`ammonia`)

按c_flux实测物种特定向外通量，排除内部库存、产品/废物所含组分及实验室负责试样区间。确认分析物种及实际质量基准，不以总元素浓度替代。

- 选定流: 排放至环境空气的氨
- 流属性/单位: 质量 / kg
- 数量规则: A_ammonia/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

###### 排放至环境空气的硫化氢 (`sulfide`)

按c_flux实测物种特定向外通量，排除内部库存、产品/废物所含组分及实验室负责试样区间。确认分析物种及实际质量基准，不以总元素浓度替代。

- 选定流: 排放至环境空气的硫化氢
- 流属性/单位: 质量 / kg
- 数量规则: A_sulfide/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_flux`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resources | retail | 每一来源组件标明总量、剩余量或已分配量。各实际服务组件按c_target_resources：总量B仅一次扣完整/部分直接向量，并只移除其匹配同组件已覆盖物理需求；R按全部剩余受益者w_remaining分配，再加目标直接部分一次。其他组件的直接作业不移除本组件需求。已是剩余R则同式计算X但不再扣直接量。已分配X原样使用，不再加直接量/份额；明确本征单位因子f仅以X=A*f乘一次。X只除Q一次。固定共享驱动：设备实测kWh；未分表剩余电按校准负载×时间；工作按活跃人秒；摊位预留m2*h；仓储占用/预留m3*h；清洁已清洁m2；资本按全部受益者完整寿命容量时间，因果修理先直接归属。非零资源而驱动未知/为零则不完整。 |  |
| a_goods | goods | 按c_bovine_source分别使用农场、屠宰及保存关口，不能跨阶段统一按共产品干物质分配。先直接追踪可分活动。在含繁育/育成/育肥的完整准入肉用牛群内，全部放行供屠宰活重（含淘汰及幼龄动物）为同一集合有用生产；购入动物继承向量和留作替补/期末库存向量仅追踪一次。混物种共享资源先直接细分，再按实际消耗饲料干物质分，不按产品干物质或默认牲畜单位。农场粪肥按实际去向/价值分类：经证实原产生状态、无收入、供后续生产性利用者为残余物；至田间施用点之前管理归动物，接收作物施用/利用及田间排放归作物；处置/超量施用归动物废物责任。有价值共同粪肥按c_bovine_source的全功能消耗饲料等价归属；有据日粮能量未知时整个农场剩余池经济回退，不混用份额或作替代抵扣。屠宰将全部人类可食产品合组，原皮及其他实际有用产出按功能/市场分组；不可分共同责任固定按实际同关口经济价值分，保留废物处理，残余物/废物不赋产品价值。原皮保存盐、干燥、包装及直接损失只在原皮分出后归属。共享保存资源按a_resources逐组件实测消耗/运行需求分全部受益者，不再分一次动物/屠宰份额。已分配生产向量不自动等于发运向量：按原批次分别保留继承期初库存、本期生产/保存及互斥实际发运、期末结存、其他转移向量。均质批次分拆携实测原生产份额，不能以水分变化后的湿kg重分继承向量。负责生产/保存损失及处理只一次留在有用产出向量；后续库存损失保留原队列责任，不作回收抵扣或重复损失项。准入来源因子仅为实际V_dispatch除匹配合格发运保存皮kg的D；不能用全期间向量除发运量后又结转期末库存向量。绑定goods前核对完整来源及全部保存批次向量。既有排除乳用/役用/其他非质量服务共同生产的肉用来源界限保持；继承动物及有用共产品不能默认为零。不设默认产率、活重/胴体/原皮换算、饲料需求、价格或库存价值。 | fao-large-ruminants-2016 |
| a_transport | freight | 采用车库出车至回库唯一闭合行程及唯一载货/空驶/调位/停留路段ID。先将直接资源归全部受益者；逐同组件行程剩余向量，仅按全部剩余装载受益者毛kg*km、准确移除该组件直接覆盖需求后依c_target_resources分配。独立本征A仍取完整实际载荷/路段，不因另一资源直接归属便移除全部货物需求，也不能由D/B负担比例反推覆盖tkm。空驶/固定/停留剩余沿同一权重仅分一次，不逐路段再计或另选时间基准。车辆/设施寿命资本按实际行程车时占全部寿命行程车时进入来源，寿命池保留闲置负担。本征A=sum(实运毛kg/1000×实际路段km)，f=X/A，则A/Q*f=X/Q只归一一次。A为零但X已发生则不完整。废物运输归准确处理来源，产品/材料货运不含它。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原始计量与追溯记录 | original_id; entitlement_id; g; bovine_taxon; origin; livestock_slaughter_route; preservation_history; actual_contract; G; T; E; net_M; water_method; salt_composition; sample_id_fate; wet_dry_cooutputs; upstream_allocation; source_B_D_hash; receipt_dispatch_return_claim_times; final_fate; introduced_original_dispatch_kg_U; inherited_incoming_original_vector; outgoing_dispatch_equivalent_T; sender_receiver_original_id; transfer_vector_fraction; source_hash_pair; upstream_opening_vector; upstream_production_vector; upstream_dispatch_vector; upstream_closing_vector; upstream_other_transfer_vector; upstream_loss_owner; actual_dispatch_D; animal_source_cohort; species_feed_DM; animal_output_stock_vectors; manure_state_value_destination; receiving_crop_nutrient_need; feeding_HI_MJ; diet_energy_MJ_per_kg_DM; F_each_function; unknown_energy_enquiry_evidence; slaughter_all_output_groups; slaughter_gate_native_quantities_prices; common_currency_price_period; preservation_component_demands | 供应者按a_goods/c_bovine_source提供完整肉用牛群原始繁育/饲料/放行活重/内部替补/期初期末向量、混物种饲料实际DM及全部粪肥去向/价值/接收作物需求。若实际有价值粪肥，提供实际日粮能量/消化热/全功能模型和饲料平衡或有据未知能量询问记录。屠宰方记录全部食物与非食物组的实测产量、同关口12月原始量价/货币、直接/共同组件及残余物/废物责任；保存方提供实际盐/能源/包装/损失和共享组件需求。供应者提供可追踪动物/屠宰/保存记录及实际分配测量；商户按c_mass逐原件及状态称量，拍缺陷/外来物并关联实际政策、验收及索赔。实验室签署批次匹配水/盐分析、校准、不确定性和试样消耗/去向。核对供应发运、接收、实体事件、继承来源向量及最终权益Q。 将每个可恢复转出原件向量及发运等价T与接收队列对清，当前实物湿质量另记物理账。供应者按a_goods提供原批次期初/生产/保存/发运/期末/其他转移向量及损失责任；使用V_dispatch/D前核对全部向量和实际匹配发运D，未发库存保留向量不重复收费。 | kg; kg liveweight; kg consumed feed DM; MJ; currency/native output; h; timestamp | 逐原件/事件；每批及条件变化做匹配试验 | 完整原件队列及直至索赔/去向闭合的全部责任期间 | 供应者及全部责任保管/交付/试验场址 | per reference flow | 原始签字记录、校准、来源哈希、对账及不确定性 |
| cp_services | retail | freight; warehouse; stall; work; payment; electricity; cleaning | 原始计量与追溯记录 | owner; component_stage_interval; exact_contract; source_B_D_hash; gross_residual_allocated; direct_parts_all; all_beneficiary_drivers; tour_id; segment_id; gross_kg; km; loaded_empty; lifetime_vehicle_hours; storage_m3_h; stall_m2_h; person_seconds; kWh_readings; cleaned_m2; cleaning_formula_effluent; payment_event_provider_type_result; CPU_core_seconds; terminal_reserved_seconds; calibration; payment_network_bytes; payment_storage_byte_hours; payment_staff_seconds; payment_room_area_time; all_user_payment_lifetime_drivers; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | 承运者逐实际行程/路段/载荷记录衡器及里程/GPS证据；保管/场地所有者记录尺寸、半开占用区间和完整资源清单；商户记录作业和电表，清洁方记录实际清洁面积/配方/废液去向。支付方提供唯一实际目标及全受益者事件日志、来源版本、全部I/F/J组件成员、完整/部分直接资源凭证及匹配覆盖需求、CPU/网络/储存/人员/机房/终端驱动和全用户期间/寿命记录。按c_native/c_target_resources重构准确X_payment，独立观测A_payment，对账原生与零活动绝对责任及已携带组件排除；正活动时仅绑定目标X_payment/A_payment。费用和全事件B/D仅作诊断。各来源所有者签署组件排除、全部受益者驱动、资产寿命/维护及校准。货运逐组件保留匹配完整/部分覆盖载荷距离，与完整观测原生tkm分开；保管/摊位/工作/清洁同样保留匹配组件已覆盖物理需求和准确目标成员。执行a_resources/a_transport/c_native/c_target_resources，将场地/服务方总资源与全部归属使用者对清，缺失来源则不完整。 | tkm; m3*h; m2*h; h; Item(s); kWh; m2 | 逐事件/路段/表计区间及来源或合同变化 | 完整原件队列及直至索赔/去向闭合的全部责任期间 | 全部实际承运、保管、市场、商户、清洁及支付作业 | per reference flow | 原始签字记录、校准、来源哈希、对账及不确定性 |
| cp_materials | retail | kraft; ldpe | 原始计量与追溯记录 | material_id; formulation; packaging_member; owner; opening_kg; receipts_kg; first_use_kg; unused_discard_kg; reuse; closing_kg; source_B_D_hash; calibration | 商户识别每个实际包装成员，按配方分称首次使用、因果报废和库存。匹配来源/所有者及供应原包装并去掉重复采购；复用是实际维护下的保管移动，不是新增材料采购。保留收货、衡器校准及库存对账。 | kg | 每次包装/退回事件及全队列库存闭合 | 完整原件队列及直至索赔/去向闭合的全部责任期间 | 供应包装界面及商户场址 | per reference flow | 原始签字记录、校准、来源哈希、对账及不确定性 |
| cp_flux | retail | oxygen; vapour_in; vapour_out; co2; ammonia; sulfide | 原始计量与追溯记录 | g; sample_id; retained_salt_water; exposed_area_mass_ratio; thickness; fold_stack_packing_geometry; T_RH_airflow; original_kg_time; F_in_out_m3_s; C_species_kg_m3; analytical_storage_kg; signed_blank; leakage_capture_recovery; species_carbon_origin; NH3_N_S_basis; detection_limit; positive_negative_intervals; calibration; coverage_uncertainty; sample_net_mass_time_series; actual_net_mass_time_series; interpolation_method; E_sample_kg_s; E_actual_kg_s; r_direction; lab_handover_timestamp; exclusive_flux_owner; excluded_specimen_intervals | 有资质试验责任者按c_flux测匹配保管原皮样品及空白，保留真实原件及试样资源/废物归属。商户/承运/仓储方连续记录条件与暴露变化；实验室逐次运行前后检查捕集回收/泄漏、时间戳、浓度基准及校准。各物种与方向独立，匹配抽样层及不确定性须覆盖所有真实区间，缺失条件明确报告而非假定未发生。保留干组织/盐/湿质量及元素对账，不以剩余拟合排放。 在每次观察变化前/中/后记录净质量轨迹和时间戳，按c_flux以kg*s积分并量化插值不确定性。实验试样实际交换归属与零售总体外推分开，构建E_actual前核对交接时间戳。 | kg; kg*s; kg_species/(kg_hide*s); m3/s; kg/m3; s; K; Pa | 每g/条件层、每次变化及连续暴露记录 | 完整原件队列及直至索赔/去向闭合的全部责任期间 | 每个实际原皮保管场址及匹配实验室 | per reference flow | 原始签字记录、校准、来源哈希、对账及不确定性 |
| cp_waste | retail | all waste and treatment rows | 原始计量与追溯记录 | carrier_id; parent_child; material_composition; moisture; retained_salt; generated_W; opening_closing_stock; movement_id; receiver_stage; accepted_rejected_kg; route; haul_owner; source_B_D_hash; calibration; evidence | 商户及接收者对每个新生成/分离原皮、富盐残余及准确包装载体称量，记录实际污染并关联父子移动。接收者提供带日期逐阶段验收/拒收质量、实际处理及含运输完整来源；按c_waste保留退回/部分处理和库存记录。来源/去向未知保持未闭合，不由箱标签推定处置。 | kg | 每次生成/转移/接收阶段及库存闭合 | 完整原件队列及直至索赔/去向闭合的全部责任期间 | 全部实际产生者、贮存和废物接收者 | per reference flow | 原始签字记录、校准、来源哈希、对账及不确定性 |
| cp_lab | retail | laboratory | 实验运行及完整资源 | run_id; sample_original_id; method; provider; instrument_configuration; start_end; repeat_blank_link; completed_failed_status; count; instrument_active_seconds; all_run_denominator; lifetime_instrument_seconds; reagent_water_energy; sample_courier_owner; residual_state_mass_receiver; B; D; source_hash; exclusions; calibration; source_path_reconstructed_target_or_verified_target_absolute; method_result_cell; all_matching_provider_run_ids; D_same_cell; A_target; X_target; staff_active_person_seconds; all_staff_beneficiary_seconds; reserved_area_m2_seconds; all_space_users; instrument_active_run_seconds; total_lifetime_active_instrument_seconds; specimen_handover_timestamp; actual_specimen_species_exchange; flux_owner; specimen_storage_interval; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | 实验室记录每次实际分析或捕集围护运行，含失败/重复/空白运行及方法、试样和配置。记录直接耗材/能源和共享仪器占用、实际寿命分母、送样链及各残余载体/去向；计数前按运行类型匹配准确来源清单。商户核对试样原件goods及取样work不重复。对清运行日志、来源全部资源和接收记录，只有发票不足。 记录实际试样气体摄入/释放及全部实验保管区间，按lab_gate核对唯一来源归属。采人员任务时间、预留实验室面积及时间戳、全部用户和仪器寿命活跃秒。服务方单元B/D仅作诊断；按c_lab及c_target_resources绑定目标X/A，核对实际结果/方法/期间、目标运行ID及物理需求。 对laboratory：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | Item(s); s; person*s; m2*s; kg; kWh | 每次运行及来源/配置变化 | 完整队列及关联试验直至残渣闭合 | 实际实验室、送样及残渣接收方 | per reference flow | 签字运行日志、校准仪器、完整资源及残渣接收证据; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | freight; warehouse; stall; work; payment; cleaning; laboratory | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | 收货前按g/批次/责任商户定义有限原皮队列。用original_id和entitlement_id关联全部发运、验收及失败交付、替换、退回、可恢复转移、试验和废物。Q为每权益最后合格且最终保留交付的实际净kg之和，先冲销退回质量再计保留替换。退款本身不证明实体退回。每张原皮实体去向及实际有日期索赔时钟全部解决后才闭合，不设默认合同期限。待定库存/结局保留初步状态，Q为零无单位结果。迟到事件重开关联版本，内部转移不产生Q。 | cp_goods; original_id; entitlement_id; net_M; policy | Q |  |
| c_mass | goods; retail_service | 供应发运、每次收货/交付和状态变化时以校准衡器称毛重G。分别称包装皮重T及单独收集的剩余盐/外来物E，不清洗或化学脱盐；采用有记录可重复的轻柔搬运程序，收集脱落材料另记台账。净重M=G-T-E含实际水分下保留保存盐、毛和组织。保留匹配照片及移除物定义，商业免赔/缩水调整不得修改物理M。有资质实验室对另有标识的代表性破坏性批次样品用验证的水专属性方法测水及氯离子/NaCl组成，记录换算假设、污染物和不确定性；烘干失重本身不证明全为水。干固体=M-水，无盐干组织=干固体-实测盐-其他实测非组织固体，不用标称比例。试样不得返回待售库存，其货物/试验资源及废物只计一次。保留实际温湿度/时间，不默认标准水分或面积转kg。 | cp_goods; G; T; E; measured_water_fraction; measured_salt_fraction; measured_non_tissue_solids | M; dry_solids; salt_free_dry_tissue | ict-contract; fao-hides |
| c_bovine_source | goods | 农场：先按物种直接细分，逐共享组件采用实际物种消耗饲料DM_i/sum_all DM，保留全部物种及实际饲料量。在无有价值粪肥共同生产的完整肉用牛群内，保留完整动物生产向量，仅以全部实际放行屠宰活重归一实际发运动物向量，各屠宰投入继承原追踪向量。内部替补动物不是新增对外产出，期末库存责任不能丢弃。有价值粪肥：由验证的实际日粮/动物模型给出全部动物产品功能及采食/消化的饲料等价F_j；F_manure=HI_feeding/e_diet，单位kg饲料干物质（HI为MJ，e_diet为MJ/kg饲料干物质）；消化热不同于维持能量，sum_all F须等于同基准实际消耗饲料。R_f=B_f-sum_all直接D_f；X_fj=D_fj+R_f*F_j/sum_all F。若经饲料/供方/实验室询问后有据实际日粮能量未知，则整个R_f改用全部有用农场产品实际同关口价值份额；能量已知但仅缺模型/输入证据仍不完整。屠宰：组g的v_g=sum_members(实际生产本征数量q_j*同关口进一步加工前单位价值p_j)，采用匹配12个月数量加权价值及同一货币；X_sg=D_sg+(B_s-sum_all D_sg)*v_g/sum_all v。全部有用组生产含成品库存均参加；人类可食肉块/内脏为同一食物组，原皮另为一组。废物/处置费不是正产品价值；残余物/废物不获份额，责任处理留在B_s。缺失/负有用价值、负剩余或正剩余但分母非正时不完整，不得截零；零剩余无需除法。已剩余R保留原直接/总量证据且不再次扣除；已归属X原样使用。原皮X_hide只一次携入实际保存作业，分别追踪原皮向量、盐/干燥/包装资源及全部保存皮库存/发运向量。另报价格期间及物理质量敏感性，不能用案例百分比作基准。全部供接数量、价值、原来源版本、本征单位及库存向量须对账，含生产损失。只有实际V_dispatch/D_dispatch构成发运保存皮来源；之后在c_goods仅除零售Q一次。 | cp_goods; animal_source_cohort; species_feed_DM; animal_output_stock_vectors; manure_state_value_destination; feeding_HI_MJ; diet_energy_MJ_per_kg_DM; F_each_function; slaughter_all_output_groups; q_j; p_j; direct_gross_residual_vectors; preservation_component_demands; V_dispatch; D_dispatch | allocated_bovine_hide_source_vector; dispatch_source_factor | fao-large-ruminants-2016 |
| c_goods | goods | A_goods,g=U_g-T_g，基准为原始供应发运等价净保存皮kg。U_g合计新增原件发运量及从其他队列继承的发运等价量，每个原件向量只计一次；可恢复转入不重新制造原皮。T_g为以同一原始发运基准表达的可恢复转出原件向量，并从转出队列扣除，关联转出/接收方原件ID、数量及来源哈希。不得用水分改变后的当前湿kg替代T_g。来源向量发生分割时转移有据原向量份额，不用另一状态下猜测的当前质量份额。因果消耗试样、失败/损失原件及不可恢复损失仍在U_g-T_g中，不作可恢复转移抵扣。同队列内同皮客户退回不新生U或T。保留实际来源实例分层，以sum (U_g-T_g)*(B_g/D_g)/Q计算。接收队列准确记录转出继承向量，合并队列时全部向量转移对账归零。失败操作资源仍归引发它的队列。供应包装在B_g内，零售新增材料仍独立实测，不设A_goods=Q。 | cp_goods; U_g; T_g; original_vector_fractions; sender_receiver_ids; B_g; D_g; Q | A_goods; goods_burden_per_Q |  |
| c_native | all input service and material rows | 独立采本征A：电力表计kWh；仓储占用/预留m3*h；摊位预留m2*h；工作活跃人秒/3600；清洁每次实际完成操作的润湿表面积m2；包装首次使用kg加因果未用报废并先库存对账。货运执行a_transport。支付按唯一服务方/类型/阶段/结果处理事件计数，含失败/退款/冲正，各有实际资源来源，重复导出日志不是新事件。服务方全事件B/D仅保留作对账，不能作目标因子，即使服务方/类型/阶段/结果标签相同。每项支付组件按c_target_resources：计算运营/维护按实测活跃CPU核秒，网络设备按实际传输字节，储存按占用/预留字节小时，人员按活跃人秒，机房按面积时间，终端闲置/资本按预留终端秒。各资本组件用其全部用户完整寿命匹配容量驱动，准备/闲置资源只保留一次。共享剩余前仅移除同组件已直接覆盖物理需求，不能因一项资源直接归属便移除整个事件。实际目标事件组件向量汇为X_payment，目标A_payment独立计数。A_payment>0时仅用f_payment=X_payment/A_payment，使A_payment/Q*f_payment=X_payment/Q只计一次；已归属向量不另分份额。A_payment=0但有责任资源时，按c_target_resources保留准确互斥绝对向量及原正Q责任人，不能虚构事件或抹去失败资源。现金操作归work。全部服务行按c_target_resources逐组件归属并独立观测本征A；准入因子为准确目标X/A，不是服务方全活动均值。每来源因子与清单A单位匹配，最后只除Q一次。 | cp_services; cp_materials; native_activity; source_B; source_D; all_beneficiary_direct_parts; allocation_mode; physical_drivers; lifetime_denominators; Q | A_i; f_i; X_i/Q |  |
| c_flux | oxygen; vapour_in; vapour_out; co2; ammonia; sulfide | 有资质实验室用代表性同g原皮样品及校准空气捕集围护，复现实际盐/水分/温湿度/气流和保管暴露。逐物种及互不重叠区间J=integral(Fout*Cout-Fin*Cin)dt+DeltaS-Jblank，F为m3/s、C为kg/m3、dt为秒、外部分析围护物种存量S为kg，匹配有符号空白采用同一公式。J正为实际向外释放、负为摄入，分方向累计。除化学/气候状态外，还须匹配暴露面积质量比、厚度、折叠/堆放及包装/接触空气几何，几何变化分别测量分层。每次代表性试样运行，E_sample=integral(m_sample,net(t)*dt)，单位kg*s，采用c_mass定义的实测随时间变化净保存皮质量，时间戳为秒；观察到干燥或其他质量变化时不得假定初始质量恒定。逐物种/方向以r_direction=J_direction/E_sample得到kg_species/(kg_hide*s)，J_direction采用分别累计正向或负向绝对区间通量。E_actual=integral(m_actual,net(t)*dt)，同为kg*s，采用化学、气候及几何完全匹配分层中的独立实测零售原皮质量轨迹；A_direction,stratum=r_direction*E_actual。对质量观测按有记录插值及不确定性方法积分，质量轨迹未知或不支持外推则不完整。试样在记录的实验室交接之后全部排除于零售E_actual，其实际气体摄入/释放唯一归lab_gate实验来源，即使其速率用于其他零售原皮。相容分层贡献仅汇总一次，不再经零售流卡加回试样实际J。水蒸气摄入/释放及氧摄入各自有卡；核实生物源CO2、NH3和H2S释放分别计。其他碳来源、反方向或颗粒/液体途径须准确新增，不用负流卡。产品内气/盐/水在实际向外转移前仍为内部库存。确认NH3-N或以S计硫化物分析基准后方可摩尔换算，不能将总氮/硫转成单一气体。低于检出限保留区间，不是零。实测物种不能解释的实际变化保留未解决。 | cp_flux; F_in; F_out; C_in; C_out; dt_s; analytical_species_storage; signed_blank; sample_net_mass_time_series; actual_net_mass_time_series; E_sample_kg_s; E_actual_kg_s; matched_stratum; lab_handover_timestamp | A_oxygen; A_vapour_in; A_vapour_out; A_co2; A_ammonia; A_sulfide | fao-hides |
| c_balance | goods; all waste and elementary rows | 分别维护原件数、保存皮总湿质量、盐、干组织、包装及C/N/S元素账。产品保管池的期末库存排除已转为废物者：期初+原件接收+客户毛退回+转入+实测大气摄入=客户毛实物发运+转出+新分离废物+实测大气释放+期末。另建废物池：期初废物+新生W+废物退回+转入+实测废物保管大气摄入=实际向外废物交接+转出+实测废物保管排放+期末废物。接收方拒收退回与先前毛向外交接配对，不是新生W。气体计量只归其实际产品或废物保管区间一次。合并两池时抵销内部新生废物转移，仅保留外部转移和全部期末库存。毛发运含后来退回/拒收交付，不能换成最终Q。内部父子分离关联并在整体边界抵销，不重复计整张废皮及其另行移除盐。总质量闭合含全部实测气体和脱落固体，湿干账不得直接相加。单独含水库存仅描述状态，除非独立测得反应水生成/消耗；不得对腐败组织强制无反应水守恒或以剩余拟合未知排放。试样/溢洒保留实际去向和父向量，差异连同不确定性仍属不完整。 实验室交接时，将试样实体质量从零售产品池移出，记为有据内部服务转移，并携带原goods向量一次，不是第二销售或回收抵扣。实验室在完整来源内部另对试样投入、实际气体、加工液体/固体、残渣及期末库存做平衡；合并零售和实验系统时抵销试样交接，不再将实验室气体加入零售池排放或摄入。 | cp_goods; cp_flux; cp_waste; cp_lab; opening; original_receipts; gross_returns; gross_dispatch; transfers; new_waste; atmospheric_uptake; atmospheric_release; specimen_handover; closing; salt_dry_tissue_elemental_measurements | reconciled_product_waste_lab_ledgers; unresolved_mass_residuals |  |
| c_waste | all waste and treatment rows | W_i是按实际状态新分离/生成载体质量，不是反复移交之和；A_treat_i为各互不重叠处理阶段实际验收本征kg。整皮、脱落富盐残余、牛皮纸及LDPE分别记录；实际附着污染属于载体组成，不是第二排放。废物输出仅记交接，不再自动添加第二处理数据集。准确处理来源负责其废物收集/运输、拒收退回、操作和排放一次，freight排除这部分运输。以唯一载体/阶段/移动ID保留贮存废物、接收拒绝及部分处理残余，不重复乘已按去向划分的量/因子和去向比例。去向未知或验收kg为零但资源已发生则不完整。 | cp_waste; carrier_id; parent_child; generated_carrier_kg; stage_id; accepted_kg; rejected_kg; source_B; source_D; haul_owner; route; stocks; Q | W_i; A_treat_i; treatment_burden_per_Q |  |
| c_lab | laboratory | 一个原生Item(s)为具有不可变运行ID、方法/版本、服务方/配置、试样负荷层、空白/试样角色及终态结果的一次实际启动运行；真实失败、中止、重复和空白运行仍保留，重复日志/预约不新增工作。各服务种类/格及目标原生A独立观测。采集完整全供应方B_cell和D_cell仅用于对账。剩余驱动分别固定为全部实际受益者的活跃人员人秒、占用/预留实验室m2*s及活跃仪器秒。仪器资本/维护采用完整全用户寿命活跃仪器秒，分子保留准备/闲置负担，并与操作能源分开。人员、面积及仪器量不能相加。完整来源负责真实试样运送、实验室保管及改变状态试样的气体摄取/释放与残余；原试样货物/包装制造通过goods继承一次，排除于试验来源。逐组件按c_target_resources对实际运行/受益份额归属并汇总为X_target,c；正A_c（对应卡即A_target,p或A_laboratory）得到f_target,c=X_target,c/A_c，(A_c/Q)*f_target,c=X_target,c/Q仅一次。不能将全运行B_cell/D_cell或X_cell/D_cell用作目标因子，即使方法/结果标签相同。已有完整目标归属向量保持不变。零活动资源、正剩余分配不完整、库存结转及缺来源/试样/残余证据按c_target_resources处理；未知绝非零。 | cp_lab; run_id; method_configuration_result_cell; A_target; B_cell; D_cell; X_target; source_path; all_beneficiary_direct_parts; staff_person_seconds; room_area_seconds; instrument_seconds; lifetime_instrument_seconds; actual_specimen_exchanges; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_target; X_target; f_target; laboratory_resources_per_reference |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | freight; warehouse; stall; work; payment; cleaning; laboratory | 完成须具备c_target_resources的I/F/J成员、直接资源/物理需求配对、全用户组件闭合、实际目标X及独立观测原生A。拒绝将供应方B/D均值作为目标来源；缺值或责任人保持未决，不能置零。来源与现场清单的原生、结转和零活动绝对路径须有互斥组件ID。 | 组件原始仪表/任务日志；来源版本；签名归属及对账；目标/原生/绝对路径登记 |
| q_identity | retail | 全部具体流身份未绑定。完成数据集前逐实际实例取得官方直接响应和receipt，核哈希、UUID/状态、准确中英官方名称、角色/状态/类型/属性/单位及基本流介质。历史质量/单位组仅识别计量，不识别原皮或服务；搜索相似不等于绑定。 | 实际原响应和适用性 |
| q_complete | retail | 完整数据集须闭合实物/权益账、全部来源清单/分配原始量、实际条件发生或未发生证据及准确清单覆盖。未知数量/材料/气体/去向/服务方不是零。实际新增路径须先在源规则/卡/协议中准确增修。无案例水分/盐限值、缩水因子、时长、默认皮重或排放系数。 | 完整签字记录、不确定性及缺口登记 |
| q_language | retail | 双语及实际机器guidance保留全部对应卡/规则/协议ID、本征单位、公式、限定条件和条件义务。仅schema/fingerprint通过不足。报告抽样代表性、校准、低于检出限区间及来源时间/地域，不确定性传递至分配和Q，不隐藏在舍入结果中。 | 完整语义与投影读回和原始不确定性证据 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 逐卡核准确身份、状态/介质、方向/类型、单位、分子/Q、来源/协议及所有者。source_gate及全部质量条件通过后才可作为完整数据集使用。 |  |
| v_candidate | retail | 当前为具体流未绑定的已撰写候选。mapping/atomic/localized标记及schema/计量检查不代表科学、法律或发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 仅匹配g及市场摊位路线 |
| allowed_use | 全部完成条件满足后按同一含货物边界使用 |
| excluded_use | 不代表整个分类叶项的平均值、成品革、品牌合规或零负担原皮 |
| required_metadata | 实际g/分类单元/产地/生产和保存历史；保留盐/毛/水分及缺陷；物理净重/皮重/外来物质量；供应者/来源B/D/关口；场址/期间/所有者；实际验收和退回政策；Q、分配、取样/校准、身份缺口及不确定性。 |
| required_quality_disclosure | 身份/来源/计量缺口、覆盖及传播不确定性 |
| update_trigger | 状态/路线/来源/合同变化或迟到实体/索赔事件 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un62415 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62415 | 标题含leather但解释备注指原皮0295，不由此推成品革范围。 |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 仅支持摊位渠道包含关系，不证明实际交易或许可。 |
| un02951 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/02951 | 牛鲜皮或保存原皮、未进一步加工的状态区分。 |
| fao-hides | handbook | FAO, Higher value addition through hides and skins (2009), Table1 and pp13-16,22; https://www.fao.org/4/i0523e/i0523e.pdf | 保存路线、缺陷及不等价性；不采用水分/盐/时间数字为默认或当前合规限值。 |
| ict-contract | handbook | ICT/ICHSLTA International Contract6 (October2025), AnnexA1.7 and weighing clauses; https://leather-council.org/wp-content/uploads/2025/10/International-Contract_No6long-docs_2025vfinal.pdf | 干盐皮皮重及实际合同要素；可选贸易文本，不自动作为零售消费者条款或物理缩水因子。 |
| fao-large-ruminants-2016 | official_guidance | FAO LEAP (2016), Environmental performance of large ruminant supply chains, Version1, sections9.3.1–9.3.2, printed48–56; https://www.fao.org/4/i6494e/i6494e.pdf | 肉用牛群及混物种饲料归属、对外粪肥、屠宰食物/原皮/其他功能组经济分配的分阶段依据。来源支持GHG/化石能量；完整清单向量实施及固定12月价值采集为本候选PCR政策，不是FAO认可，不采用示例因子。 |
