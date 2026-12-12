---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的密封包装精炼葵花籽食用油市场摊位零售


## 1. 范围与适用性

临时市场摊位面对面向最终使用者供应由Helianthus annuus种子制得、采用原厂密封零售包装的精炼食用油。实际种子脂肪酸谱、添加剂、提取/精炼路线、批次、供应者、包装结构及规格分别构成配置g；品牌、瓶形、容量、供应者或组成示例均不是默认准入条件。不同葵花籽油型保留不同g，不假定油品等价。零售纳入干式检验、密闭包装操作及记录实际条件的公路运输/保管。

排除粗油/初榨/冷榨油、混其他植物来源油、氢化/酯交换制品、废食用油、人造黄油、乳品及蛋；排除商业转售、固定店铺/网络/邮购/自动售卖/上门路线。零售不得开封/分装/混油/烹饪/精炼；test_gate允许实验室打开非待售样品。最终保留交付后的消费者出行、烹饪及通常处置在外。实际排除操作须明确修改边界后才能适用，不得遗漏已发生资源。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats |
| classification_refs | CPC 3.0 62422; narrower |
| covered_products | 临时市场摊位面对面向最终使用者供应由Helianthus annuus种子制得、采用原厂密封零售包装的精炼食用油。实际种子脂肪酸谱、添加剂、提取/精炼路线、批次、供应者、包装结构及规格分别构成配置g；品牌、瓶形、容量、供应者或组成示例均不是默认准入条件。不同葵花籽油型保留不同g，不假定油品等价。零售纳入干式检验、密闭包装操作及记录实际条件的公路运输/保管。 |
| excluded_products | 排除粗油/初榨/冷榨油、混其他植物来源油、氢化/酯交换制品、废食用油、人造黄油、乳品及蛋；排除商业转售、固定店铺/网络/邮购/自动售卖/上门路线。零售不得开封/分装/混油/烹饪/精炼；test_gate允许实验室打开非待售样品。最终保留交付后的消费者出行、烹饪及通常处置在外。实际排除操作须明确修改边界后才能适用，不得遗漏已发生资源。 |
| representative_product | 跨品牌和包装结构的密封精炼葵花籽食用油类 |
| production_route | 种子生产/提油/精炼/灌装至供应发运→公路运输/保管→摊位检验/交付→索赔及责任终态 |
| market_state | 实际批次/条件的原厂密封包装精炼食用油 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的密封包装精炼葵花籽食用油市场摊位零售 |
| How much | 最终保留1kg合格净油 |
| How well | 实际声明批次、完整包装及合同验收；未知合格性排除 |
| How long or cycle | 按c_cohort闭合的一个有限原件组 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 密封包装精炼葵花籽食用油市场摊位零售供应 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 实际g/油型/配方/路线/批次；包装BOM；净油/皮重/顶空基准；来源B/D/关口；场址/主体/期间；验收/退回时钟/Q；校准/不确定性及未验证身份。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 质量 | kg | 参考为1kg实际净油，不是整包kg或标称升；Q按c_cohort/c_mass。 |
| m_native | all other rows |  |  | 保留各本征单位且仅除Q一次。1000kg=1t；3600s=1h；体积质量用实际匹配密度/温度，计数不是质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整种子至包装发运货物来源加责任零售及索赔闭合 |
| starting_condition_role | 含货物上游接口及零售本征采集 |
| product_classification_scope | CPC3.0 62422; narrower |
| recursive_input_rule | 同原件退回/转移继承原向量，不递归投入最终零售服务 |
| upstream_dataset_requirement | 准确g/BOM、完整B/D及goods_gate/a_upstream责任 |
| disclosure | reference_gate全部限定及完成缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 临时市场摊位面对面向最终使用者供应由Helianthus annuus种子制得、采用原厂密封零售包装的精炼食用油。实际种子脂肪酸谱、添加剂、提取/精炼路线、批次、供应者、包装结构及规格分别构成配置g；品牌、瓶形、容量、供应者或组成示例均不是默认准入条件。不同葵花籽油型保留不同g，不假定油品等价。零售纳入干式检验、密闭包装操作及记录实际条件的公路运输/保管。 | un62422; un624; fao-oils |
| reference_gate | retail | 参考为按c_cohort/c_mass在实际最后验收交付后最终保留的1 kg合格净油；包装、顶空气体及外表游离污染不是油。记录实际g、配方及包装BOM、批次/验收、来源B/D/关口、场址/主体/期间、使用时的密度及温度、校准、退回时钟、不确定数量及未验证身份。排除粗油/初榨/冷榨油、混其他植物来源油、氢化/酯交换制品、废食用油、人造黄油、乳品及蛋；排除商业转售、固定店铺/网络/邮购/自动售卖/上门路线。零售不得开封/分装/混油/烹饪/精炼；test_gate允许实验室打开非待售样品。最终保留交付后的消费者出行、烹饪及通常处置在外。实际排除操作须明确修改边界后才能适用，不得遗漏已发生资源。 | fao-oils |
| goods_gate | goods | 货物来源包含种子生产及土地、提油、实际精炼、添加剂、公用工程、直接排放、废物、资本/维护、全部原初级/次级包装以及至供应发运的运输。采购油不得零负担。物理/化学精炼或抗氧化剂配方不同分别保留准确来源实例，厂家案例不是通用配方。供应灌装气体/顶空纳入货物来源并记录实际材料数量，不假定为零或作为第二零售输入。 | spack; fao-oils |
| source_gate | retail | 逐实际材料/服务实例须有准确对象/状态/组成、供应者或自营作业合同、完整资源向量B、匹配本征产出D>0、时间/地域/来源哈希及明确排除。来源含能源、水/材料、设备制造/维护/报废、排放及废物处理。采用前明确组件—阶段—地点—时段责任，不重复完整服务和已含组件；同期独立组件不是重复。零售包含闭合前全部责任保管、失败销售、索赔、替换、样品、清洁和因果废物。 |  |
| condition_gate | retail | 收货、每次保管变化及放行时记录密封完整、泄漏、光照/温度暴露、保质/召回状态及实际合同验收，使用批次对应供应稳定性资料。不采用通用温度、保质期、密度或过氧化值限值。全期间条件记录及匹配包装净/毛质量核对仅为事件及质量平衡证据；净质量不变或密封完整不能证明物种交换为零，因为相反方向/不同物种可能抵消。每项未检出或不确定性内为零的界限，都必须按c_condition具有实际包装/条件经验证的逐物种、逐方向捕集界限及全期间覆盖。缺该界限为不完整，不是零。异常质量变化、鼓包、异味或劣化触发调查；内部氧反应/顶空变化不自动成为外界基本流。 | spack |
| test_gate | laboratory | 留存供应/灌装记录不能证明匹配批次及条件的实际净含量、身份或验收时必须试验；货物已含试验不重复。一项明确方法/配置/试样负荷/结果的运行为一个Item(s)，实际失败、空白及重测分别计。完整来源从试样交接开始，含送样、制样、人员/仪器/空间、能源/水/试剂、校准、实际试样排放/残余及处理。原始试样所含精炼油及其包装的制造负担仅在goods中计一次，商户取样时间只归work一次。交接后外送试样退出零售库存/暴露，破坏性试样不进Q。仪器观测可表征其他匹配库存，但试样实际交换只归试验来源。退回残余须准确状态/接收记录，不用完整密封油卡。 |  |
| waste_gate | retail | 未开封拒收零售包装是一个实测组装废物载体，含准确原BOM、留存油及顶空，由明确接收者整体验收。不同配置/接收路线分别实例化；此有界完整对象不是混合废物选择器。实际打开/破损后，父项由实分离油和各材料载体替代，不同时计父子。仍附着于实测载体的油/标签/盖是其组成，不另加废物质量。另行分离的铝、复合材或其他未列材料须新增准确卡及扩展协议后方可完成。表面清洁从另行收集游离油后开始，承担实际吸附物、清洁剂、水、残液及处理；这些残余不又记游离油废物。废物输出仅记载体移交，处理来源仅一次含废物运输。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的密封包装精炼葵花籽食用油市场摊位零售 | required | 实际满足scope_gate | foreground | retail_service |

