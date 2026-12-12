---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fish-and-other-seafood
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售

## 1. 范围与适用性

适用scope_gate及全部边界/计量/采集规则。本文是产品类方法，不是实际交易或完整现场数据。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-fish-and-other-seafood |
| classification_refs | CPC 3.0 62424; narrower |
| covered_products | 生鲜冷藏、从未冷冻的养殖大西洋鲑（Salmo salar），带头去内脏、保留鱼皮及骨架整鱼，在临时市场摊位面对面向最终使用者销售，不再切割。实际产地、养殖系统/饲料、捕捞屠宰/去内脏/鳃/鳞状态、批次、冷链历史、包装及供应者界定配置g。满足这些实体条件的各供应者、品牌及大小等级均可适用，不设固定大小、颜色、包装或品牌条件。零售允许冷藏运输/保管、加冰展示、称量及保护包装，不切割、取鱼片、盐渍、烹调、冷冻或解冻。 |
| excluded_products | 排除野生鲑、其他物种、活鱼、冷冻/解冻鱼、去头鱼、鱼片/鱼排、烟熏/腌制/熟制品、气调制造、零售商清洗或化学处理、批发转售、固定店铺/网络/邮购/自动售货/上门销售，以及保留交付后客户出行和通常食用/处置。养殖物种限定上游饲料/鱼群系统；冷鲜去内脏整鱼状态限定净鱼、冷链保管及无零售切割共产品。不同头/内脏/鳞状态须有准确g证据，不假定负担相等。实际发生排除干预须先修订方法才能适用，不得删除已发生负担。 |
| representative_product | 跨供应者/大小等级的养殖大西洋鲑冷鲜带头去内脏整鱼类，无品牌准入。 |
| production_route | 养殖投入及养殖→屠宰去内脏和供应商冷鲜准备→供应商发运→公路冷链及摊位加冰展示→合格整鱼交付→原件组退回及去向结清。 |
| market_state | 非活体、冷鲜带头去内脏整鱼，实际组织水/鳃鳞/保管及交付状态。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售供应 |
| How much | 最终保留合格实际湿鱼净质量1kg。 |
| How well | 符合实际g及约定验收状态，未知不算合格。 |
| How long or cycle | c_cohort闭合原件组的完整责任周期。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售供应 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 实际g/养殖物种/头内脏鳃鳞状态/批次/产地/冷链历史；原件/权益；湿净鱼/冰/排液/皮重；源B/D及关口；场址/责任/期间；验收/退回/终态；不确定性及未验证身份。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 质量 | kg | 参考量1kg，Q按c_cohort，所有本征输入及库存独立采集。 |
| m_units | all inventory rows |  |  | 各卡保留本征单位，只除Q一次；1000kg=1t、3600s=1h。体积/质量或气体换算须匹配实测密度/组成/温压和干湿基准，不设默认尾重。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 货物从养殖投入及实际生产至供应商发运，零售采集从该发运开始。 |
| starting_condition_role | 含货物来源接口及零售保管边界。 |
| product_classification_scope | CPC3.0 62424; narrower |
| recursive_input_rule | 同鱼退回/内部转移继承原向量，不递归新增最终零售服务。 |
| upstream_dataset_requirement | 按source_gate的实际g/组成/关口/完整B/D和来源哈希。 |
| disclosure | 声明完整范围、实际发生与未发生证据、数量/来源/身份缺口。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 生鲜冷藏、从未冷冻的养殖大西洋鲑（Salmo salar），带头去内脏、保留鱼皮及骨架整鱼，在临时市场摊位面对面向最终使用者销售，不再切割。实际产地、养殖系统/饲料、捕捞屠宰/去内脏/鳃/鳞状态、批次、冷链历史、包装及供应者界定配置g。满足这些实体条件的各供应者、品牌及大小等级均可适用，不设固定大小、颜色、包装或品牌条件。零售允许冷藏运输/保管、加冰展示、称量及保护包装，不切割、取鱼片、盐渍、烹调、冷冻或解冻。 排除野生鲑、其他物种、活鱼、冷冻/解冻鱼、去头鱼、鱼片/鱼排、烟熏/腌制/熟制品、气调制造、零售商清洗或化学处理、批发转售、固定店铺/网络/邮购/自动售货/上门销售，以及保留交付后客户出行和通常食用/处置。养殖物种限定上游饲料/鱼群系统；冷鲜去内脏整鱼状态限定净鱼、冷链保管及无零售切割共产品。不同头/内脏/鳞状态须有准确g证据，不假定负担相等。实际发生排除干预须先修订方法才能适用，不得删除已发生负担。 | un-route; un-leaf; tassal-class |
| reference_gate | retail_service | 参考量为最后合格交付且最终保留的1kg实际湿基带头去内脏鲑鱼净质量，包含保留鱼皮/头/骨及组织水；排除包装、附着冰及自由排液。不用可食肉出成率、尾数、标称大小、干物质或固定含水修正。记录g、来源关口、原件/批次/权益ID、全部责任场址/期间、验收条件、索赔结清及不确定性。本前瞻类别不证明实际摊位交易。 |  |
| gates | retail | 货物来源覆盖实际孵化/饲料/苗种生产、养殖设施/能源、鱼群死亡及养殖排放、实际捕捞屠宰/去内脏/去鳞、冷鲜准备、原包装/冰及至供应商发运的全部运输。供应商发运是无重叠接口。零售覆盖后续公路趟次、保管/展示、工作及场址资源、包装/支付、损失、索赔/退回和责任废物处理。上游排放/饲料及加工损失保留在来源B，不用零负担采购鱼替代。客户通常使用在外，零售商原件责任索赔仍在内。 |  |
| source_gate | all input sources | 每个实际服务方/g/阶段（含自营）须有可查合同/配置、准确对象/物态/组成、完整资源向量B、匹配本征产出D>0、日期/地域、模型哈希及排除项。含能源/水/材料、服务需要的人员及仪器、资本制造/维护/寿命/报废、实际排放及废物处理。本征因子f=B/D不是费用或未定义服务件。保留全部组件归属及全体受益者分母；费用或行业平均标题不足。来源缺失或发生情况未知是不完整，不是零。 |  |
| cold_gate | goods; cold_road; cold_hold; work | 组开始前由合格责任者依据当前适用证据声明实际g特定验收及温度/时间条件；本PCR不提供通用法律或货架期限值。收货及交付检查批次/物种/头内脏状态、污染腐败、包装及代表位置温度；连续记录保管温度及全部偏离、换冰和排水事件。隔离拒收鱼并结清去向，验收未知不得进入Q。Codex定性支持冷展示、追溯、卫生及排水；所引版本不证明当前当地合规。 | codex-fish |
| custody_ownership | cold_road; cold_hold; ice; wastewater; treat_water | 公路冷链及保管来源是实体服务范围，不是不透明物流费。记录每项自营/外包保管组件。其B包括制冷能源、制冷剂及泄漏、冷设备、容器、人员、定期清洁、所供冰/水及实际鱼/冰向大气交换、排水处理，但仅限该合同/组件实际负责者。商户独立供冰及商户负责收集排水采用独立ice/wastewater/treat_water卡，并从服务B明确排除。发运前购冰已在goods，不再计第二次冰生产，但后续融化去向保留。同一垃圾、冰、排水、清洁或人员区间须唯一归属；同时使用的不同资产并非重复。真实未收集排放是进入实际介质的基本交换，不是入管网废水：完成此类数据集前须补具体实测卡/来源。 |  |
| source_water | cold_road; cold_hold | 保管来源须对实际覆盖操作全部进出鱼、冰、液体、容器及水蒸气库存明确对账。独立计量各关口鱼质量、供冰/余冰、收集融水/滴液及库存变化。溶解/悬浮鱼物质保留在废水载体及其处理组成中，不把所含物再计为一份废水质量。质量残差是不确定性诊断，不是推定CO2或水排放。实际向大气蒸发/凝结或腐败气体须在该服务来源内用适当匹配过程方法、空白/储存修正及不确定性识别计量；未支持残差保持未解决。围隔试验须代表实际操作并按lab_gate计试验资源及样品，不假定活果呼吸或默认损耗率。 |  |
| packing_gate | goods; ldpe; eps; crate | 供应商原包装已在goods。每种商户新增LDPE袋或EPS鱼箱分别按材料实测，仅在实际配方匹配时采用；其他实际材料需独立卡。可复用HDPE鱼周转箱服务按实际寿命使用含制造、维修、清洁及空箱返运一次，不再购买整箱及已含零件。冰和鱼内容物与空包装分开。报废周转箱处理归crate来源，不归一次性EPS废物。 |  |
| lab_gate | lab; all source measurements | 实际分析/质控/重复/失败试验如为验收、来源水/气身份或组成所需，须有独立方法/配置记录及资源核算；本PCR不要求虚构常规试验。实验本征活动为特定方法/运行/结果的仪器占用小时，保留全部共享待机/闲置/校准资源。来源含实际人员时间、仪器/寿命、空间、能源/水/气体/试剂、交接后样品运输及真实改变形态残余/排放处理。原样品鱼负担已在goods；破坏性样品不得入Q。试验交接后样品真实交换只归实验来源；向非试验暴露外推时排除交接后的这些试样。不用试验Item(s)、重复样品货物或为已处理实验变形残余另列整鱼废物。 实验来源按c_lab归目标；仪器小时是原生活动，不允许将逐运行直接消耗混成通用均值。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售 | required | 实际满足scope_gate | foreground | retail_service |