### 过程：含货物负担的密封包装精炼葵花籽食用油市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 原厂密封零售包装精炼葵花籽食用油 (`goods`)

一个准确g完整来源，本征量为供应发运净油kg；含包装资源但油活动量不含包装质量。原件等价转移按c_goods。

- 选定流：原厂密封零售包装精炼葵花籽食用油
- 流属性/单位：质量 / kg
- 数量规则：A_goods/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：fao-oils; spack

###### 包装葵花籽油公路货运服务 (`freight`)

按a_transport的一项实际车辆/服务方/趟次来源；载重为实包毛重，不只净油。商户物资及责任逆向移动保留各来源实例。

- 选定流：包装葵花籽油公路货运服务
- 流属性/单位：运输活动 / tkm
- 数量规则：A_freight/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 遮蔽包装油保管服务 (`storage`)

实际占用/预留保管体积时间，含完整设施/资本/维护及实际调温资源。油/包装变化按c_condition核对，不假定未发生。

- 选定流：遮蔽包装油保管服务
- 流属性/单位：体积时间 / m3*h
- 数量规则：A_storage/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 临时市场摊位空间服务 (`stall`)

实际预留场地面积时间，含完整公共设施/安保/场地服务，排除另计商户设备、人工及溢油清洁。

- 选定流：临时市场摊位空间服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_stall/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 人工密封油零售操作服务 (`work`)

实际商户检验、搬运、称量、取样、搭设、现金及索赔活跃人时；来源含归属秤/桌/工具资本维护，排除另计电量及实验/服务方资源。

- 选定流：人工密封油零售操作服务
- 流属性/单位：时间 / h
- 数量规则：A_work/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 交付商户设备的电网电力 (`electricity`)

匹配电压/地域/期间的实际输入电表kWh，去掉其他完整服务已含相同电力。

- 选定流：交付商户设备的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：A_electricity/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 电子零售支付处理事件服务 (`payment`)

按c_payment的一项唯一服务方/阶段/类型/结果事件，不是销售或费用；不同实际失败/撤销事件在各自单元计数。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流：电子零售支付处理事件服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 油污染操作表面清洁服务 (`cleaning`)

一项在游离油收集后、实际方法/配方特定的完整表面作业，含准确水/化学品/吸附物、设备、废液及残余处理；不重复已收集游离油载体。

- 选定流：油污染操作表面清洁服务
- 流属性/单位：已清洁表面积 / m2
- 数量规则：A_cleaning/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 包装葵花籽油分析运行服务 (`laboratory`)

按test_gate及c_lab的一项实际方法/配置/试样负荷/结果运行，含完整归属资源和交接后样品交换/残余，不再计油/包装制造。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流：包装葵花籽油分析运行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_laboratory/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_lab`
- 来源：

###### 无涂层牛皮纸零售提袋 (`kraft`)

一项声明结构/配方的实际首次使用净材料kg加因果未用报废；排除goods已含供应原包装，复用不是又一次制造。

- 选定流：无涂层牛皮纸零售提袋
- 流属性/单位：质量 / kg
- 数量规则：A_kraft/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：

###### 瓦楞纸板保护箱 (`board`)

一项声明结构/配方的实际首次使用净材料kg加因果未用报废；排除goods已含供应原包装，复用不是又一次制造。

- 选定流：瓦楞纸板保护箱
- 流属性/单位：质量 / kg
- 数量规则：A_board/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：

###### 低密度聚乙烯保护膜 (`ldpe`)

一项声明结构/配方的实际首次使用净材料kg加因果未用报废；排除goods已含供应原包装，复用不是又一次制造。

- 选定流：低密度聚乙烯保护膜
- 流属性/单位：质量 / kg
- 数量规则：A_ldpe/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_materials`
- 来源：