### 过程：含货物负担的养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 供应商发运关口养殖大西洋鲑冷鲜带头去内脏整鱼 (`goods`)

准确g/批次按原始发运净鱼计；完整上游鱼来源含原包装/冰，其实体质量与净鱼分开。

- 选定流: 供应商发运关口养殖大西洋鲑冷鲜带头去内脏整鱼
- 流属性/单位: 质量 / kg
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_fish`

###### 加冰大西洋鲑整鱼公路冷链运输服务 (`cold_road`)

一个真实闭合趟次及匹配g，按a_transport含制冷及所分空驶；冰/排水逐组件按custody_ownership归属。

- 选定流: 加冰大西洋鲑整鱼公路冷链运输服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_cold_road/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_service`

###### 大西洋鲑整鱼冷藏保管及展示容量服务 (`cold_hold`)

一个实际预留冷容量时间实例；完整实体资源/水/排放来源，明确排除另供冰及另管排水。

- 选定流: 大西洋鲑整鱼冷藏保管及展示容量服务
- 流属性/单位: 容积时间 / m3*h
- 数量规则: A_cold_hold/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_service`

###### 临时鱼市场摊位基础设施占用服务 (`stall`)

实际预留面积时间，含摊位搭设/闲置/寿命基础设施，排除另来源负责的冷设备、人员及清洁。

- 选定流: 临时鱼市场摊位基础设施占用服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_service`

###### 整鲑鱼零售操作劳务服务 (`work`)

冷链/清洁/实验来源人员外实际收货/称量/包装/索赔活跃人小时；含所用衡器、温度计及相关仪器校准资源。

- 选定流: 整鲑鱼零售操作劳务服务
- 流属性/单位: 时间 / h
- 数量规则: A_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_service`

###### 鱼摊食品接触表面清洁服务 (`hygiene`)

实际清洁面积、方法及周期，来源含完整实测水/清洁剂/消毒剂/能源/人员及收集废液/残余处理；排除冷链服务已含清洁。

- 选定流: 鱼摊食品接触表面清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: A_hygiene/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_service`

###### 可复用HDPE鱼周转箱占用服务 (`crate`)

按记录箱ID的实际箱小时；完整制造/维护/清洗/返运/寿命来源，排除goods/保管来源已含箱。

- 选定流: 可复用HDPE鱼周转箱占用服务
- 流属性/单位: 时间 / h
- 数量规则: A_crate/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_service`

###### 电子零售支付终端会话服务 (`payment`)

条件性真实有类型授权/扣款/撤销会话秒，按唯一ID去重；须有完整服务方计算/网络/存储及终端资源来源，价格/支付费不是活动。保留原生实际会话秒；目标资源因子仅在c_payment组件归属后采用X_payment/A_payment，不用服务方每秒平均资源。

- 选定流: 电子零售支付终端会话服务
- 流属性/单位: 时间 / s
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_service`

###### 冷鲜鱼操作用饮用水冰 (`ice`)

仅商户新增独立供冰，供给时为固态水，匹配制冰/配送来源。原冰或来源已含冰仅追踪不重计生产。

- 选定流: 冷鲜鱼操作用饮用水冰
- 流属性/单位: 质量 / kg
- 数量规则: A_ice/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_water`

###### LDPE鱼保护袋 (`ldpe`)

商户新增空袋按实际核实组成和质量计，不含鱼/冰内容物。

- 选定流: LDPE鱼保护袋
- 流属性/单位: 质量 / kg
- 数量规则: A_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_material`

###### EPS鱼运输箱 (`eps`)

商户新增空EPS箱，排除独立供给内容物及另建模内衬。

- 选定流: EPS鱼运输箱
- 流属性/单位: 质量 / kg
- 数量规则: A_eps/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_material`

###### 整鲑鱼特定方法分析仪器服务 (`lab`)

条件性实际方法/配置/运行/结果仪器小时，含lab_gate完整资源来源，不重复样品货物。

- 选定流: 整鲑鱼特定方法分析仪器服务
- 流属性/单位: 时间 / h
- 数量规则: A_lab/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_lab`

###### 收集整鲑鱼废物处理 (`treat_fish`)

记录接收者及阶段实际接收原态鱼废物kg，不是避免共产品。

- 选定流: 收集整鲑鱼废物处理
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_fish/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离废LDPE鱼袋处理 (`treat_ldpe`)

准确空袋废载体kg及实际处理路线，排除内容物。

- 选定流: 分离废LDPE鱼袋处理
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离废EPS鱼箱处理 (`treat_eps`)

准确空箱废载体kg及实际路线，排除复用箱报废。

- 选定流: 分离废EPS鱼箱处理
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_eps/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集鱼冰融水及滴液废水处理 (`treat_water`)

实际处理接收收集液体载体，溶解/悬浮物含一次，不代替向水体直排。

- 选定流: 收集鱼冰融水及滴液废水处理
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_water/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_water`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售供应 (`retail_service`)

c_cohort最终保留合格湿净鱼；Q不含冰/皮重、退回鱼、损失、取样及内部转移。

- 选定流: 养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售供应
- 流属性/单位: 质量 / kg
- 数量规则: 1 kg
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_fish`

##### 废物流

###### 收集整鲑鱼废物 (`waste_fish`)

实际交接拒收整鱼载体及实测附着水分；排除另排液及lab已负责改变形态试样。

- 选定流: 收集整鲑鱼废物
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_fish/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离废LDPE鱼袋 (`waste_ldpe`)

实际废弃空袋载体，内容物另归，排除来源已负责废物。

- 选定流: 分离废LDPE鱼袋
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 分离废EPS鱼箱 (`waste_eps`)

实际废弃空EPS箱载体，不含复用HDPE箱或鱼/冰内容物。

- 选定流: 分离废EPS鱼箱
- 流属性/单位: 质量 / kg
- 数量规则: A_waste_eps/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集鱼冰融水及滴液废水 (`wastewater`)

进入处理系统的一个液态废物载体，保留实际组成及责任者，不是向河流水基本排放。