###### 废弃未开封精炼葵花籽油零售包装处理服务 (`treat_pack`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：废弃未开封精炼葵花籽油零售包装处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_pack/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 收集的废精炼葵花籽油处理服务 (`treat_oil`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：收集的废精炼葵花籽油处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_oil/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的钠钙玻璃油容器废物处理服务 (`treat_glass`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：分离的钠钙玻璃油容器废物处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_glass/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的聚对苯二甲酸乙二醇酯油容器废物处理服务 (`treat_pet`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：分离的聚对苯二甲酸乙二醇酯油容器废物处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_pet/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的钢制油容器废物处理服务 (`treat_steel`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：分离的钢制油容器废物处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_steel/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的高密度聚乙烯油包装封盖废物处理服务 (`treat_hdpe`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：分离的高密度聚乙烯油包装封盖废物处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_hdpe/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的聚丙烯油包装封盖废物处理服务 (`treat_pp`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：分离的聚丙烯油包装封盖废物处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_pp/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃无涂层牛皮纸提袋处理服务 (`treat_kraft`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：废弃无涂层牛皮纸提袋处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_kraft/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃瓦楞纸板箱处理服务 (`treat_board`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：废弃瓦楞纸板箱处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_board/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃低密度聚乙烯膜处理服务 (`treat_ldpe`)

一个准确接收者/路线/阶段实际验收载体kg，完整来源含收集、运输、拒收/逆向移动及处理；废物输出不再挂相同处理。

- 选定流：废弃低密度聚乙烯膜处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_ldpe/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 密封包装精炼葵花籽食用油市场摊位零售供应 (`retail_service`)

原厂密封零售包装中最终保留1kg合格净油，不是整包kg或标称升。

- 选定流：密封包装精炼葵花籽食用油市场摊位零售供应
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：

##### 废物流

###### 废弃未开封精炼葵花籽油零售包装 (`waste_pack`)

含留存油及准确BOM的实际完整原包装载体，称整件kg；仅按waste_gate整体交给接收者。

- 选定流：废弃未开封精炼葵花籽油零售包装
- 流属性/单位：质量 / kg
- 数量规则：A_waste_pack/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 收集的废精炼葵花籽油 (`waste_oil`)

实收游离液态油载体及实测污染，区别清洁废液及仍附于其他载体的油。

- 选定流：收集的废精炼葵花籽油
- 流属性/单位：质量 / kg
- 数量规则：A_waste_oil/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的钠钙玻璃油容器废物 (`waste_glass`)

实分离玻璃载体及留存污染，不再计原完整油包装质量。

- 选定流：分离的钠钙玻璃油容器废物
- 流属性/单位：质量 / kg
- 数量规则：A_waste_glass/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的聚对苯二甲酸乙二醇酯油容器废物 (`waste_pet`)

实际PET瓶载体及仍附标签/油；已分离组件另称。

- 选定流：分离的聚对苯二甲酸乙二醇酯油容器废物
- 流属性/单位：质量 / kg
- 数量规则：A_waste_pet/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的钢制油容器废物 (`waste_steel`)

实际钢罐载体及有据涂层/油残余，不是铝罐。

- 选定流：分离的钢制油容器废物
- 流属性/单位：质量 / kg
- 数量规则：A_waste_steel/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的高密度聚乙烯油包装封盖废物 (`waste_hdpe`)

实际拆出的HDPE封盖及有据内垫/污染，不是仍计在父项的封盖。

- 选定流：分离的高密度聚乙烯油包装封盖废物
- 流属性/单位：质量 / kg
- 数量规则：A_waste_hdpe/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 分离的聚丙烯油包装封盖废物 (`waste_pp`)

实际拆出的PP封盖及有据内垫/污染，其他聚合物为不同身份。

- 选定流：分离的聚丙烯油包装封盖废物
- 流属性/单位：质量 / kg
- 数量规则：A_waste_pp/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃无涂层牛皮纸提袋 (`waste_kraft`)

实际提袋载体及留存污染，匹配准确结构来源，不重复所附油。

- 选定流：废弃无涂层牛皮纸提袋
- 流属性/单位：质量 / kg
- 数量规则：A_waste_kraft/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃瓦楞纸板箱 (`waste_board`)

实际纸板载体及污染，含供应包装转零售废物而不新增制造。

- 选定流：废弃瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：A_waste_board/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃低密度聚乙烯膜 (`waste_ldpe`)

实际分离LDPE膜载体及污染，与PET/HDPE/PP不同。

- 选定流：废弃低密度聚乙烯膜
- 流属性/单位：质量 / kg
- 数量规则：A_waste_ldpe/Q
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_upstream | goods | 先分离可追踪种植、压榨/精炼、灌装及能源操作；分离后操作直接归实际产物。各剩余共同产出关口保留一个完整互斥组件池、全部有用产出及实际去向。物理分配须有证据证明代表性关系确实可用于将该组件归给每个受益者；不能仅因种子/秸秆、油/粕/壳或精炼共产品均为材料便按不同功能产物干质量分配。组件本征需求d_ik可唯一确立时按c_target_resources实测需求及全受益者组件闭合，仅扣同组件已直接覆盖的需求。仅知可能物理机理不足以规定唯一份额。不能建立或使用代表性可用物理关系时（包括不同功能之间固有不可分辨的归属），本PCR固定将对应整个剩余组件池交c_upstream_value；不能选最低结果或将已准入物理组件改用经济份额。已确立可用物理方法的可获取仪表、常规参数或验证暂缺属于现场数据缺口，不能因此换法。全部有用产出均纳入，包括低价出售共产品；本PCR不采用来源可选的低价值残余切断。处置废物和内部循环不是分母产品；负责损失/废物处理只一次留在有用产出池。保留各阶段继承向量，不重复乘份额。独立分离的工艺热/电联产沿用统一MJ实际净交付能量法（电kWh*3.6；热为质量乘交付减返回焓差）；全部实际有用能源产出及转换损失采用同一装置边界，无默认热抵扣或替代。不得以材料干质量或材料/能源异单位相加替代。去向、分配关系、价格或交付能量证据未知则不完整。 | fao-feeds-2016; ghg-product-2011; ghg-chp-2006 |
| a_resources | retail | 零售服务组件按c_target_resources完整/部分直接归属及匹配同组件剩余需求；不能扣直接向量后仍用未变原需求分母。总量、有据已剩余及完整目标归属来源采用不同路径，重建原完整组件覆盖。固定驱动：实测电量；未分表设备电按校准负载×时间；人工活跃人时；摊位预留面积时间；保管占用/预留体积时间；清洁按方法分实清表面积。资本及维护采用同资产全部受益者寿命物理驱动，闲置/准备负担留分子。共享责任逐组件定义，不因时间重合删去独立资产。常规本征活动仍独立观测；目标因子为实际X/A，不作全服务方均值。原生活动零而有责任资源时，按c_target_resources保留原队列绝对责任。 |  |
| a_transport | freight | 每车闭合趟次定义为出库至回库，逐载货/空驶/逆向/停留路段唯一编号。逐归属运输组件执行c_target_resources：仅完整组件向量及全部匹配载荷距离需求均已覆盖才移出完整受益者；部分直接归属仅移除同组件实测已覆盖需求，保留该受益者剩余需求。剩余整趟资源按全部剩余受益者的实际剩余毛载荷距离需求分配；不得按D/B负担份额反推覆盖需求或因其他组件直接工作移除受益者。空驶/调位/停留及车辆/设施寿命份额仅计一次；固定寿命资源按本趟车辆小时/全寿命趟次车辆小时分配，保留非行程闲置负担。独立观测本征A_t为目标全部实际载货kg*km/1000 tkm，不是剩余分配驱动；f_t=X_t/A_t使A_t/Q*f_t=X_t/Q一次归一。不得逐段重复整趟因子。资源非零而原生活动零时按c_target_resources保留原队列绝对责任；缺归属/需求证据不完整。排除废物运输及供应/实验来源已含运输。 |  |
| a_losses | retail | 失败销售、破损、因果清洁、废弃油及失败替换的原货物及因果服务在组内保留一次，不获避免产品或废物抵扣。可恢复原件转移按c_goods将有据原货物向量带给接收组，零售商造成资源仍随原因归属。实际出售次级产品须先增加明确产品分配，不伪作负废物。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原始计量及追溯记录 | g; original_id; entitlement; lot; formulation; seed_profile; refinery_route; package_BOM; filling_checkweigher; G; T; H; E; oil_M; V_T; rho_T; calibration; sampling_probabilities; stability_and_release; claim_clock; physical_returns; U_dispatch_equivalent; T_transfer_vector; B; D; all_upstream_coproducts; stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; five_year_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; sensitivity_dry_mass; sensitivity_energy; stratum_id; N_h; n_h; sampling_frame; random_selection; pi_h; sampled_original_id; I_final_retained; z_tare_gas; s_y; estimator_weights; G_E_uncertainty; T_H_covariance; common_calibration_error; noninvasive_measurement_validation; matched_state_validity | 供应者/来源责任人签署准确批次/配方、全部来源阶段及完整组件池/产出、可用物理模型判断及实际组件需求记录或c_upstream_value规定的五年关口估值、敏感性和来源库存/发运对账；包装BOM及灌装记录仍独立保留。商户逐原件接收记录密封/状态、毛移动、实际验收及索赔时钟，按c_mass核匹配皮/净重及使用时密度。按c_cohort/c_goods/c_balance分别对清原向量和当前实物质量。保留批次不确定性及实验关联，不以标称标签量替代。 T/H抽样时须在结果形成前执行c_mass固定分层简单随机设计，保留所有入样原件，包括后来未保留者；记录y=I*z及加权保留域总量。确认计量未影响终态且顶空状态匹配。计算有限总体抽样方差加加权计量协方差，并传播至Q/A/Q；禁止便利样本均值或标称权重。 | kg; m3; kg/m3; degC; timestamp | 逐接收/移动/交付及批次/包装/条件变化 | 完整责任原件组及全部关联期间 | 供应者、灌装者及全部责任零售保管场址 | per reference flow | 签字原始记录、来源哈希、校准、对账及不确定性 |
| cp_services | retail | freight; storage; stall; work; electricity; payment; cleaning | 原始计量及追溯记录 | owner; component_stage_interval; exact_contract; B; D; gross_residual_allocated; all_direct_parts; all_beneficiaries; lifetime_driver; tour_segments; gross_kg; km; vehicle_h; m3; m2; h; person_s; kWh; cleaned_m2; cleaning_formulation_effluent; payment_event_type_result; core_s; terminal_s; source_hash; calibration; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | 承运者保留完整闭合趟次路线/GPS/称量载荷及全受益者向量。场地/仓储者测尺寸、预留区间、完整设施资源及资产寿命；商户分表计电及人时。清洁者在游离油另收后记录实际配方、表面、水/吸附物及废物来源。支付方提供唯一分类事件及实际资源驱动。执行a_resources/a_transport/c_native/c_payment，凭签字来源核全部用户总量及组件排除。 对freight、storage、stall、work、cleaning及payment：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | tkm; m3*h; m2*h; h; kWh; Item(s); m2; core*s; byte; byte*h; person*s; m2*s | 逐趟次/事件/表计区间及合同/来源/资产变化 | 完整责任原件组及全部关联期间 | 全部实际运输、保管、摊位、商户、清洁及服务方场址 | per reference flow | 签字原始记录、来源哈希、校准、对账及不确定性; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_materials | retail | kraft; board; ldpe | 原始计量及追溯记录 | material_id; recipe_BOM; original_owner; opening; receipts; first_use_kg; unused_discard; reuse; closing; source_B_D; calibration | 商户识别每个新增包装成员，按材料/结构称首次使用及因果未用报废，对清库存、接收和复用；供应原包装制造只归goods。未列新增包装须补准确卡并采用同计量/来源方法后才能完成。 | kg | 逐包装/材料接收/报废及库存闭合 | 完整责任原件组及全部关联期间 | 商户及供应包装接口 | per reference flow | 签字原始记录、来源哈希、校准、对账及不确定性 |
| cp_lab | retail | laboratory | 原始计量及追溯记录 | run_id; lot; specimen; method; configuration; specimen_load; result; blank_repeat; sample_handover; direct_resources; all_run_ids; B_cell; D_cell; target_X; staff_person_s; instrument_s; room_m2_s; lifetime_s; reagents; water; energy; actual_sample_exchange; residue_state_receiver; shipment_owner; uncertainty; calibration; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | 有能力实验室记录实际批次分层采样及净含量/身份/验收方法验证、原始读数、校准、空白和不确定性；按方法/配置/负荷/结果计实际运行，含失败。按c_lab取得全用户资源、本征分母、送样、准确改变状态残余及接收回执。交接后实际样品交换仅入试验来源，与零售库存及Q排除对清。 对laboratory：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | Item(s); kg; s; person*s; m2*s; kWh | 逐实际运行、批次/方法/配置改变及残余阶段 | 完整责任原件组及全部关联期间 | 采样场址、实际实验室、送样及残余接收者 | per reference flow | 签字原始记录、来源哈希、校准、对账及不确定性; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_condition | retail | goods; storage; laboratory | 原始计量及追溯记录 | lot_package_g; seal_leak; T_light_time; stability_source; gross_net_series; control_package; uncertainty; capture_method; area_m2; E_sample_m2_h; E_actual_m2_h; gradient; gas_species; direction; time_resolution; full_period_strata; detection_quantification_bounds; blank; actual_inlet_outlet_flow_concentration; temperature_pressure_composition_compressibility; volume_conversion; enclosure_stock; leakage_recovery; lab_handover; excluded_specimen_exposure | 保管者记录完整运输/仓储/摊位条件及包装事件，并将毛/净观测与校准不确定性对账；仅这些不能证明物种交换为零。有能力试验责任者仅实施c_condition校准逐物种捕集法，覆盖各相关实际包装/条件层，验证方向时间分辨率、检出/回收界限及全期间覆盖。保留实际/标况气体基准换算、试样及非试验面积时间、匹配几何/阻隔/梯度和无重复修正。逐方向报告不确定区间，不由净变化为零推零流。实验室承担交接后实际样品交换，异常泄漏另实收。 | kg; m2; h; Pa; degC; m3/s; kg/m3; s | 全部保管期间、逐交接/事件及条件变化 | 完整责任原件组及全部关联期间 | 实际保管场址及匹配试验环境 | per reference flow | 签字原始记录、来源哈希、校准、对账及不确定性 |
| cp_waste | retail | treat_pack; treat_oil; treat_glass; treat_pet; treat_steel; treat_hdpe; treat_pp; treat_kraft; treat_board; treat_ldpe; waste_pack; waste_oil; waste_glass; waste_pet; waste_steel; waste_hdpe; waste_pp; waste_kraft; waste_board; waste_ldpe | 原始计量及追溯记录 | carrier_id; parent_child; original_BOM; retained_oil; composition; generated_whole_kg; stage; receiver; accepted_rejected_kg; stock; movement_id; partial_treatment; haul_owner; B_D_hash | 商户称每个实际整包装拒收物或分离载体，记录准确BOM/材料/附油及父子替代；接收者提供逐阶段验收/拒收质量、处理/运输来源及退回/部分处理状态。按c_waste对清全部库存和移动ID；仅实际接收合同处理该准确整体载体时采用密封组装包装。泛称混合垃圾箱不足。 | kg | 逐生成/移交/接收阶段及库存闭合 | 完整责任原件组及全部关联期间 | 实际商户、贮存及废物接收者 | per reference flow | 签字原始记录、来源哈希、校准、对账及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | goods; freight; storage; stall; work; payment; cleaning; laboratory | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已剩余来源须以R_k加全部原完整Full_ik及部分D_ik向量重建原B_k，并提供完整组件覆盖及匹配需求凭证；仅R_k不能证明全向量闭合。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | 收货前固定有限原批次零售组及责任商户，追踪单件/权益ID、分合、全部毛交付、实物退回、退款、替换、样品、恢复和终态。Q=sum每次最后验收交付后最终保留合格实际净油kg；T/H抽样时准确采用c_mass加权保留域Q_mass及不确定性，不求和标称单件估计。加入替换前先冲销退回权益部分，替换仅计一次。仅退款不是实物退回。记录实际验收条件和退回/索赔触发、时长、时区及解决，不设默认天数。库存/去向/索赔未闭合或Q<=0阻止单位结果完成；迟到事件关联更正重开。 | original_id; entitlement; I_final_retained; matched_net_oil_M_or_weighted_Q_mass; acceptance; gross_handover_return; replacement; claim_clock; final_fate | Q; closed_entitlement_ledger |  |
| c_mass | goods; retail_service | 逐原件j在对应发运或最后验收交付时记录校准毛重G_j及另行移除外表污染E_j。结构皮重T不含封闭气体，包含容器/封盖/标签；在清洁干燥空组件上计量并修正残油及浮力。内部气体H采用实际顶空体积乘记录温压下匹配混合气实测密度，或经验证直接气体质量测定。直接净油M_j=G_j-E_j-T_j-H_j。采用实际油体积时M=V(T)*rho(T)，密度为同批同温实测，不用标签体积或水密度。T/H抽样时，固定在结果形成前、各声明均质包装BOM/批次/顶空条件层h内不放回等概率简单随机抽样：原件总数N_h、样本数n_h、入样概率pi_h=n_h/N_h；保留完整抽样框、随机选择记录及关联原件ID。T/H计量不得改变入样单件或其销售/退回终态，例如关联灌装前结构计量及验证的匹配状态无损顶空测定；破坏性试样不进入本估计或Q，按test_gate计入。对各入样原件匹配最终状态定义z_j=T_j+H_j，仅最终保留合格时I_j=1，否则0。最终保留皮重加气体总量估计为Zhat_R,h=(N_h/n_h)*sum_sample(I_j*z_j)，不能以保留件数乘无权便利样本均值。Q_mass=sum全部最终保留单件(G_j-E_j)-sum_h Zhat_R,h；c_cohort采用同一最终权益指标和该质量估计。各估计单件Mhat必须标为估计，不能称实测M_j；Q采用加权域总量。各层抽样方差V_samp,h=N_h^2*(1-n_h/N_h)*s_y,h^2/n_h，其中y_j=I_j*z_j，s_y为样本标准差；独立各层方差相加。按同一估计权重加入校准G/E及T/H/气体密度计量方差、实际共同校准和层内协方差；共同系统误差不得当独立误差，并将合成不确定性传播至Q和每个A/Q比值。线性不确定性区间采用Var(A/Q)=Var(A)/Q^2+A^2*Var(Q)/Q^4-2*A*Cov(A,Q)/Q^3，保留分子分母共享协方差。线性化无效时将有据联合界限传播过比值；Q界限包含零则无法给出有限完整单位结果。n_h<N_h时要求n_h>=2；全数计量抽样方差为零但仍有计量不确定性。原件关联缺失、顶空改变未匹配、非随机/缺失样本、采样影响终态、层未覆盖或协方差/模型界限未解决均阻止此估计；完成前取得完整匹配直接记录或有效新分层样本。不假定固定样本量、皮重、顶空、密度或标准灌装量。 | G_j; E_j; T_j; H_j; headspace_volume; gas_density_T_P; V_T; rho_T; stratum_N_h_n_h_pi_h; sample_I_j_z_j; measurement_covariance | M_j_or_Mhat_j; Zhat_R_h; Q_mass; mass_uncertainty |  |
| c_upstream_value | goods | 对a_upstream每个经济组件k声明分离关口/期间、总B_k或有证据已剩余R_k及互斥完整/部分直接向量。原总量闭合重建为原B_k=R_k+sum原完整Full_ik+sum原部分D_ik；只有R不能证明完整覆盖。F仅保留同组件已完整归属且有证据证明该受益者任何部分均不留R者，F中X_i=Full_ik。其他全部实际有用剩余受益者组成J，包括部分直接产物；J中直接D_j只加一次，不据此移除整个产物。同一关口每个j属于J时固定采用v_j=q_j*p_j、s_j=v_j/sum_J v、X_j=D_j+R_k*s_j。sum_F Full+sum_J X须重建原B。金额份额不声称计量D已覆盖物理需求，不能据此扣物理驱动。q_j为各产出本征单位独立实测合格生产量，包括期末库存及为实际功能内部保留的有用产出；p_j为此前五个完整年度匹配的无扭曲同关口本征单位平均价格，采用共同货币与价格基准。p_j采用共同货币/参考价格基准换算后的窗口内有据可比同关口总价值除对应实际销售本征数量；内部保留或未售产出采用有据代表性同功能关口交易。保留完整窗口逐年数量/价值、汇率及证据，核生产条件代表性；品牌、关联交易或供应限制价格扭曲须用有据同功能市场价值纠正，不能任选偏好报价。不能建立代表性可比五年关口价值时，对应池保持不完整；不能虚构价格或静默以零售出厂价替代中间产物价值。不允许处置废物价格、处置费、负负担、遗漏零/负价值有用产出或零价值分母；完成前须查明实际去向并为每个有用产出建立可辩护正价值，否则阻断该池。相同基本功能产物先分组估值，均质组内按实测同状态产出质量分向量，不按消费品牌溢价。全部组进入同一分母，仅加互斥分离后直接操作。对同一完整材料产出集合与边界量化干质量及实测能量含量敏感性；敏感性不替代固定基线。供应者/来源责任人签署组件范围、物理关系可用性判断、产出去向、价值及全部成员闭合。按原批次核对继承期初向量加本期生产/直接操作向量与互斥发运、期末库存、其他转移向量。均质批次分拆携原生产份额，不能按水分改变后质量重新分配。生产损失及处理只一次留在有用产出；后续库存损失保留原队列责任。准入goods因子仅为实际发运V_dispatch除匹配实测发运净油D；不得将全期间X除发运量后又结转未发库存。 | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; five_year_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; sensitivity_dry_mass; sensitivity_energy | X_output; goods_dispatch_factor | fao-feeds-2016; ghg-product-2011 |
| c_goods | goods | 逐来源g使用A_goods,g=U_g-T_g，单位原发运等价净油kg。U仅一次包含引入原件或继承转入原向量；T为有据可恢复转出原向量，采用同一原发运基准。关联转出/接收ID及向量份额，不能用变化后的当前湿/毛重或假定当前含油率。内部退回/再售不重建U，损失/破坏性样品留于U-T。来源f_g=V_dispatch,g/D_g按goods_gate/a_upstream/c_upstream_value，仅用实际原批次发运向量及独立实测匹配发运净油D。核对继承期初、生产、发运、期末库存及其他转移向量；全期间生产负担不等于发运向量。sum_g(A_goods,g*f_g)/Q，不设A_goods=Q。接收转移准确继承转出向量，合并后转移抵销，因果零售服务负担留于其原因。 | U_g; T_g_dispatch_equivalent; original_vector_links; B_g; D_g; Q | A_goods_g; goods_burden_per_Q |  |
| c_native | all input rows | 独立采本征A：毛载荷*km/1000 tkm；实占用/预留m3*小时；预留m2*小时；活跃人秒/3600 h；电表kWh；按方法实际清洁m2；首次使用材料kg加因果未用报废，排除goods已含原包装。运输、保管、摊位、人工及清洁按a_resources/a_transport/c_target_resources用准确目标f=X/A，完整独立观测本征A与剩余分配驱动分开；全服务方B/D仅作诊断。其他已匹配电力/材料来源因子保留自身本征单位及完整互斥覆盖，贡献A/Q*f只归一一次。自营作业具有同样完整资源合同，不作零服务。记录全部受益者及寿命分母，不用发票金额活动。 | gross_load_kg; km; storage_m3_h; stall_m2_h; person_s; meter_kWh; cleaned_m2; first_use_discard_kg; attributed_B_D; Q | A_freight; A_storage; A_stall; A_work; A_electricity; A_cleaning; A_kraft; A_board; A_ldpe; native_burden_per_Q |  |
| c_payment | payment | 逐实际服务方/配置/阶段/类型/结果格，A_payment_cell为独立日志记录的唯一目标事件数，包括实际发生的失败、重试、授权、捕获、结算、退款、冲正及争议工作。重复导出不增加事件；不同真实阶段的组件互斥。D_cell统计全部实际匹配服务方事件，B_cell为其完整来源归属资源，仅用于对账。按c_target_resources先归属实际直接测量的事件CPU/网络/存储/留存/人员组件。处理剩余用实际活跃CPU核心秒，网络用实测传输字节，留存/存储用占用字节小时，终端待机资源用全部会话实际预留终端秒，服务方人员用活跃人秒，房间资源用占用/预留面积时间。每个物理组件有自己的全受益者期间及匹配驱动；须证明实际组件/配置的因果适用性及校准，否则该来源不完整。资本与维护按现有寿命/全用户规则作为独立来源组件，保留准备/闲置/失败资源，不得整机加已含部件重复。本规则不允许相加不同量纲或按事件计数分配。按c_target_resources从实际目标组件形成X_target,cell，而非A_payment_cell*(B_cell/D_cell)。A_payment_cell为正时f_target,cell=X_target,cell/A_payment_cell，sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q仅一次；Q指本记录最终合格参考分母，按配置时即Q_g。零活动、直接/剩余/完整归属及原资源只结转一次均按c_target_resources。费用、销售次数或货币退款不计量物理工作。商户人员、独立计量电力及来源已含终端/服务方组件互斥。仅当完整现金及支付处理方记录证明该队列全部为现金交易时，才可认定电子支付未发生；不能以电子数据缺失作为未发生的证据。 | unique_provider_stage_type_result_event_ids; B_cell; D_cell; core_s; terminal_s; staff_person_s; attributed_X; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_lab | laboratory | 一个原生Item(s)为具有不可变运行ID、方法/版本、服务方/配置、试样负荷层、空白/试样角色及终态结果的一次实际启动运行；真实失败、中止、重复和空白运行仍保留，重复日志/预约不新增工作。各服务种类/格及目标原生A独立观测。采集完整全供应方B_cell和D_cell仅用于对账。剩余驱动分别固定为全部实际受益者的活跃人员人秒、占用/预留实验室m2*s及活跃仪器秒。仪器资本/维护采用完整全用户寿命活跃仪器秒，分子保留准备/闲置负担，并与操作能源分开。人员、面积及仪器量不能相加。完整来源负责真实试样运送、实验室保管及改变状态试样的气体摄取/释放与残余；原试样货物/包装制造通过goods继承一次，排除于试验来源。逐组件按c_target_resources对实际运行/受益份额归属并汇总为X_target,c；正A_c（对应卡即A_target,p或A_laboratory）得到f_target,c=X_target,c/A_c，(A_c/Q)*f_target,c=X_target,c/Q仅一次。不能将全运行B_cell/D_cell或X_cell/D_cell用作目标因子，即使方法/结果标签相同。已有完整目标归属向量保持不变。零活动资源、正剩余分配不完整、库存结转及缺来源/试样/残余证据按c_target_resources处理；未知绝非零。 | performed_run_ids; method_configuration_load_result; direct_resources; all_user_person_instrument_area_time; lifetime_instrument_time; B_cell; D_cell; X_target; specimen_ownership; Q; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_target; X_target; f_target; laboratory_resources_per_reference |  |
| c_condition | goods; storage; laboratory | 本PCR固定采用校准的逐物种外部捕集法；通用透过率/渗透系数或文献系数不是可替换估计方法。使用实际包装配置和保管条件分层并覆盖全期间，具有匹配空白、经验证泄漏/捕集回收及外部围护存量修正。逐物种s和可分辨方向的互不重叠区间，J_s=integral(F_out*C_s,out-F_in*C_s,in)dt+DeltaS_s-J_blank,s；F为实际m3/s，C为同一实测温压下kg物种/m3，dt为秒，S为外部围护物种kg。标况气体体积或浓度报告须用实测气体组成、温度、压力及适用压缩性转换至同一实际基准，保留换算式及不确定性，不混标况和实际体积。原始观测需要回收修正时独立实测回收率只用一次，已修正结果不再除。正向外释放和负向内摄入绝对量分别累计，包含相反区间；近零净J或包装质量差额不能界定任一毛方向。每个物种/方向均建立检出/定量及回收不确定性界限，验证采样频率能分辨反向，并覆盖全部实际包装/条件区间。未检出记录为有界区间，不是精确零。r_s,dir=方向特定外部kg/实测试样包装面积时间E_sample[m2*h]；仅乘匹配非试验包装实际E_actual=integral(area_m2*dt_h)，其中dt_h=dt_s/3600。A_s,dir=sum各层(r_s,dir*E_actual)，同样传播各方向界限。包装几何、阻隔厚度/组成、温湿度及梯度必须匹配，不对已匹配条件实测速率再乘厚度、梯度或温度因子。交接后试样排除于零售E_actual，其实际交换仅归试验来源。内部顶空消耗不另加为外界摄入。报告该类交换前须补准确物种/方向/介质卡及采集字段；物种未覆盖、方向界限未解决或无据外推使对应结果保持不完整。 | species_direction; F_in_out; C_in_out; dt_s; DeltaS_s; J_blank_s; recovery; actual_T_P_composition; detection_direction_bounds; E_sample_m2_h; E_actual_m2_h; matched_conditions | J_s_dir; r_s_dir; A_s_dir; directional_uncertainty_bounds |  |
| c_balance | retail | 分别维护净油、整包毛重、各包装材料、试样外送及废物账。逐一致物理基准：期初+原件接收+客户毛实物退回+转入+核实外界摄入=客户毛发运+转出+新生废物+送样+核实外界释放+期末。毛发运含后来退回交付；Q为最终保留净油，不是毛发运。内部载体拆分在合并账抵销，同次移交只计原包装废物或分离子项之一。送实验室是携原向量的内部服务转移，不是恢复抵扣或销售；实验来源另平衡实际样品气/液/固/残余。供应可恢复退回向量与当前变化实物质量分账。仍附包装的油留在该载体组成，不又记游离油废物。未知差额保持未解决，不虚构排放或缺失置零。 | opening; original_receipts; gross_returns_dispatch; transfers; sample_export; new_waste; verified_external_uptake_release; closing; parent_child_links | oil_balance_residual; package_material_balance_residual; waste_and_sample_ledger_reconciliation |  |
| c_waste | all waste and treatment rows | A_waste,i为定义保管移交处新生成实体载体kg；A_treat,i,s为准确互不重叠处理阶段实际验收kg。关联父子项、接收者、验收/拒收kg、退回/再发运及库存。拒收后不重复已完成阶段，不重复乘去向比例。准确处理来源含全部废物运输及因果逆向，freight排除它。即便后续拒收，实际部分处理仍归属；验收kg为零却耗资源时使用实际归属向量，不用零乘数。路线/载体未识别或库存未解决阻止完成。 | carrier_parent_child_id; stage_receiver; generated_kg; accepted_rejected_kg; stock; partial_treatment; source_B_D_or_attributed_X; Q | A_waste_i; A_treat_i_s; treatment_burden_per_Q |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | goods; freight; storage; stall; work; payment; cleaning; laboratory | 完成须具备c_target_resources的I/F/J成员、直接资源/物理需求配对、全用户组件闭合、实际目标X及独立观测原生A。拒绝将供应方B/D均值作为目标来源；缺值或责任人保持未决，不能置零。来源与现场清单的原生、结转和零活动绝对路径须有互斥组件ID。 | 组件原始仪表/任务日志；来源版本；签名归属及对账；目标/原生/绝对路径登记 |
| q_identity | retail | 全部具体参考/产品/废物/基本流须留存官方直接响应及receipt，核准确字节/哈希、UUID/状态、官方双语名、类型/状态/材料、属性/单位及介质与实际实例匹配后才绑定。质量属性/单位组仅历史支持，不是具体流。近似名/搜索结果不能绑定；缺失身份保持未验证并阻止完整数据集。 | 原始身份/来源证据、校准本征数据及双语语义读回 |
| q_complete | retail | 要求完整期间来源、校准本征计量、实际发生/未发生证据、全部库存/退回/损失及来源责任对账。未知不是零，低于检出限为有界区间。标签体积、密度、油组成、保质期、标准限值或厂家配方均不是默认。新增实际材料/物种/接收者须补准确来源/卡/协议，并保持以上方法及分母规则。 | 原始身份/来源证据、校准本征数据及双语语义读回 |
| q_alignment | retail | 逐双语卡/规则/限定、公式、单位、条件及约束强度核对。完整支持源字段须与structured及公共guidance比较，不只查fingerprint/schema。披露来源版本、现场缺口、采样/计量不确定性及分配选择。candidate/authored_methodology及atomic/localized标记不是科学、法律或发布批准。 | 原始身份/来源证据、校准本征数据及双语语义读回 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | 执行scope_gate/reference_gate及c_cohort，不因同CPC叶而声称油种/精炼状态/油型或零售渠道等价。 |  |
| v_accounting | retail | 核逐本征A/Q、准确B/D和唯一分配路径、原来源向量转移、净油与整包账、父子废物及实验/来源责任。完整数据集使用前须满足q_identity/q_complete/q_alignment。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 满足完成条件后的匹配g和市场摊位路线 |
| allowed_use | 保持声明含货物范围及分配的生命周期建模 |
| excluded_use | 不作整叶平均、品牌合规或不同油状态互换 |
| required_metadata | reference_gate全部限定及来源/组件责任 |
| required_quality_disclosure | 未验证身份、现场/来源缺口及传播不确定性 |
| update_trigger | 实际g/配方/包装/路线/来源改变或迟到索赔 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un62422 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62422 | 含植物油216组；仅分类，不证明实际交易或许可。 |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 明确包含市场摊位；本较窄PCR仍排除其他渠道。 |
| fao-oils | standard | FAO historical rendering of CODEX-STAN210-1999, sections2.1.18–19 and2.2; https://www.fao.org/4/y2774e/y2774e04.htm | 仅植物身份、葵花籽油型区分和初榨/冷榨状态定义。历史文本，不是当前法规采用，不导入组成/密度/限值。 |
| spack | handbook | Spack Refined Sunflower Oil, retained 2026-10-27 manufacturer description; https://www.spack.nl/en/our-products/sunflower-oil/refined-sunflower-oil/ | 案例支持实际精炼、多种零售形式及保管建议；品牌、命名包装、营养/烟点数字及配方不作准入或数值默认。 |
| fao-feeds-2016 | official_guidance | FAO LEAP Environmental performance of animal feeds supply chains: Guidelines for assessment, Version 1 (2016), §§9.2.2,11.2.5,11.3.5, printed40–41,70–73,80–84; https://www.fao.org/4/i6433e/i6433e.pdf | 作物/油籽共产品一手依据：优先可用物理关系，否则同关口经济分配、五年价值、分离后直接归属及干质量/能量敏感性。本candidate PCR将该归属逻辑用于葵花油/饲料共同阶段及完整LCI向量；来源不作Codex身份法规或本PCR批准。不采用其可选低价值残余切断或替代。 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 可建立并使用物理关系优先，不可用时采用经济价值等其他关系，并核实际价格代表性；知道物理机理不等于有可用分配关系。完整LCI应用及固定分支由PCR制定。 |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | 工艺热实际有用交付能量含量分配的替代方法依据；须计返回焓和全部有用产出，不引入默认效率。本PCR固定该已有独立能源池方法，完整对应LCI向量应用为自编政策。 |