- 选定流: 收集鱼冰融水及滴液废水
- 流属性/单位: 质量 / kg
- 数量规则: A_wastewater/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_water`

##### 基本流

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resource | all sources | 逐组件选唯一途径。逐组件区分完整直接覆盖F及其Full_j和全部匹配原生需求，与仍有互斥部分直接T_j的J。总R=B-sum_F Full_j-sum_J T_j；F仅取得Full_j，J取得X_g=T_g+R*w_remaining,g/sum_J w_remaining。剩余驱动为准确移除直接向量已覆盖需求后同组件独立实测原生需求，不按负担向量比例、费用或其他组件需求推定。要求组件/需求非负闭合且sum_all X=B；R=0直接用直接向量不相除，正R但剩余需求零/未知时保留具名绝对责任及分配不完整。如输入已是剩余R，不再扣减。已归目标绝对X不再乘份额或加T。已有本征因子f只乘匹配A一次，不再除D。最终交换A/Q乘f为X/Q，仅归一一次。资源非零而匹配分母缺失/为零则不完整。 |  |
| a_goods | goods | 先分开实际孵化/养殖/捕捞屠宰资源及共产品处理。纯鱼养殖产出的剩余资源按完整养殖鱼群组所有收获等级实测活鱼净kg分摊；死亡鱼生产和处置负担留在该组。加工时分离因果工序；共同去内脏剩余资源按同分离关口全部可销售鱼及可销售副产品实测湿质量分配。废物不是可销售共产品，不作避免产品抵扣。记录实际上游分配链及含水/状态，保留整鱼不采用鱼片出成率默认。养殖资本按所有受益者实际寿命净收获鱼产量，资本池含完整维护/闲置/报废；年度/饲料投入留在实际鱼群组，不重入资本。寿命或共产品资料不足保持来源不确定性/不完整。 本固定湿质量基准为候选材料划分代理，不是已证明的产出专属饲料/能量因果关系或通用鲑鱼LCA标准。选择理由为同一实际生物/分离关口的守恒组织材料，先剔除可独立追踪产品专属作业。逐产出保留同关口实际湿质量及独立实测水分/附着水状态，排除自由冰水、容器和后续炼制加入物。可食鱼与内脏的功能、组成和含水差异可显著改变解释，须披露差异及代理限制，不声称功能相等或含水相同。Henriksson等2015在亚洲鱼虾采用质量/经济敏感性，不是大西洋鲑验证。固定另报同一剩余池经济敏感性：V_j=q_j*p_j，采用实际有用生产产出（含其已分配成品库存）及匹配同关口同期间实际生产者净单位价值；X_econ,j=T_j+R*V_j/sum_all V。包含全部产出去向，直接/细分边界与湿质量基准相同；价格/数量未知则敏感性不完整，不填零或切换基准。保留残余/废物分类及实际接收者，损失不获产品抵扣，其因果资源仅一次留在B。各孵化/养殖/收获/加工交接保留原鱼群/批ID及实际组件向量，核对V_open+V_added+V_transfer_in=V_actual_dispatch+V_other_transfer_out+V_close，涵盖活体在制品及成品库存。新增生产先在完整有用产出池分配再拆发运，继承库存保留原向量不重新分配。实际原发运件或原生产产出实测均质拆分份额携B_dispatch=V_actual_dispatch（含归属死亡/处理一次），仅该向量除匹配净鱼kg的D_dispatch。其他发运、可恢复转移及期末库存各保留原向量，不用全生产分子除较小发运量。已限定发运来源跳过库存重构，不二次扣减；后续库存损失保留原责任队列。 | henriksson-aquaculture-2015 |
| a_transport | cold_road | 每实际车辆闭合趟次从出库至最终回库，保留全部载货/空驶/调位/停留段及全部受益者。逐车辆/制冷实体组件先按a_resource处理完整/部分直接覆盖及匹配移除需求。含空驶/停留的完整趟次剩余资源，仅按全部剩余受益者独立实测尚未覆盖运输毛kg*km部分分配，不按资源向量比例推覆盖kg*km。无直接覆盖需求时即完整全受益者质量距离。下文原生A_g仍为完整观测载货质量距离，与资源归属独立。保留路段/货载/覆盖ID及组件闭合；R=0不相除，正剩余但剩余驱动未知/零则不完整。A_g=sum_loaded gross_payload_kg_g,s/1000*km_s，单位tkm；f_g=X_g/A_g，不另加空驶因子。车辆寿命待机/闲置资本按实际趟次车辆小时/全寿命趟次小时进入各趟，池保留非趟次闲置。冰/包装进入载重kg而不入Q。A为零而X为正则不完整，不逐段收取整趟资源。 |  |
| a_shared | cold_hold; stall; work; hygiene; crate; payment; lab | 先直接计量。冷库及展示设备在相容温区按实际预留容量m3*h；摊位基础设施按m2*h；周转箱资本按占用箱小时/全寿命占用箱小时，闲置保留在来源。工作按活跃人小时，卫生按实际清洁m2，支付保留独立观测有类型终端会话秒为原生活动，实际计算/网络/存储/终端/人员/设施资源分别按c_payment组件归属，不用服务方每会话秒平均资源。实验共享仪器资源按全部匹配方法/用户占用/预留仪器小时，房间按全部用户m2*h。剩余能源按实测设备负载×时间，不按收入。逐来源记录真实全用户分母及唯一资源归属；同时使用的房间和柜是不同资产。 先排除全部互不重叠可直接追溯人员组件，再按所有受益运行活跃人时分配实验剩余人员资源，采用同来源期间及全用户分母。准备/闲置人员负担保留在剩余池。人员、仪器和房间资源分别明确归属。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fish | retail | goods; retail_service; internal_fish | 原始计量与来源归属台账 | g; farm_route; species; lot; original_id; entitlement; site; owner; timestamp; gate; gross; tare; ice; free_liquid; drainage_endpoint; net_fish; temperature; acceptance; gross_dispatch; returns; replacements; stocks; samples; final_fate; claims_close; calibration; original_dispatch_net_kg; original_stage_stock_IDs; opening_WIP_finished_vectors; stage_added_vectors; all_output_wet_mass_moisture_state; same_gate_output_unit_values; economic_sensitivity_vectors; actual_dispatch_other_transfer_closing_vectors; B_dispatch; D_dispatch; U_g; T_g_original_equivalent; original_vector_fraction; sending_receiving_id; receiver_acknowledgement | 责任商户及保管者逐关口保留配对校准衡器记录、实际g/来源/温度及记录的排液程序。毛重及每个扣减组件独立保存，附验收理由及唯一签字交接。连续记录冷保管温度及偏离措施，收货/放行检查代表产品位置。实体库存与Q/索赔分别结清，保留实测不确定性及未解决状态。 按c_stock独立记录原发运净kg、U_g/T_g及准确原来源/向量份额；每项可恢复转移关联接收确认，另记实际变化湿质量。转移对账不得移除损失或样品负担。供应来源责任人记录a_goods原ID阶段/在制品/成品/转移向量、同关口全部湿质量/水分基准及生产者净单位价值；准入前核对固定湿质量基准、独立经济敏感性及实际B_dispatch/D_dispatch。类别目录或泛称鱼因子不能提供这些观测。 | kg；degC；日期/时间 | 每次发运/收货/交付/退回/状态改变及组结清对账 | 完整闭合组及全部关联责任期间 | 供应商发运、各保管点及最终交付 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_service | retail | cold_road; cold_hold; stall; work; hygiene; crate; payment | 原始计量与来源归属台账 | provider; contract; component_owner; source_B_D_hash; g; stage; tour; segment; all_payloads_gross_kg_km; temperature; reserved_volume_area; start_end; active_person_seconds; cleaned_area_method; crate_id; payment_event_id_type_session_seconds; materials_energy_water_refrigerant_emissions_waste; asset_life_capacity; all_beneficiaries; exclusions; occurrence_evidence; actual_air_boundary; inlet_outlet_flow_m3_s; species_mass_concentration_kg_m3; T_P_humidity; air_storage_start_end; wall_line_condensate_species_stocks; sampled_species_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_uncertainty; independent_directional_records; matched_blank; calibration_limits_uncertainty; species_direction_medium; direction_resolving_intervals; detection_recovery_bounds; full_period_coverage; all_component_Full_T; matching_total_covered_remaining_demand; all_component_closure; segment_payload_coverage_IDs; payment_unique_session_ids; payment_actual_native_seconds; payment_CPU_core_seconds; payment_network_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_facility_area_seconds; payment_target_X; zero_activity_owner | 服务责任者记录校准里程/载重/几何/时间、实际方法/配置、全受益者暴露及完整B/D资源原件。保管来源保留实测制冷、制冷剂补充/回收/泄漏、供冰/水、收集排水及处理凭证、source_water实际大气交换方法及库存修正；商户独立负责部分用匹配台账ID排除。记录完整资产/维护/寿命、人员、空间及闲置资源池。发票仅作为实体记录定位。逐服务组件采集全部完整Full及部分T资源向量和独立实测匹配总/覆盖/剩余需求，按a_resource/a_transport核对sum_all X=B、实际原生A及目标X/A。电子会话须有唯一服务方/阶段/类型/结果/会话ID、不重叠实际起止秒数，以及c_payment全部服务方组件表计/任务日志及目标成员：实际CPU核心秒、网络字节、存储字节小时、终端预留秒、活跃人员人秒及设施面积秒，含来源期间/寿命全部用户覆盖、直接覆盖需求凭证及零活动责任。服务方总量仅作诊断对账，不用作目标因子或费用代理。普通测量仪器在work只含一次，实验试验仅在lab。 来源大气交换须保留c_custody_exchange可分辨方向区间、物种/介质、全期间覆盖及独立验证回收/检出界限，保留各方向不确定区间。 | tkm; m3*h; m2*h; h; m2; s; core*s; byte; byte*h; person*s; m2*s; kg; m3/s; kg/m3; K; Pa | 每趟次、保管区间、工作/清洁/会话事件及来源/组件改变 | 完整闭合组及全部关联责任期间 | 实际商户及各合同或自营服务边界 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_water | retail | ice; wastewater; treat_water; internal_ice_liquid | 原始计量与来源归属台账 | site; owner; lot; timestamp; original_ice; new_ice; source_included_ice; remaining_ice; free_liquid; liquid_mass; density_temperature; composition; receiver_stage; accepted_kg; water_balance; atmosphere_owner; source_B_D_hash; calibration; generated_liquid_kg; opening_closing_kg; dispatch_return_ids; stage_accepted_rejected_kg; completed_stage_ids; partial_failed_stage_X | 责任者独立于鱼称供冰/余冰并记来源/归属。计量各收集液体载体及实际组成，单列清洁来源排除项；核实接收移交kg及完整处理来源。优先校准质量计量，体积换算须为同液实测密度/温度。对清客户带走冰、库存、排水及来源负责大气交换，不强平、不把未知作零。直排须有实际介质特定方法/卡方可完成。 对液体执行c_ice_water/c_waste阶段记录：新收集质量、期初/期末库存、真实移交/接收方退回、验收/拒收kg、已完成阶段、部分/失败阶段资源向量及因果逆向运输。不把生成液体量代替每个处理阶段输入。 | kg; kg/m3; degC | 每次供冰/换冰、排水/库存/转移事件及保管区间 | 完整闭合组及全部关联责任期间 | 实际供冰点、摊位集液点及处理接收者 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_material | retail | ldpe; eps; internal_packaging | 原始计量与来源归属台账 | material_composition; supplier; lot; source_hash; empty_mass; receipts; issued; returns; opening_closing; owner; carrier_id; calibration | 匹配皮重称实际空组件，核供应商组成/规格及获取来源。以期初+新增-退供应商-期末核对发出/废弃质量，内部复用不新增制造。原包装/来源已含材料另识别。责任者签全期间发生/未发生及测量不确定性。 | kg | 每次购买/发出/退回及库存结清 | 完整闭合组及全部关联责任期间 | 商户材料库及包装点 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_waste | retail | waste_fish; waste_ldpe; waste_eps; treat_fish; treat_ldpe; treat_eps | 原始计量与来源归属台账 | original_lot; carrier_id; material; state; gross; tare; attached_moisture; separated_contents; owner; receiver; stage; route; transfer_kg; treatment_source_hash; fate; generated_kg; opening_closing_kg; dispatch_return_ids; accepted_rejected_kg; completed_stage_ids; partial_failed_stage_X; reverse_haul_owner | 废物责任者按记录分离后逐准确载体称量，记录实际水分/状态、原批次、运输和接收。核处理资源来源、最终排放/残余去向及归属排除；核实体废物输出与处理接收输入，不假定抵扣。原货物负担留组，变形实验残余及来源负责废物各留其来源。 按c_waste分别记录生成和每次发运/退回、期初/期末库存、接收方验收/拒收量、已完成阶段ID及直接归属部分/失败阶段资源。逐阶段对账，保留零验收质量但资源耗用为正的证据。 | kg | 每次拒收/处置/接收交接及组最终去向 | 完整闭合组及全部关联责任期间 | 摊位/保管拒收点及实际接收者 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |
| cp_lab | retail | lab | 原始计量与来源归属台账 | lab_id; method_version; configuration; run_id; result; QC_repeat_failure; specimen_id; handoff; instrument_start_end; operator_seconds; room_area_time; reagents_water_gases; energy; capital_calibration; sample_transport; altered_residue; emissions; all_matching_runs; B_D_hash; all_user_active_person_seconds; direct_personnel_components; staff_setup_idle_pool; target_run_ids; component_B; all_direct_T; residual_R; remaining_driver_w; target_X_lab; observed_A_lab; component_source_hash | 实验责任者按c_lab保留实际方法、仪器占用、全部匹配运行及完整原始资源来源。计耗材/能源，记人员/空间/资产寿命、空白/校准及样品交接链。识别样品实体变化及每项液体/气体/残余去向。破坏样品不入Q，交接后交换仅在此，不重复在零售暴露外推或整鱼废物。 保留完整匹配资源期间全用户活跃人时及互不重叠直接人员组件，含a_shared准备/闲置负担归属。 完整提供方池逐运行对账，但须按c_lab逐组件直接/剩余归属后才绑定目标因子X_lab/A_lab。全运行B/D仅作诊断；保留直接资源异质性、目标成员及独立原生小时。 | h; s; m2*h; kg; kWh | 每次实际试验/质控/重复/失败运行及来源修订 | 完整闭合组及全部关联责任期间 | 实际实验室及交接后样品运输/残余接收者 | per reference flow | 原始记录/校准/来源/合同/对账及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_cohort | retail_service | 采集前固定有限原件收货组，全部补发/退回关联原权益。仅当全部原件库存及责任去向对清、真实有日期索赔/退回时钟结束才结清。Q为最后合格交付且最终保留净鱼kg：先冲销真实退回的先前交付kg，再加入最终保留补发kg。退款不等于实体退回。内部转移、重复称量、损失及破坏试验不产生Q。Q<=0或未知不得给单位结果，晚到事件重开关联更正。 | g; original_lot; entitlement; receipt; dispatch; returns; claims_clock | Q |  |
| c_mass | goods; retail_service | 发运、收货、状态改变和交付分别用校准衡器称含鱼载体毛重、匹配空皮重、移除冰及另排自由液体，采用记录的可复现排液终点：净鱼M=G-T-I-L。不扣组织水或保留头/皮/骨。吸水/滴液改变实际湿鱼质量，不从冰融化推鱼损失，不把发运重代成交付重。保留不确定性、排液时间/温度/状态及顺序读数，不用标称尾重、密度或干质量换算。 | gross_kg; matched_tare; loose_ice; free_liquid; state | net_fish_kg |  |
| c_stock | goods; all internal stocks | 逐原批次及实际状态：期初+新增外部收货+真实退回+实测质量进入=总实体发出+期末+实体废物+破坏样品+实测质量离开。此实体平衡用总发出而不是Q；Q扣后续退回交付。内部移动独立记录匹配发出/接收事件，再在总层级抵消一次。库存/退回湿质量改变时保留原购入负担向量，按可追踪原始数量归实际组，不按改变后的当前重量。最终未售鱼须有记录终态，不藏剩余。 逐原来源g另定义货物分子：A_goods,g=U_g-T_g，单位为原供应者发运等价净鱼kg。U_g仅一次包含引入原始数量及继承转入原负担向量。T_g仅为同一原发运基准上有据可恢复转出原向量份额。保留原件ID、份额和匹配接收方验收；变化后的湿移交质量另作实体观察，不能用来换算向量。内部退回/再售不重建U_g；损失及破坏样品原货物负担保留于U_g-T_g。合并边界时转入转出内部向量抵消。采用匹配原来源的sum_g(A_goods,g*f_goods,g)/Q；因果零售资源留在实际发生作业。 | opening; new; returns; gross_outward; closing; waste; tests; signed_mass_transfer; U_g; T_g_original_dispatch_equivalent; original_vector_fractions; receiver_links; f_goods_g; Q | physical_balance; inherited_vectors; A_goods_g; goods_burden_per_Q |  |
| c_resources | all input cards | 独立采集各本征A。按a_resource逐匹配来源取得f和目标绝对X，核关口/单位后才加总等价实例。报告卡本征单位每参考量A_i/Q，上游贡献为A_i*f_i/Q。不用Q作服务方D，不二次除已归一因子。保留直接及共享组件及未发生证据。人h=秒/3600，t=kg/1000，m2*h或m3*h采用实测几何×时间。 | native_A; source_B_D; owners; all_drivers; all_component_Full_T; matching_total_covered_remaining_demand; all_component_closure; segment_payload_coverage_IDs; Q | A_i/Q and X_i/Q |  |
| c_payment | payment | A_payment为独立日志记录目标终端有类型会话不重叠实际秒数之和，含真实失败/撤销工作，不是事件数或全部服务方时间。保留服务方/配置/阶段/类型/结果及唯一会话ID。逐归属组件按a_resource的Full/部分直接量及匹配剩余需求处理，各固定驱动分别为：计算用CPU核心秒，网络用传输字节，存储/留存用占用字节小时，终端待机用全部用户预留终端秒，人员用活跃人秒，设施用预留面积秒。采集实际组件表计/任务并独立验证该配置驱动适用性；不得用终端时长份额代替未观测计算/网络/存储工作。资本/维护/报废保留相应完整寿命组件容量驱动及准备/闲置/全部用户资源，不重复整机加已含部件。合计实际目标组件向量X_payment；A_payment>0时f_target=X_payment/A_payment，(A_payment/Q)*f_target=X_payment/Q仅一次。全部服务方B/D仅诊断；已归目标X不再分份额。A_payment=0而X已发生时保留具名原队列绝对责任、互斥组件ID及因子不完整，不置零或转嫁无关后续用户。商户工作/现金操作互斥；只有完整付款方式/现金/服务方台账证明无电子尝试时才认定未发生。 | cp_service; payment_unique_session_ids; payment_actual_native_seconds; payment_CPU_core_seconds; payment_network_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_facility_area_seconds; all_component_Full_T; matching_total_covered_remaining_demand; all_component_closure; payment_target_X; zero_activity_owner; Q | A_payment/Q; X_payment/Q; payment_target_factor |  |
| c_ice_water | ice; wastewater; treat_water | A_ice仅为goods/保管来源外商户新增供冰；识别水源及制冰/配送负担。原冰或服务方供冰为内部追踪字段，不再增加生产投入。A_wastewater是实际收集融水/滴液载体质量，含鱼物质及匹配清洁残余，以质量或记录温度下实测密度计量。A_treat_water为真实处理接收者/阶段接收移交量，不是水排放。处理B含管网/运输、能源/药剂、污泥及最终排放一次。对清冰/液体库存、排水、带走冰及来源所负责大气交换，不把全部进冰等同排水。清洁来源已处理的废水在此排除。 此液态载体同样执行c_waste生成/库存/接收方退回及互不重叠阶段核算：A_wastewater仅一次记新收集液体，A_treat_water,s记阶段s实际验收量。保留拒收、退回/再发运、实际完成处理及因果逆向运输。验收kg为零的部分或失败处理仍保留归属X_stage/Q；不重复已完成阶段，不把退回载体作新生成液体。 | ownership; ice_mass; liquid_mass; composition; receiver; source_water_balance; opening_closing; receiver_returns; stage_accept_reject; completed_stage_ids; partial_stage_X; Q | A_ice; A_wastewater; A_treat_water; stage_treatment_kg; partial_stage_X_per_Q |  |
| c_waste | waste_fish; waste_ldpe; waste_eps; treat_fish; treat_ldpe; treat_eps | 交接时扣容器皮重，分别称实际分离鱼废物及各空材料载体。鱼废物按声明接收状态包含固有组织及附着水分；移除冰/自由液体另排，不把内容物再计一次载体废物。各处理输入用交接记录匹配准确接收者/路线/阶段；处理来源含实际运输/工艺/残余/排放，不假定回收或避免产品抵扣。废物输出为实体责任记录，不另增加处理清单或货物生产向量。来源已含报废复用资产及改变形态实验残余在此排除。 A_waste,i为定义移交处新生成载体kg，不是每次重复发运量。维护期初废物+生成+接收方退回=向外移交+期末库存，并另记实测实体变化。A_treat,i,s为准确互不重叠处理阶段s验收kg，保留拒收/退回/重送量及实际完成阶段。拒收后不重复已完成阶段，不重复乘去向比例。验收kg为零时仍归属实际部分处理、失败尝试及逆向运输资源向量；直接归属X_stage/Q单列，不强行通过零活动因子。接收方退回不是新废物。库存、身份或去向未解决则阻止完成。 | carrier_id; mass; tare; composition; owner; receiver; stage; generation; opening_closing; receiver_returns; accepted_rejected; completed_stage_ids; partial_stage_X; Q | waste_kg; treatment_kg; waste_stock_balance; partial_stage_X_per_Q |  |
| c_lab | lab | 保留实际提供方/方法/配置/样品负荷/结果及每次运行ID，包括空白、重复及失败工作。逐原生资源组件k及其完整来源期间，保留毛总量B_k和全部受益运行互不重叠的直接追踪量T_jk。R_k=B_k-sum_all T_jk；X_target,k=sum_target T_jk+R_k*sum_target w_jk/sum_all w_jk。每个w仅覆盖该剩余组件实际服务的剩余工作：只排除需求已由直接记录完全覆盖的部分，部分直接归属运行仍保留未覆盖部分，不得因另一不同组件直接归属就删除整次运行。按a_shared固定各自剩余驱动：活跃人员小时、占用/预留仪器小时、实验室占用m2*h，以及能源的实测/校准设备负载时间，不混加不同单位。各组件池分别保留完整寿命资本/维护、准备/闲置及全部用户覆盖。R_k=0时X_target,k为直接量，不作剩余除法；正剩余而驱动为零/未知则不完整。已剩余或已归目标来源按a_resource处理，不再扣除/分配。独立观察A_lab=目标仪器秒之和/3600。汇总各组件目标向量得X_lab；A_lab>0时，仅将f_target=X_lab/A_lab绑定该确切目标/方法/来源，(A_lab/Q)*f_target=X_lab/Q一次。全部匹配运行B/D仅为诊断均值，不得替代X_lab，也不得覆盖已追踪的异质直接消耗。构造因子不改变仪器小时观测。来源哈希绑定目标ID、期间、组件覆盖、直接/剩余模式、全用户驱动、A_lab及X_lab。原样品货物仍只在goods一次；交接后样品实际交换/残余仅归实验来源。不占仪器但有正负担的运行不得用全池均值或零量抹去：A_lab=0而归属X_lab>0时，须有准确另行可计量资源路径前维持不完整，且不得重复计该组件。缺来源、未解释负剩余或归属未解决均阻止完成。 | method; run; result; instrument_seconds; B_D; sample_ids; source_gate; all_user_active_person_time; direct_personnel_components; target_run_ids; component_B; all_direct_T; residual_R; remaining_driver_w; target_X_lab; observed_A_lab; component_source_hash | A_lab/Q; X_lab/Q |  |
| c_custody_exchange | cold_road; cold_hold 的来源清单 | 保管来源负责鱼/冰向大气交换时，按各声明区间计量完整真实未改变的操作边界：逐已识别物种s，F_s=integral(sum_out v*c_s - sum_in v*c_s)dt + (S_s,end-S_s,start) + F_s,sample - F_s,external_reaction - F_s,blank。采用校准进出体积流率及同实际温压/湿度基准物种质量浓度、实际外部气相及动态壁/管和冷凝物种库存（不含鱼/冰/产品库存）、同步时钟及匹配无产品背景；c为kg/m3、v为m3/s、dt为s，得到kg。F_s,sample仅为尚未计入已测出口的累计采样移出物种质量。F_s,external_reaction为独立实测或有界外部仪器物种生成减消耗，不是实际鱼/冰/容器交换。无产品空白采用同一完整有符号外部平衡，不扣真实容器交换。实际基质诱发壁/管暂存再释放须有实测回收/库存界，固定空围护空白本身不能证明动态暂存为零。相关项未知则不完整。F_s为区间净交换，不是两个同时毛总量。结果前按校准响应及已记录事件固定不重叠原件/物种/来源角色/介质/状态区间键。已独立识别排放/摄入记录分别保留，其已表示原件区间从净量添加中剔除。仅严格正/负不确定区间确定向外/向内净方向，跨零界仍未决，不置零或裁零。不净转毛、不跨不同键/相反时段抵消。下游毛量用途在不可识别部分仍不完整，不声称鲑鱼装置已验证。水蒸气按该分辨率保留净方向，不用净鱼失重替代。鱼/冰/液体库存独立追踪；制冷剂泄漏为另识别设备组件，不是鱼气体。原始观察/校准/检出限/不确定性随B保留。如不改变真实热/气流条件就无法捕获边界，则完成前须独立验证来源方法，不从改变的围隔外推或默认零。实际破坏分析采用lab_gate，此处不规定样品速率外推。完整实测来源向量按其声明本征活动及a_resource/a_shared只分配一次。 在可分辨方向的观测区间逐物种逐方向保留记录；向外正量与向内负量的绝对值分别汇总，不用相反区间抵消。验证实际操作条件的时间分辨率、回收/检出界限及全期间覆盖。总质量不变或无事件日志不能单独证明各方向未发生；未检出为有界不确定区间而非精确零。回收修正只用一次。实测来源清单保留准确物种、方向及接收介质；交换未识别则不完整。 | actual_boundary; interval; inlet_outlet_flow; concentration; T_P_humidity; storage_start_end; wall_line_condensate_species_stocks; sampled_species_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_uncertainty; independent_directional_records; matched_blank; species; owner; source_B_D; directional_intervals; detection_recovery_bounds; coverage_validation | signed_species_mass_in_source_B; direction_specific_species_mass_bounds | epa-product-chambers-1989 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all exchanges | 具体流UUID未验证且留空。历史官方质量及质量单位组记录只绑定计量身份。真实数据集完成前须对每个参考/选定流及其他属性/单位身份取得实际官方直读响应/凭证，核载荷哈希/状态/UUID、中英正式名、类型、物态、组成、属性/单位及基本流介质与实际对象及B/D来源。不得绑定搜索命中、近似物种/服务或其他作者结论。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |
| q_completeness | all exchanges | 各条件卡须有发生证据或全期间签字未发生证据。完整来源覆盖外实际其他包装、清洁化学品、能源载体、未收集排放或气体须有具体独立卡/方法方可完成。缺来源、身份、库存结清或实测水/气平衡明确为不完整，不是零。保留检出限、衡器/采样/时间/漂移不确定性、方法代表性及敏感性。暂定来源数字不是默认温度、法律限值、尾重、寿命、出成率或损耗因子。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |
| q_translation | all source semantics | 核双语均含相同关口、否定、例外、单位、分配/归属及采集/计算义务，检查每项投影卡/规则/协议。Schema/指纹或atomic/localized标记不代表科学批准、现行法律合规或发布资格。 | 逐实例原件/签字台账/完整来源/校准/语义及投影核对 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 完成数据集前核全部范围/参考/来源/质量义务、准确卡身份/单位/公式及本征库存/来源对账。缺卡、来源、身份或分母仍是不完整，不由schema通过推断批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 供匹配实际g及摊位路线的下游建模。 |
| allowed_use | 完成全部身份/来源/计量及终态要求后同边界使用。 |
| excluded_use | 不作整叶平均、品牌合规、营养等价或零负担商品。 |
| required_metadata | 完整限定信息、Q、原生活动、来源关口/哈希及责任。 |
| required_quality_disclosure | 覆盖、未知项、未发生证据、不确定性及候选身份状态。 |
| update_trigger | 物种/养殖配置/路线/处理/场址/材料/来源/合同/方法变化或晚到事件。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-route | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | CPC3.0包含市场摊位，不声称已观察交易。 |
| un-leaf | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62424 | 鱼和其他海产品叶；选定物种/状态/路线更窄。 |
| codex-fish | official_guidance | https://www.fao.org/input/download/standards/10273/CXP_052e.pdf | CAC/RCP52-2003，修订至2011/修改2013，第18.1及18.1.7节：定性收货、卫生、冷链及排水；不采用数字或现行法律断言。 |
| tassal-class | handbook | https://tassalfoodservice.com.au/wp-content/uploads/2024/09/Tassal-Foodservice-Product-Catalogue-September-2024.pdf | PDF第2、4、6–7页：养殖大西洋鲑及跨大小等级冷鲜HOG类别，对比冷冻/鱼片；仅制造商案例，无品牌/尺寸/箱重/出成率默认。 |
| henriksson-aquaculture-2015 | literature | Henriksson等（2015），Environmental Science & Technology49(24)，14176–14183，DOI10.1021/acs.est.5b04634，第2节/p.14178；https://doi.org/10.1021/acs.est.5b04634 | 一手亚洲鱼虾LCA采用质量及经济共产品敏感性，仅支持透明代理/敏感性设计，不证明大西洋鲑湿质量因果或实际来源已验证。 |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074，1989年8月；https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | 外部产品室净平衡、响应、空白/回收和壁面汇用于候选保管计量，不证明鲑鱼装置已验证或同时毛方向可识别。 |
